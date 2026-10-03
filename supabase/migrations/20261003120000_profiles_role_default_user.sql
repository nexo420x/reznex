-- Browser upserts omit the protected role column. Give those INSERT candidates
-- the same least-privilege role that the profile identity trigger requires.
-- The trigger still validates id = auth.uid() and rejects privileged roles.
alter table public.profiles
  alter column role set default 'user';
