const test = require('node:test');
const assert = require('node:assert/strict');
const React = require('react');
const { loader } = require('./security-test-helpers.cjs');
const { buildRezaiPrompt } = loader()('lib/rezai-prompts.ts');

test('RezAI templates preserve requests in both locales and ordinary chat stays unchanged', () => {
  for (const locale of ['ro', 'en']) {
    assert.equal(buildRezaiPrompt('chat', 'ESP32 LED', locale), 'ESP32 LED');
    for (const mode of ['code', 'learn', 'write']) {
      const prompt = buildRezaiPrompt(mode, 'ESP32 LED', locale);
      assert.ok(prompt.endsWith('\n\nESP32 LED'));
      assert.ok(prompt.length > 100 && prompt.length < 1000);
    }
  }
});

function speechHarness({ supported = true, fail = false } = {}) {
  let instance, cleanup, text = '', listening = false;
  const state = [supported, false, 'ro-RO', ''];
  let index = 0;
  const recognitionRef = { current: null };
  class Recognition {
    start() { instance = this; if (fail) throw Error('service unavailable'); }
    stop() { this.onend?.(); }
    abort() { this.aborted = true; }
  }
  global.window = { isSecureContext: true, SpeechRecognition: Recognition };
  const load = loader({
    react: { ...React, useState: () => { const n = index++; return [state[n], next => { state[n] = next; }]; }, useRef: () => recognitionRef, useEffect: fn => { cleanup = fn(); } },
    '@/context/LocaleContext': { useLocale: () => ({ locale: 'ro' }), useTranslations: () => ((key, fallback) => fallback) },
  });
  const tree = load('components/ui/rezai-dictation.tsx').RezaiDictation({ value: 'Existing text', onChange: next => { text = next; }, onListeningChange: next => { listening = next; }, disabled: false });
  const button = React.Children.toArray(tree.props.children).find(child => child.type === 'button');
  return { button, state, get instance() { return instance; }, get text() { return text; }, get listening() { return listening; }, cleanup: () => { cleanup(); delete global.window; } };
}

test('Romanian dictation appends final results, ignores interim text and stops on unmount', () => {
  const h = speechHarness();
  try {
    h.button.props.onClick();
    assert.equal(h.instance.lang, 'ro-RO');
    assert.equal(h.listening, true);
    h.instance.onresult({ results: [{ isFinal: false, 0: { transcript: 'unfinished' } }] });
    assert.equal(h.text, '');
    h.instance.onresult({ results: [{ isFinal: true, 0: { transcript: 'Bună ziua' } }] });
    assert.equal(h.text, 'Existing text Bună ziua');
    h.cleanup();
    assert.equal(h.instance.aborted, true);
    assert.equal(h.instance.onresult, null);
    assert.equal(h.listening, false);
  } finally { delete global.window; }
});

test('Dictation permission, silence, language and service errors have recoverable states', () => {
  for (const [error, key] of [['not-allowed', 'permission'], ['no-speech', 'silent'], ['language-not-supported', 'language'], ['network', 'failed']]) {
    const h = speechHarness();
    try { h.button.props.onClick(); h.instance.onerror({ error }); assert.equal(h.state[3], key); h.instance.onend(); assert.equal(h.listening, false); }
    finally { h.cleanup(); }
  }
});

test('Dictation start failure releases the composer; unsupported browser has no microphone action', () => {
  const h = speechHarness({ fail: true });
  try { h.button.props.onClick(); assert.equal(h.listening, false); assert.equal(h.state[3], 'failed'); }
  finally { h.cleanup(); }
  const unsupported = speechHarness({ supported: false });
  try { assert.equal(unsupported.button, undefined); }
  finally { unsupported.cleanup(); }
});
