// Applies the reviewed PWA notification migration to one explicitly selected target.
const fs = require("node:fs");
const dotenv = require("dotenv");
const { Client } = require("pg");

const target = process.argv[2];
if (!new Set(["--staging", "--production"]).has(target)) {
  throw new Error("Choose exactly one target: --staging or --production");
}
const envPath = target === "--staging" ? ".env.security-staging.local" : ".env.local";
const env = dotenv.parse(fs.readFileSync(envPath));
if (!env.SUPABASE_DB_URL || !env.SUPABASE_DB_CA_FILE) throw new Error("Database TLS configuration is missing");
const url = new URL(env.SUPABASE_DB_URL);
if (!/(^|\.)supabase\.(co|com)$/.test(url.hostname)) throw new Error("Unexpected database host");
if (target === "--staging") {
  if (!env.SECURITY_STAGING_REF || url.username !== `postgres.${env.SECURITY_STAGING_REF}`) throw new Error("Staging database reference mismatch");
} else if (env.SECURITY_STAGING_REF && url.username === `postgres.${env.SECURITY_STAGING_REF}`) {
  throw new Error("Production target unexpectedly points to staging");
}
for (const key of ["sslmode", "sslcert", "sslkey", "sslrootcert"]) url.searchParams.delete(key);
const client = new Client({
  connectionString: url.href,
  ssl: { rejectUnauthorized: true, ca: fs.readFileSync(env.SUPABASE_DB_CA_FILE, "utf8") },
  connectionTimeoutMillis: 10000,
  statement_timeout: 20000,
  application_name: "reznex-pwa-notification-release",
});

(async () => {
  await client.connect();
  const schema = await client.query(`
    select to_regclass('public.projects') as projects,
      to_regclass('public.project_comments') as comments,
      to_regclass('public.project_reactions') as reactions,
      to_regclass('public.push_preferences') as preferences,
      to_regclass('public.push_subscriptions') as subscriptions,
      to_regclass('public.workshop_notifications') as notifications,
      to_regclass('reznex_private.pwa_notification_jobs') as job_state
  `);
  const row = schema.rows[0];
  for (const name of ["projects", "comments", "reactions", "preferences", "subscriptions", "notifications"]) {
    if (!row[name]) throw new Error(`Required schema is missing: ${name}`);
  }
  const migration = fs.readFileSync("supabase/migrations/20260926180000_pwa_notification_events.sql", "utf8");
  await client.query(migration);
  const verified = await client.query(`
    select exists(select 1 from information_schema.columns where table_schema='public' and table_name='push_preferences' and column_name='engagement') as engagement_preference,
      exists(select 1 from pg_trigger where tgname='workshop_project_liked' and not tgisinternal) as likes_trigger,
      exists(select 1 from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='public' and p.proname='enqueue_workshop_engagement') as reminder_function,
      has_function_privilege('anon','public.enqueue_workshop_engagement()','EXECUTE') as anon_can_enqueue,
      has_function_privilege('authenticated','public.enqueue_workshop_engagement()','EXECUTE') as user_can_enqueue
  `);
  const result = verified.rows[0];
  if (!result.engagement_preference || !result.likes_trigger || !result.reminder_function || result.anon_can_enqueue || result.user_can_enqueue) {
    throw new Error("Post-migration verification failed");
  }
  console.log(JSON.stringify({ target: target === "--staging" ? "staging" : "production", migrationApplied: true, verification: result }));
})().catch(error => {
  console.error("PWA notification migration failed:", error.code || error.message);
  process.exitCode = 1;
}).finally(() => client.end());
