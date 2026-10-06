// Isolated PostgreSQL engine with synthetic identities. No remote DB writes.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { PGlite } = require('@electric-sql/pglite');
const A = '11111111-1111-4111-8111-111111111111';
const B = '22222222-2222-4222-8222-222222222222';
const P = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
const Q = 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
const U = 'cccccccc-cccc-4ccc-8ccc-cccccccccccc';
const { harness, request } = require('./security-test-helpers.cjs');

test('WIP API: reject anonymous, foreign owners and cross-origin writes before mutation', async () => {
  const payload = { title: 'Synthetic', description: 'A synthetic project description.', category: 'ESP32', status: 'building', visibility: 'members' };
  const context = { params: Promise.resolve({ id: P }) };
  for (const user of [null, { id: B }, { id: A, is_anonymous: true }]) {
    const { load, db } = harness({ wip_projects: { data: { id: P, user_id: A, visibility: 'members' } } }, user);
    const response = await load('app/api/wip/[id]/route.ts').PATCH(request('/api/wip/' + P, payload), context);
    assert.ok([401,403,404].includes(response.status));
    assert.equal(db.calls.some(call => call.update || call.insert || call.delete), false);
  }
  const { load, db } = harness({ wip_projects: { data: { id: P, user_id: A } } }, { id: A });
  assert.equal((await load('app/api/wip/[id]/route.ts').PATCH(request('/api/wip/' + P, payload, 'https://evil.invalid'), context)).status,403);
  assert.equal(db.calls.length,0);
  const response = await load('app/api/wip/[id]/route.ts').PATCH(request('/api/wip/' + P, { ...payload, user_id: B }), context);
  assert.equal(response.status,200);
  const write = db.calls.find(call => call.update);
  assert.equal(write.update.user_id,undefined);
  assert.ok(write.filters.some(filter=>filter[1]==='user_id' && filter[2]===A));
});

test('WIP translations: anonymous callers cannot read cached private content', async () => {
  const { load, db } = harness({}, null, { '@/data/vault-resources': { VAULT_RESOURCES: [] }, '@/lib/pinout-data': { BOARDS: {} } });
  const response = await load('app/api/content-translation/route.ts').POST(request('/api/content-translation', { entity: 'wip_projects', ids: [P], mode: 'read' }));
  assert.equal(response.status,401);
  assert.equal(db.calls.some(call=>call.table==='content_translations'), false);
  const foreign = harness({ wip_projects: { data: [] } }, { id: B }, { '@/data/vault-resources': { VAULT_RESOURCES: [] }, '@/lib/pinout-data': { BOARDS: {} } });
  const denied = await foreign.load('app/api/content-translation/route.ts').POST(request('/api/content-translation', { entity: 'wip_projects', ids: [P], mode: 'read' }));
  assert.equal(denied.status,200);
  assert.deepEqual(await denied.json(),{translations:{}});
  assert.equal(foreign.db.calls.some(call=>call.table==='content_translations'),false);
});

async function setup(t) {
  const db = new PGlite(); t.after(() => db.close());
  await db.exec(`
    create role anon; create role authenticated; create role service_role bypassrls;
    create schema auth; create schema storage;
    grant usage on schema public,auth,storage to anon,authenticated,service_role;
    create table auth.users(id uuid primary key);
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.uid',true),'')::uuid $$;
    create function auth.jwt() returns jsonb language sql stable as $$ select jsonb_build_object('is_anonymous',coalesce(nullif(current_setting('request.anonymous',true),''),'false')::boolean) $$;
    create table storage.buckets(id text primary key,name text,public boolean,file_size_limit bigint,allowed_mime_types text[]);
    create table storage.objects(id uuid default gen_random_uuid(),bucket_id text,name text);
    alter table storage.objects enable row level security;
    grant all on storage.objects to anon,authenticated,service_role;
    create policy legacy_broad_storage on storage.objects for all to anon,authenticated using(true) with check(true);
    create table public.content_translations(entity_type text check(entity_type in ('projects')), entity_id text);
    insert into auth.users values('${A}'),('${B}');
  `);
  await db.exec(fs.readFileSync('supabase/migrations/20261006181442_wip_projects.sql', 'utf8'));
  await db.exec(`set role service_role;
    insert into wip_projects(id,user_id,title,description,category) values('${P}','${A}','Draft A','This is a synthetic project description.','ESP32'),('${Q}','${B}','Draft B','This is a synthetic project description.','IoT');
    insert into wip_updates(id,project_id,body) values('${U}','${P}','First synthetic update');
  `);
  return db;
}
async function as(db, role, id = '', anonymous = false) { await db.exec(`reset role;set request.uid='${id}';set request.anonymous='${anonymous}';set role ${role}`); }

test('WIP: private drafts, members-only sharing, owner-only server writes, anonymous denial', async t => {
  const db = await setup(t);
  await as(db, 'authenticated', B);
  assert.deepEqual((await db.query('select id from wip_projects')).rows.map(r => r.id), [Q]);
  assert.equal((await db.query('select * from wip_updates')).rows.length, 0);
  await assert.rejects(db.query(`update wip_projects set visibility='members' where id='${P}'`), /permission denied/);
  await assert.rejects(db.query(`insert into wip_projects(user_id,title,description,category) values('${B}','Bypass','Cannot bypass the server controls.','RF')`), /permission denied/);
  await as(db, 'service_role'); await db.query(`update wip_projects set visibility='members' where id='${P}'`);
  await as(db, 'authenticated', B);
  assert.equal((await db.query('select * from wip_projects')).rows.length, 2);
  assert.equal((await db.query('select * from wip_updates')).rows.length, 1);
  await as(db, 'authenticated', B, true);
  assert.equal((await db.query('select * from wip_projects')).rows.length, 0);
  assert.equal((await db.query('select * from wip_updates')).rows.length, 0);
  await as(db, 'anon'); await assert.rejects(db.query('select * from wip_projects'), /permission denied/);
  await as(db, 'service_role'); await db.query(`update wip_projects set visibility='draft' where id='${P}'`);
  await as(db, 'authenticated', B);
  assert.equal((await db.query('select * from wip_updates')).rows.length, 0);
  await as(db, 'authenticated', A);
  assert.equal((await db.query('select * from wip_updates')).rows.length, 1);
});

test('WIP: photo parent binding, quotas, draft protection, private bucket, deletion cascades', async t => {
  const db = await setup(t);
  for (let i = 0; i < 6; i++) await db.query(`with photo as (select gen_random_uuid() as id) insert into wip_photos(id,project_id,path) select id,$1::uuid,$2::text||'/'||$1::uuid::text||'/'||id||'.png' from photo`, [P,A]);
  await assert.rejects(db.query(`with photo as (select gen_random_uuid() as id) insert into wip_photos(id,project_id,path) select id,$1::uuid,$2::text||'/'||$1::uuid::text||'/'||id||'.png' from photo`, [P,A]), /Photo limit/);
  await assert.rejects(db.query(`insert into wip_photos(project_id,path) values($1,'foreign/path.png')`, [Q]), /Invalid photo path/);
  await assert.rejects(db.query(`with photo as (select gen_random_uuid() as id) insert into wip_photos(id,project_id,update_id,path) select id,$1::uuid,$2::uuid,$3::text||'/'||$1::uuid::text||'/'||id||'.png' from photo`, [Q,U,B]), /foreign key/);
  await db.query(`with photo as (select gen_random_uuid() as id) insert into wip_photos(id,project_id,update_id,path) select id,$1::uuid,$2::uuid,$3::text||'/'||$1::uuid::text||'/'||id||'.png' from photo`, [P,U,A]);
  await db.query("insert into storage.objects(bucket_id,name) values('wip-photos','private.png'),('avatars','public.png')");
  await as(db,'authenticated',B);
  assert.equal((await db.query('select * from wip_photos')).rows.length,0);
  assert.deepEqual((await db.query('select name from storage.objects')).rows.map(r=>r.name),['public.png']);
  await assert.rejects(db.query("insert into storage.objects(bucket_id,name) values('wip-photos','bypass.png')"),/row-level security/);
  await as(db,'service_role'); await db.query(`update wip_projects set visibility='members' where id='${P}'`);
  await as(db,'authenticated',B); assert.equal((await db.query('select * from wip_photos')).rows.length,7);
  await as(db,'service_role'); await db.query(`delete from wip_updates where id='${U}'`);
  assert.equal((await db.query('select * from wip_photos')).rows.length,6);
  await db.query(`delete from wip_projects where id='${P}'`);
  assert.equal((await db.query('select * from wip_photos')).rows.length,0);
});
