-- The existing public_profiles view is a reviewed projection that intentionally
-- exposes only usernames and avatars for private accounts. Keep it running with
-- the view owner's privileges so the profiles table's owner-only RLS does not
-- turn project author lookups into permission errors.
begin;
alter view public.public_profiles set (security_invoker = false);
notify pgrst, 'reload schema';
commit;
