-- Bootstrap with SET LOCAL reznex.admin_owner_id = '<verified auth.users UUID>'.
-- No email/username/metadata is consulted for authorization after bootstrap.
begin;
set local lock_timeout = '5s';

create table if not exists reznex_private.admin_owner (
  singleton boolean primary key default true check (singleton),
  user_id uuid not null unique references auth.users(id) on delete restrict
);
alter table reznex_private.admin_owner enable row level security;
revoke all on reznex_private.admin_owner from public, anon, authenticated, service_role;

do $$
declare owner_id uuid;
begin
  select user_id into owner_id from reznex_private.admin_owner where singleton;
  if owner_id is null then
    owner_id := nullif(current_setting('reznex.admin_owner_id', true), '')::uuid;
    if owner_id is null or not exists (
      select 1 from auth.users u join public.profiles p on p.id=u.id
      where u.id=owner_id and p.role='admin'
    ) then raise exception 'Verified existing administrator UUID required for owner bootstrap'; end if;
    insert into reznex_private.admin_owner(singleton,user_id) values(true,owner_id);
  end if;
  if exists(select 1 from public.profiles where role='admin' and id<>owner_id) then
    raise exception 'Unexpected additional administrators: investigate before applying lockdown';
  end if;
end $$;

-- Narrow boolean API: no inputs and no user/session details returned. Definer
-- access is needed for private owner configuration, profiles and auth.sessions.
create or replace function public.reznex_is_admin()
returns boolean language sql stable security definer set search_path='' as $$
  select coalesce((auth.jwt()->>'aal')='aal2',false)
    and exists (
      select 1 from reznex_private.admin_owner o
      join public.profiles p on p.id=o.user_id
      join auth.users u on u.id=o.user_id
      where o.singleton and o.user_id=auth.uid() and p.role='admin'
        and (u.banned_until is null or u.banned_until<=now())
    )
    and exists (
      select 1 from auth.sessions s
      where s.id::text=auth.jwt()->>'session_id' and s.user_id=auth.uid()
        and (s.not_after is null or s.not_after>now())
    )
    and exists (
      select 1 from auth.mfa_factors f
      where f.user_id=auth.uid() and f.status='verified'
    );
$$;
revoke all on function public.reznex_is_admin() from public,anon,authenticated,service_role;
grant execute on function public.reznex_is_admin() to anon,authenticated;

create or replace function public.guard_profile_identity()
returns trigger language plpgsql security definer set search_path='' as $$
begin
  if tg_op='DELETE' then
    if auth.uid() is not null and exists (
      select 1 from reznex_private.admin_owner where user_id=old.id
    ) then raise exception 'Owner profile cannot be deleted through the application'; end if;
    return old;
  end if;
  -- Even a privileged application writer cannot accidentally promote a second admin.
  if new.role='admin' and not exists (
    select 1 from reznex_private.admin_owner where user_id=new.id
  ) then raise exception 'Administrator role is reserved for the configured owner'; end if;
  if auth.uid() is not null then
    if tg_op='INSERT' then
      if new.id<>auth.uid() or coalesce(new.role,'user')<>'user' then
        raise exception 'Invalid profile identity';
      end if;
      new.role:='user';
      select email into new.email from auth.users where id=auth.uid();
    else
      if new.id<>old.id then raise exception 'Immutable identity'; end if;
      -- Browser role changes are forbidden, including changes by the owner.
      if new.role is distinct from old.role then raise exception 'Protected profile role'; end if;
      if new.email is distinct from old.email or new.provider is distinct from old.provider then
        raise exception 'Protected profile fields';
      end if;
    end if;
  end if;
  if octet_length(to_jsonb(new)::text)>16000 then raise exception 'Profile too large'; end if;
  return new;
end $$;
revoke all on function public.guard_profile_identity() from public,anon,authenticated,service_role;
drop trigger if exists reznex_profile_identity on public.profiles;
create trigger reznex_profile_identity before insert or update or delete
on public.profiles for each row execute function public.guard_profile_identity();

-- Replace ALL profile policies, including drifted permissive legacy policies.
do $$ declare policy record; begin
  for policy in select policyname from pg_policies where schemaname='public' and tablename='profiles' loop
    execute format('drop policy %I on public.profiles',policy.policyname);
  end loop;
end $$;
alter table public.profiles enable row level security;
revoke all on public.profiles from public,anon,authenticated;
grant select,insert,update,delete on public.profiles to authenticated;
create policy profile_owner_read on public.profiles for select to authenticated
  using(id=(select auth.uid()) or (select public.reznex_is_admin()));
create policy profile_owner_insert on public.profiles for insert to authenticated
  with check(id=(select auth.uid()) and role='user');
create policy profile_owner_update on public.profiles for update to authenticated
  using(id=(select auth.uid()) or (select public.reznex_is_admin()))
  with check(id=(select auth.uid()) or (select public.reznex_is_admin()));
create policy profile_admin_delete on public.profiles for delete to authenticated
  using((select public.reznex_is_admin()));

notify pgrst,'reload schema';
commit;
