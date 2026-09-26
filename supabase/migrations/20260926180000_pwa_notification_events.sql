-- Add project-like notifications and opt-in, low-frequency creator reminders.
-- The dispatcher cron and VAPID configuration are managed separately.
begin;

alter table public.push_preferences
  add column if not exists likes boolean not null default true,
  add column if not exists engagement boolean not null default false;

alter table public.workshop_notifications
  drop constraint if exists workshop_notifications_kind_check;
alter table public.workshop_notifications
  add constraint workshop_notifications_kind_check
  check (kind in ('replies','projects','likes','engagement'));
alter table public.workshop_notifications
  add column if not exists dedupe_key text;

create unique index if not exists workshop_notifications_user_dedupe_idx
  on public.workshop_notifications(user_id,dedupe_key)
  where dedupe_key is not null;
create index if not exists project_comments_project_created_idx
  on public.project_comments(project_id,created_at desc);
create index if not exists projects_user_created_idx
  on public.projects(user_id,created_at desc);
create index if not exists workshop_notifications_engagement_idx
  on public.workshop_notifications(user_id,created_at desc)
  where kind='engagement';

create or replace function public.workshop_comment_notification() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  project_owner uuid;
  project_slug text;
  project_title text;
  bucket bigint;
  bucket_start timestamptz;
  comment_count bigint;
  notification_key text;
begin
  select user_id,slug,title into project_owner,project_slug,project_title
  from public.projects where id=new.project_id;
  if project_owner is null or project_owner=new.user_id then return new; end if;

  bucket:=floor(extract(epoch from now())/900)::bigint;
  bucket_start:=to_timestamp(bucket*900);
  notification_key:='project-comments:'||new.project_id::text||':'||bucket::text;
  select count(*) into comment_count from public.project_comments
    where project_id=new.project_id and created_at>=bucket_start;
  insert into public.workshop_notifications(user_id,kind,title,body,url,dedupe_key)
  values(project_owner,'replies','Comentariu nou la proiectul tău',
    left(coalesce(project_title,'Proiect Reznex')||' · '||comment_count::text||' comentarii noi',200),
    '/projects/'||project_slug,notification_key)
  on conflict (user_id,dedupe_key) where dedupe_key is not null
  do update set body=excluded.body;
  return new;
end $$;

create or replace function public.workshop_project_like_notification() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  project_owner uuid;
  project_slug text;
  project_title text;
  bucket bigint;
  like_count bigint;
  notification_key text;
begin
  select user_id,slug,title into project_owner,project_slug,project_title
  from public.projects where id=new.project_id;
  if project_owner is null or project_owner=new.user_id then return new; end if;

  bucket:=floor(extract(epoch from now())/900)::bigint;
  notification_key:='project-likes:'||new.project_id::text||':'||bucket::text;
  select count(*) into like_count from public.project_reactions where project_id=new.project_id;
  insert into public.workshop_notifications(user_id,kind,title,body,url,dedupe_key)
  values(project_owner,'likes','Proiectul tău a primit o apreciere',
    left(coalesce(project_title,'Proiect Reznex')||' · '||like_count::text||' aprecieri în total',200),
    '/projects/'||project_slug,notification_key)
  on conflict (user_id,dedupe_key) where dedupe_key is not null
  do update set body=excluded.body;
  return new;
end $$;

drop trigger if exists workshop_project_liked on public.project_reactions;
create trigger workshop_project_liked after insert on public.project_reactions
for each row execute function public.workshop_project_like_notification();
revoke all on function public.workshop_project_like_notification() from public,anon,authenticated;
revoke all on function public.workshop_comment_notification() from public,anon,authenticated;

create table if not exists reznex_private.pwa_notification_jobs (
  job_name text primary key,
  last_enqueued_at timestamptz not null
);
revoke all on reznex_private.pwa_notification_jobs from public,anon,authenticated,service_role;

create or replace function public.enqueue_workshop_engagement() returns integer
language plpgsql security definer set search_path = '' as $$
declare
  last_run timestamptz;
  queued integer;
begin
  perform pg_advisory_xact_lock(hashtextextended('reznex:pwa:creator-engagement',0));
  insert into reznex_private.pwa_notification_jobs(job_name,last_enqueued_at)
    values('creator-engagement','-infinity'::timestamptz)
    on conflict(job_name) do nothing;
  select last_enqueued_at into last_run from reznex_private.pwa_notification_jobs
    where job_name='creator-engagement' for update;
  if last_run>now()-interval '1 day' then return 0; end if;
  update reznex_private.pwa_notification_jobs set last_enqueued_at=now()
    where job_name='creator-engagement';

  insert into public.workshop_notifications(user_id,kind,title,body,url,dedupe_key)
  select u.id,'engagement','Reznex te așteaptă',
    case when exists(select 1 from public.projects p where p.user_id=u.id)
      then 'Când ai ceva nou de arătat, comunitatea te așteaptă.'
      else 'Ai o idee nouă? Publică primul tău proiect când ești gata.' end,
    '/projects?new=1','creator-engagement:'||u.id::text||':'||to_char(now() at time zone 'UTC','YYYY-MM')
  from auth.users u
  join public.push_preferences pref on pref.user_id=u.id and pref.engagement is true
  where exists(select 1 from public.push_subscriptions sub where sub.user_id=u.id)
    and coalesce((select max(p.created_at) from public.projects p where p.user_id=u.id),u.created_at)
      <= now()-interval '30 days'
    and not exists(select 1 from public.workshop_notifications n
      where n.user_id=u.id and n.kind='engagement' and n.created_at>now()-interval '30 days')
  on conflict (user_id,dedupe_key) where dedupe_key is not null do nothing;
  get diagnostics queued=row_count;
  return queued;
end $$;
revoke all on function public.enqueue_workshop_engagement() from public,anon,authenticated;
grant execute on function public.enqueue_workshop_engagement() to service_role;

notify pgrst,'reload schema';
commit;
