-- Requires foundation + coordinated deployment of the new server upload and profile readers.
begin;
revoke create on schema public from public,anon,authenticated;
drop trigger if exists reznex_profile_identity on public.profiles;
create trigger reznex_profile_identity before insert or update on public.profiles for each row execute function public.guard_profile_identity();
drop trigger if exists reznex_key_count on public.user_api_keys;
create trigger reznex_key_count before insert or update of is_active on public.user_api_keys for each row when (new.is_active) execute function public.guard_api_key_count();
-- Remove overlapping permissive policies: PostgreSQL combines them with OR, not AND.
do $$ declare p record; t text; begin
  for p in select * from pg_policies where schemaname='public' and tablename=any(array['profiles','newsletter_subscribers','site_settings','user_api_keys','chats','messages','audit_logs','invitations','invitations_log','analytics_visits','page_views','project_reports','memes','meme_votes','antennas','antenna_posts','antenna_comments','antenna_likes','projects','project_comments','project_reactions','comment_votes','repeaters','accounts','sessions','users','verification_tokens']) loop
    execute format('drop policy %I on public.%I',p.policyname,p.tablename);
  end loop;
  foreach t in array array['profiles','newsletter_subscribers','site_settings','user_api_keys','chats','messages','audit_logs','invitations','invitations_log','analytics_visits','page_views','project_reports','memes','meme_votes','antennas','antenna_posts','antenna_comments','antenna_likes','projects','project_comments','project_reactions','comment_votes','repeaters','accounts','sessions','users','verification_tokens'] loop
    execute format('alter table public.%I enable row level security',t);
    execute format('revoke all on public.%I from public,anon,authenticated',t);
    execute format('grant all on public.%I to service_role',t);
  end loop;
end $$;

grant select,insert,update,delete on public.profiles to authenticated;
create policy profile_owner_read on public.profiles for select to authenticated using(id=auth.uid() or public.reznex_is_admin());
create policy profile_owner_insert on public.profiles for insert to authenticated with check(id=auth.uid() and role='user');
create policy profile_owner_update on public.profiles for update to authenticated using(id=auth.uid() or public.reznex_is_admin()) with check(id=auth.uid() or public.reznex_is_admin());
create policy profile_admin_delete on public.profiles for delete to authenticated using(public.reznex_is_admin());

grant select(id,maintenance_mode,newsletter_paused) on public.site_settings to anon,authenticated;
create policy settings_public on public.site_settings for select to anon,authenticated using(id='global');
-- Password writes and settings mutations are server-only, with MFA authorization in the API.
-- Newsletter and API key material stay service-only. Old exposed token values are no longer used by the application.

grant select,delete on public.chats to authenticated;
create policy own_chats on public.chats for select to authenticated using(user_id=auth.uid());
create policy delete_own_chats on public.chats for delete to authenticated using(user_id=auth.uid());
grant select on public.messages to authenticated;
create policy own_messages on public.messages for select to authenticated using(exists(select 1 from public.chats where chats.id=messages.chat_id and chats.user_id=auth.uid()));

do $$ declare t text; begin
  foreach t in array array['audit_logs','analytics_visits','page_views','project_reports'] loop
    execute format('grant select on public.%I to authenticated',t);
    execute format('create policy admin_read on public.%I for select to authenticated using(public.reznex_is_admin())',t);
  end loop;
  foreach t in array array['invitations','invitations_log'] loop
    execute format('grant select on public.%I to authenticated',t);
    execute format('create policy own_read on public.%I for select to authenticated using(sender_id=auth.uid() or public.reznex_is_admin())',t);
  end loop;
  foreach t in array array['projects','antennas','antenna_posts','memes','project_comments','antenna_comments','project_reactions','comment_votes','antenna_likes','meme_votes'] loop
    execute format('grant select on public.%I to anon,authenticated',t);
    execute format('grant insert,update,delete on public.%I to authenticated',t);
    execute format('create policy public_read on public.%I for select to anon,authenticated using(true)',t);
    execute format('create policy own_insert on public.%I for insert to authenticated with check(user_id=auth.uid())',t);
    execute format('create policy own_update on public.%I for update to authenticated using(user_id=auth.uid() or public.reznex_is_admin()) with check(user_id=auth.uid() or public.reznex_is_admin())',t);
    execute format('create policy own_delete on public.%I for delete to authenticated using(user_id=auth.uid() or public.reznex_is_admin())',t);
  end loop;
end $$;
-- Voter IPs are not public data; expose only the fields used by the client.
revoke select on public.meme_votes from anon,authenticated;
grant select(id,meme_id,user_id,vote_type,created_at) on public.meme_votes to anon,authenticated;
grant select on public.repeaters to anon,authenticated;
create policy repeaters_read on public.repeaters for select to anon,authenticated using(true);

create or replace function public.guard_content_write() returns trigger language plpgsql security definer set search_path='' as $$
declare quota jsonb;
begin
  if octet_length(to_jsonb(new)::text)>500000 then raise exception 'Content too large'; end if;
  if auth.uid() is not null then
    if tg_op='UPDATE' and new.user_id is distinct from old.user_id then raise exception 'Immutable owner'; end if;
    if tg_table_name in ('memes','antennas','antenna_posts') then
      if tg_op='INSERT' then new.likes_count:=0;
      elsif pg_trigger_depth()=1 and new.likes_count is distinct from old.likes_count then raise exception 'Counter is server managed'; end if;
    end if;
    if tg_table_name='memes' then
      if tg_op='INSERT' then new.author_id:=new.user_id; new.upvotes:=0;
      elsif new.author_id is distinct from old.author_id or new.upvotes is distinct from old.upvotes then raise exception 'Protected meme fields'; end if;
    end if;
    if tg_table_name='meme_votes' and tg_op='INSERT' then
      perform pg_advisory_xact_lock(hashtextextended('vote:'||new.meme_id::text||':'||new.user_id::text,0));
      if exists(select 1 from public.meme_votes where meme_id=new.meme_id and user_id=new.user_id) then raise exception 'Already voted'; end if;
    end if;
    quota:=public.consume_security_quota('content:'||tg_table_name||':'||auth.uid()::text,60,3600);
    if not (quota->>'allowed')::boolean then raise exception 'Content quota exceeded'; end if;
  end if;
  return new;
end $$;
revoke all on function public.guard_content_write() from public,anon,authenticated;
do $$ declare t text; begin
  foreach t in array array['projects','antennas','antenna_posts','memes','project_comments','antenna_comments','project_reactions','comment_votes','antenna_likes','meme_votes'] loop
    execute format('drop trigger if exists reznex_content_guard on public.%I',t);
    execute format('create trigger reznex_content_guard before insert or update on public.%I for each row execute function public.guard_content_write()',t);
  end loop;
end $$;

-- The counter is a server-maintained aggregate, not a writable public column.
revoke update on public.memes from authenticated;
grant update(title,category) on public.memes to authenticated;
create or replace function public.reznex_meme_vote_count() returns trigger language plpgsql security definer set search_path='' as $$
declare target uuid;
begin
  target:=case when tg_op='DELETE' then old.meme_id else new.meme_id end;
  perform pg_advisory_xact_lock(hashtextextended('meme-votes:'||target::text,0));
  update public.memes set likes_count=(select count(*) from public.meme_votes where meme_id=target) where id=target;
  return null;
end $$;
revoke all on function public.reznex_meme_vote_count() from public,anon,authenticated;
drop trigger if exists reznex_meme_votes on public.meme_votes;
create trigger reznex_meme_votes after insert or delete on public.meme_votes for each row execute function public.reznex_meme_vote_count();
-- Vote identity is immutable; changing target requires delete + insert, so counters stay consistent.
revoke update on public.meme_votes from authenticated;

create or replace function public.reznex_profile_audit() returns trigger language plpgsql security definer set search_path='' as $$
begin
  if tg_op='DELETE' then
    insert into public.audit_logs(user_id,actor_name,action,description) values(auth.uid(),'Verified server event','profile_deleted',jsonb_build_object('target',old.id)::text);
    return old;
  end if;
  if new.role is distinct from old.role then
    insert into public.audit_logs(user_id,actor_name,action,description) values(auth.uid(),'Verified server event','role_changed',jsonb_build_object('target',new.id,'before',old.role,'after',new.role)::text);
  end if;
  return new;
end $$;
revoke all on function public.reznex_profile_audit() from public,anon,authenticated;
drop trigger if exists reznex_profile_audit on public.profiles;
create trigger reznex_profile_audit after update or delete on public.profiles for each row execute function public.reznex_profile_audit();

-- No browser may bypass server verification by using the Storage API directly.
do $$ declare p record; begin
  for p in select * from pg_policies where schemaname='storage' and tablename='objects' loop
    execute format('drop policy %I on storage.objects',p.policyname);
  end loop;
end $$;
create policy approved_public_read on storage.objects for select to anon,authenticated using(bucket_id<>'upload-quarantine');
create policy owner_delete on storage.objects for delete to authenticated using(bucket_id<>'upload-quarantine' and (storage.foldername(name))[1]=auth.uid()::text);
-- No INSERT/UPDATE policy: only service_role can publish through the verified upload route.
notify pgrst,'reload schema';
commit;
