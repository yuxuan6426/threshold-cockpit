import assert from 'node:assert/strict';
import test from 'node:test';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { query,readEdition } from '../tools/issue.mjs';
import { verify,guideData } from '../tools/edition.mjs';
const book=readEdition();
const ask=(...args)=>query(book,args);

test('the 20-file reader, question set and all embedded views refer to one edition',()=>{
  assert.deepEqual(verify(),book);
});
test('tracing a point keeps the note and both periods',()=>{
  const a=ask('compare','wenzhou');
  assert.equal(a.left.value,103);
  assert.equal(a.right.value,160.3);
  assert.equal(a.growth_pct,55.6);
  assert.equal(a.left.source,a.right.source+'/sub');
  assert.ok(a.comparable);
});
test('an incompatible period or a masked value does not produce a growth rate',()=>{
  for(const key of ['cities','jinhua','jiaxing']){
    const v=ask('compare',key);
    assert.equal(v.comparable,false);
    assert.ok(!('growth_pct' in v));
  }
  assert.equal(ask('compare','jiaxing').right.value,null);
});
test('a changed denominator or missing note requires checking the edition',()=>{
  const data=structuredClone(book);
  const point=data.studies[0].charts.mujun_comparison[0];
  for(const value of ['', '2018Q3 为 0']){
    point.sub=value;
    assert.throws(()=>query(data,['compare','wenzhou']),/2018/);
  }
});
test('the catalogue and inspected tables have different denominators',()=>{
  const {catalog:c,inspected:s}=ask('coverage');
  assert.deepEqual([c.rows,c.unique,c.repeated_rows,c.repeated_ids],[23897,23476,421,383]);
  assert.deepEqual([c.complete,c.open_with_rows,s.complete,s.tables],[457,19956,74,578]);
  assert.equal(s.clear+s.masked,s.usable);
  assert.equal(s.usable+s.empty+s.excluded,s.tables);
});
test('the province-level dataset and eleven cities reconcile',()=>{
  const a=book.audit_summary;
  const ids=ask('list').regions;
  assert.equal(new Set(ids).size,12);
  for(const [key,total] of Object.entries({total_codes:a.distinct_codes,open_valid_codes:a.open_valid_codes,
    complete_1_5_codes:a.complete_1_5_codes,enterprise_codes:a.enterprise_cluster_codes,
    inspected_tables:a.inspected_detail_tables,clean_tables:a.usable_empirical_details})){
    assert.equal(ids.reduce((n,id)=>n+ask('city',id)[key],0),total,key);
  }
});
test('list and search give the location first, ask retrieves exactly one source answer',()=>{
  const rows=ask('list').questions;
  assert.equal(new Set(rows.map(x=>x.id)).size,25);
  for(const [i,q]of rows.entries()){
    const found=ask('find',q.id);
    assert.equal(found.count,1);
    assert.ok(!('answer' in q)&&!('answer' in found.matches[0]));
    const one=ask('ask',q.id);
    assert.equal(one.source,'data/cockpit-view.json#/qa_presets/'+i);
    assert.equal(one.answer,book.qa_presets[i].answer);
    assert.match(q.report,/^reports\/(manufacturing|innovation|trade|audit)\/(#zhejiang-trade-risk)?$/);
  }
  assert.equal(ask('ask','q-topic-keqiao').chart,'fabric_price_bands');
  assert.equal(ask('ask','q-zhejiang-eu-trade-risk').chart,'');
});
test('full-width terms, alternative questions and misses',()=>{
  assert.deepEqual(ask('find','ＣＢＡＭ'),ask('find','cbam'));
  assert.equal(ask('find','ＣＢＡＭ').count,1);
  assert.equal(ask('find','not-a-local-card-179').count,0);
  assert.ok(ask('find','亩均').matches.some(x=>x.id==='q-mujun'));
});
test('the four articles retain sources and reading limits',()=>{
  for(const s of book.studies){
    const result=ask('study',s.id);
    assert.ok(result.boundary.length>15&&result.sources.length);
    assert.equal(result.report,'https://yuxuan6426.github.io/threshold-cockpit/reports/'+s.id+'/');
  }
  assert.equal(book.studies[3].charts.traps.length,5);
  assert.match(ask('study','audit').title,/五类/);
});
test('the robot counts cover five recorded years, with two gaps',()=>{
  const years=book.studies[0].charts.wenzhou_robots;
  assert.deepEqual(years.map(x=>Number(x.year)),[2018,2019,2022,2023,2024]);
  assert.equal(years.reduce((n,x)=>n+x.value,0),9840);
});
test('published chart slices have exact sample counts and units',()=>{
  const parks=ask('series','innovation','park_samples').values;
  assert.deepEqual([parks.length,...[/星/,/A档/,/星.*A档/].map(re=>parks.filter(p=>re.test(p.grade)).length)],[14,5,5,4]);
  const q=ask('series','trade','fabric_price_bands');
  assert.deepEqual([q.values.meter.n,q.values.meter.avg,q.values.kg.n,q.values.kg.avg],[21,20.44,9,25.6]);
  assert.deepEqual(ask('series','manufacturing','wenzhou_robots').values,book.studies[0].charts.wenzhou_robots);
  assert.throws(()=>ask('series','manufacturing','park_samples'));
  assert.throws(()=>ask('series','manufacturing','toString'));
  assert.throws(()=>ask('series','trade','fabric_price_bands','extra'));
});
test('the reading guide and local commands return the same regions, cards and comparisons',()=>{
  const content=guideData(book);
  assert.equal(content.cards.length,25);
  assert.equal(content.regions.length,12);
  assert.equal(content.pairs.length,4);
  for(const r of content.regions)assert.deepEqual(r,ask('city',r.region));
  for(const c of content.cards)assert.equal(c.answer,ask('ask',c.id).answer);
  for(const m of content.pairs)assert.deepEqual(m,ask('compare',m.key));
});
test('incorrect CLI arguments return code 2 and no result',()=>{
  const exe=fileURLToPath(new URL('../tools/issue.mjs',import.meta.url));
  for(const args of [[],['find','  '],['find','x'.repeat(81)],['ask','q-no'],['ask'],['study','unknown'],['compare','2020'],['city','杭州'],['list','extra'],['coverage','x'],['raw']]){
    const test=spawnSync(process.execPath,[exe,...args],{encoding:'utf8'});
    assert.equal(test.status,2);
    assert.ok(test.stderr.length);
    assert.equal(test.stdout,'');
  }
});
