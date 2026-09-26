-- Additive foundation; deploy application and access migration as one coordinated release.
begin;
create schema if not exists reznex_private;
revoke all on schema reznex_private from public, anon, authenticated;
create table if not exists reznex_private.security_quotas (
  bucket text primary key, requests integer not null, reset_at timestamptz not null
);
create or replace function public.consume_security_quota(bucket text, max_requests integer, window_seconds integer)
returns jsonb language plpgsql security definer set search_path='' as $$
declare quota reznex_private.security_quotas;
begin
  if bucket is null or length(bucket)>200 or max_requests is null or max_requests<1 or max_requests>100000 or window_seconds is null or window_seconds<1 or window_seconds>86400 then raise exception 'Invalid quota'; end if;
  insert into reznex_private.security_quotas as q values(bucket,1,now()+make_interval(secs=>window_seconds))
  on conflict on constraint security_quotas_pkey do update set requests=case when q.reset_at<=now() then 1 else least(q.requests+1,max_requests+1) end,
    reset_at=case when q.reset_at<=now() then now()+make_interval(secs=>window_seconds) else q.reset_at end
  returning * into quota;
  -- Bounded cleanup; expiration is also checked atomically on every key.
  delete from reznex_private.security_quotas where security_quotas.bucket in
    (select q.bucket from reznex_private.security_quotas q where q.reset_at < now()-interval '1 day' limit 50);
  return jsonb_build_object('allowed',quota.requests<=max_requests,'remaining',greatest(0,max_requests-quota.requests),'retry_after',greatest(1,ceil(extract(epoch from quota.reset_at-now()))));
end $$;
revoke all on function public.consume_security_quota(text,integer,integer) from public,anon,authenticated;
grant execute on function public.consume_security_quota(text,integer,integer) to service_role;

alter table public.newsletter_subscribers add column if not exists confirmation_hash text;
alter table public.newsletter_subscribers add column if not exists confirmation_expires_at timestamptz;
create unique index if not exists newsletter_confirmation_hash_idx on public.newsletter_subscribers(confirmation_hash) where confirmation_hash is not null;

create table if not exists reznex_private.approved_uploads (
  url text primary key, user_id uuid not null references auth.users(id) on delete cascade,
  bucket text not null, path text not null, created_at timestamptz not null default now()
);
create or replace function public.record_approved_upload(file_url text, owner_id uuid, bucket_name text, object_path text)
returns void language sql security definer set search_path='' as $$
  insert into reznex_private.approved_uploads(url,user_id,bucket,path) values(file_url,owner_id,bucket_name,object_path);
$$;
revoke all on function public.record_approved_upload(text,uuid,text,text) from public,anon,authenticated;
grant execute on function public.record_approved_upload(text,uuid,text,text) to service_role;

create or replace function public.reznex_is_admin() returns boolean language sql stable security definer set search_path='' as $$
  select coalesce((auth.jwt()->>'aal')='aal2',false) and exists(select 1 from public.profiles where id=auth.uid() and role='admin');
$$;
revoke all on function public.reznex_is_admin() from public;
grant execute on function public.reznex_is_admin() to anon,authenticated,service_role;

-- Deliberately a definer view: exposes only the reviewed projection, never email/role/provider.
create or replace view public.public_profiles with (security_barrier=true) as
select id,username,avatar_url,coalesce(is_private,true) as is_private,
  case when is_private=false or id=auth.uid() then full_name end as full_name,
  case when is_private=false or id=auth.uid() then bio end as bio,
  case when is_private=false or id=auth.uid() then callsign end as callsign,
  case when is_private=false or id=auth.uid() then location end as location,
  case when is_private=false or id=auth.uid() then github_url end as github_url,
  case when is_private=false or id=auth.uid() then website_url end as website_url,
  case when is_private=false or id=auth.uid() then skills end as skills,
  case when is_private=false or id=auth.uid() then community_role end as community_role,
  case when is_private=false or id=auth.uid() then created_at end as created_at
from public.profiles;
revoke all on public.public_profiles from public,anon,authenticated;
grant select on public.public_profiles to anon,authenticated,service_role;

create or replace function public.guard_profile_identity() returns trigger language plpgsql security definer set search_path='' as $$
begin
  if auth.uid() is null then return new; end if; -- trusted SQL/auth provisioner, not browser RLS
  if tg_op='INSERT' then
    if not public.reznex_is_admin() then
      if new.id<>auth.uid() or coalesce(new.role,'user')<>'user' then raise exception 'Invalid profile identity'; end if;
      new.role:='user';
      select email into new.email from auth.users where id=auth.uid();
    end if;
  else
    if new.id<>old.id then raise exception 'Immutable identity'; end if;
    if not public.reznex_is_admin() and (new.role is distinct from old.role or new.email is distinct from old.email or new.provider is distinct from old.provider) then raise exception 'Protected profile fields'; end if;
  end if;
  if octet_length(to_jsonb(new)::text)>16000 then raise exception 'Profile too large'; end if;
  return new;
end $$;
revoke all on function public.guard_profile_identity() from public,anon,authenticated;

create or replace function public.guard_api_key_count() returns trigger language plpgsql security definer set search_path='' as $$
begin
  perform pg_advisory_xact_lock(hashtextextended('api-keys:'||new.user_id::text,0));
  if (select count(*) from public.user_api_keys where user_id=new.user_id and is_active and id<>new.id)>=10 then raise exception 'API key limit'; end if;
  return new;
end $$;
revoke all on function public.guard_api_key_count() from public,anon,authenticated;
notify pgrst,'reload schema';
commit;
