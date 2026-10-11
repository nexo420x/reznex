# Community invitations must not create accounts

## Cause

`POST /api/invite` used `auth.admin.inviteUserByEmail`. This creates an Auth identity before the recipient registers. The live `public.handle_new_user()` trigger creates a profile on Auth insertion, using the email local part when metadata has no username. Consequently an invitation appeared as a user in Supabase and the admin panel.

## Fix

Community invitations now send a normal email through the existing Resend integration, linking to `/register`. They do not invoke Auth admin APIs, generate authentication tokens, or write profiles. Only invitation tracking is written to `invitations`, separately from accounts. Normal registration and its username creation are unchanged.

Sender authentication, same-origin validation, input limits, HTML escaping, and daily sender/recipient/global quotas remain enforced. Provider failures return an error rather than a false success. Invitation email and UI errors support Romanian and English. Recipient account existence is not queried or disclosed.

Deployment requires the existing `RESEND_API_KEY` and verified `contact@reznex.ro` sender, already used by other email routes. No database migration is required. Email delivery tests use a mocked provider; no test invitations were sent to real people.

## Verification

- 30 security regression tests pass, including email-only invitations, Romanian/English email content, escaped recipient name, rate limits, and delivery failures.
- TypeScript: `npx.cmd tsc --noEmit` passes.
- Read-only live inspection: two Auth identities have `invited_at`, both have `last_sign_in_at`; none are both unconfirmed and never signed in. No existing identity or profile was deleted, because these records may now represent active members.

Existing usernames are not changed automatically. The fix prevents new premature accounts once deployed; it does not retroactively establish whether a previously invited, signed-in person completed their intended registration.
