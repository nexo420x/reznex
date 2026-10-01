# Supabase password recovery setup

The recovery callback supports Supabase PKCE `code` links and token hash links. Use the token hash email template for reset links that may be opened from a different browser, an email app webview, or an installed PWA. Recovery tokens are not verified on the initial GET request: email security scanners often prefetch links. Reznex asks the person to confirm on the reset page, then verifies the one-time token in the browser.

## Configure the hosted Supabase project

1. In Supabase Dashboard, open **Authentication → URL Configuration**. Set the Site URL to `https://www.reznex.ro` and allow `https://www.reznex.ro/auth/callback` as a redirect URL. Add the apex domain too if production traffic is allowed to stay on `https://reznex.ro`.
2. Open **Authentication → Email Templates → Reset Password**.
3. Keep the subject and design you want, but change the reset link to:

   ```html
   <a href="{{ .RedirectTo }}&amp;token_hash={{ .TokenHash }}&amp;type=recovery">
     Choose a new password
   </a>
   ```

   The app passes a `redirectTo` URL that already contains `next=/auth/reset-password`; this link adds the one-time token hash and recovery type. The callback redirects to the reset screen without consuming the token. The user presses **Continue securely** to verify it and establish the reset session.

`supabase/templates/recovery.html` contains a complete starter template. The hosted dashboard does not load that file automatically; paste its HTML into the Reset Password template editor. After saving, request a fresh email and test its link in a different browser from the one used to request it. Reset links are single-use and expire, so always test with a newly requested email.

Supabase reference: [Password-based Auth](https://supabase.com/docs/guides/auth/passwords), [Email Templates](https://supabase.com/docs/guides/auth/auth-email-templates), and [Redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls).
