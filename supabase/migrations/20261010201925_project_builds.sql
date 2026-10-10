begin;

alter table public.wip_projects
  add column origin_project_id uuid references public.projects(id) on delete set null,
  add column origin_title text not null default '' check (char_length(origin_title) <= 500),
  add column origin_author text not null default '' check (char_length(origin_author) <= 200),
  add column build_steps jsonb not null default '[]'::jsonb check (jsonb_typeof(build_steps) = 'array' and jsonb_array_length(build_steps) <= 24 and octet_length(build_steps::text) <= 16000),
  add column owned_components jsonb not null default '[]'::jsonb check (jsonb_typeof(owned_components) = 'array' and jsonb_array_length(owned_components) <= 100 and octet_length(owned_components::text) <= 8000),
  add column published_project_id uuid references public.projects(id) on delete set null;

create unique index wip_build_owner_source_idx on public.wip_projects(origin_project_id,user_id) where origin_project_id is not null;
create index wip_build_public_count_idx on public.wip_projects(origin_project_id) where visibility='members' and status in ('building','help') and published_project_id is null;
create unique index wip_published_project_idx on public.wip_projects(published_project_id) where published_project_id is not null;

alter table public.projects
  add column source_wip_id uuid references public.wip_projects(id) on delete set null,
  add column origin_project_id uuid references public.projects(id) on delete set null,
  add column origin_title text not null default '' check (char_length(origin_title) <= 500),
  add column origin_author text not null default '' check (char_length(origin_author) <= 200);

create unique index projects_source_wip_idx on public.projects(source_wip_id) where source_wip_id is not null;
create index projects_origin_idx on public.projects(origin_project_id) where origin_project_id is not null;

create function reznex_private.project_build_provenance() returns trigger
language plpgsql security definer set search_path='' as $$
declare source public.wip_projects%rowtype;
begin
  if tg_op='UPDATE' then
    if new.origin_title is distinct from old.origin_title or new.origin_author is distinct from old.origin_author
      or (new.source_wip_id is distinct from old.source_wip_id and not (pg_trigger_depth()>1 and new.source_wip_id is null))
      or (new.origin_project_id is distinct from old.origin_project_id and not (pg_trigger_depth()>1 and new.origin_project_id is null)) then
      raise exception 'Project attribution cannot be changed';
    end if;
    return new;
  end if;
  if new.source_wip_id is null then
    new.origin_project_id := null;
    new.origin_title := '';
    new.origin_author := '';
    return new;
  end if;
  if auth.uid() is null or auth.uid() is distinct from new.user_id
    or coalesce(auth.jwt()->>'is_anonymous','false')='true' then
    raise exception 'Authenticated project owner required';
  end if;
  select * into source from public.wip_projects where id=new.source_wip_id for update;
  if not found or source.user_id is distinct from auth.uid() then
    raise exception 'Work in progress unavailable';
  end if;
  if source.published_project_id is not null then
    raise exception 'This implementation is already published';
  end if;
  new.origin_project_id := source.origin_project_id;
  new.origin_title := source.origin_title;
  new.origin_author := source.origin_author;
  return new;
end;
$$;

create function reznex_private.project_build_published() returns trigger
language plpgsql security definer set search_path='' as $$
begin
  if new.source_wip_id is not null then
    if auth.uid() is null or auth.uid() is distinct from new.user_id
      or coalesce(auth.jwt()->>'is_anonymous','false')='true' then
      raise exception 'Authenticated project owner required';
    end if;
    update public.wip_projects set published_project_id=new.id,status='completed'
      where id=new.source_wip_id and user_id=auth.uid() and published_project_id is null;
    if not found then raise exception 'Work in progress unavailable'; end if;
  end if;
  return new;
end;
$$;

revoke all on function reznex_private.project_build_provenance(),reznex_private.project_build_published() from public,anon,authenticated,service_role;

create trigger project_build_provenance before insert or update on public.projects
for each row execute function reznex_private.project_build_provenance();
create trigger project_build_published after insert on public.projects
for each row execute function reznex_private.project_build_published();

notify pgrst,'reload schema';
commit;
