const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const Module = require('node:module');
const ts = require('typescript');

async function render(auth) {
  const file = require('node:path').resolve('app/auth/mfa/page.tsx');
  const compiled = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  const instance = new Module(file, module);
  instance.require = name => {
    if (name === '@/lib/admin-auth') return { verifyAdminServer: async () => auth };
    if (name === './AccessDenied') return { default: 'denied' };
    if (name === './AdminMfaForm') return { default: 'form' };
    return require(name);
  };
  instance._compile(compiled, file);
  return instance.exports.default();
}

test('MFA page rejects anonymous, regular users and failed authorization before rendering form', async () => {
  for (const auth of [
    { user: null, profile: null, isAdmin: false, error: 'UNAUTHORIZED' },
    { user: { id: 'regular' }, profile: { role: 'user' }, isAdmin: false, error: 'UNAUTHORIZED' },
    { user: { id: 'regular' }, profile: { role: 'user' }, isAdmin: false, error: 'MFA_REQUIRED' },
    { user: { id: 'owner' }, profile: { role: 'admin' }, isAdmin: false, error: 'ADMIN_ACCESS_DENIED' },
  ]) assert.equal((await render(auth)).type, 'denied');
});

test('MFA page allows validated admin awaiting MFA and fully authorized admin', async () => {
  for (const isAdmin of [false, true]) {
    const result = await render({ user: { id: 'owner' }, profile: { role: 'admin' }, isAdmin, error: isAdmin ? null : 'MFA_REQUIRED' });
    assert.equal(result.type, 'form');
    assert.equal(result.props.userId, 'owner');
  }
});
