const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
// Load the same TypeScript source as the dashboard without pulling in Next.js.
const old = require.extensions[".ts"];
require.extensions[".ts"] = (mod, filename) => mod._compile(ts.transpileModule(fs.readFileSync(filename,"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,filename);
const { companies } = require("../lib/data.ts");
const { dashboardRows, dashboardCounts, dashboardKeys, dashboardOverview } = require("../lib/policy-dashboard.ts");
require.extensions[".ts"] = old;
const rows = dashboardRows(companies);
const row = slug => rows.find(r => r.company.slug === slug);
test("all published services enter each denominator",()=>{
  assert.equal(rows.length, companies.length);
  assert.equal(new Set(rows.map(r=>r.company.slug)).size,rows.length);
  for(const key of dashboardKeys) assert.equal(Object.values(dashboardCounts(rows,key)).reduce((a,b)=>a+b,0),rows.length);
});
test("public copies and designated access are conditional, not full login",()=>{
  for(const slug of ["naver","kakao","instagram"]) assert.equal(row(slug).values.records,"partial");
});
test("own backups are not inherited access",()=>{
  assert.equal(row("tiktok").values.ownBackup,"yes");
  assert.equal(row("tiktok").values.records,"unknown");
  assert.equal(row("snapchat").values.records,"unknown");
  assert.equal(row("x").values.records,"unknown");
  assert.equal(row("dcinside").values.records,"unknown");
  assert.equal(row("dcinside").confirmed,0);
  assert.equal(row("meta").confirmed,4);
  assert.equal(row("apple").values.memorial,"no");
});

test("homepage figures match the dashboard and update with additional published policies",()=>{
  const counts = dashboardOverview(companies);
  assert.deepEqual(counts, { total: rows.length, deceasedDeletion: dashboardCounts(rows,"deceasedDeletion").yes+dashboardCounts(rows,"deceasedDeletion").partial, memorial: dashboardCounts(rows,"memorial").yes+dashboardCounts(rows,"memorial").partial });
  const added = { ...companies[0], slug:"test-new", accountDeletion:"partial", memorialAccount:"unknown" };
  assert.deepEqual(dashboardOverview([...companies,added]), { total:counts.total+1, deceasedDeletion:counts.deceasedDeletion+1, memorial:counts.memorial });
});
