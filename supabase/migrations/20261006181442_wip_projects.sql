begin;

create table public.wip_projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 3 and 100),
  description text not null check (char_length(btrim(description)) between 20 and 4000),
  category text not null check (category in ('ESP32','Arduino','STM32','Raspberry Pi','PCB','IoT','Robotics','RF','Cybersecurity','RFID','Other')),
  next_step text not null default '' check (char_length(next_step) <= 800),
  materials text not null default '' check (char_length(materials) <= 1500),
  repository_url text not null default '' check (char_length(repository_url) <= 500 and (repository_url='' or repository_url ~ '^https://')),
  status text not null default 'building' check (status in ('building','help','completed')),
  visibility text not null default 'draft' check (visibility in ('draft','members')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index wip_projects_owner_idx on public.wip_projects(user_id,updated_at desc,id);
create index wip_projects_feed_idx on public.wip_projects(updated_at desc,id) where visibility='members';

create table public.wip_updates (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.wip_projects(id) on delete cascade,
  body text not null check (char_length(btrim(body)) between 5 and 4000),
  created_at timestamptz not null default now(),
  unique (project_id,id)
);
create index wip_updates_timeline_idx on public.wip_updates(project_id,created_at desc,id desc);

create table public.wip_photos (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.wip_projects(id) on delete cascade,
  update_id uuid,
  path text not null unique check (char_length(path) <= 240),
  caption text not null default '' check (char_length(caption) <= 240),
  created_at timestamptz not null default now(),
  foreign key (project_id,update_id) references public.wip_updates(project_id,id) on delete cascade
);
create index wip_photos_project_idx on public.wip_photos(project_id,update_id);

alter table public.wip_projects enable row level security;
alter table public.wip_updates enable row level security;
alter table public.wip_photos enable row level security;
revoke all on public.wip_projects,public.wip_updates,public.wip_photos from public,anon,authenticated;
grant select on public.wip_projects,public.wip_updates,public.wip_photos to authenticated;
grant all on public.wip_projects,public.wip_updates,public.wip_photos to service_role;

-- Mutation is deliberately server-only: the API verifies the session, owner,
-- CSRF origin, upload contents and quota before using the service role.
create policy wip_member_read on public.wip_projects for select to authenticated
using (coalesce((select auth.jwt()->>'is_anonymous'),'false')='false'
  and (user_id=(select auth.uid()) or visibility='members'));
create policy wip_update_read on public.wip_updates for select to authenticated
using (exists(select 1 from public.wip_projects p where p.id=project_id));
create policy wip_photo_read on public.wip_photos for select to authenticated
using (exists(select 1 from public.wip_projects p where p.id=project_id));

create function public.wip_touch_project() returns trigger language plpgsql security invoker set search_path='' as $$
begin
  new.updated_at := clock_timestamp();
  return new;
end $$;
create trigger wip_touch before update on public.wip_projects for each row execute function public.wip_touch_project();

create function public.wip_touch_parent() returns trigger language plpgsql security invoker set search_path='' as $$
begin
  update public.wip_projects set updated_at=clock_timestamp() where id=coalesce(new.project_id,old.project_id);
  return null;
end $$;
create trigger wip_update_touch after insert or update or delete on public.wip_updates for each row execute function public.wip_touch_parent();
create trigger wip_photo_touch after insert or delete on public.wip_photos for each row execute function public.wip_touch_parent();

-- Serialize quota checks per project, including concurrent upload requests.
create function public.wip_photo_limit() returns trigger language plpgsql security invoker set search_path='' as $$
declare owner_id uuid;
begin
  select user_id into owner_id from public.wip_projects where id=new.project_id for update;
  if owner_id is null then raise exception 'Project unavailable'; end if;
  if new.path <> owner_id::text || '/' || new.project_id::text || '/' || new.id::text || '.png' then
    raise exception 'Invalid photo path';
  end if;
  if (select count(*) from public.wip_photos where project_id=new.project_id and update_id is not distinct from new.update_id) >= 6 then
    raise exception 'Photo limit reached';
  end if;
  return new;
end $$;
create trigger wip_photo_guard before insert on public.wip_photos for each row execute function public.wip_photo_limit();
revoke all on function public.wip_touch_project(),public.wip_touch_parent(),public.wip_photo_limit() from public,anon,authenticated;
grant execute on function public.wip_touch_project(),public.wip_touch_parent(),public.wip_photo_limit() to service_role;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('wip-photos','wip-photos',false,8388608,array['image/png'])
on conflict(id) do update set public=false,file_size_limit=8388608,allowed_mime_types=array['image/png'];
-- Restrictive policy also protects this bucket if a deployment has broad legacy
-- permissive Storage policies. Only the server image broker may access objects.
create policy wip_private_storage on storage.objects as restrictive for all to anon,authenticated
using(bucket_id <> 'wip-photos') with check(bucket_id <> 'wip-photos');

alter table public.content_translations drop constraint if exists content_translations_entity_type_check;
alter table public.content_translations add constraint content_translations_entity_type_check
check(entity_type in ('antennas','memes','projects','vault','pinouts','wip_projects','wip_updates','wip_photos'));
-- WIP cache is also service-only; the translation endpoint checks source RLS
-- before reading the cache so draft translations cannot leak to other members.
notify pgrst,'reload schema';
commit;
