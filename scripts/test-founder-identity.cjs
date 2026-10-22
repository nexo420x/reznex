async function main() {
const { test } = await import('node:test');
const { default: assert } = await import('node:assert/strict');
const { default: fs } = await import('node:fs');
const { default: path } = await import('node:path');
const { default: Module } = await import('node:module');
const { default: ts } = await import('typescript');
const filename = path.resolve(__dirname, '../lib/founder-identity.ts');
const instance = new Module(filename, module);
instance._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText, filename);
const { founderProfileSchema, FOUNDER_ID, FOUNDER_IMAGE_URL, FOUNDER_IMAGE_SIZE, FOUNDER_PAGE_URL } = instance.exports;

for (const locale of ['ro', 'en']) {
  test(`founder identity is consistent and linked in ${locale}`, () => {
    const schema = JSON.parse(JSON.stringify(founderProfileSchema(locale)));
    assert.equal(schema['@context'], 'https://schema.org');
    const nodes = schema['@graph'];
    assert.equal(new Set(nodes.map(node => node['@id'])).size, nodes.length);
    const person = nodes.find(node => node['@type'] === 'Person');
    const profile = nodes.find(node => node['@type'] === 'ProfilePage');
    const photo = nodes.find(node => node['@type'] === 'ImageObject');
    const work = nodes.find(node => node['@type'] === 'CreativeWork');
    assert.equal(person['@id'], FOUNDER_ID);
    assert.equal(person.name, 'Petru Hârjabă');
    assert.equal(person.url, FOUNDER_PAGE_URL);
    assert.equal(person.image, FOUNDER_IMAGE_URL);
    assert.equal(person.mainEntityOfPage['@id'], profile['@id']);
    assert.equal(profile.mainEntity['@id'], FOUNDER_ID);
    assert.equal(profile.primaryImageOfPage['@id'], photo['@id']);
    assert.equal(photo.contentUrl, person.image);
    assert.equal(work.name, 'Tellnex');
    assert.equal(work.creator['@id'], FOUNDER_ID);
    assert.equal(person.sameAs, undefined, 'Do not restore unverified profile links');
  });
}

test('schema dimensions match the unchanged original PNG', () => {
  const photo = fs.readFileSync(path.resolve(__dirname, '../public/petru2.png'));
  assert.equal(photo.subarray(1, 4).toString(), 'PNG');
  assert.equal(photo.readUInt32BE(16), FOUNDER_IMAGE_SIZE.width);
  assert.equal(photo.readUInt32BE(20), FOUNDER_IMAGE_SIZE.height);
});
}

main().catch(error => { console.error(error); process.exitCode = 1; });
