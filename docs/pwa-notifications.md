# Reznex PWA notifications

The push dispatcher sends queued events every minute through the existing Supabase Cron job. Applying the notification migration does not send test pushes or contact subscribers.

## Events

- A new comment notifies the project owner.
- A new reaction notifies the project owner.
- A published project notifies users who follow its maker.
- Repeated comments or reactions for one project are grouped into one notification per 15-minute window. The in-app count is refreshed; it does not create another push in that window.
- Users never receive a notification for their own comment or reaction.

## Preferences and frequency

Replies, reactions, and followed-maker projects can be enabled separately. Creator reminders are off by default and require explicit opt-in. An opted-in user with push enabled receives at most one reminder per 30 days, and only when their account or latest project is at least 30 days old. No email or other communication is sent by the reminder.

Push permission remains an explicit, per-device browser action. Users can disable the device subscription or individual notification categories in Atelier profile settings. In-app notifications remain available even when browser push is disabled.

## Validation

`node scripts/test-pwa-sql.cjs` applies the workshop and notification migrations to an in-memory PostgreSQL-compatible database and verifies RLS, grouped comments/reactions, own-event suppression, explicit reminder opt-in, reminder frequency, and queue leasing. The live production dispatcher should only be checked through its authenticated cron run logs; do not send test messages to real subscriptions.
