-- Optional: run AFTER the main migration, enabling pg_cron/pg_net/Vault,
-- and saving PWA_CRON_SECRET in Vault as reznex_pwa_cron_secret.
-- This job dispatches real notifications to users who opted in.
select cron.schedule(
  'reznex-pwa-push',
  '* * * * *',
  $$select net.http_post(
    url := 'https://www.reznex.ro/api/pwa/dispatch',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'reznex_pwa_cron_secret' limit 1)
    ),
    body := '{}'::jsonb,
    timeout_milliseconds := 60000
  );$$
);
