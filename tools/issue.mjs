/** Offline reader for a published edition. No workspace configuration or model access. */
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const page = 'https://yuxuan6426.github.io/threshold-cockpit/';
const documentPath = 'data/cockpit-view.json';
export const readEdition = () => JSON.parse(readFileSync(new URL('../' + documentPath, import.meta.url), 'utf8'));
const norm = s => s.normalize('NFKC').trim().toLowerCase().replace(/\s+/gu, ' ');
const guide = (section, key) => page + 'guide/?' + section + '=' + encodeURIComponent(key) + '#' + ({ example:'compare', region:'map', topic:'desk' })[section];
const field = (data, list, key, value) => {
  const index = data[list].findIndex(v => v[key] === value);
  if (index < 0) throw new Error('Unknown ' + key + '. Use list to see available values.');
  return { item: data[list][index], pointer: documentPath + '#/' + list + '/' + index };
};
const cardHead = q => ({ id:q.id, label:q.short_label, prompt:q.prompt, chart:q.id === "q-topic-keqiao" ? "fabric_price_bands" : q.chart_ref, report:q.study_link });
function list(data) {
  return {
    date:data.publication.snapshot_date,
    studies:data.studies.map(s => ({ id:s.id, title:s.title.replace("四大实测陷阱","五类实测陷阱"), charts:Object.keys(s.charts) })),
    regions:data.city_profiles.map(c => c.region),
    questions:data.qa_presets.map(cardHead),
  };
}
export function sampleCounts(data) {
  const a = data.audit_summary;
  return {
    catalog:{ rows:a.catalog_rows, unique:a.distinct_codes, repeated_rows:a.catalog_rows-a.distinct_codes,
      repeated_ids:a.duplicate_codes, open_with_rows:a.open_valid_codes, complete:a.complete_1_5_codes },
    inspected:{ tables:a.inspected_detail_tables, complete:a.complete_verified_details, usable:a.usable_empirical_details,
      empty:a.empty_shell_details, excluded:a.pii_excluded_details, masked:a.masked_numeric_details, clear:a.unmasked_empirical_details },
    note:'全库与抽检的完整表分开计数。抽检表不能代表全库。',
    source:documentPath + '#/audit_summary', report:page+'reports/audit/',
  };
}
export function compare(data, key) {
  const { item, pointer } = field(data, 'studies', 'id', 'manufacturing');
  const rows = item.charts.mujun_comparison;
  const point = label => {
    const pos = rows.findIndex(row => row.label===label);
    if(pos < 0 || !Number.isFinite(rows[pos].value)) throw new Error('Missing data point: ' + label);
    const { value, sub } = rows[pos];
    return { label, value, sub, source: pointer + '/charts/mujun_comparison/' + pos };
  };
  const current = point('温州 2023Q3');
  const matched = /^2018Q3 为 (\d+(?:\.\d+)?)/u.exec(current.sub);
  if (!matched || Number(matched[1])<=0) throw new Error('Check 2018 Q3 in the published chart note.');
  const baseline = {label:'温州 2018Q3', value:Number(matched[1]), source:current.source+'/sub'};
  const result = { key, measure:'规上工业亩均增加值', unit:'万元/亩', report:page+'reports/manufacturing/', guide:guide('example',key) };
  switch (key) {
    case 'wenzhou': return { ...result, left:baseline, right:current, comparable:true,
      growth_pct:Number(((current.value / baseline.value - 1)*100).toFixed(1)),
      reason:'同城、同指标、同为前三季度累计。比较两个时点，不能补出缺失季度或归因于单一政策。' };
    case 'jinhua': return { ...result, left:point('金华 2024Q2'), right:point('金华 2024Q3'), comparable:false,
      reason:'半年和前三季度是两个累计区间。不能拿这两个值计算第三季度的同比增速。' };
    case 'cities': return { ...result, left:point('湖州 2018Q4'), right:current, comparable:false,
      reason:'年份、地区和累计月份都不同，不能据此给城市排位。' };
    case 'jiaxing': {
      const pos=data.clues.findIndex(x=>x.title.includes('嘉兴市规上工业亩均'));
      if(pos<0 || !item.boundary.includes('掩码')) throw new Error('Recheck exclusion notes.');
      return { ...result, left:current, right:{label:'嘉兴',value:null,source:documentPath+'#/clues/'+pos},
        comparable:false, reason:'公开切片含星号，保留缺失。补齐可核验的数字、统计期和单位后再比较。' };
    }
    default:throw new Error('Choose wenzhou, jinhua, cities or jiaxing.');
  }
}
export function query(data, args) {
  const [op, value, more] = args;
  const date=data.publication.snapshot_date;
  if(op==='series'){
    const {item,pointer}=field(data,'studies','id',value);
    if (args.length!==3 || !Object.hasOwn(item.charts,more)) throw new Error('Use series STUDY CHART. Check list for published keys.');
    return {date,study:item.id,chart:more,values:item.charts[more],source:pointer+'/charts/'+more,
      boundary:item.boundary,report:page+'reports/'+item.id+'/'};
  }
  if (more!==undefined || !op || (['list','coverage'].includes(op)?value!==undefined:!value)) {
    throw new Error('Use list, coverage, compare CASE, find TEXT, city NAME, study ID, series STUDY CHART or ask ID.');
  }
  switch (op) {
    case 'list': return list(data);
    case 'coverage':return {date,...sampleCounts(data)};
    case 'compare':return {date,...compare(data,value)};
    case 'study': {
      const {item,pointer}=field(data,'studies','id',value);
      return {date,id:item.id,title:item.title.replace("四大实测陷阱","五类实测陷阱"),question:item.decision_question,metrics:item.lead_metrics,
        boundary:item.boundary,sources:item.sources,charts:Object.keys(item.charts),
        source:pointer,report:page+'reports/'+item.id+'/'};
    }
    case 'find': {
      const term=norm(value);
      if(!term.length||term.length>80)throw new Error('Enter 1 to 80 characters.');
      const matches=data.qa_presets.filter(q=>[q.id,q.prompt,q.short_label,...(q.question_aliases || []),...q.keywords].some(v=>norm(v).includes(term))).map(cardHead);
      return {date,count:matches.length,matches};
    }
    case 'ask': {
      const {item,pointer}=field(data,'qa_presets','id',value);
      return {date,...cardHead(item),answer:item.answer,source:pointer,
        report:new URL(item.study_link,page).href,guide:guide('topic',item.id)};
    }
    case 'city': {
      const {item,pointer}=field(data,'city_profiles','region',value);
      const {region,headline,total_codes,open_valid_codes,enterprise_codes,complete_1_5_codes,inspected_tables,clean_tables}=item;
      return {date,region,headline,total_codes,open_valid_codes,enterprise_codes,complete_1_5_codes,inspected_tables,clean_tables,
        source:pointer,report:page+'reports/audit/',guide:guide('region',region)};
    }
    default: throw new Error('Unknown action. Start with list.');
  }
}
if(process.argv[1] && pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  try {
    process.stdout.write(JSON.stringify(query(readEdition(),process.argv.slice(2)),null,2)+'\n');
  } catch (e) {
    process.stderr.write(e.message+'\n');
    process.exitCode=2;
  }
}
