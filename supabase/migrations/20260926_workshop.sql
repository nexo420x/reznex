-- Run once in Supabase SQL Editor. Private notebook, follows and optional push.
begin;
create table if not exists public.workshop_notes (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  document jsonb not null default '{}',
  revision integer not null default 1,
  deleted boolean not null default false,
  updated_at timestamptz not null default now(),
  constraint workshop_document_size check (octet_length(document::text) <= 2000000)
);
alter table public.workshop_notes enable row level security;
create policy workshop_read on public.workshop_notes for select to authenticated using (user_id = auth.uid());
-- Writes only through the revision-checked RPC; callers cannot forge ownership.
revoke all on public.workshop_notes from anon, authenticated;
grant select on public.workshop_notes to authenticated;
create or replace function public.sync_workshop_note(note_id uuid, base_revision integer, note_document jsonb, is_deleted boolean default false)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare existing public.workshop_notes; next_revision integer;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if jsonb_typeof(note_document) <> 'object' or octet_length(note_document::text) > 2000000 then raise exception 'Invalid note'; end if;
  if length(coalesce(note_document->>'title','')) > 160 or length(coalesce(note_document->>'body','')) > 20000 then raise exception 'Note too long'; end if;
  if jsonb_typeof(note_document->'checklist') is distinct from 'array' or jsonb_typeof(note_document->'photos') is distinct from 'array' then raise exception 'Invalid attachments'; end if;
  if jsonb_array_length(note_document->'photos') > 3 or jsonb_array_length(note_document->'checklist') > 80 then raise exception 'Too many attachments'; end if;
  -- Serialize even the first insert, including requests from multiple devices.
  perform pg_advisory_xact_lock(hashtextextended(note_id::text, 0));
  select * into existing from public.workshop_notes where id = note_id for update;
  if found then
    if existing.user_id <> auth.uid() then raise exception 'Access denied'; end if;
    if existing.revision <> base_revision then return jsonb_build_object('conflict',true); end if;
    next_revision := existing.revision + 1;
    update public.workshop_notes set document = note_document, deleted = is_deleted, revision = next_revision, updated_at = now() where id = note_id;
  else
    if base_revision <> 0 then return jsonb_build_object('conflict',true); end if;
    if (select count(*) from public.workshop_notes where user_id = auth.uid() and not deleted) >= 200 then raise exception 'Notebook limit reached (200)'; end if;
    next_revision := 1;
    insert into public.workshop_notes(id,user_id,document,deleted) values(note_id,auth.uid(),note_document,is_deleted);
  end if;
  return jsonb_build_object('conflict',false,'revision',next_revision);
end $$;
revoke all on function public.sync_workshop_note(uuid,integer,jsonb,boolean) from public, anon;
grant execute on function public.sync_workshop_note(uuid,integer,jsonb,boolean) to authenticated;

create table if not exists public.maker_follows (
  follower_id uuid not null references auth.users(id) on delete cascade,
  maker_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(follower_id,maker_id), check(follower_id <> maker_id)
);
alter table public.maker_follows enable row level security;
create policy follows_own on public.maker_follows for all to authenticated using(follower_id = auth.uid()) with check(follower_id = auth.uid());
grant select,insert,delete on public.maker_follows to authenticated;
create index if not exists maker_follows_maker_idx on public.maker_follows(maker_id);

create table if not exists public.push_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  replies boolean not null default true,
  projects boolean not null default true
);
alter table public.push_preferences enable row level security;
create policy push_preferences_own on public.push_preferences for all to authenticated using(user_id = auth.uid()) with check(user_id = auth.uid());
grant select,insert,update,delete on public.push_preferences to authenticated;
create table if not exists public.push_subscriptions (
  endpoint text primary key check(length(endpoint) < 2048),
  user_id uuid not null references auth.users(id) on delete cascade,
  subscription jsonb not null check(octet_length(subscription::text) < 4096),
  created_at timestamptz not null default now()
);
alter table public.push_subscriptions enable row level security;
-- The authenticated API owns subscription writes, avoiding invalid endpoints in DB.
revoke all on public.push_subscriptions from anon, authenticated;
create index if not exists push_subscriptions_user_idx on public.push_subscriptions(user_id);

create table if not exists public.workshop_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check(kind in ('replies','projects')),
  title text not null,
  body text not null,
  url text not null,
  created_at timestamptz not null default now(),
  read_at timestamptz,
  delivered_at timestamptz,
  lease_until timestamptz,
  attempts integer not null default 0
);
alter table public.workshop_notifications enable row level security;
create policy notifications_read on public.workshop_notifications for select to authenticated using(user_id = auth.uid());
create policy notifications_mark on public.workshop_notifications for update to authenticated using(user_id = auth.uid()) with check(user_id = auth.uid());
revoke all on public.workshop_notifications from anon, authenticated;
grant select on public.workshop_notifications to authenticated;
grant update(read_at) on public.workshop_notifications to authenticated;
create index if not exists workshop_notifications_user_idx on public.workshop_notifications(user_id,created_at desc);
create index if not exists workshop_notifications_queue_idx on public.workshop_notifications(created_at) where delivered_at is null;

create or replace function public.workshop_project_notification() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.workshop_notifications(user_id,kind,title,body,url)
  select follower_id,'projects','Un maker urmărit a publicat',left(coalesce(new.title,'Proiect nou'),180),'/projects/' || new.slug
  from public.maker_follows where maker_id = new.user_id;
  return new;
end $$;
create or replace function public.workshop_comment_notification() returns trigger language plpgsql security definer set search_path = '' as $$
declare project_owner uuid; project_slug text; project_title text;
begin
  select user_id,slug,title into project_owner,project_slug,project_title from public.projects where id = new.project_id;
  if project_owner is not null and project_owner <> new.user_id then
    insert into public.workshop_notifications(user_id,kind,title,body,url)
    values(project_owner,'replies','Comentariu nou la proiectul tău',left(coalesce(project_title,'Proiect Reznex'),180),'/projects/' || project_slug);
  end if;
  return new;
end $$;
drop trigger if exists workshop_project_published on public.projects;
create trigger workshop_project_published after insert on public.projects for each row execute function public.workshop_project_notification();
drop trigger if exists workshop_comment_added on public.project_comments;
create trigger workshop_comment_added after insert on public.project_comments for each row execute function public.workshop_comment_notification();
revoke all on function public.workshop_project_notification() from public,anon,authenticated;
revoke all on function public.workshop_comment_notification() from public,anon,authenticated;

create or replace function public.claim_workshop_notifications() returns setof public.workshop_notifications
language sql security definer set search_path = '' as $$
  update public.workshop_notifications set lease_until = now() + interval '5 minutes', attempts = attempts + 1
  where id in (select id from public.workshop_notifications where delivered_at is null and attempts < 5
    and created_at > now() - interval '2 days' and (lease_until is null or lease_until < now())
    order by created_at limit 20 for update skip locked) returning *;
$$;
revoke all on function public.claim_workshop_notifications() from public,anon,authenticated;
grant execute on function public.claim_workshop_notifications() to service_role;
grant all on public.push_subscriptions,public.push_preferences,public.workshop_notifications to service_role;
commit;
