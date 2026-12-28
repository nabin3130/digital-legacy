const assert = require('node:assert/strict');
const fs = require('node:fs');
const test = require('node:test');
const ts = require('typescript');
require.extensions['.ts'] = (module, filename) => {
  const output = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 }, fileName: filename,
  });
  module._compile(output.outputText, filename);
};
const { getServices, filterServices, getActiveCategories, DIRECTORY_BATCH_SIZE } = require('../lib/service-catalog.ts');

test('both languages share one catalog, routes, logos and existing support metadata', () => {
  const ko = getServices('ko'), en = getServices('en');
  assert.equal(ko.length, 8);
  assert.equal(new Set(ko.map(s => s.slug)).size, ko.length);
  assert.deepEqual(ko.map(s => [s.slug,s.logo,s.support]), en.map(s => [s.slug,s.logo,s.support]));
  assert.equal(ko.find(s => s.slug === 'samsung').support.delete, '확인 필요');
});
test('search supports either language, Hangul initials and app aliases', () => {
  for (const locale of ['ko','en']) {
    const entries = getServices(locale);
    for (const [query,slug] of [['카카오톡','kakao'],['ㄴㅇㅂ','naver'],['MYBOX','naver'],['iCloud','apple'],['아이폰','apple'],['구글 포토','google']]) {
      assert.deepEqual(filterServices(entries,query).map(s => s.slug), [slug]);
    }
    assert.equal(filterServices(entries,'당근').length,0);
    assert.equal(filterServices(entries,'').length,entries.length);
  }
});
test('categories combine with search, and unpopulated categories stay hidden', () => {
  const entries = getServices('ko');
  assert.deepEqual(getActiveCategories().map(c=>c.id), ['portal','messenger','social','cloud','devices']);
  assert.deepEqual(filterServices(entries,'','cloud').map(s=>s.slug),['naver','samsung','google','apple']);
  assert.deepEqual(filterServices(entries,'페이스북','social').map(s=>s.slug),['meta']);
  assert.equal(filterServices(entries,'페이스북','cloud').length,0);
  assert.equal(filterServices(entries,'','community').length,0);
});
test('catalog filters beyond first batch and does not duplicate multi-category entries', () => {
  const entries=Array.from({length:120},(_,i)=>({slug:String(i),keywords:['service '+i],categories:['cloud','devices']}));
  const results=filterServices(entries,'','cloud');
  assert.equal(results.length,120);
  assert.equal(results.slice(0,DIRECTORY_BATCH_SIZE).length,24);
  assert.equal(new Set(results.map(s=>s.slug)).size,120);
  assert.deepEqual(filterServices(entries,'service 119','cloud').map(s=>s.slug),['119']);
});
