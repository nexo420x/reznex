begin;
-- Legacy antenna_likes points at antenna_posts; current UI uses antennas.
create table if not exists public.antenna_votes (
  post_id uuid not null references public.antennas(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(), primary key(post_id,user_id)
);
alter table public.antenna_votes enable row level security;
revoke all on public.antenna_votes from public,anon,authenticated;
grant select,insert,delete on public.antenna_votes to authenticated;
grant all on public.antenna_votes to service_role;
create policy own_read on public.antenna_votes for select to authenticated using(user_id=auth.uid());
create policy own_insert on public.antenna_votes for insert to authenticated with check(user_id=auth.uid());
create policy own_delete on public.antenna_votes for delete to authenticated using(user_id=auth.uid());
create trigger reznex_vote_guard before insert on public.antenna_votes for each row execute function public.guard_content_write();
create or replace function public.reznex_antenna_vote_count() returns trigger language plpgsql security definer set search_path='' as $$
declare target uuid;
begin
  target:=case when tg_op='DELETE' then old.post_id else new.post_id end;
  perform pg_advisory_xact_lock(hashtextextended('antenna-votes:'||target::text,0));
  update public.antennas set likes_count=(select count(*) from public.antenna_votes where post_id=target) where id=target;
  return null;
end $$;
revoke all on function public.reznex_antenna_vote_count() from public,anon,authenticated;
create trigger reznex_antenna_votes after insert or delete on public.antenna_votes for each row execute function public.reznex_antenna_vote_count();
notify pgrst,'reload schema';
commit;
