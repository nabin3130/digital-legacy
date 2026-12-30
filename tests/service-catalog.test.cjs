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
const { getServices, filterServices, getActiveCategories, getDirectoryServices, getDirectorySearchResults, sortDirectoryServices, DIRECTORY_BATCH_SIZE } = require('../lib/service-catalog.ts');

test('both languages share one catalog, routes, logos and existing support metadata', () => {
  const ko = getServices('ko'), en = getServices('en');
  assert.equal(ko.length, 13);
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
  assert.deepEqual(getActiveCategories().map(c=>c.id), ['portal','messenger','social','cloud','devices','community','content','other']);
  assert.deepEqual(filterServices(entries,'','cloud').map(s=>s.slug),['naver','samsung','google','apple','microsoft','notion']);
  assert.deepEqual(filterServices(entries,'페이스북','social').map(s=>s.slug),['meta']);
  assert.equal(filterServices(entries,'페이스북','cloud').length,0);
  assert.equal(filterServices(entries,'','community').length,1);
});
test('catalog filters beyond first batch and does not duplicate multi-category entries', () => {
  const entries=Array.from({length:120},(_,i)=>({slug:String(i),keywords:['service '+i],categories:['cloud','devices']}));
  const results=filterServices(entries,'','cloud');
  assert.equal(results.length,120);
  assert.equal(results.slice(0,DIRECTORY_BATCH_SIZE).length,24);
  assert.equal(new Set(results.map(s=>s.slug)).size,120);
  assert.deepEqual(filterServices(entries,'service 119','cloud').map(s=>s.slug),['119']);
});

test('KISO member registry remains separate from published policy guidance', () => {
  const { kisoMembers, KISO_MEMBER_SOURCE } = require('../lib/kiso-members.ts');
  assert.equal(kisoMembers.length,20);
  assert.equal(new Set(kisoMembers.map(s=>s.slug)).size,20);
  assert.equal(KISO_MEMBER_SOURCE,'https://www.kiso.or.kr/introduce/members');
  for(const locale of ['ko','en']){
    const all=getDirectoryServices(locale);
    assert.equal(all.length,30);
    assert.equal(all.filter(s=>s.availability==='published').length,13);
    assert.equal(all.filter(s=>s.availability==='research').length,17);
    assert.equal(new Set(all.map(s=>s.slug)).size,30);
    assert.ok(all.filter(s=>s.availability==='research').every(s=>s.website.startsWith('https://')&&!('support' in s)));
    for(const [query,slug] of [['당근','daangn'],['ㄷㄱ','daangn'],['SLR Club','slrclub'],['오늘의유머','todayhumor'],['daum','daum']]){
      assert.ok(filterServices(all,query).some(s=>s.slug===slug&&s.availability==='research'));
      assert.ok(!filterServices(getServices(locale),query).some(s=>s.slug===slug));
    }
    assert.ok(getActiveCategories(all).some(c=>c.id==='community'));
  }
  assert.deepEqual(getDirectoryServices('ko').map(s=>[s.slug,s.availability]),getDirectoryServices('en').map(s=>[s.slug,s.availability]));
});

test('facets are based on matching services and retain counts across category selection', () => {
  for (const locale of ['ko','en']) {
    const entries = getDirectoryServices(locale);
    const all = getDirectorySearchResults(entries, 'ㄴㅇㅂ');
    assert.equal(all.total, 2);
    assert.deepEqual(all.filtered.map(s=>s.slug), ['naver','naver-webtoon']);
    assert.deepEqual(all.categories.map(c=>[c.id,c.count]), [['portal',1],['cloud',1],['content',1]]);
    const content = getDirectorySearchResults(entries, 'ㄴㅇㅂ', 'content');
    assert.equal(content.activeCategory, 'content');
    assert.deepEqual(content.filtered.map(s=>s.slug), ['naver-webtoon']);
    assert.deepEqual(content.categories, all.categories);
    assert.equal(getDirectorySearchResults(entries, 'ㄴㅇㅂ', 'social').activeCategory, 'all');
    const empty = getDirectorySearchResults(entries,'no-such-service-123');
    assert.deepEqual([empty.total,empty.categories,empty.filtered],[0,[],[]]);
    const published = entries.filter(s=>s.availability==='published');
    assert.deepEqual(getDirectorySearchResults(published,'').categories.map(c=>c.id),['portal','messenger','social','cloud','devices','community','content','other']);
    assert.equal(getDirectorySearchResults(entries,'').total,30);
  }
});

test('directory sorts by localized name without modifying catalog or dropping entries', () => {
  for (const locale of ['ko','en']) {
    const entries=getDirectoryServices(locale);
    const original=entries.map(s=>s.slug);
    const sorted=sortDirectoryServices(entries,locale);
    const collator=new Intl.Collator(locale==='ko'?'ko-KR':'en',{sensitivity:'base',numeric:true});
    assert.equal(sorted.length,entries.length);
    assert.deepEqual(entries.map(s=>s.slug),original);
    assert.ok(sorted.every((s,i)=>i===0||collator.compare(sorted[i-1].name,s.name)<=0));
    assert.deepEqual([...sorted.map(s=>s.slug)].sort(),[...original].sort());
  }
});

test('facet counts use all 120 matches and count each service once per category', () => {
  const entries=Array.from({length:120},(_,i)=>({slug:String(i),keywords:['test'],categories:['cloud','cloud','devices']}));
  const result=getDirectorySearchResults(entries,'test','devices');
  assert.equal(result.total,120);
  assert.deepEqual(result.categories.map(c=>[c.id,c.count]),[['cloud',120],['devices',120]]);
  assert.equal(result.filtered.slice(0,DIRECTORY_BATCH_SIZE).length,24);
});


test('new services provide matched bilingual guides without overclaiming family access', () => {
  const { companies } = require('../lib/data.ts');
  const { getAddedSteps, addedEnglish } = require('../lib/new-company-content.ts');
  const { serviceSupport } = require('../lib/service-catalog.ts');
  const services = getServices('ko');
  for (const slug of ['microsoft','tiktok','snapchat','notion','dcinside']) {
    assert.ok(companies.some(c => c.slug === slug));
    assert.ok(services.some(s => s.slug === slug));
    assert.ok(getAddedSteps(slug).some(s => s.journey === 'pre_death'));
    assert.ok(getAddedSteps(slug).some(s => s.journey === 'post_death'));
    assert.ok(addedEnglish[slug].mine.length && addedEnglish[slug].deceased.length);
    assert.ok(getAddedSteps(slug).every(s => s.url.startsWith('https://')));
  }
  const snap = services.find(s=>s.slug==='snapchat');
  assert.equal(serviceSupport(snap,'download','mine'),'지원');
  assert.equal(serviceSupport(snap,'download','deceased'),'지원하지 않음');
  assert.equal(services.find(s=>s.slug==='tiktok').support.memorial,'확인 필요');
  assert.match(getAddedSteps('dcinside').find(s=>s.link_type==='request').required_documents,/가족관계증명서/);
  assert.deepEqual(filterServices(services,'ㅁㅇㅋㄹㅅㅍㅌ').map(s=>s.slug), ['microsoft']);
});
