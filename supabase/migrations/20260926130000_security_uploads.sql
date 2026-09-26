begin;
-- New/changed references must point to an object verified for this owner.
-- Existing objects stay available; this does not certify historical uploads.
create or replace function public.guard_upload_reference() returns trigger language plpgsql security definer set search_path='' as $$
declare current_doc jsonb:=to_jsonb(new); previous_doc jsonb:='{}'; field text; item jsonb; candidate text; owner uuid;
begin
  if tg_op='UPDATE' then previous_doc:=to_jsonb(old); end if;
  owner:=case when tg_table_name='profiles' then new.id else (current_doc->>'user_id')::uuid end;
  foreach field in array case when tg_table_name='profiles' then array['avatar_url'] when tg_table_name='projects' then array['image_url','gallery','diagram_url','attachments'] when tg_table_name='antennas' then array['images'] else array['image_url'] end loop
    if current_doc->field is not distinct from previous_doc->field then continue; end if;
    for item in select value from jsonb_array_elements(case when jsonb_typeof(current_doc->field)='array' then current_doc->field else jsonb_build_array(current_doc->field) end) loop
      candidate:=case when jsonb_typeof(item)='object' then item->>'url' else item#>>'{}' end;
      if candidate is null or candidate='' then continue; end if;
      -- Preserve references that were already attached to this row before the release.
      if tg_op='UPDATE' and (previous_doc->field=item or (jsonb_typeof(previous_doc->field)='array' and (previous_doc->field) @> jsonb_build_array(item))) then continue; end if;
      if not exists(select 1 from reznex_private.approved_uploads where url=candidate and user_id=owner
        and (tg_table_name<>'memes' or bucket in ('memes','meme-images'))) then raise exception 'Upload verification required'; end if;
    end loop;
  end loop;
  return new;
end $$;
revoke all on function public.guard_upload_reference() from public,anon,authenticated;
do $$ declare t text; begin
  foreach t in array array['projects','antennas','antenna_posts','memes'] loop
    execute format('drop trigger if exists reznex_upload_reference on public.%I',t);
    execute format('create trigger reznex_upload_reference before insert or update on public.%I for each row execute function public.guard_upload_reference()',t);
  end loop;
end $$;
-- Auth providers can provision their own avatar during profile creation. Subsequent
-- browser changes use the same broker as other images.
drop trigger if exists reznex_upload_reference on public.profiles;
create trigger reznex_upload_reference before update of avatar_url on public.profiles for each row execute function public.guard_upload_reference();
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('upload-quarantine','upload-quarantine',false,8388608,array['application/octet-stream'])
on conflict(id) do update set public=false,file_size_limit=8388608,allowed_mime_types=array['application/octet-stream'];
update storage.buckets set file_size_limit=8388608,
  allowed_mime_types=case when id in ('avatars','memes','meme-images','antennas','antenna-images','ANTENNA_BUCKET') then array['image/png'] else array['image/png','application/octet-stream'] end
where id in ('avatars','memes','meme-images','antennas','antenna-images','ANTENNA_BUCKET','project-images','project-files','project-attachments','projects','assets');
drop policy if exists approved_public_read on storage.objects;
drop policy if exists owner_delete on storage.objects;
create policy approved_public_read on storage.objects for select to anon,authenticated using(bucket_id in ('avatars','memes','meme-images','antennas','antenna-images','ANTENNA_BUCKET','project-images','project-files','project-attachments','projects'));
create policy owner_delete on storage.objects for delete to authenticated using(bucket_id in ('avatars','memes','meme-images','antennas','antenna-images','ANTENNA_BUCKET','project-images','project-files','project-attachments','projects') and (storage.foldername(name))[1]=auth.uid()::text);
notify pgrst,'reload schema';
commit;
