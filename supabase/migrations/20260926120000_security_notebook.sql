begin;
create or replace function public.sync_workshop_note(note_id uuid, base_revision integer, note_document jsonb, is_deleted boolean default false)
returns jsonb language plpgsql security definer set search_path='' as $$
declare existing public.workshop_notes; next_revision integer; total_bytes bigint;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  if note_id is null or base_revision is null or base_revision<0 or is_deleted is null or note_document is null then raise exception 'Invalid arguments'; end if;
  if jsonb_typeof(note_document) is distinct from 'object' or octet_length(note_document::text)>2000000 then raise exception 'Invalid note'; end if;
  if length(coalesce(note_document->>'title',''))>160 or length(coalesce(note_document->>'body',''))>20000 then raise exception 'Note too long'; end if;
  if jsonb_typeof(note_document->'checklist') is distinct from 'array' or jsonb_typeof(note_document->'photos') is distinct from 'array' then raise exception 'Invalid attachments'; end if;
  if jsonb_array_length(note_document->'photos')>3 or jsonb_array_length(note_document->'checklist')>80 then raise exception 'Too many attachments'; end if;
  -- Owner lock also serializes quota checks across different note IDs.
  perform pg_advisory_xact_lock(hashtextextended('notebook:'||auth.uid()::text,0));
  select * into existing from public.workshop_notes where id=note_id for update;
  if found then
    if existing.user_id<>auth.uid() then raise exception 'Access denied'; end if;
    if existing.revision<>base_revision then return jsonb_build_object('conflict',true); end if;
    next_revision:=existing.revision+1;
  else
    if base_revision<>0 then return jsonb_build_object('conflict',true); end if;
    if is_deleted then raise exception 'Cannot create deleted note'; end if;
    if (select count(*) from public.workshop_notes where user_id=auth.uid())>=200 then raise exception 'Notebook limit reached (200)'; end if;
    next_revision:=1;
  end if;
  if is_deleted then note_document:='{"title":"","body":"","checklist":[],"photos":[]}'::jsonb; end if;
  select coalesce(sum(octet_length(document::text)),0) into total_bytes from public.workshop_notes where user_id=auth.uid() and id<>note_id;
  if total_bytes+octet_length(note_document::text)>20000000 then raise exception 'Notebook storage limit'; end if;
  insert into public.workshop_notes(id,user_id,document,deleted,revision) values(note_id,auth.uid(),note_document,is_deleted,next_revision)
  on conflict(id) do update set document=excluded.document,deleted=excluded.deleted,revision=excluded.revision,updated_at=now();
  return jsonb_build_object('conflict',false,'revision',next_revision);
end $$;
revoke all on function public.sync_workshop_note(uuid,integer,jsonb,boolean) from public,anon;
grant execute on function public.sync_workshop_note(uuid,integer,jsonb,boolean) to authenticated;
notify pgrst,'reload schema';
commit;
