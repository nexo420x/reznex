-- Add a pseudonymous browser identifier so unique visitors can be counted for new visits.
alter table public.analytics_visits
  add column if not exists visitor_id uuid;

create index if not exists analytics_visits_created_at_idx
  on public.analytics_visits (created_at desc);

do $$
declare target_table text;
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    foreach target_table in array array['analytics_visits', 'profiles', 'projects'] loop
      if to_regclass(format('public.%I', target_table)) is not null
        and not exists (
          select 1 from pg_publication_tables
          where pubname = 'supabase_realtime'
            and schemaname = 'public'
            and tablename = target_table
        ) then
        execute format('alter publication supabase_realtime add table public.%I', target_table);
      end if;
    end loop;
  end if;
end
$$;
