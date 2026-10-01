# Supabase password recovery

The Reznex reset form calls `POST /api/auth/password-reset`. That route creates a recovery token through Supabase Admin and sends a branded email through the existing Resend integration. It does not depend on the hosted Supabase Reset Password email template.

The email opens `/auth/callback` with a `token_hash`. A GET request only forwards that token to the reset page. The user presses **Continue securely** before the browser verifies the one-time token, so email security scanners that prefetch links do not consume it.

The route uses the existing `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, verified `contact@reznex.ro` sender, and shared security quota RPC. Keep the service role key server-only. `supabase/templates/recovery.html` is an optional safe template for environments that use Supabase's built-in sender; the Reznex reset form does not use it.

After deployment, request a fresh email and test that link. Reset links are single-use and expire.
