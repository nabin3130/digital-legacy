const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const test = require('node:test');
const ts = require('typescript');
const { JSDOM } = require('jsdom');
const dom = new JSDOM('<html><body></body></html>', { url: 'http://localhost/' });
global.window = dom.window;
global.self = dom.window;
global.document = dom.window.document;
global.HTMLElement = dom.window.HTMLElement;
dom.window.HTMLElement.prototype.scrollIntoView = function () {};
global.PopStateEvent = dom.window.PopStateEvent;
global.localStorage = dom.window.localStorage;
Object.defineProperty(global, 'navigator', { value: dom.window.navigator, configurable: true });
global.requestAnimationFrame = callback => setTimeout(callback, 0);
require.extensions['.css'] = module => { module.exports = new Proxy({}, { get: (_, name) => String(name) }); };
for (const extension of ['.ts', '.tsx']) require.extensions[extension] = (module, filename) => {
  module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true }, fileName: filename,
  }).outputText, filename);
};
const resolve = Module._resolveFilename;
Module._resolveFilename = function (name, ...args) {
  return resolve.call(this, name.startsWith('@/') ? path.join(__dirname, '..', name.slice(2)) : name, ...args);
};
const React = require('react');
const { act, createElement: h } = React;
const { createRoot } = require('react-dom/client');
const { selectedGuideRoute, CompanyGuidePresentation } = require('../components/CompanyGuideShell.tsx');
async function settle(callback = () => {}) {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  try { await act(callback); } finally { global.IS_REACT_ACT_ENVIRONMENT = false; }
}
async function mount(name, url, props = {}, presentation = null) {
  window.history.replaceState(null, '', url);
  const host = document.createElement('div'); document.body.append(host);
  const root = createRoot(host);
  const Component = require(`../components/${name}.tsx`).default;
  await settle(() => root.render(presentation ? h(CompanyGuidePresentation, presentation, h(Component, props)) : h(Component, props)));
  return { host, close: async () => { await settle(() => root.unmount()); host.remove(); } };
}
function menu(host) { return host.querySelector('nav'); }
function current(host) { return menu(host)?.querySelector('[aria-current="page"]'); }

test('route selection honors valid IDs, falls back on invalid/absent IDs, and tolerates an empty group', () => {
  const items = [{ id: 'download', title: 'Download' }, { id: 'delete', title: 'Delete' }];
  assert.equal(selectedGuideRoute(items, 'delete'), items[1]);
  assert.equal(selectedGuideRoute(items, null), items[0]);
  assert.equal(selectedGuideRoute(items, 'bad'), items[0]);
  assert.equal(selectedGuideRoute([], null), undefined);
});

for (const prefix of ['', 'English']) for (const company of ['Google', 'Apple', 'Naver']) {
  test(`${prefix}${company}: entry, query goal, grouped jumps, focus, hash and root restore`, async () => {
    const base = `/${prefix ? 'en/' : ''}company/${company.toLowerCase()}`;
    const { host, close } = await mount(`${prefix}${company}AccountFlow`, base);
    try {
      assert.equal(menu(host), null, 'entry shows direct help topics');
      const buttons = [...host.querySelectorAll('button')];
      await settle(() => buttons[0].click());
      assert.ok(menu(host));
      assert.equal(host.querySelector('details:has(nav)').open, false, 'other topics are collapsed by default');
      assert.ok(host.querySelector('[data-guide-detail]').compareDocumentPosition(menu(host)) & dom.window.Node.DOCUMENT_POSITION_FOLLOWING);
      assert.ok(current(host));
      assert.equal(host.querySelectorAll('[data-guide-detail] > article').length, 1);
      assert.equal(host.querySelector('select'), null);
      assert.equal(host.querySelector('[class*="officialHandoff"]'), null);
      assert.equal(host.querySelector('[class*="completionArea"]'), null);
      const groups = menu(host).querySelectorAll('ul');
      menu(host).closest('details').open = true;
      await settle(() => groups[0].querySelectorAll('button')[1].click());
      assert.equal(menu(host).closest('details').open, false);
      assert.equal(current(host), groups[0].querySelectorAll('button')[1]);
      menu(host).closest('details').open = true;
      await settle(() => groups[1].querySelector('button').click());
      assert.equal(current(host), groups[1].querySelector('button'));
      assert.equal(host.querySelectorAll('[data-guide-detail] > article').length, 1);
      await new Promise(resolve => setTimeout(resolve, 10));
      assert.equal(document.activeElement, host.querySelector('[data-guide-detail] h2'));
      // Simulate a fresh deep link, including home query goal.
      window.history.replaceState(null, '', `${base}?audience=mine&goal=download`);
      await settle(() => window.dispatchEvent(new PopStateEvent('popstate')));
      assert.match(current(host).textContent, /download|Save my data|내 데이터를|보관/i);
      window.history.replaceState(null, '', `${base}#account=deceased&route=${company === 'Google' ? 'close-deceased' : company === 'Apple' ? 'delete-account' : 'delete'}${company === 'Naver' ? '&knows-id=yes' : ''}`);
      await settle(() => window.dispatchEvent(new dom.window.HashChangeEvent('hashchange')));
      assert.match(current(host).textContent, /닫고|삭제|탈퇴|없애고|deletion|close|delete/i);
      assert.equal(host.querySelectorAll('[data-guide-detail] > article').length, 1);
      // Reset must remove home query context, and remain at entry after a refresh-style event.
      await settle(() => host.querySelector('section > button').click());
      assert.equal(window.location.search, '');
      await settle(() => window.dispatchEvent(new PopStateEvent('popstate')));
      assert.equal(menu(host), null);
    } finally { await close(); }
  });
}

for (const prefix of ['', 'English']) test(`${prefix}standard company: download query, all five companies and cross-audience routes`, async () => {
  const { companies } = require('../lib/data.ts');
  for (const slug of ['kakao', 'meta', 'instagram', 'samsung', 'x']) {
    const company = companies.find(company => company.slug === slug);
    assert.ok(company);
    const { getCompanySteps } = require('../lib/company-guidance.ts');
    const { xApplicationSteps } = require('../lib/x-guidance.ts');
    const allSteps = slug === 'x' ? xApplicationSteps : getCompanySteps(company);
    const steps = { preDeathSteps: allSteps.filter(step => step.journey === 'pre_death'), postDeathSteps: allSteps.filter(step => step.journey === 'post_death') };
    const { host, close } = await mount(`${prefix}CompanyAccountFlow`, `/${prefix ? 'en/' : ''}company/${slug}?audience=mine&goal=download`, { company, initialAudience: 'mine', preDeathSteps: steps.preDeathSteps, postDeathSteps: steps.postDeathSteps });
    try {
      assert.ok(current(host));
      assert.match(current(host).textContent, /다운로드|download|archive/i);
      assert.equal(host.querySelector('select'), null);
      window.history.replaceState(null, '', `/${prefix ? 'en/' : ''}company/${slug}?audience=mine&goal=delete`);
      await settle(() => window.dispatchEvent(new PopStateEvent('popstate')));
      assert.match(current(host).textContent, /삭제|비활성화|delete|deactivate/i);
      for (const item of menu(host).querySelectorAll('li button')) {
        await settle(() => item.click());
        assert.equal(current(host), item);
        assert.equal(host.querySelectorAll('[data-guide-detail] > article').length, 1);
      }
    } finally { await close(); }
  }
});

test('Naver keeps the selected parent topic while answering the ID question', async () => {
  const { host, close } = await mount('NaverAccountFlow', '/company/naver#account=deceased&route=npay');
  try {
    assert.match(current(host).textContent, /네이버페이/);
    assert.match(host.querySelector('[data-guide-detail] h2').textContent, /아이디/);
    await settle(() => host.querySelector('[data-guide-detail] button').click());
    assert.match(host.querySelector('[data-guide-detail] h2').textContent, /금액/);
    assert.match(window.location.hash, /route=npay/);
    assert.match(window.location.hash, /knows-id=yes/);
  } finally { await close(); }
});


test('December policy review: Korean and English Naver backup routes keep self export and family requests distinct', async () => {
  for (const prefix of ['', 'English']) {
    const base = `/${prefix ? 'en/' : ''}company/naver`;
    const mine = await mount(`${prefix}NaverAccountFlow`, `${base}?audience=mine&goal=download`, { initialAudience: 'mine' });
    try {
      assert.match(mine.host.querySelector('[data-guide-detail]').textContent, /7일|7 days/i);
      assert.ok(mine.host.querySelector('[data-guide-detail] a[href*="/24093?"]'));
    } finally { await mine.close(); }
    const deceased = await mount(`${prefix}NaverAccountFlow`, `${base}#account=deceased&route=backup&knows-id=yes`, { initialAudience: 'deceased' });
    try {
      assert.match(deceased.host.querySelector('[data-guide-detail]').textContent, /대신 신청할 수 없|cannot use the account holder/i);
      assert.ok(deceased.host.querySelector('[data-guide-detail] a[href*="/25616?"]'));
      assert.ok(deceased.host.querySelector('[data-guide-detail] a[href*="/17441?"]'));
    } finally { await deceased.close(); }
  }
});

test('December policy review: Apple deletion requires the applicant’s own account in both locales', async () => {
  for (const prefix of ['', 'English']) {
    const base = `/${prefix ? 'en/' : ''}company/apple`;
    const deletion = await mount(`${prefix}AppleAccountFlow`, `${base}#account=deceased&route=delete-account`, { initialAudience: 'deceased' });
    try {
      assert.match(deletion.host.querySelector('[data-guide-detail]').textContent, /요청자 본인의 애플 계정|Your own Apple Account/i);
    } finally { await deletion.close(); }
    const access = await mount(`${prefix}AppleAccountFlow`, `${base}#account=deceased&route=request-access`, { initialAudience: 'deceased' });
    try {
      assert.match(access.host.querySelector('[data-guide-detail]').textContent, /애플 계정이나 애플 기기가 없어도|does not need an Apple device or Apple ID/i);
    } finally { await access.close(); }
  }
});

test('December policy review: focused Meta, Instagram, Samsung and Kakao guidance uses the checked policy details', () => {
  const { companies } = require('../lib/data.ts');
  const { getCompanySteps } = require('../lib/company-guidance.ts');
  const { companyEnglish } = require('../lib/company-en.ts');
  const steps = slug => getCompanySteps(companies.find(company => company.slug === slug));
  assert.match(steps('meta').find(step => step.id === 5).notes, /기본 프로필만/);
  assert.match(steps('meta').find(step => step.id === 6).notes, /추가 프로필/);
  assert.match(steps('instagram').find(step => step.id === 4).url, /2936528529862624/);
  assert.match(steps('instagram').find(step => step.id === 4).notes, /다운로드|내려받을/);
  assert.match(steps('samsung').find(step => step.id === 6).notes, /24개월.*12개월/);
  assert.match(steps('kakao').find(step => step.id === 5).notes, /통장 사본/);
  assert.match(companyEnglish.meta.description, /main profile/);
  assert.match(companyEnglish.instagram.deceased.find(action => action.id === 'download').guidance, /permission in advance/);
  assert.match(companyEnglish.samsung.mine.find(action => action.id === 'inactivity-policy').guidance, /24 months.*12 months/);
  assert.match(companyEnglish.kakao.deceased.find(action => action.id === 'balance').guidance, /copy of a bankbook/);
});

test('focused Apple guidance keeps the overview on entry, moves source below and shows ordered steps', async () => {
  for (const prefix of ['', 'English']) {
    const base = `/${prefix ? 'en/' : ''}company/apple`;
    const presentation = {
      overview: h('div', {id:'full-overview'}, 'Full overview'),
      identity: h('div', {id:'company-identity'}, 'Apple'),
      source: h('footer', {id:'company-source'}, 'Source details'),
    };
    const { host, close } = await mount(`${prefix}AppleAccountFlow`, base, {}, presentation);
    try {
      assert.ok(host.querySelector('#full-overview'));
      assert.equal(host.querySelector('#company-identity'), null);
      await settle(() => host.querySelector('button').click());
      const article = host.querySelector('[data-guide-detail] > article');
      assert.ok(article);
      assert.equal(host.querySelector('#full-overview'), null);
      assert.ok(host.querySelector('#company-identity'));
      assert.ok(article.compareDocumentPosition(host.querySelector('#company-source')) & dom.window.Node.DOCUMENT_POSITION_FOLLOWING);
      assert.ok(article.querySelector('ol li'));
      const faq = article.querySelector('details');
      assert.ok(faq);
      assert.equal(faq.open,false);
      assert.ok(faq.querySelector('ul li'));
      assert.ok(article.querySelector('a[href*="102631"]'));
      assert.ok(article.querySelector('h3'));
      await settle(() => host.querySelector('section > button').click());
      assert.ok(host.querySelector('#full-overview'));
      assert.equal(host.querySelector('#company-source'),null);
    } finally { await close(); }
  }
});

test('guided entry shows the full company overview and both topic groups, and restores them after viewing instructions', async () => {
  const { companies } = require('../lib/data.ts');
  const { getCompanySteps } = require('../lib/company-guidance.ts');
  for(const english of [false,true]) for(const slug of ['apple','google','naver','kakao','microsoft']) for(const preferredAudience of ['mine','deceased']){
    const prefix=english?'English':'';
    const base=`/${english?'en/':''}company/${slug}`;
    const special=['apple','google','naver'].includes(slug);
    const component=special?`${prefix}${slug[0].toUpperCase()+slug.slice(1)}AccountFlow`:`${prefix}CompanyAccountFlow`;
    const company=companies.find(item=>item.slug===slug);
    const steps=getCompanySteps(company);
    const props=special?{}:{company,preDeathSteps:steps.filter(s=>s.journey==='pre_death'),postDeathSteps:steps.filter(s=>s.journey==='post_death')};
    const presentation={preferredAudience,overview:h('p',null,'overview'),identity:h('h1',null,slug),source:h('footer',null,'source')};
    const {host,close}=await mount(component,base+'?topics='+preferredAudience,props,presentation);
    try{
      assert.equal(host.querySelector('[data-guide-detail]'),null);
      assert.match(host.querySelector('[data-guide-topics-heading]').textContent,/어떤 도움이 필요하세요|What would you like help with/);
      assert.ok([...host.querySelectorAll('p')].some(p=>p.textContent==='overview'));
      assert.equal(host.querySelector('details'),null);
      const groups=[...host.querySelectorAll('section h3')];
      assert.equal(groups.length,2);
      assert.match(groups[0].textContent,/내 계정|Plan ahead/);
      assert.match(groups[1].textContent,/고인의 계정|deceased/);
      assert.equal(host.querySelector('a[href*="#audience="]').getAttribute('href'),(english?'/en':'/')+'#audience='+preferredAudience);
      const first=groups[preferredAudience==='mine'?0:1].parentElement.querySelector('ul li button');
      assert.ok(first);
      await settle(()=>first.click());
      assert.ok(host.querySelector('[data-guide-detail]'));
      assert.equal(new URLSearchParams(window.location.hash.slice(1)).get('account'),preferredAudience);
      await settle(()=>host.querySelector('section > button').click());
      assert.equal(host.querySelector('[data-guide-detail]'),null);
      assert.equal(new URLSearchParams(window.location.search).get('topics'),preferredAudience);
      assert.equal(host.querySelectorAll('section h3').length,2);
    }finally{await close();}
  }
});
