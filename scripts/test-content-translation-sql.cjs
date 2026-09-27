const assert = require("node:assert/strict");
const fs = require("node:fs");
const { PGlite } = require("@electric-sql/pglite");

(async () => {
  const db = new PGlite();
  await db.exec("create role anon; create role authenticated; create role service_role bypassrls;");
  await db.exec(fs.readFileSync("supabase/migrations/20260927101500_content_translation_cache.sql", "utf8"));
  await db.exec(fs.readFileSync("supabase/migrations/20260927121500_pinout_translation_cache.sql", "utf8"));

  const security = await db.query(
    "select relrowsecurity from pg_class where oid = 'public.content_translations'::regclass"
  );
  assert.equal(security.rows[0].relrowsecurity, true, "translation cache must have RLS enabled");

  await db.exec("set role anon");
  await assert.rejects(
    db.query("select * from public.content_translations"),
    /permission denied/,
    "the default role must not read cached translations"
  );

  await db.exec("reset role; set role service_role");
  await db.query(
    "insert into public.content_translations(entity_type, entity_id, source_hash, target_locale, translated_content) values ($1, $2, $3, $4, $5::jsonb)",
    ["pinouts", "esp32", "a".repeat(64), "en", JSON.stringify({ description: "English pin description" })]
  );
  const cached = await db.query("select translated_content->>'description' as description from public.content_translations");
  assert.equal(cached.rows[0].description, "English pin description");
  await assert.rejects(
    db.query(
      "insert into public.content_translations(entity_type, entity_id, source_hash, target_locale, translated_content) values ($1, $2, $3, $4, $5::jsonb)",
      ["unknown", "probe", "b".repeat(64), "en", "{}"]
    ),
    /content_translations_entity_type_check/,
    "only allowlisted content types may be cached"
  );

  await db.close();
  console.log("SQL PASS: translation cache RLS, service-role access, pinout cache entries, and entity allowlist.");
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
