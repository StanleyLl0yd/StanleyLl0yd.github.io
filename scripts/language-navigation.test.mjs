import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';

function runScript(path, preferred, fixed, stored = null) {
  const values = ['/en/apps/everon/', '/en/apps/everon/privacy/', '/en/#apps',
    '/en/research/morph-kem/?view=1#details', '//example.org/', '/en//example.org/'];
  const anchors = values.map(value => ({
    href: value,
    getAttribute(key) { return this[key]; },
    setAttribute(key, next) { this[key] = next; }
  }));
  const root = { lang: 'en', dataset: { fixedLang: fixed } };
  const handlers = {};
  const toggle = { setAttribute() {}, addEventListener(event, callback) { handlers[event] = callback; } };
  const window = {};
  window.top = window.self = window;
  const document = {
    documentElement: root,
    getElementById(id) { return id === 'lang-toggle' && !fixed ? toggle : null; },
    querySelector(selector) { return selector === '#lang-toggle' && !fixed ? toggle : null; },
    querySelectorAll(selector) { return selector === 'a[data-localized-link]' && !fixed ? anchors : []; }
  };
  runInNewContext(readFileSync(new URL('../' + path, import.meta.url), 'utf8'), {
    document, window, navigator: { language: preferred }, localStorage: {
      getItem(key) { return key === 'site-language' ? stored : null; }, setItem() {}
    }
  });
  return { root, anchors, handlers, values };
}

for (const path of ['script.js', 'tools/suno/i18n.js']) {
  test(path + ': Russian navigation and switch back to English', () => {
    const { root, anchors, handlers, values } = runScript(path, 'ru-RU');
    assert.equal(root.lang, 'ru');
    assert.deepEqual(anchors.map(a => a.href), values.map((value, i) => i < 4 ? value.replace('/en/', '/ru/') : value));
    handlers.click();
    assert.equal(root.lang, 'en');
    assert.deepEqual(anchors.map(a => a.href), values);
  });
  test(path + ': stored language and fixed locale', () => {
    const stored = runScript(path, 'en-US', undefined, 'ru');
    assert.equal(stored.root.lang, 'ru');
    assert.equal(stored.anchors[0].href, '/ru/apps/everon/');
    const fixed = runScript(path, 'ru-RU', 'en', 'ru');
    assert.equal(fixed.root.lang, 'en');
    assert.deepEqual(fixed.anchors.map(a => a.href), fixed.values);
    const invalid = runScript(path, 'en-US', undefined, 'invalid');
    assert.equal(invalid.root.lang, 'en');
    assert.deepEqual(invalid.anchors.map(a => a.href), invalid.values);
  });
}
