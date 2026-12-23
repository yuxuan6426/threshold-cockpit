"use strict";
const navText={zh:{switch:"EN",theme:"深色",light:"浅色"},en:{switch:"中文",theme:"Dark",light:"Light"}};
const c=window.COURSE, all=window.ENTRIES;
const $=id=>document.getElementById(id);
const loc=new URL(location.href);
let en=loc.searchParams.get("lang")==="en", dark=loc.searchParams.has("theme")?loc.searchParams.get("theme")==="dark":matchMedia("(prefers-color-scheme:dark)").matches;
const t=(zh,eng)=>en?eng:zh, pair=a=>a[Number(en)];
const msg=(id,text)=>$(id).textContent=text;
const add=(parent,tag,text,cls)=>{
 const el=document.createElement(tag);
 el.textContent=text;
 if(cls)el.className=cls;
 parent.appendChild(el);
 return el;
};
const toggle=(button,yes)=>button.setAttribute("aria-pressed",String(yes));
const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[\s·–—-]/gu,"");
let selected=all.find(x=>x.id===loc.searchParams.get("id"))||all.find(x=>x.id===c.first)||all[0],mode="question";
function sync(){
 loc.searchParams.set("lang",en?"en":"zh");
 loc.searchParams.set("theme",dark?"dark":"light");
 if(selected)loc.searchParams.set("id",selected.id);
 else loc.searchParams.delete("id");
 loc.hash=location.hash;
 if(location.protocol!=="file:")history.replaceState(null,"",loc);
}
function link(el,url,label){
 el.href=url;el.textContent=label;
}
function prompt(item,cmd){
 const intent=c.drill?(mode==="question"?
 t("只返回题面、题图路径、题号和题源。保留原条件，等我作答后再给提示或解答。","Return only the problem, figure paths, ID and source. Preserve the given conditions. Wait for my attempt before giving hints or solutions."):
 t("只解释选定的"+pair(c.views[mode])+"，标明题源及 answer.origin。","Explain only the requested view ("+pair(c.views[mode])+"). Cite the source and answer.origin.")):
 pair(item.request);
 return t("使用 "+c.repo+" 的本地副本。先读 AGENTS.md，保留已有改动。在仓库根目录运行 "+cmd+"。"+intent+"附上实测命令和出处。"+c.guard[0]+" 执行失败就报告原因。",
 "Use a local checkout of "+c.repo+". Read AGENTS.md and preserve existing changes. From the root run "+cmd+". "+intent+" Cite the command and sources. "+c.guard[1]+" Report any failure.");
}
function pick(){
 msg("confirmation","");
 const panel=$("selection"), methods=$("methods");
 panel.replaceChildren();methods.replaceChildren();
 const none=!selected;
 for(const id of ["copy","prompt-copy"])$(id).disabled=none;
 $("visit").hidden=none;
 if(none){
  add(panel,"b",t("没有找到匹配内容","No matching results"));
  msg("note",t("试试更短的关键词，或清除搜索框。","Shorten or clear the search term."));
  msg("example","—");msg("prompt","—");return;
 }
 const x=selected;
 add(panel,"span",x.id,"tag");
 add(panel,"b",t(x.title,x.en));
 add(panel,"p",c.drill?x.source.section+" · "+x.source.page:pair(x.evidence));
 if(c.drill){
  for(const view of ["question",...x.methods]){
   const b=add(methods,"button",pair(c.views[view]));
   toggle(b,view===mode);
   b.onclick=()=>{mode=view;pick();methods.querySelector('[aria-pressed="true"]').focus({preventScroll:true})};
  }
 }
 const cmd=c.drill?"node cli.mjs show "+x.id+(mode==="question"?"":" "+mode):x.command;
 const note=c.drill?(mode==="question"?t("先独立作答。此命令只取题面和出处。","Try it first. This command retrieves the prompt and source only."):t("这条命令包含所选解答。","This command includes the selected answer.")):pair(x.expected);
 msg("note",note);
 link($("visit"),c.drill?"../?q="+encodeURIComponent(x.id):x.url,c.drill?t("打开练习题 ↗","Open exercise ↗"):t("查看源文件 ↗","Inspect source ↗"));
 msg("example",cmd);msg("prompt",prompt(x,cmd));
}
function find(reset){
 const terms=$("lookup").value.trim().split(/\s+/u).map(norm).filter(Boolean);
 const matches=all.filter(x=>{
  const text=norm([x.id,x.title,x.en,...(x.tags||[]),x.chapter,x.source?.section,x.path].join("|"));
  return terms.every(k=>text.includes(k));
 });
 const exact=matches.find(x=>x.id.toLowerCase()===$("lookup").value.trim().toLowerCase());
 if(exact)selected=exact;
 else if(reset||!matches.includes(selected))selected=matches[0];
 if(reset)mode="question";
 msg("hits",matches.length+" / "+all.length);
 const block=$("items");
 block.replaceChildren();
 for(const x of matches){
  const b=add(block,"button","");
  add(b,"span",x.id,"tag");add(b,"span",t(x.title,x.en));
  toggle(b,x===selected);
  b.onclick=()=>{
   selected=x;mode="question";
   for(const other of block.children)toggle(other,other===b);
   pick();sync();
  };
 }
 const chosen=block.querySelector('[aria-pressed="true"]');
 if(chosen)block.scrollTop=Math.max(0,chosen.offsetTop-block.firstElementChild.offsetTop-50);
 pick();
}
const journal=window.PRODUCT_DATA;
const siteBase="https://yuxuan6426.github.io/threshold-cockpit/";
const format=n=>n.toLocaleString("en-US");
const query=loc.searchParams;
const caseText={
 wenzhou:[
  ["同城 · 同期","Same city and reporting period"],
  ["温州的 55.6% 是怎么算的？","Where does Wenzhou’s 55.6% come from?"],
  ["写浙江产业报告时，哪些数能放在一起比？用这份数字报核对两期工业统计，算出每亩增加值五年间的变化，连同出处一起引用。","Writing about industry in Zhejiang? Use this digital newspaper to check the reporting periods, measure the change in value added per mu of land and cite the figures together."],
  ["两期之间的增幅。缺少的年份无法用这两点补齐。","This is the change over the interval. The two points tell us nothing about the missing years."],
  ["温州 2018 年前三季度","Wenzhou · Jan–Sep 2018"],["温州 2023 年前三季度","Wenzhou · Jan–Sep 2023"],129],
 cities:[
  ["不同城市 · 不同期间","Two cities and different periods"],
  ["这两个数，能给城市排位吗？","Can these figures rank two cities?"],
  ["一份年报，一份前三季度报表。两地都用万元/亩，统计的年份、月份却不同。","Both cities use the same unit. One reports a full year, the other nine months of a different year."],
  ["需要同一年度、相同累计月份和相同统计对象。","Match the year, time span and population before ranking."],
  ["湖州 2018 年全年","Huzhou · Full year 2018"],["温州 2023 年前三季度","Wenzhou · Jan–Sep 2023"],150],
 jinhua:[
  ["同城 · 累计期不同","One city and overlapping periods"],
  ["多了三个月，就是同比吗？","Three more months. A year-on-year gain?"],
  ["金华两张报表都从一月开始。一张算到六月，另一张算到九月。这两项累计值无法给出第三季度的同比变化。","Both observations start in January. One stops in June, the other in September. They cover overlapping periods."],
  ["要算第三季度同比，需找同口径的两年第三季度单季值。","Look for Q3 alone in both years to calculate a year-on-year change."],
  ["金华 2024 年上半年","Jinhua · Jan–Jun 2024"],["金华 2024 年前三季度","Jinhua · Jan–Sep 2024"],156],
 jiaxing:[
  ["数值遮盖 · 保留缺失","Masked observation"],
  ["嘉兴这一栏，为什么空着？","Why leave Jiaxing blank?"],
  ["表名、季度和单位都在。读到具体数字时，中间却有星号。把空位留在图上，也就留下了下一步该核实的线索。","The table identifies the quarter and the unit, but asterisks obscure the value. The gap shows which record needs checking."],
  ["不能按零处理，也不能用邻市替代。请先核实完整数值。","A missing value cannot be replaced by zero or a nearby city."],
  ["温州 2023 年前三季度","Wenzhou · Jan–Sep 2023"],["嘉兴　原数值遮盖","Jiaxing · Masked"],1344]
};
let currentPair=journal.pairs.find(v=>v.key===query.get("example"))||journal.pairs[0];
let sample=query.get("group")==="sample";
let currentArea=journal.regions.find(x=>x.region===query.get("region"))||journal.regions.find(x=>x.region==="温州市");
const cityNames={"浙江省":"Provincial","杭州市":"Hangzhou","宁波市":"Ningbo","温州市":"Wenzhou","嘉兴市":"Jiaxing","湖州市":"Huzhou","绍兴市":"Shaoxing","金华市":"Jinhua","衢州市":"Quzhou","舟山市":"Zhoushan","台州市":"Taizhou","丽水市":"Lishui"};
function drawPair(){
 const ex=currentPair,info=caseText[ex.key],labels=info.slice(4,6);
 for(const btn of document.querySelectorAll("[data-case]"))toggle(btn,btn.dataset.case===ex.key);
 $("pair-prompt").dataset.prompt=ex.key==="jinhua"?"periods":ex.key==="jiaxing"?"masked":ex.key;
 msg("case-label",pair(info[0]));msg("case-title",pair(info[1]));msg("case-intro",pair(info[2]));
 const chart=$("pair-chart");chart.replaceChildren();
 const both=[ex.left,ex.right];
 const largest=Math.max(...both.map(v=>v.value||0));
 for(const [i,obs] of both.entries()){
   const row=add(chart,"div","","point");
   const legend=add(row,"div","","chart-label");
   add(legend,"span",pair(labels[i]));add(legend,"b",obs.value===null?t("缺失","Missing"):obs.value.toFixed(1));
   const ruler=add(row,"div","","ruler");
   if(obs.value===null)ruler.classList.add("gap");
   else add(ruler,"i","").style.width=(obs.value/largest*100)+"%";
 }
 msg("verdict",ex.comparable?"+"+ex.growth_pct+"%":ex.key==="jiaxing"?t("暂缺","Missing"):t("不可比","No direct comparison"));
 msg("rationale",pair(info[3]));
 const method=ex.comparable?"(160.3 − 103.0) ÷ 103.0 × 100 ≈ 55.6%":ex.key==="jiaxing"?t("原表里只读到 6**6、1**7 等带掩码的片段。","Only strings such as 6**6 and 1**7 can be read."):ex.key==="jinhua"?t("97.1 和 58.7 的差值也没有上年同期这个分母。","Subtracting the values cannot give the missing comparator from a year earlier."):t("湖州的数据覆盖 12 个月，温州的数据覆盖 9 个月。","The Huzhou record covers twelve months. Wenzhou covers nine.");
 msg("calculation",method);
 $("source-point").href="https://github.com/yuxuan6426/threshold-cockpit/blob/main/data/cockpit-view.json#L"+info[6];
 $("quote-case").onclick=()=>{
   const citation=[t("《阈值》创刊号 · 规上工业亩均增加值","The Threshold · Value added per mu, industrial firms above the designated size")+" · "+journal.date];
   for(const [i,x] of both.entries())citation.push(pair(labels[i])+"　"+(x.value===null?t("缺失","Missing"):x.value.toFixed(1)+t(" 万元/亩"," × 10,000 CNY/mu"))+"  "+x.source);
   citation.push(ex.comparable?method:pair(info[3]),ex.guide,ex.report,$("source-point").href);
   take(citation.join("\n"));
 };
}

function drawScope(){
 const {catalog:c,inspected:s}=journal.coverage;
 const top=sample?s.complete:c.complete,bottom=sample?s.tables:c.open_with_rows;
 for(const b of document.querySelectorAll("[data-group]"))toggle(b,(b.dataset.group==="sample")===sample);
 const title=sample?t("抽检表中已核验完整的比例","Complete among the inspected tables"):t("有效开放表里能一次取完的比例","Open tables that fit in one preview");
 const ratio=(top/bottom*100).toFixed(2)+"%";
 msg("measure-title",title);msg("measure-value",ratio);
 $("measure-bar").style.width=ratio;
 msg("measure-explain",sample?
 t("从企业和经济统计表中抽检了 578 张，74 张完整。不能用这个比例推算全库。","The sample covers 578 selected business and economic tables. Of these, 74 are complete. Do not extrapolate this share to the catalogue."):
 t("19,956 张有效开放表里，457 张的记录数不超过 5 行，一次预览就能读完。","Of 19,956 open tables with records, 457 contain no more than five rows and fit in one preview."));
 $("copy-base").onclick=()=>take([t("《阈值》目录快照","The Threshold · Snapshot")+" · "+journal.date,title,
   format(top)+" / "+format(bottom)+" ≈ "+ratio,$("measure-explain").textContent,journal.coverage.source,siteBase+"data/cockpit-view.json",journal.coverage.report].join("\n"));
 const row=$("breakdown");row.replaceChildren();
 for(const [n,zh,eng] of [[s.clear,"数值明文","Unmasked"],[s.masked,"数值遮盖","Masked"],[s.empty,"空表","Empty"],[s.excluded,"涉个人信息，排除","Excluded for privacy"]]){
   const part=add(row,"div","");add(part,"b",n);add(part,"span",t(zh,eng));
 }
}
function regionLabel(x){
 return t(x.region==="浙江省"?"省本级":x.region,cityNames[x.region]);
}
function drawPlaces(){
 const region=currentArea;
 const d=$("choose-region");d.replaceChildren();
 for(const x of journal.regions){
   const btn=add(d,"button",regionLabel(x));
   toggle(btn,x.region===region.region);btn.dataset.place=x.region;
   btn.onclick=()=>{
     currentArea=x;query.set("region",x.region);sync();drawPlaces();
     d.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
   };
 }
 msg("place",regionLabel(region));msg("issue-date",journal.date);
 const list=$("profile");list.replaceChildren();
 const lines=[["资源编码","Resource IDs",region.total_codes],["有效开放","Open tables",region.open_valid_codes],["其中企业主题","Business topics",region.enterprise_codes],
  ["可一次读完","Complete in one preview",region.complete_1_5_codes],["抽检表","Inspected tables",region.inspected_tables],["通过基本筛查","Passed basic screening",region.clean_tables]];
 for(const [zh,eng,n] of lines){add(list,"dt",t(zh,eng));add(list,"dd",format(n))}
 $("copy-place").onclick=()=>take([regionLabel(region)+" · "+journal.date,...lines.map(([zh,eng,n])=>t(zh,eng)+"　"+format(n)),region.source,siteBase+"data/cockpit-view.json",region.guide,region.report].join("\n"));
 const card=journal.cards.find(x=>x.id==="q-city-"+(region.region==="浙江省"?"zhejiang":cityNames[region.region].toLowerCase()));
 $("place-question").onclick=()=>chooseCard(card);
}
const englishNames={
 "q-mujun":"Industrial value added and tax per mu",
 "q-innovation-parks":"R&D and industrial park performance",
 "q-trade-asean-tender":"ASEAN exports and tender preparation",
 "q-audit-traps":"Five traps in public records",
 "q-topic-robots":"Industrial robots in Wenzhou",
 "q-topic-power-profit":"Industrial power and profits in Jiaxing",
 "q-topic-park-far":"Floor area and park grades",
 "q-topic-county-rd":"County R&D intensity",
 "q-topic-ningbo-trade":"Trade in six Ningbo districts",
 "q-topic-tender":"Tender and award dates",
 "q-topic-keqiao":"Keqiao fabric prices by metre and kilogram",
 "q-topic-governance":"Five checks for unreliable data",
 "q-zhejiang-eu-trade-risk":"The issue’s CBAM evidence note"
};
const englishCard=x=>x.id==="q-city-zhejiang"?"Province-level evidence":englishNames[x.id]||x.id[7].toUpperCase()+x.id.slice(8)+" · regional evidence";
const headingOf=x=>t(x.label,englishCard(x));
const cleanSearch=s=>s.normalize("NFKC").trim().toLowerCase();
let card=journal.cards.find(x=>x.id===query.get("topic"))||journal.cards.find(x=>x.id==="q-topic-keqiao");
let word="";
function chooseCard(v){
 word="";$("filter-questions").value="";query.set("topic",v.id);card=v;
 $("show-answer").open=false;$("show-sources").open=false;sync();renderDesk();
}

function renderDesk(){
 const seek=cleanSearch(word);
 const matches=journal.cards.filter(x=>[x.label,x.prompt,x.id,englishCard(x),...x.aliases,...x.keywords].some(v=>cleanSearch(v).includes(seek)));
 if(!matches.includes(card))card=matches[0];
 msg("question-n",matches.length+" / "+journal.cards.length);
 for(const b of document.querySelectorAll("[data-sample]"))toggle(b,b.dataset.sample===card?.id);
 const list=$("press-questions");list.replaceChildren();
 for(const x of matches){
   const btn=add(list,"button",headingOf(x));toggle(btn,x===card);btn.dataset.topic=x.id;
   btn.onclick=()=>{
     card=x;query.set("topic",x.id);sync();
     $("show-answer").open=false;$("show-sources").open=false;
     renderDesk();list.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
     if(matchMedia("(max-width:780px)").matches)$("clipping").scrollIntoView({block:"start"});
   };
 }
 $("question-none").hidden=!!card;
 $("clipping").hidden=!card;
 if(!card){
   msg("question-none",t("本期没有匹配的题目。请换一个城市名，或清空搜索看看各专题。","No matching questions. Try a different city or clear your search."));
   return;
 }
 const selectedButton=list.querySelector('[aria-pressed="true"]');
 list.scrollTop=Math.max(0,selectedButton.offsetTop-list.firstElementChild.offsetTop-40);
 const section=new URL(card.report).pathname.split("/").filter(Boolean).at(-1);
 msg("journal-section",pair(({manufacturing:["制造","Industry"],innovation:["创新","Innovation"],trade:["商贸","Trade"],audit:["审计","Audit"]})[section]));
 msg("card-id",card.id);
 msg("question-title",headingOf(card));
 msg("card-question",card.prompt);
 const material=$("materials");material.replaceChildren();
 for(const source of card.sources)add(material,"li",source);
 // Preserve literal mask characters such as 6**6 when displaying the original Chinese.
 const answer=$("answer-text");answer.replaceChildren();
 for(const part of card.answer.split(/(`[^`\n]+`|\*\*[^*\n]+\*\*)/gu)){
   if(part.startsWith("`")&&part.endsWith("`"))add(answer,"code",part.slice(1,-1));
   else if(part.startsWith("**")&&part.endsWith("**")&&part.length>4)add(answer,"strong",part.slice(2,-2));
   else answer.append(document.createTextNode(part));
 }
 $("open-card").href="../?layout=editorial&card="+encodeURIComponent(card.id)+"#ask-drawer";
 $("open-study").href="../"+card.report.slice(siteBase.length);
 const cmd="node tools/issue.mjs ask "+card.id;msg("fetch-command",cmd);
 $("copy-command").onclick=()=>take(cmd);
}
function product(){
 document.querySelector(".brand span").textContent=t("阈值 · 读数指南","The Threshold");
 for(const b of document.querySelectorAll("[data-case]"))b.onclick=()=>{
   currentPair=journal.pairs.find(x=>x.key===b.dataset.case);
   query.set("example",currentPair.key);sync();drawPair();
 };
 for(const b of document.querySelectorAll("[data-group]"))b.onclick=()=>{
   sample=b.dataset.group==="sample";query.set("group",b.dataset.group);sync();drawScope();
 };
 for(const b of document.querySelectorAll("[data-sample]"))b.onclick=()=>chooseCard(journal.cards.find(x=>x.id===b.dataset.sample));
 $("filter-questions").placeholder=t("试试 温州、研发、面料","Try Wenzhou, R&D or fabric");
 $("filter-questions").oninput=e=>{
   word=e.target.value;query.delete("topic");sync();
   $("show-answer").open=false;$("show-sources").open=false;renderDesk();
 };
 $("clear-filter").onclick=()=>{word="";$("filter-questions").value="";renderDesk();$("filter-questions").focus()};
 drawPair();drawScope();drawPlaces();renderDesk();
}

function render(){
 document.documentElement.lang=en?"en":"zh-CN";
 document.documentElement.dataset.theme=dark?"dark":"light";
 document.title=c.name+" · "+pair(c.title);
 const nav=navText[en?"en":"zh"];
 msg("language",nav.switch);msg("theme",dark?nav.light:nav.theme);
 toggle($("theme"),dark);
 msg("runtime",c.runtime);
 msg("heading",pair(c.heading)); msg("introSearch",pair(c.search));
 $("lookup").placeholder=pair(c.placeholder);
 msg("source-title",pair(c.sourceTitle));msg("source",pair(c.source));
 msg("limits",pair(c.limits));msg("rights",pair(c.rights));
 link($("docs"),c.docs[Number(en)],t("使用手册 ↗","User guide ↗"));
 link($("maintain"),c.maintain,t("维护说明 ↗","Maintenance ↗"));
 $("assets").replaceChildren();
 for(const [name,url] of c.assets)link(add($("assets"),"a",name),url,name);
 for(const el of document.querySelectorAll("[data-label]")){
   el.setAttribute("aria-label",pair(el.dataset.label.split("|")));
 }
 if(typeof product==="function")product();
 find(false);
 document.body.dataset.ready="true";
}
let notification;
async function take(text){
 try{
   await navigator.clipboard.writeText(text);
   msg("notice",t("已复制","Copied"));
   $("notice").hidden=false;
   clearTimeout(notification);
   notification=setTimeout(()=>$("notice").hidden=true,2400);
 }catch{
   const manual=add(document.body,"dialog","","manual");
   const field=add(manual,"textarea",text);
   field.value=text;
   const done=add(manual,"button",t("完成","Done"));
   done.onclick=()=>manual.close();
   manual.onclose=()=>manual.remove();
   manual.showModal();field.focus();field.select();
 }
}
function chooseTask(id,scroll=true){
 $("lookup").value=id;find(true);sync();
 if(scroll)$("find").scrollIntoView();
}
for(const button of document.querySelectorAll("[data-task]"))button.onclick=()=>chooseTask(button.dataset.task);
for(const button of document.querySelectorAll("[data-prompt]"))button.onclick=()=>{
 const x=all.find(a=>a.id===button.dataset.prompt);
 if(!x)return;
 const command=c.drill?"node cli.mjs show "+x.id:x.command;
 const prev=mode;mode="question";
 const text=prompt(x,command);mode=prev;
 take(text);
};
$("lookup").oninput=()=>{find(true);sync()};
$("copy").onclick=()=>take($("example").textContent);
$("prompt-copy").onclick=()=>take($("prompt").textContent);
$("language").onclick=()=>{en=!en;render();sync()};
$("theme").onclick=()=>{dark=!dark;render();sync()};
render();
