const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const ts = require('typescript');
const { JSDOM } = require('jsdom');
const dom = new JSDOM('<!doctype html><html><body></body></html>');
global.window = dom.window;
global.document = dom.window.document;
Object.defineProperty(global, 'navigator', { value: dom.window.navigator, configurable: true });
global.IS_REACT_ACT_ENVIRONMENT = true;
require.extensions['.css'] = module => { module.exports = new Proxy({}, { get: (_, name) => String(name) }); };
for (const ext of ['.ts', '.tsx']) require.extensions[ext] = (module, filename) => {
  const output = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
    fileName: filename,
  });
  module._compile(output.outputText, filename);
};
const React = require('react');
const { act, createElement: h } = React;
const { createRoot } = require('react-dom/client');
const Table = require('../components/PolicyUpdatesTable.tsx').default;
const { policyUpdates } = require('../lib/policy-updates.ts');

for (const locale of ['ko','en']) test(locale + ': policy history starts collapsed, toggles rows and preserves the original content', async () => {
  const host = document.createElement('div');
  document.body.appendChild(host);
  const root = createRoot(host);
  try {
    await act(() => root.render(h(Table, {updates: [...policyUpdates].reverse(), locale})));
    const buttons = [...host.querySelectorAll('button')];
    assert.equal(buttons.length, policyUpdates.length);
    assert.ok(buttons.every(b => b.getAttribute('aria-expanded') === 'false'));
    assert.ok([...host.querySelectorAll('tr[id]')].every(r => r.hidden));
    const dates = [...host.querySelectorAll('time')].map(t => t.dateTime);
    assert.deepEqual(dates, [...dates].sort().reverse());
    await act(() => buttons[0].click());
    assert.equal(buttons[0].getAttribute('aria-expanded'), 'true');
    const detail = document.getElementById(buttons[0].getAttribute('aria-controls'));
    assert.equal(detail.hidden, false);
    assert.equal(detail.textContent, policyUpdates[0].summary[locale]);
    await act(() => buttons[1].closest('tr').querySelector('td').click());
    assert.equal(detail.hidden, true);
    assert.equal(buttons[1].getAttribute('aria-expanded'), 'true');
    await act(() => buttons[1].click());
    assert.ok(buttons.every(b => b.getAttribute('aria-expanded') === 'false'));
  } finally { await act(() => root.unmount()); host.remove(); }
});

test('home offers only the two primary entry choices; service-stage search remains', () => {
  for (const path of ['app/page.tsx','app/en/page.tsx']) {
    const source = fs.readFileSync(path,'utf8');
    assert.doesNotMatch(source, /homeDirectorySearch|quick-company|styles\.entryHeading|styles\.unsureLink/);
    assert.match(source, /styles\.entryPaths/);
    assert.match(source, /serviceSearch\.inputProps/);
    assert.match(source, /HomeWizardStage/);
  }
});
