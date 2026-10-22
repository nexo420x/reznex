const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const root = path.resolve(__dirname, '..');

function load(file, mocks = {}) {
  const filename = path.join(root, file);
  const instance = new Module(filename, module);
  instance.filename = filename;
  instance.paths = module.paths;
  instance.require = name => Object.hasOwn(mocks, name) ? mocks[name] : module.require(name);
  instance._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  }).outputText, filename);
  return instance.exports;
}

const { translate } = load('lib/i18n.ts');
function* sources(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* sources(file);
    else if (/\.tsx?$/.test(file)) yield file;
  }
}

test('literal UI translation keys have English entries across app and components', () => {
  const missing = [];
  for (const directory of ['app', 'components', 'src']) {
    for (const file of sources(path.join(root, directory))) {
      const source = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
      function visit(node) {
        if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === 't' && node.arguments.length >= 2) {
          const key = node.arguments[0];
          if ((ts.isStringLiteral(key) || ts.isNoSubstitutionTemplateLiteral(key)) && translate('en', key.text, '__MISSING__') === '__MISSING__') missing.push(`${path.relative(root, file)}: ${key.text}`);
        }
        ts.forEachChild(node, visit);
      }
      visit(source);
    }
  }
  assert.deepEqual(missing, []);
});

// Render the authenticated dashboard with synthetic data; never connect to Supabase.
function dashboard(locale, { projects = [], failed = false, loading = false, editing = false, message = null } = {}) {
  let state = 0;
  const values = [null, { full_name: 'Test Maker', skills: ['Radioamator'] }, projects, {}, loading, failed, '', editing, false, message, 'auto', 'neutru'];
  const fakeReact = { ...React, useState: () => [values[state++], () => {}], useEffect: () => {}, useMemo: fn => fn() };
  const motion = new Proxy({}, { get: (_, tag) => ({ children, initial, animate, variants, custom, whileInView, viewport, ...props }) => React.createElement(tag, props, children) });
  const Dashboard = load('components/PersonalHomeDashboard.tsx', {
    react: fakeReact,
    'next/link': ({ children, ...props }) => React.createElement('a', props, children),
    'framer-motion': { motion, MotionConfig: ({ children }) => children },
    '@/context/AuthContext': { useAuth: () => ({ user: { id: 'test-user' } }) },
    '@/context/FavoritesContext': { useFavorites: () => ({ favorites: [], loading: false }) },
    '@/context/LocaleContext': { useLocale: () => ({ locale }), useTranslations: () => (key, fallback) => translate(locale, key, fallback) },
    '@/lib/supabase': { supabase: new Proxy({}, { get: () => { throw new Error('Unexpected database access'); } }) },
    '@/lib/projects-shared': { categoryLabel: (_, category) => category },
    '@/components/HeroTraces': { default: () => null, __esModule: true },
    '@/lib/greeting': { resolveGreeting: () => 'Test', STORAGE_KEY_GREETING_STYLE: 'test-style', STORAGE_KEY_GENDER: 'test-gender' },
  }).default;
  return renderToStaticMarkup(React.createElement(Dashboard));
}

test('project card and interest editor render in English while preserving Romanian stored values', () => {
  const html = dashboard('en', { projects: [{ id: '1', slug: 'test', title: 'Test project', category: 'PCB', created_at: '2026-09-01' }], editing: true, message: { error: false } });
  for (const text of ['Pick up where you left off', 'Open project', 'RF antennas', 'Amateur radio', 'Your interests have been updated.']) assert(html.includes(text), text);
  for (const text of ['Continuă de unde ai rămas', 'Deschide proiectul', 'Antene RF', 'Radioamator', 'Interesele tale au fost actualizate.']) assert(!html.includes(text), text);
});

test('dashboard loading, empty and failure states are translated', () => {
  assert(dashboard('en', { loading: true }).includes(translate('en', 'home.dashboard.loading', '__MISSING__')));
  assert(dashboard('en').includes(translate('en', 'home.dashboard.noProjects', '__MISSING__')));
  assert(dashboard('en', { failed: true, editing: true, message: { error: true } }).includes(translate('en', 'home.dashboard.interestsSaveError', '__MISSING__')));
  assert(dashboard('ro', { projects: [{ id: '1', slug: 'test', title: 'Proiect', created_at: '2026-09-01' }] }).includes('Continuă de unde ai rămas'));
});
