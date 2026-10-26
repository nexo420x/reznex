const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');

function load(file) {
  const filename = path.resolve(__dirname, '..', file);
  const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  }).outputText;
  const instance = new Module(filename, module);
  instance.filename = filename;
  instance.paths = module.paths;
  instance.require = name => name.startsWith('@/') ? load(name.slice(2) + '.ts') : module.require(name);
  instance._compile(compiled, filename);
  return instance.exports;
}
const portfolio = load('lib/portfolio.ts');
const projects = [
  { id: 'a', title: 'Stație meteo', description: 'Am integrat senzorul prin I2C. Am implementat publicarea datelor prin MQTT.', languages: ['C++'], tools: ['ESP32', 'KiCad'] },
  { id: 'b', title: 'Control motor', description: 'Am implementat controlul PWM al motorului.', tools: ['esp32'], languages: null },
];

test('suggestions retain evidence, deduplicate technology names and never auto-confirm', () => {
  const skills = portfolio.suggestSkills(projects, tech => `Using ${tech}`);
  assert.deepEqual(skills.find(skill => skill.id === 'technology:esp32').projectIds, ['a', 'b']);
  assert.ok(skills.every(skill => !skill.confirmed));
  const activities = portfolio.suggestActivities(projects, key => key);
  assert.deepEqual(activities.find(skill => skill.id === 'activity:sensorIntegration').projectIds, ['a']);
  assert.deepEqual(activities.find(skill => skill.id === 'activity:motorControl').projectIds, ['b']);
  assert.ok(!activities.some(skill => skill.id === 'activity:pcbDesign'), 'KiCad tag alone must not imply a completed PCB');
});

test('technology mentions, negation and planned work do not become activity evidence', () => {
  for (const description of ['MQTT, I2C, PCB', 'Nu am integrat senzorul I2C.', 'I have not implemented MQTT data exchange.', 'We will implement MQTT data publishing.']) {
    assert.deepEqual(portfolio.suggestActivities([{ id: 'a', description }], key => key), []);
  }
});

test('only confirmed skills backed by selected accessible projects export', () => {
  const draft = portfolio.createPortfolioDraft(projects, 'Test');
  draft.selectedIds = ['b', 'a', 'deleted'];
  draft.skills = [
    { id: 'yes', text: 'Motor control', confirmed: true, projectIds: ['b', 'deleted'] },
    { id: 'pending', text: 'Pending', confirmed: false, projectIds: ['a'] },
    { id: 'blank', text: ' ', confirmed: true, projectIds: ['a'] },
    { id: 'missing', text: 'Deleted evidence', confirmed: true, projectIds: ['deleted'] },
  ];
  const clean = portfolio.reconcileDraft(draft, projects);
  assert.deepEqual(clean.selectedIds, ['b', 'a']);
  assert.deepEqual(portfolio.exportedSkills(clean).map(skill => [skill.id, skill.projectIds]), [['yes', ['b']]]);
  assert.deepEqual(portfolio.exportedSkills({ ...clean, showSkills: false }), []);
  assert.deepEqual(portfolio.exportedSkills({ ...clean, selectedIds: [] }), []);
});

test('saved drafts survive parsing and corrupted local storage is rejected', () => {
  const draft = portfolio.createPortfolioDraft(projects, 'Internship');
  assert.deepEqual(portfolio.readDrafts(JSON.stringify([draft])), [draft]);
  for (const raw of ['no json', '{}', '[null]', '[{"version":1}]', JSON.stringify([{ ...draft, skills: [null] }]), JSON.stringify([{ ...draft, notes: { a: null } }])]) assert.deepEqual(portfolio.readDrafts(raw), []);
});

test('RO and EN PDF rendering includes long project content without renderer errors', async () => {
  const React = require('react');
  const { pdf, Font } = require('@react-pdf/renderer');
  const PortfolioPDF = load('src/components/PortfolioPDF.tsx').default;
  Font.register({ family: 'Roboto', fonts: [
    { src: path.resolve('public/portfolio-roboto-regular.ttf'), fontWeight: 400 },
    { src: path.resolve('public/portfolio-roboto-bold.ttf'), fontWeight: 700 },
  ] });
  const outputDir = process.env.PORTFOLIO_TEST_OUTPUT;
  if (outputDir) fs.mkdirSync(outputDir, { recursive: true });
  for (const locale of ['ro', 'en']) {
    const draft = portfolio.createPortfolioDraft(projects, 'Test');
    draft.headline = 'Embedded · IoT';
    draft.summary = locale === 'ro' ? 'Proiectez și testez sisteme embedded, cu accent pe măsurători și integrare.' : 'I design and test embedded systems, with a focus on measurements and integration.';
    draft.skills = portfolio.suggestActivities(projects, key => load('lib/portfolio-messages.ts').portfolioMessages[key][locale === 'en' ? 1 : 0]).map(skill => ({ ...skill, confirmed: true }));
    draft.notes.a = { contribution: 'Integrarea senzorilor și testarea transmisiei de date.', outcome: 'Prototip funcțional.' };
    const doc = React.createElement(PortfolioPDF, {
      user: { id: '11111111-1111-4111-8111-111111111111', full_name: 'Alex Popescu' },
      projects: projects.map(project => ({ ...project, slug: project.id, description: project.description.repeat(20) })), draft, locale,
      assetBaseUrl: '', assets: { logo: 'data:image/png;base64,' + fs.readFileSync('public/logo-nobg.png').toString('base64'), signature: 'data:image/png;base64,' + fs.readFileSync('public/petru sign.png').toString('base64'), stamp: 'data:image/png;base64,' + fs.readFileSync('public/reznex stamp.png').toString('base64') },
      qrCodeUrl: await require('qrcode').toDataURL('https://reznex.ro/verify/11111111-1111-4111-8111-111111111111'),
    });
    const blob = await pdf(doc).toBlob();
    assert.ok(blob.size > 10000);
    const bytes = Buffer.from(await blob.arrayBuffer());
    assert.equal(bytes.subarray(0, 4).toString(), '%PDF');
    if (outputDir) fs.writeFileSync(path.join(outputDir, `portfolio-${locale}.pdf`), bytes);
  }
});
