/** Select only the public reader files. Never mirror a project directory. */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { copyFileSync, constants, existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, realpathSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { query, readEdition } from './issue.mjs';

const root=realpathSync(fileURLToPath(new URL('../',import.meta.url)));
export const files = {
  ".nojekyll": null,
  "app.js": null,
  "charts.js": null,
  "core.js": null,
  "data/cockpit-view.json": "def69c0d21ed45c977197d80a38328eb0cea6230c43329b7a2e3b8d552247313",
  "data/manifest.json": "ffbeae1485e3856920e7d9171489e6c2159e3ea87d4dcc6bc4f377315d9e9e78",
  "data/qa-presets.json": "53350e066c27330d8cf76dcb15c2072e122b45cecc1f9e9b2958def686ce889b",
  "fonts/daily-song.woff": "adc131de28b724141ce07b3fc5f328bc47c5f074a71e9f956f9e52671e0a3050",
  "fonts/notoserifsc-OFL.txt": "5e0da210fb04058a8c0087985d2d456b931c2579811a49655721d3cf0c36b6d6",
  "fonts/tinos-OFL.txt": "cb3382d4643e8b02c12e322c220a3c76a5020d667e4fd4e7c75e744cca6caa6b",
  "fonts/tinos-bold.woff": "4cdae34720e94a54676318cab1dd032390ece8586af5a5d32594bf1f9ff0926e",
  "fonts/tinos-regular.woff": "184c452d10f25c3f1762c534ca136bbfb32dd31b76de19d873afde3f0d8f3e3c",
  "index.html": null,
  "live.js": null,
  "reports/audit/index.html": null,
  "reports/innovation/index.html": null,
  "reports/manufacturing/index.html": null,
  "reports/trade/index.html": null,
  "site.css": null,
  "type.css": null
};
export function verify() {
  for (const [name,digest] of Object.entries(files)) {
    const path = join(root,name);
    assert.equal(realpathSync(path),path);
    assert.ok(lstatSync(path).isFile());
    if (digest) assert.equal(createHash('sha256').update(readFileSync(path)).digest('hex'),digest,name);
  }
  const book=readEdition();
  const manifest=JSON.parse(readFileSync(join(root,'data/manifest.json')));
  assert.equal(manifest.revision,'def69c0d21ed');
  assert.equal(manifest.static_only,true);
  assert.equal(manifest.snapshot.date,book.publication.snapshot_date);
  assert.deepEqual(book.qa_presets,JSON.parse(readFileSync(join(root,'data/qa-presets.json'))));
  for(const [key,obj] of [['',book],...book.studies.map(study=>[study.id,study])]){
    assert.ok(['','manufacturing','innovation','trade','audit'].includes(key));
    const file=key?'reports/'+key+'/index.html':'index.html';
    const html=readFileSync(join(root,file),'utf8');
    assert.ok(html.includes('data-static-edition="'+manifest.revision+'"'));
    const bundles=[...html.matchAll(/<script id="threshold-bundle" type="application\/json">([\s\S]*?)<\/script>/g)];
    assert.equal(bundles.length,1);
    assert.deepEqual(JSON.parse(bundles[0][1]),obj,file);
  }
  assert.equal(Object.keys(files).length,20);
  return book;
}

export function guideData(book) {
  const ask=(op,...args)=>query(book,[op,...args]);
  return {
    date:book.publication.snapshot_date,
    pairs:['wenzhou','cities','jinhua','jiaxing'].map(key=>ask('compare',key)),
    coverage:ask('coverage'),
    regions:book.city_profiles.map(x=>ask('city',x.region)),
    cards:book.qa_presets.map(x=>({
      ...ask('ask',x.id),keywords:x.keywords,aliases:x.question_aliases || [],sources:x.sources
    }))
  };
}

export function build(destination) {
  verify();
  if (!destination) throw new Error('Provide a new destination under an existing local directory.');
  const dest=resolve(destination);
  const base=dirname(dest);
  assert.equal(realpathSync(base),base,'Use an ordinary parent directory');
  assert.ok(!existsSync(dest),'Choose a fresh directory');
  mkdirSync(dest);
  for(const name of Object.keys(files)){
    const target=join(dest,name);
    mkdirSync(dirname(target),{recursive:true});
    copyFileSync(join(root,name),target,constants.COPYFILE_EXCL);
  }
}

export function checkPages(folder) {
  const expected = [
    ...Object.keys(files), 'LICENSE','agent.json','llms.txt','llms-full.txt',
    'guide/index.html','guide/app.js','guide/styles.css','guide/entries.js','guide/course.js'
  ].sort();
  const dir=realpathSync(folder);
  assert.notEqual(dir,root);
  function inventory(d) {
    return readdirSync(d,{withFileTypes:true}).flatMap(ent=>{
      const path=join(d,ent.name);
      if(d===dir&&ent.name==='.git')return [];
      if(ent.isSymbolicLink())throw new Error('Unexpected linked entry');
      assert.equal(realpathSync(path),path);
      if(ent.isDirectory())return inventory(path);
      assert.ok(ent.isFile());
      return [relative(dir,path).split(sep).join('/')];
    });
  }
  assert.deepEqual(inventory(dir).sort(),expected);
  for(const name of expected.filter(x=>!x.startsWith('guide/'))){
    assert.ok(readFileSync(join(root,name)).equals(readFileSync(join(dir,name))),name);
  }
  const payload=(name,prefix)=>{
    const content=readFileSync(join(dir,'guide',name+'.js'),'utf8');
    const parts=content.split(prefix);
    assert.equal(parts.length,2);
    return JSON.parse(parts[1].trim().replace(/;$/,''));
  };
  assert.deepEqual(payload('course','window.PRODUCT_DATA = '),guideData(verify()));
  assert.deepEqual(payload('entries','window.ENTRIES = '),JSON.parse(readFileSync(join(root,'agent.json'))).tasks);
  console.log('Verified public set, guide data and task links:',expected.length);
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href===import.meta.url) {
  const [mode,folder,extra]=process.argv.slice(2);
  if(mode==='build'&&folder&&!extra) build(folder);
  else if(mode==='check-pages'&&folder&&!extra) checkPages(folder);
  else if(mode==='guide'&&!folder) process.stdout.write(JSON.stringify(guideData(verify()))+'\n');
  else if(mode==='check'&&!folder){verify();console.log('Verified the 20 reader files, 5 embedded views and the question set.');}
  else {console.error('Use check, guide, build NEW_DIRECTORY or check-pages DIRECTORY');process.exitCode=2;}
}
