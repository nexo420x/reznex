-- Cache machine translations separately from community-authored content.
begin;

create table if not exists public.content_translations (
  entity_type text not null check (entity_type in ('antennas', 'memes', 'projects', 'vault', 'pinouts')),
  entity_id text not null,
  source_hash text not null check (source_hash ~ '^[a-f0-9]{64}$'),
  target_locale text not null check (target_locale = 'en'),
  translated_content jsonb not null check (jsonb_typeof(translated_content) = 'object'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (entity_type, entity_id, source_hash, target_locale)
);

-- Also update the allowlist when this migration is re-run on a database that
-- already has the cache table from an earlier version of this migration.
alter table public.content_translations
  drop constraint if exists content_translations_entity_type_check;
alter table public.content_translations
  add constraint content_translations_entity_type_check
  check (entity_type in ('antennas', 'memes', 'projects', 'vault', 'pinouts'));

alter table public.content_translations enable row level security;
revoke all on public.content_translations from public, anon, authenticated;
grant all on public.content_translations to service_role;

commit;
