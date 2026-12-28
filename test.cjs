const assert=require('node:assert/strict'), vm=require('node:vm'),fs=require('node:fs')
const src=fs.readFileSync('public-grid.js','utf8')+'\n'+fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
let saved
const context={assert,console,Math,Date,Float64Array,Int8Array,Int32Array,navigator:{},window:{scrollTo(){}},localStorage:{setItem(k,v){saved=v},getItem(){return saved}},setTimeout(){},clearTimeout(){},sheet:{showModal(){},close(){}}}
for(let k of ['topbar','page','tabs','quote','toast','fromSite','toSite'])context[k]={}
vm.runInNewContext(src+`
assert(study().ok)
let p=assess(0);assert(p.bundle);assert.equal(p.cost,24);assert.equal(p.finish,18);assert.equal(p.share,6)
sign(0);assert.equal(s.apps[0].state,0)
let cash=s.cash;s.cash=0;assert(assess(0).bundle);s.cash=cash
s.apps[0].due=2;assert(!assess(0).bundle);s.apps[0].due=18
contract(0,true);contract(0,true);assert.equal(s.jobs.length,1);assert.equal(s.cash,162);assert.equal(unpaid(),20);assert.equal(s.apps[0].state,1)
next();assert.equal(s.books[0].capex,4);assert.equal(s.books[0].fees,6);for(let j=1;j<17;j++)next();assert.equal(s.apps[0].state,1);next();assert.equal(s.apps[0].connected,18);assert.equal(unpaid(),0)
assert.equal(s.sites[2].c,435);assert.equal(s.apps[0].state,2)
s=init()

assert.equal(study(s,s.apps[0]).over[2],70)
assert(study(s,s.apps[1]).ok)
function plan(k,i,b){fromSite.value=i;toSite.value=b;build(k,i,b);assert(!quote.innerHTML.includes('disabled'),quote.innerHTML);order()}
plan(0,2);assert.equal(s.cash,156);review(0);sign(0);assert.equal(s.apps[0].state,1)
for(let j=0;j<17;j++)next();assert.equal(s.apps[0].state,1);next();assert.equal(s.apps[0].state,2)
assert.equal(s.sites[2].c,435)
s=JSON.parse(localStorage.getItem(key));assert.equal(study().load[2],baseLoad(s,s.sites[2])+110);assert(study().load[2]<355)
for(let i=0;i<5;i++)go(i)
s=init();let prior=risk();plan(1,2,6);resolveLand(0,true);for(let i=0;i<42;i++)next();assert.equal(s.edges.length,1127);assert(risk()<prior)
plan(2,9,1);resolveLand(0,true);for(let i=0;i<72;i++)next();assert.equal(s.sites[9].d,120)
plan(3,9,1);for(let i=0;i<6;i++)next();assert.equal(s.sites[1].d,255);assert.equal(s.sites[9].n,0)
assert.equal(s.apps[0].state,4)
s=init();sign(2);assert.equal(study().gen[3],240)
for(let i=0;i<120;i++)next()
assert.equal(s.books.length,12);assert(Number.isFinite(s.cash));console.log('All scenarios passed')
s=init();assert.equal(s.sites.filter(v=>v.n).length,1412);assert.equal(s.edges.length,1126)
assert.equal(s.sites.filter(v=>v.kv===77&&v.n).length,803)
let fake={}, documentStub={getElementById(k){return fake[k]??={}}}
globalThis.document=documentStub
{
 go(0)
 assert.equal((controls().match(/<button/g)||[]).length,2)
 assert(page.innerHTML.includes('運営')&&page.innerHTML.includes('公表値を参照'))
 assert(!page.innerHTML.includes('豊岡・但馬'))
 setReading(true);assert(!controls().includes('openTajima'))
 pickSheet(10);assert(page.innerHTML.includes('豊岡・但馬　地域図10'))
 setReading(false);openToyooka();assert(sheet.innerHTML.includes('openTajima()'))
 sheet.close();go(0)
}
go(2);assert(fake.assetHits.innerHTML.includes('続きを表示'))
assetType=1;assetText='西播線';assetList();assert(fake.assetHits.innerHTML.includes('西播線'))
assetType=0;assetText=''
go(1);review(0);assert(sheet.innerHTML.includes('条件付き契約'))
go(4);assert(page.innerHTML.includes('月次決算'))
assert(!reading)
go(0);assert(fake.network.innerHTML.includes('data-act="2"'))
activity(2);assert(sheet.innerHTML.includes('播磨データセンター'))
contract(0,true);go(3);assert(page.innerHTML.includes('契約内容'))
s=expand(JSON.parse(localStorage.getItem(key)));assert.equal(s.jobs.length,1);assert.equal(s.apps[0].state,1)
for(let m=0;m<18;m++)next()
assert.equal(s.apps[0].state,2)
s=init();go(0);assert(page.innerHTML.includes('関西系統概略図'));assert(!page.innerHTML.includes('地理院地図'))
assert(belongs('CN',24));assert(belongs('BK',20))
function shown(){return +fake.caption.textContent.split(' ')[0]}
assert.equal(shown(),118)
for(let kv of [500,275,154,77]){voltage(kv);assert.equal(shown(),s.sites.filter(v=>(v.n||v.yard)&&v.kv===kv).length)}
for(let area of Object.keys(areas)){region(area);assert(zoom>=1);assert.equal(shown(),s.sites.filter(v=>(v.n||v.yard)&&v.area===area).length)
assert(mapNodes.every(i=>s.sites[i].area===area))
assert.deepEqual(mapLines,s.edges.flatMap((e,j)=>[e.a,e.b].every(i=>s.sites[i].area===area)?[j]:[]))
for(let m of fake.network.innerHTML.matchAll(/data-(node|edge|act)="([0-9]+)"/g))assert((m[1]==='edge'?mapLines:mapNodes).includes(+m[2]))
scaleAt(.1);assert(!fake.network.innerHTML.includes('data-zone='));assert.equal(shown(),mapNodes.length)
assert(!fake.network.innerHTML.includes('NaN'))}
region('');scaleAt(3);assert(zoom===3)
results('上牧');assert(fake.hits.innerHTML.includes('上牧'))
let low=s.sites.findIndex(v=>v.code==='北A')
locate(low);assert(fake.network.innerHTML.includes('木代'));site(low);assert(sheet.innerHTML.includes('77 / 22'))
plan(0,low);let oldCap=s.sites[low].c;for(let j=0;j<9;j++)next();assert.equal(s.sites[low].c,oldCap+30)
let old=seed();old.apps[1].state=2;old.jobs.push({kind:0,i:2,end:3});s=expand(old);assert.equal(s.apps[1].state,2);assert.equal(s.jobs[0].i,2);assert.equal(expand(s).edges.length,1126)
console.log('Map layers, zoom, lookup, migration and 77kV passed')

s=init()
assert(!s.edges.some(e=>disputed(e.id)))
for(let v of s.sites.filter(v=>v.n))assert(registry[v.code])
for(let e of s.edges)assert.equal((corrected.get(String(e.id))?.join("→")||registry[e.id][0][2]),displayCode(s.sites[e.a].code)+'→'+displayCode(s.sites[e.b].code))
assert.equal(registry['姫BQ'][0][7],0);assert.equal(registry['姫BQ'][0][6],9)
assert.equal(registry['姫BQ'][1][7],null);assert.equal(registry['北A'][0][5],-24)
assert.equal(registry['和BQ'][0][1],33)
assert.equal(sheetList.length,31)
for(let v of s.sites.filter(v=>v.n)){
 assert.equal(registry[v.code][0][0],v.name)
 assert(positions[v.code].every(Number.isFinite))
}
for(let e of s.edges)for(let i of [e.a,e.b]){
 let b=codes[s.sites[i].code]
 assert(b[2]===e.kv||b[4].some(r=>r[0]===e.kv))
}
assert.equal(report('神EF@33').includes('有馬支線'),false)
assert(report('神EF').includes('有馬支線'))
assert(report('和AV@33').includes('甲斐川高津尾線'))
assert(!report('和AV').includes('甲斐川高津尾線'))
assert(isLine('30-A')&&isLine('30-B')&&!isLine('AI-1'))
assert.equal(codes.CN[3],'滋');assert.equal(codes.CB[3],'神')
assert.equal(positions.BK,positions.H)
assert.equal(corrected.get('158').join(),'AA,L')
assert.equal(corrected.get('64').join(),'BE,G')
let priorSave=copy(s);delete priorSave.revision5;delete priorSave.revision6
priorSave.edges=priorSave.edges.filter(e=>!corrected.has(String(e.id)))
assert.equal(expand(expand(priorSave)).edges.length,1126)
assert.equal(new Set(priorSave.edges.map(e=>String(e.id))).size,1126)

setReading(true)
voltage(500);assert(fake.network.innerHTML.includes('data-junction'))
showJunction(0);assert(sheet.innerHTML.includes('南近江線'))
chooseNode(s.sites.findIndex(v=>v.code==='BA'));assert(sheet.innerHTML.includes('500 / 154'))
for(let i=1;i<=31;i++){pickSheet(i);assert(refKeys.some(k=>belongs(k,i)));assert(!fake.network.innerHTML.includes('NaN'))}
openTajima()
assert.equal(district,10)
assert.equal(positions['姫F1'],positions['姫F2'])
assert.equal((fake.network.innerHTML.match(/>豊岡( 姫F)?</g)||[]).length,1)
assert(fake.network.innerHTML.includes('data-ref="姫10"'))
assert(fake.network.innerHTML.includes('data-ref="姫12"'))
assert.notEqual(JSON.stringify(tajimaLines[10]),JSON.stringify(tajimaLines[12]))
for(let id in tajimaLines)assert(registry[tajimaId(id)])
for(let kv of [77,33,0]){voltage(kv);assert(!fake.network.innerHTML.includes('NaN'))}
showType=1;queryText='豊岡';listRefs()
assert(fake.refHits.innerHTML.includes('1件'));assert(!fake.refHits.innerHTML.includes('姫F1・姫F2'))
results('豊岡変電所');assert(fake.hits.innerHTML.includes('1件'))
openToyooka();assert(sheet.innerHTML.includes('新綾部側')&&sheet.innerHTML.includes('奥多々良木側'))
assert.equal(stationCards(study()).split('豊岡変電所').length,2)
assert(!stationCards(study()).includes('豊岡('))
assert(report('姫F1').includes('豊岡支線'))
console.log('Toyooka single station, two bank groups, '+Object.keys(tajimaLines).length+' route records passed')
pickSheet(12);assert(fake.refHits.innerHTML.includes('御着'));detailRef(refKeys.indexOf('姫BQ'));assert(sheet.innerHTML.includes('9 MW'))
setReading(false)
for(let path of upstream(s).paths)for(let j=1;j<path.length;j++)assert(s.edges.some(e=>[e.a,e.b].includes(path[j-1])&&[e.a,e.b].includes(path[j])))
let isolated=copy(s);isolated.edges=[];assert(upstream(isolated).parent.every(p=>p===-1))
console.log('31 sheets, public data, no proximity fallback passed')
// 合成した4段の試験系統。公表系統にこの経路の存在は仮定しない。
s=init()
let ids=[77,154,275,500].map(v=>s.sites.findIndex(x=>x.kv===v&&x.n))
s.edges=s.edges.filter(e=>!ids.includes(e.a)&&!ids.includes(e.b))
ids.slice(1).forEach((b,j)=>{for(let u of s.sites[b].units)u.low=s.sites[ids[j]].kv})
ids.slice(1).forEach((b,j)=>s.edges.push({a:ids[j],b,kv:s.sites[ids[j]].kv,c:3000,n:2}))
let parents=upstream(s).parent
let route=i=>{let path=[];while(i>=0){path.push(i);assert(path.length<=5);i=parents[i]}return path}
let path=s.sites.map((_,i)=>route(i)).find(a=>a.map(i=>s.sites[i].kv).join()==='77,154,275,500')
assert(path)
let probe={w:3,state:0,i:path[0]},base=study(),check=study(s,probe),reverse=study(s,{...probe,w:-4})
for(let i of path){assert.equal(check.load[i]-base.load[i],3);assert.equal(reverse.gen[i],4)}
let high=path.at(-1)
s.sites[high].c=base.load[high]+1
assert(!study(s,probe).ok)
change(s,{i:high,kind:0})
assert(study(s,probe).ok)
console.log('Four voltage levels, reverse injection and upstream capacity passed')
{
s=init();tab=4;dispatch=null
assert.equal(date(-1),'2026年12月')
for(let v of s.sites){assert.equal(v.units.length,v.n);assert.equal(v.units.reduce((t,u)=>t+u.mw,0),v.c)}
assert.notEqual(sample(s,4,false).net.join(),sample(s,4,true).net.join())
let oldGame=copy(s); oldGame.sites.forEach(v=>delete v.units);oldGame.cash=136;oldGame.jobs=[{kind:0,i:2,end:3,title:'旧工事',cost:24}]; s=expand(oldGame);assert.equal(unpaid(),0);for(let j=0;j<3;j++)next();assert.equal(s.sites[2].c,435);assert(s.books.every(b=>b.capex===0))
s=init();tab=4;revise(0,100);assert(!assess(0).bundle);revise(0,'reply');assert(s.apps[0].shrunk)
s=init();s.apps.push({...s.apps[0],name:'B',w:10});revise(0,'joint');assert(s.apps[0].joint&&s.apps[0].w===120);assert.equal(s.apps.at(-1).state,7)
s=init();let n=s.sites[2].n
specific(4,2,1);assert(draft.valid);order();for(let j=0;j<18;j++)next();assert.equal(s.sites[2].units[0].born,18)
let mw=s.edges[0].c;specific(6,s.edges[0].a,0);assert(draft.valid);order();for(let j=0;j<24;j++)next();assert(s.edges[0].c>mw)
s=init();s.sites[2].d=5;specific(5,2,1);assert(draft.valid);order();for(let j=0;j<6;j++)next();assert.equal(s.sites[2].n,n-1)
s=init();dispatch=null;loadMode=true;go(0);timeDialog();site(2);edge(0);customRequest(2)
for(let [id,val] of Object.entries({testSite:2,testType:12,testMW:12,testDue:24,testFee:7}))document.getElementById(id).value=String(val)
submitCase();assert.equal(s.apps.at(-1).w,-12)
console.log('Unit management, days, migration, joint applications, negotiations and simulator passed')
}
{
s=init();tab=4
let item=inventory().find(a=>!a.line&&a.i===2&&a.id===1)
let initialGrade=condition(item.x)
prevent(2,1,false);prevent(2,1,false)
assert.equal(s.cash,159);assert(condition(item.x)>initialGrade)
s.m+=36;assert(condition(item.x)<=initialGrade)
s=init()
failAsset(inventory().find(a=>!a.line&&a.i===2&&a.id===1))
assert.equal(s.fault.loss,76);assert.equal(reserveCapacity(2),142);assert.equal(s.cash,156)
render();s=expand(JSON.parse(localStorage.getItem(key)));assert.equal(incidentLoss(),76);reliabilityPanel()
assert(sheet.innerHTML.includes('停電見込'))
for(let j=0;j<3;j++)next()
assert.equal(s.fault,null);assert.equal(s.reliability.outageMonths,3)
assert.equal(s.reliability.cost,23);assert.equal(reserveCapacity(2),285)
assert.equal(s.books.reduce((n,b)=>n+b.repair,0),23)
s=init();failAsset(inventory().find(a=>a.line&&a.id===0))
assert(s.edges[0].failed);let before=s.cash;restore(true);restore(true)
assert.equal(s.cash,before-3);assert(!s.edges[0].failed);assert(!s.fault)
s=init();s.sites[2].d=5;failAsset(inventory().find(a=>!a.line&&a.i===2))
assert.equal(incidentLoss(),0)
next();assert.equal(s.reliability.outageMonths,0)
console.log('Region isolation, maintenance, outage persistence, compensation, normal and urgent restoration passed')
}
{
s=init();tab=4;zone=''
let major=s.apps.findIndex(a=>a.major)
assert(major>=0&&assess(major).bundle)
assert.equal(fiscal(),2026);assert.equal(fiscal(3),2027)
assert.equal(Object.keys(areas).length,8);assert(!areas.若&&!areas.外)
assert.equal(s.sites.filter(v=>v.n&&v.area==='京').length,217)
assert(!s.sites.some(v=>v.area==='外'&&v.n));assert(!refKeys.includes('AE'))
let plain=t=>t.replace(/<[^>]*>/g,' ')
for(let k of ['AM','奈A']){let i=s.sites.findIndex(v=>v.code===k);site(i);assert(!plain(sheet.innerHTML+report(k)+label(i)+refResult(k)).includes(k))}
let base=outlook(5,1,false).find(a=>a.i===4)
assert.equal(outlook(5,1,true).find(a=>a.i===4).d-base.d,320)
assert(outlook(10,3,false).find(a=>a.i===4).d>base.d)
planning(2027);matchForecast('新加古川変電所',2027);assert(fake.forecastHits.innerHTML.includes('新加古川'))
updateBudget(2026,20);assert(!assess(major).bundle);contract(major,true);assert(!s.jobs.length)
updateBudget(2026,24);contract(major,true);assert.equal(remaining(),0);assert.equal(s.jobs.length,1)
queueUnit(2,2027);assert.equal(remaining(2027),156);cancelUnit(0);assert.equal(remaining(2027),180)
queueUnit(2,2027);updateBudget(2027,10);assert.equal(ledger(2027).limit,180)
s=expand(JSON.parse(localStorage.getItem(key)))
assert.equal(s.business.queue.length,1)
for(let i=0;i<3;i++)next()
assert.equal(ledger(2026).months,3);assert.equal(ledger(2027).orders,24);assert.equal(s.business.queue.length,0)
assert.equal(remaining(2027),156)
for(let i=0;i<21;i++)next()
assert.equal(s.sites[2].c,435);assert.equal(s.apps[major].state,2)
assert.equal(s.apps.filter(a=>a.major).length,2);assert.equal(ledger(2027).months,12)
assert.equal(ledger(2028).added,320);assert(gradeYear(ledger(2027)).includes('点'))
s=init();queueUnit(2,2027);s.cash=-100
for(let i=0;i<3;i++)next()
assert(!s.business.queue.length);assert.equal(s.jobs.length,1);assert.equal(remaining(),156)
let old=copy(s);delete old.business;old.apps=old.apps.filter(a=>!a.major)
s=expand(old);assert.equal(ledger().orders,24);assert.equal(s.apps.filter(a=>a.major).length,1)
console.log('Fiscal limits, investment queue, scenarios, large contracts, score, migration and region names passed')
}
{
s=init();tab=4;zone=''
busCheck(2,1);next();assert(s.sites[2].units[0].busStop);assert.equal(reserveCapacity(2),142);next();assert(!s.sites[2].units[0].busStop);assert.equal(reserveCapacity(2),285);s=init()
let unit=s.sites[2].units[0]
changeSwitch(2,1,1);assert(!unit.isolated)
changeSwitch(2,1,0);assert.equal(incidentLoss(),76)
changeSwitch(2,1,1);changeSwitch(2,1,0);assert(unit.open)
changeSwitch(2,1,2);assert.equal(busOf(unit),2)
changeSwitch(2,1,1);changeSwitch(2,1,0);assert.equal(incidentLoss(),0)
inspectAsset(2,1,false,1);assert.equal(unit.inspection,1)
next();assert(unit.off);assert.equal(reserveCapacity(2),142)
let pool=inventory().filter(a=>a.i===2&&!stopped(a.x))
disaster(pool,.7);assert.equal(faultList().length,3)
render();s=expand(JSON.parse(localStorage.getItem(key)))
assert.equal(faultList().length,3)
let cashBefore=s.cash;restore(true,1);assert.equal(s.cash,cashBefore-3)
assert.equal(faultList().length,2)
next();assert(!s.sites[2].units[0].off);assert(s.sites[2].units[0].careUntil>=26)
for(let n=0;n<3;n++)next()
assert(!s.fault)
s=init();failAsset(inventory().find(a=>a.i===2&&!a.line));let legacyGame=copy(s)
delete legacyGame.fault.count;delete legacyGame.sites[2].units[0].incident
s=expand(legacyGame);assert.equal(faultList().length,1);restore(true);assert(!s.fault)
s=init();tab=4
fake.sizeChoice={value:'300'};plan(0,2)
assert.equal(s.jobs[0].mw,300);assert.equal(s.jobs[0].cost,42)
for(let n=0;n<24;n++)next()
assert.equal(s.sites[2].c,585)
s=init();fake.cableChoice={value:'1'};fake.circuitsChoice={value:'2'};fake.wireType={value:'1'}
plan(1,2,6);assert.equal(s.jobs[0].end,70)
for(let n=0;n<3;n++)next()
assert.equal(s.jobs[0].end,76);resolveLand(0,true);assert.equal(s.jobs[0].end,76)
let g=future(),line=g.edges.at(-1);assert.equal(line.c,1800);assert.equal(line.n,2);assert.equal(line.conductor,'大容量CV')
s=init();tab=4;renewalDialog()
let picks=renewalList().slice(0,2)
assert.equal(picks.length,2);fake.renew0.checked=true;fake.renew1.checked=true
updateBudget(2026,1);orderRenewals();assert(!s.jobs.length)
updateBudget(2026,180);orderRenewals();assert.equal(s.jobs.length,2)
tab=4
for(let n=1;n<=24;n++){
 next()
 for(let a of picks){
  let end=a.line?24:18
  if(n===end-1)assert(a.x.workStop)
  if(n===end){assert(!a.x.workStop);assert.equal(a.x.born,end)}
 }
}
console.log('Switchgear, inspections, compound disasters, migration, design choices, delay and bulk renewal passed')
}
{
 s=init();zone='';tab=4
 let major=s.apps.findIndex(a=>a.major);s.vendor=1
 assert.equal(assess(major).finish,15)
 contract(major,true)
 assert.equal(s.jobs[0].vendor,1)
 assert.equal(s.jobs[0].end,15)
 assert.equal(s.jobs[0].people,4)
 assert(crewIssue([{vendor:1,people:16}]).includes('施工員'))
 assert(crewIssue([{vendor:1,people:3},{vendor:1,people:3},{vendor:1,people:3}]).includes('監督員'))
 assert.equal(crewIssue([{vendor:0,people:24}]),'')
 assert.equal(staffJob({kind:1,end:42},2).end,34)
 for(let m=0;m<15;m++)next()
 assert.equal(s.apps[major].state,2)
 assert(!crewIssue([{vendor:1,people:16}]))
 s=init();s.vendor=2;renewalType=2
 let a=renewalList(2027)[0];assert(a.line)
 bookRenewal(2027,0);assert.equal(remaining(2027),158)
 let ref=a.x.renewRef;assert(ref)
 assert(!renewalList(2027).some(b=>b.x===a.x))
 s=expand(JSON.parse(localStorage.getItem(key)))
 assert.equal(s.business.queue[0].vendor,2)
 for(let i=0;i<3;i++)next()
 let job=s.jobs[0];assert.equal(job.kind,7);assert.equal(job.vendor,2);assert.equal(job.end,23)
 assert(!s.business.queue.length);assert(!s.edges[job.line].renewRef)
 for(let i=0;i<20;i++)next()
 assert.equal(s.edges[job.line].born,23)
 s=init();renewalType=1;bookRenewal(2027,0)
 let pick=inventory().find(a=>a.x.renewRef);assert(pick&&!pick.line)
 cancelUnit(0);assert(!pick.x.renewRef);assert.equal(remaining(2027),180)
 s=init();renewalType=0
 for(let i=0;i<6;i++)queueUnit(i,2027)
 let target=renewalList(2027)[0];bookRenewal(2027,0)
 for(let i=0;i<3;i++)next()
 assert(s.jobs.some(j=>j.begin>s.m&&j.paid===0))
 assert.equal(ledger().orders,144+renewalJob(target).cost);next()
 assert(!s.business.queue.length)
 function experiment(mode){
  s=init();tab=4
  let a={i:2,w:30,profile:3,name:'試験工場',state:0,due:3,budget:0}
  s.apps.push(a)
  let k=s.apps.length-1
  if(mode===2)change(s,{kind:0,i:2})
  if(mode===0){a.state=3;lostCases();let before=economy();lostCases();assert.equal(before,economy())}
  else{review(k);assert(sheet.innerHTML.includes('接続後の最大負荷率'));sign(k);assert.equal(a.state,2)}
  let tight=townStatus().姫.tight
  for(let i=0;i<36;i++)next()
  assert(s.apps.some(a=>a.factory))
  assert(s.towns.和.pop<100)
  return {mode,index:+s.towns.姫.index.toFixed(2),tight,state:a.state,exits:s.towns.姫.closed,score:gradeYear(ledger())}
 }
 let rejected=experiment(0),loaded=experiment(1),prepared=experiment(2)
 console.log('Test town comparison',rejected,loaded,prepared)
 assert.equal(loaded.tight,1);assert.equal(loaded.state,6);assert(loaded.exits)
 assert.equal(prepared.state,2);assert.equal(prepared.tight,0)
 assert(prepared.index>rejected.index&&prepared.index>loaded.index)
 assert.equal(gradeYear({...ledger(),net:-999}),gradeYear({...ledger(),net:999}))
 let old=copy(s);delete old.towns;delete old.streak;delete old.vendor
 s=expand(old);assert.equal(economy(),100);assert.equal(s.vendor,0);lostCases();assert.equal(economy(),100)
 console.log('Construction limits, long-term renewal, regional demand and factory decisions passed')
}
{
 s=init();tab=4;zone='';dispatch=null
 let initialOps=current()
 assert.equal(initialOps.days.length,48);assert.equal(initialOps.weights.join(),'21,10')
 assert.equal(dayWeights(13).reduce((a,b)=>a+b),29)
 assert.equal(initialOps.energy,0)
 let snapshot=JSON.stringify(s)
 connectionStudy(0);assert(sheet.innerHTML.includes('単一故障時の最小余力'))
 compareStops(2,1,false);assert(sheet.innerHTML.includes('点検で増える不足電力量'))
 compareStops(0,0,true);assert(sheet.innerHTML.includes('出力抑制'))
 assert.equal(JSON.stringify(s),snapshot)
 for(let action of [()=>review(0),()=>operationReport(),()=>compareStops(2,1,false),()=>connectionStudy(2),()=>timeDialog(),()=>selectTime(19,true)]){
  action();for(let m of sheet.innerHTML.matchAll(/on(?:click|change|input)="([^"]+)"/g))new Function(m[1])
  assert(!sheet.innerHTML.includes('NaN'))
 }
 assert.equal(current().now.h,19);assert(current().now.weekend)
 let k=s.apps.length;s.apps.push({i:2,w:40,profile:3,state:2,name:'工場'})
 failAsset(inventory().find(a=>a.i===2&&!a.line))
 let before=current().energy
 toggleDR(k);let after=current()
 assert(after.energy<before);assert.equal(before-after.energy,after.adjusted)
 assert(after.days.slice(0,24).filter(d=>d.dr).length<=3)
 assert(after.days.slice(24).filter(d=>d.dr).length<=3)
 assert(after.days.every(d=>d.dr<=6))
 for(let d of after.days)for(let j=0;j<s.edges.length;j++)assert(Math.abs(d.flow[j])<=circuitCap(s.edges[j]))
 next();assert.equal(s.energyLog[0].energy,after.energy);assert.equal(s.energyLog[0].adjusted,after.adjusted)
 assert.equal(s.reliability.mwh,after.energy)
 s=init();s.apps.push({i:3,w:-1200,profile:12,state:2})
 let pv=current()
 assert(pv.curtailed>0);assert.equal(pv.energy,0);assert.equal(pv.days[0].cut,0)
 next();assert.equal(s.streak,1);assert.equal(s.energyLog[0].curtailed,pv.curtailed)
 s=init();s.sites[2].units[0].inspection=3
 let futureMonth=projectMonth(3);assert(futureMonth.sites[2].units[0].off)
 assert(!s.sites[2].units[0].off)
 console.log('Hourly dispatch, calendar, DR, energy accounting, curtailment, outages and connection review passed')
}
{
 s=init();tab=1;zone='';dispatch=null
 const set15=o=>{for(let [id,v] of Object.entries(o))document.getElementById(id).value=String(v)}
 const handlers=()=>{for(let x of (sheet.innerHTML+quote.innerHTML).matchAll(/on(?:click|change|input)="([^"]+)"/g))new Function(x[1].replaceAll('&quot;','"'))}
 assert(applications().includes('＋ 系統用蓄電池'))
 customRequest(2,15);handlers();assert(sheet.innerHTML.includes('蓄電時間'))
 set15({testSite:2,testType:15,testMW:30,testDue:24,testFee:8,storageHours:1,chargeTime:1})
 let base=study(),day=operations(s),k=s.apps.length
 submitCase();handlers();assert(sheet.innerHTML.includes('60 MWh'))
 let a=s.apps[k],r=study(s,a)
 assert.equal(r.load[2]-base.load[2],30);assert.equal(r.gen[2]-base.gen[2],30)
 assert.equal(storageMW(a,1),30);assert.equal(storageMW(a,3),0)
 connectionStudy(k);assert(sheet.innerHTML.includes('1時間ごと'))
 sign(k);assert.equal(a.state,2)
 let after=operations(s)
 for(let h=0;h<48;h++)assert.equal(after.days[h].net[2]-day.days[h].net[2],storageMW(a,h%24))
 changeUsage(k);assert.equal(storageMW(a,10),30)
 s=init();customRequest(2,4);handlers();assert(sheet.innerHTML.includes('段階')||sheet.innerHTML.includes('半年間'))
 set15({testType:4,testMW:100,dcRamp:1})
 submitCase();k=s.apps.length-1;a=s.apps[k];assert(a.ramp)
 assert.equal(study(s,a).load[2],study().load[2]+100)
 for(let m of [5,6]){
  let x=projectMonth(10+m,a,[],10),q=sample(x,5,false)
  x.apps[k].state=0
  assert.equal(q.net[2]-sample(x,5,false).net[2],m===5?50:100)
 }
 s=init();site(2);assert(sheet.innerHTML.indexOf('変圧器を増設')<sheet.innerHTML.indexOf('変圧器別の管理'))
 assert(assets().includes('送電線を増設'));assert(workBoard().includes('変圧器を増設'))
 fromSite.value=2;toSite.value=6
 set15({bankCount:2,sizeChoice:150,wireType:0,cableChoice:0,circuitsChoice:2})
 build(0,2);handlers();assert(quote.innerHTML.includes('285 → 585 MW'));assert(draft.valid);order()
 assert.equal(future().sites[2].c,585)
 set15({bankCount:3});build(0,2);assert(!draft.valid);assert(quote.innerHTML.includes('空き区画が不足'))
 s=init();build(1,2,6);handlers();assert(quote.innerHTML.includes('0 → 1200 MW'));assert(draft.valid)
 console.log('Storage, bidirectional checks, DC ramp, transformer bays and line previews passed')
}
{
 s=init();tab=3;zone=''
 function check16(){
  for(let a of (sheet.innerHTML+page.innerHTML).matchAll(/on(?:click|change|input)="([^"]+)"/g))new Function(a[1].replaceAll('&quot;','"'))
 }
 function choose16(id,slot=0){
  let fn=[...sheet.innerHTML.matchAll(/onchange="(setVendor[^"]+)"/g)][slot][1]
  new Function(fn).call({value:String(id)})
 }
 for(let k=0;k<8;k++){officePanel(k);check16()}
 let area=s.sites[2].area,other=s.sites.findIndex(v=>v.n&&v.area!==area)
 officePanel(Object.keys(areas).indexOf(area))
 choose16(1);choose16(2,1)
 assert.equal(vendorFor(2,0),1);assert.equal(vendorFor(2,7),2);assert.equal(vendorFor(other,0),0)
 assert(sheet.innerHTML.includes('千里変電工業 ／ 工期を20%短縮'))
 assert.equal(assess(0).finish,15)
 fromSite.value='2';toSite.value='6'
 for(let [id,v] of Object.entries({bankCount:1,sizeChoice:150,circuitsChoice:1,cableChoice:0,wireType:0}))document.getElementById(id).value=String(v)
 build(0,2);check16();assert.equal(draft.vendor,1);assert.equal(draft.end,15)
 choose16(0);assert.equal(draft.end,18);assert(quote.innerHTML.includes('青葉総合工事'))
 assert.equal(vendorFor(1,0),1);assert.equal(vendorFor(2,1),2)
 s=expand(JSON.parse(localStorage.getItem(key)));assert.equal(vendorFor(2,0),0)
 choose16(-1);assert.equal(draft.end,15)
 build(1,2,6);assert.equal(draft.vendor,2);assert.equal(draft.end,34)
 choose16(1);assert.equal(draft.end,42);choose16(2);assert.equal(draft.end,34)
 order();let finish=s.jobs[0].end
 setVendor(2,1,0);assert.equal(s.jobs[0].vendor,2)
 transferPanel(0,0);check16();transferJob(0,0)
 assert.equal(s.jobs[0].vendor,0);assert.equal(s.jobs[0].end,finish)
 s.jobs.push({vendor:1,people:16});transferJob(0,1);assert.equal(s.jobs[0].vendor,0);s.jobs.pop()
 queueUnit(2,fiscal()+1);assert.equal(s.business.queue[0].vendor,1)
 changeReservation(0,2);assert.equal(s.business.queue[0].vendor,2)
 s=expand(JSON.parse(localStorage.getItem(key)));assert.equal(s.business.queue[0].vendor,2)
 assert.equal(s.jobs[0].vendor,0)
 s=init();delete s.assignments;s.vendor=2;s=expand(s)
 assert.equal(vendorFor(2,0),2);siteVendors(2);choose16(1);assert.equal(vendorFor(2,0),1)
 review(0);check16();choose16(0);assert.equal(assess(0).finish,18)
 renewalPlan();check16();renewalDialog();check16()
 console.log('Office and site contractors, live estimates, migrations, reservation and job transfers passed')
}
{
 s=init();zone='';tab=3;workTab=0
 function ui17(){
  for(let a of (sheet.innerHTML+page.innerHTML+quote.innerHTML).matchAll(/on(?:click|change|input)="([^"]+)"/g)) new Function(a[1].replaceAll('&quot;','"'))
 }
 assert.equal(firms().length,19)
 for(let area of Object.keys(areas)){
  let i=s.sites.findIndex(v=>v.n&&v.area===area)
  let ids=firms().flatMap((v,k)=>v.area===area?[k]:[])
  assert.equal(ids.length,2)
  assert.equal(firms().filter((_,k)=>serves(k,i)).length,5)
  let b=s.sites.findIndex(v=>v.n&&v.area!==area)
  for(let id of ids){
   assert(!serves(id,b));assert(!serves(id,i,b))
   assert(crewIssue([{i,b,kind:1,vendor:id}]).includes('地域をまたぐ'))
   setVendor(b,0,id);assert.equal(vendorFor(b,0),0)
   setVendor(-1,0,id);assert.equal(s.vendor,0)
   assert(!vendorOptions(0,'',i,b).includes(firms()[id].name))
  }
  companyArea=area;assert.equal((companyList().match(/限定/g)||[]).length,2)
  assert.equal(vendorMonths(18,ids[0],0),16);assert.equal(vendorMonths(42,ids[1],1),36)
 }
 let local=firms().findIndex(f=>f.area===s.sites[2].area),away=firms().findIndex(f=>f.area&&f.area!==s.sites[2].area)
 for(let [id,v] of Object.entries({bankCount:1,sizeChoice:150,circuitsChoice:1,cableChoice:0,wireType:0}))document.getElementById(id).value=String(v)
 fromSite.value='2';toSite.value='6';build(0,2);ui17()
 assert(quote.innerHTML.includes(firms()[local].name));assert(!quote.innerHTML.includes(firms()[away].name))
 pickQuote(local);assert.equal(draft.end,16);order();assert.equal(s.jobs[0].vendor,local)
 transferJob(0,away);assert.equal(s.jobs[0].vendor,local)
 workQuery=firms()[local].name;assert(jobsView().includes(s.jobs[0].title));workQuery='該当なし';assert(jobsView().includes('絞り込みを解除'))
 for(let i=0;i<4;i++){workPage(i);ui17()}
 queueUnit(2,fiscal()+1);changeReservation(0,away);assert.equal(s.business.queue[0].vendor,local)
 s=expand(JSON.parse(localStorage.getItem(key)));assert.equal(s.jobs[0].vendor,local)
 s=init();workPage(0);setVendor(2,1,local+1);build(1,2,6)
 assert(!draft.valid);assert(quote.innerHTML.includes('地域をまたぐ'));order();assert.equal(s.jobs.length,0)
 pickQuote(2);assert(draft.valid);order();assert.equal(s.jobs[0].vendor,2)
 transferJob(0,local+1);assert.equal(s.jobs[0].vendor,2)
 assert.equal(companyList().includes('播磨みらい電設'),true)
 console.log('Regional vendors, both-end checks, comparisons, job search, reservations and transfers passed')
}
{
 s=init();zone='';tab=0;reading=false;district=0;loadMode=false;region('')
 let ids=s.sites.flatMap((v,i)=>supplies33(v)?[i]:[])
 assert.equal(ids.length,83);assert.equal(uniqueStations(ids,s.sites).length,82)
 for(let [code,rows] of Object.entries(registry)){
  if(isLine(code))continue
  for(let [name,kv,low,n,mw] of rows){
   if(kv!==33&&Number(low)!==33)continue
   let u=s.sites.find(v=>v.code===code).units.filter(u=>u.low===Number(low))
   assert.equal(u.length,n,code);assert.equal(u.reduce((t,a)=>t+a.mw,0),mw,code)
  }
 }
 let pre=copy(s);delete pre.voltage27
 let m=pre.sites.find(v=>v.code==='姫BD')
 m.n=m.serial=2;m.c=38;m.feed=32;m.units.length=2
 pre.edges=pre.edges.filter(e=>!['姫89','姫91'].includes(e.id))
 addUnit(m,0,15,33)
 expand(expand(pre));assert.equal(m.c,110);assert.equal(m.n,5);assert.equal(pre.edges.length,1126)
 assert.equal(localBanks.length,498);assert.equal(localWires.length,88)
 assert.equal(mapNodes.length,921);assert.equal(mapLines.length,1038)
 for(let kv of [33,22]){
  voltage(kv);assert.equal(layer,0);assert(!map().includes('voltage('+kv+')'))
  scaleAt(5);assert(mapNodes.every(i=>s.sites[i].kv>=77));assert(mapLines.every(i=>s.edges[i].kv>=77))
  let count=0
  for(let z of Object.keys(areas)){
   region(z);voltage(kv);let data=localIndex(kv);count+=data.points.length
   assert.equal(+document.getElementById('caption').textContent.split(' ')[0],data.points.length)
   assert(data.lines.every(j=>s.edges[j].kv===kv));assert(map().includes('voltage('+kv+')'))
   localList();assert(!sheet.innerHTML.includes('NaN'))
  }
  assert.equal(count,kv===33?305:276);region('')
 }
 let old=copy(s);delete old.regional18;old.sites=old.sites.filter(v=>v.kv>=77);old.edges=old.edges.filter(e=>e.kv>=77)
 old.jobs=[{kind:0,i:2,begin:0,end:18,cost:24,paid:5,title:'続行'}]
 let imported=expand(expand(old));assert.equal(imported.sites.length,s.sites.length);assert.equal(imported.jobs[0].i,2)
 tab=3;workTab=0
 let i=s.sites.findIndex(v=>v.kv===77&&v.units.length&&v.units.every(u=>u.low===6.6)&&s.sites.some(x=>x.area===v.area&&x.kv===22))
 let v=s.sites[i],n=v.n
 let set=(k,x)=>document.getElementById(k).value=String(x)
 for(let [k,x] of Object.entries({bankCount:2,sizeChoice:30,secondaryKV:6.6,wireType:0,cableChoice:0,circuitsChoice:1}))set(k,x)
 fromSite.value=String(i);build(0,i);assert(draft.valid)
 assert(quote.innerHTML.includes('6.6 kV CUB'));assert(quote.innerHTML.includes('77 kV機器'))
 assert.equal(draft.cost,28);assert.equal(draft.people,12);order()
 assert.equal(v.n,n);assert.equal(future().sites[i].n,n+2)
 for(let m=0;m<9;m++)next()
 assert.equal(v.n,n+2);assert.equal(v.units.at(-1).low,6.6)
 assert(kitInventory(i).includes((n+2)+' 式'));v.units.at(-1).open=true
 assert(kitInventory(i).includes((n+1)+' / '+(n+2)+' 式'))
 s=init();v=s.sites[i];set('bankCount',1);set('secondaryKV',22);build(0,i)
 assert(!quote.innerHTML.includes('6.6 kV CUB'));assert(quote.innerHTML.includes('22 kV機器'))
 let b=s.sites.findIndex(x=>x.area===v.area&&x.kv===22)
 assert(!linkVoltage(v,s.sites[b]));change(s,draft);assert.equal(linkVoltage(v,s.sites[b]),22)
 toSite.value=String(b);build(1,i,b);assert.equal(draft.kv,22);assert.equal(draft.perCircuit,12)
 let g=future();change(g,draft);assert.equal(g.edges.at(-1).kv,22)
 assert.equal(g.edges.at(-1).c,12)
 let a=s.sites.findIndex(x=>x.code==='京K')
 assert.equal(s.sites[a].kv,33);assert.equal(s.sites[upstream(s).parent[a]].name,s.sites.find(x=>x.code==='京P').name)
 locate(a);assert.equal(zone,'京');assert.equal(layer,33)
 let j=s.sites.findIndex(x=>x.code==='北FH');locate(j);assert.equal(layer,22);assert.equal(zone,'北')
 console.log('Regional 33/22 kV, migration, transformer equipment, CUB commissioning and secondary connections passed')
}
{
 function fresh19(){
  s=init();tab=1;queueView=0;dispatch=null
  s.apps[0].w=100;return s.apps[0]
 }
 function handlers19(){
  for(let m of sheet.innerHTML.matchAll(/on(?:click|input|change)="([^"]+)"/g))new Function(m[1].replaceAll('&quot;','"'))
  assert(!sheet.innerHTML.includes('NaN'))
 }
 let a=fresh19(),t=s.towns[s.sites[2].area],econ=t.index,bonus=impact(a)
 assert.equal(firstLimit(a),40)
 review(0);handlers19()
 for(let txt of ['全量受け入れ','先行接続','接続先変更','需要調整条件付き契約','接続延期','申請拒否'])assert(sheet.innerHTML.includes(txt))
 for(let mode of [0,1,2]){dealPanel(0,mode);handlers19()}
 movePanel(0);handlers19();delayPanel(0);handlers19();rejectPanel(0);handlers19()
 let base=study().load[2],n=s.apps.length
 contract(0,true,41);assert.equal(s.jobs.length,0)
 document.getElementById('earlyMW').value='40';document.getElementById('earlyDR').checked=true
 confirmDeal(0,1,true);assert(partial(a));assert(a.drRequired)
 assert.equal(s.apps.length,n);assert.equal(s.jobs.length,1)
 assert.equal(study().load[2],base+100);assert.equal(study(s,null,false).load[2],base+40)
 assert.equal(ledger().added,40);assert(Math.abs(t.index-econ-bonus*.4)<1e-8)
 let before=sample(s,5,false);assert.equal(before.net[2]-sample(init(),5,false).net[2],40)
 assert.equal(liveMW(projectMonth(17).apps[0]),40);assert.equal(liveMW(projectMonth(18).apps[0]),100)
 s=expand(JSON.parse(localStorage.getItem(key)));a=s.apps[0]
 assert.equal(liveMW(a),40);assert.equal(firstLimit({...a,state:0}),0)
 review(0);assert(sheet.innerHTML.includes('60 MW'));toggleDR(0);assert(a.dr)
 for(let m=0;m<17;m++)next()
 assert.equal(liveMW(a),40);next();assert.equal(liveMW(a),100);assert.equal(a.connected,18)
 assert.equal(ledger().added,60);assert.equal(study().load[2],baseLoad(s,s.sites[2])+100)
 assert.equal(s.jobs.filter(x=>x.caseId===0).length,0)
 a=fresh19();a.w=40;confirmDeal(0,2,false);assert.equal(a.state,2);assert(a.dr&&a.drRequired)
 s.sites[2].units[0].off=true
 let withDR=operations(s);assert(withDR.adjusted>0)
 a.dr=false;assert(operations(s).energy>withDR.energy)
 a=fresh19();let alt=optionsFor(a,s.sites[2].area).find(x=>x.space>=100&&study(s,{...a,i:x.i}).ok)
 assert(alt);moveCase(0,alt.i);assert.equal(a.i,alt.i);assert.equal(a.state,0);confirmDeal(0,0,false);assert.equal(a.state,2)
 a=fresh19();a.w=20;s.talkSeed=1732;delayCase(0,3);assert.equal(a.due,21);assert.equal(a.i,2);sign(0);assert.equal(a.state,1);next();next();assert.equal(a.state,1);next();assert.equal(a.state,2)
 a=fresh19();s.talkSeed=0;delayCase(0,12);assert.notEqual(s.sites[a.i].area,s.sites[2].area);assert.equal(s.towns[s.sites[2].area].lost,1)
 a=fresh19();t=s.towns[s.sites[2].area];rejectCase(0);rejectCase(0);assert.equal(t.lost,1);assert(t.index<100);assert.equal(a.state,3)
 console.log('Negotiations, partial supply 40+60, completion, DR, relocation, delay and rejection passed')
}
{
 let fake={};globalThis.document={getElementById(k){return fake[k]??={}}}
 s=init();zone='';tab=0;reading=false;dispatch=null;render()
 assert(page.innerHTML.includes('経年劣化・取替'))
 openWear()
 let el=document.getElementById('wearHits')
 assert(el.innerHTML.includes('取替へ'))
 for(let a of (sheet.innerHTML+el.innerHTML).matchAll(/on(?:click|change|input)="([^"]+)"/g))new Function(a[1].replaceAll('&quot;','"'))
 let list=wearItems(),u=list.find(a=>a.urgent&&!a.line&&s.sites[a.i].kv===77&&a.x.low===6.6),e=list.find(a=>a.line&&a.urgent)
 assert(u&&e);wearFilter.area=u.area;wearFilter.q=name(u.i);wearFilter.type=1;wearFilter.view=1;paintWear();assert(el.innerHTML.includes(u.title))
 let args=[u.i,u.id,false];wearDetail(...args,true,0);assert(sheet.innerHTML.includes('CUB'))
 wearImpact(...args,0);assert(document.getElementById('wearImpact').innerHTML.includes('MWh'))
 u.x.inspection=3;orderWear(...args,0);assert.equal(s.jobs.length,0);delete u.x.inspection
 u.x.renewRef=77;orderWear(...args,0);assert.equal(s.jobs.length,0);delete u.x.renewRef
 s.cash=0;assert(!replacementQuote(u,0).err)
 let cap=s.sites[u.i].c,lc=e.x.c;tab=4
 orderWear(...args,0);orderWear(...args,0);orderWear(e.i,e.id,true,0);assert.equal(s.jobs.length,2)
 s=expand(JSON.parse(localStorage.getItem(key)));let unit=wearTarget(...args).x,wire=s.edges[e.id]
 for(let m=1;m<=24;m++){next();if(m===17)assert(unit.workStop);if(m===18)assert.equal(condition(unit),100);if(m===23)assert(wire.workStop)}
 assert.equal(age(wire.born),0);assert.equal(age(unit.born),0);assert.equal(wire.c,lc);assert.equal(s.sites[u.i].c,cap);assert(!wire.workStop&&!unit.workStop)
 console.log('Aging dashboard, filtering, status, outages, commissioning and duplicate guards passed')
}
{
 let mem={};globalThis.confirm=()=>true
 localStorage.setItem=(k,v)=>mem[k]=v;localStorage.getItem=k=>mem[k]??null
 let fake={};globalThis.document={getElementById(k){return fake[k]??={}}}
 s=init();s.cash=707;stored=true;tab=0;zone='';reading=false;render();chooseBranch()
 assert(sheet.innerHTML.includes('大阪北'))
 for(let [n,k] of Object.keys(branches).entries()){
  beginOffice(n)
  assert.equal(s.office,k);assert.equal(s.apps.length,branches[k][5]);assert(s.apps.every(a=>mine(a.i)))
  assert(mapNodes.length&&mapNodes.every(mine));assert(inventory().every(a=>mine(a.i)))
  assert.equal(remaining(),branches[k][2]);assert.equal(managerCap(),branches[k][3])
  assert.equal(Object.keys(s.bots).length,8);assert(!s.bots[k])
  assert(page.innerHTML.includes('自社管理者'));assert(page.innerHTML.includes('協力会社監督員'))
  for(let f of [officeProjects,botReport,planning,openWear,officePanel,chooseBranch]){
   f();for(let a of sheet.innerHTML.matchAll(/on(?:click|change|input)="([^"]+)"/g))new Function(a[1].replaceAll('&quot;','"'))
  }
  assert(staffBoard().includes('協力会社監督員'));assert(workBoard());assert(applications());assert(accounts())
  console.log('Regional mode',k,mapNodes.length,s.apps.length)
 }
 beginOffice(0)
 let a=inventory().find(x=>!x.line&&x.grade<60),i=a.i
 assert(crewIssue([0,1,2,0,1].map(vendor=>({i,vendor,people:3}))).includes('自社管理者'))
 assert(crewIssue([0,0,0,0,0,0,0].map(vendor=>({i,vendor,people:3}))).includes('監督員'))
 assert(crewIssue([{i:s.sites.findIndex(v=>v.area==='京'),vendor:0,people:3}]).includes('担当外'))
 orderWear(i,a.id,false,0);assert.equal(s.jobs.length,1);assert.equal(crewTotals().used,1)
 let left=remaining(),before=s.sites.filter(v=>v.area==='但').length
 switchOffice();assert.equal(s.cash,707);assert(!s.office);switchOffice(1)
 assert.equal(s.office,'但');assert.equal(s.sites.filter(v=>v.area==='但').length,before)
 assert.equal(remaining(),left);assert.equal(s.jobs.length,1)
 tab=3
 for(let n=1;n<=24;n++){
  next();assert(s.apps.every(a=>mine(a.i)&&!a.name.includes('undefined')))
  if(n===1)assert.equal(remaining(),left)
  if(n===12)assert.equal(remaining(),72)
  for(let [k,b] of Object.entries(s.bots))assert(b.spent<=branches[k][2]&&b.jobs.length<=branches[k][3]&&b.jobs.every(j=>s.sites[j.i].area===k))
 }
 assert.equal(s.jobs.length,0);assert.equal(crewTotals().used,0)
 assert(Object.values(s.bots).every(b=>b.done&&b.accepted));assert.equal(s.sequence,8)
 assert.equal(JSON.parse(mem[key]).cash,707)
 console.log('Regional management, isolated staffing/budget, AI, annual rollover and save slots passed')
}
{
 let mem={};globalThis.confirm=()=>true
 localStorage.setItem=(k,v)=>mem[k]=v;localStorage.getItem=k=>mem[k]??null
 s=init();zone='';tab=3;reading=false;render()
 assert(page.innerHTML.includes('予防保全予算'));assert.equal(managerCap(true),5)
 let total=remaining(),cash=s.cash,item=inventory().find(x=>x.line)
 prevent(item.i,item.id,true,2);prevent(item.i,item.id,true,2)
 assert.equal(careAccount().used,1);assert.equal(remaining(),total);assert.equal(s.cash,cash-1)
 assert(sheet.innerHTML.includes('今年度の支出履歴'))
 delete ledger().care
 s=expand(copy(s));assert.equal(careAccount().used,1);assert.equal(careAccount().items[0].title,item.title)
 s.m=3;assert.equal(careAccount().used,0)
 beginOffice(0);tab=3;let candidates=inventory().filter(x=>!x.line)
 assert.equal(careAccount().cap,6);assert.equal(managerCap(true),3);assert.equal(managerCap(false),4)
 for(let x of candidates.slice(0,7))prevent(x.i,x.id,false,1)
 assert.equal(careAccount().used,6);assert.equal(s.cash,66);assert.equal(remaining(),72)
 assert(!candidates[6].x.careUntil)
 let wire=inventory().find(x=>x.line),u=candidates[7]
 orderWear(wire.i,wire.id,true,0);orderWear(u.i,u.id,false,0)
 assert.equal(managers(true).free,2);assert.equal(managers(false).free,3)
 let j={i:u.i,kind:1,vendor:0,people:3}
 assert(crewIssue([j,j,j]).includes('送電の自社管理者'))
 assert.equal(crewIssue([j,j,{...j,kind:4}]),'')
 let sub={...j,kind:0,vendor:1}
 assert(crewIssue([sub,sub,sub,{...sub,vendor:2}]).includes('変電の自社管理者'))
 assert.equal(lineJob({kind:6}),true);assert.equal(lineJob({kind:2}),false)
 s=expand(JSON.parse(mem[branchKey]));assert.equal(careAccount().left,0)
 s.m=15;assert.equal(careAccount().left,6);assert.equal(careAccount(2027).used,6)
 s.cash=0;assert.equal(careAccount().spendable,6)
 for(let f of [carePanel,chooseBranch,botReport,reliabilityPanel]){
  f();for(let a of sheet.innerHTML.matchAll(/on(?:click|change|input)="([^"]+)"/g))new Function(a[1].replaceAll('&quot;','"'))
 }
 console.log('Prevention appropriation, cash, history migration, annual rollover and independent line/substation staffing passed')
}
{
 s=init();zone='';tab=1;reading=false
 function factory23(i){let a={i,w:1,connected:0,state:2,name:name(i)+'試験工場',profile:3};s.apps.push(a);return a}
 let safe=factory23(1),f1=factory23(2),f2=factory23(2)
 let step23=(hot=[2])=>{
  s.m++;let peak=s.sites.map(()=>0);for(let i of hot)peak[i]=s.sites[i].c
  regionalMonth(ledger(),{peak,hot:[],energy:0})
 }
 s.m=35
 for(let n=0;n<11;n++)step23()
 assert.equal(f1.stressMonths,11);assert.equal(safe.stressMonths,0)
 regionView('姫');assert(sheet.innerHTML.includes('11か月連続で逼迫'))
 step23([]);assert.equal(f1.stressMonths,0)
 for(let n=0;n<12;n++)step23()
 assert.equal(f1.state,6);assert.equal(safe.state,2);assert.equal(f2.state,2)
 assert(f1.answer.includes(name(2)))
 delete s.towns.姫.lastExit
 s=expand(copy(s))
 for(let n=0;n<11;n++)step23()
 assert.equal(s.towns.姫.closed,1)
 step23();assert.equal(s.towns.姫.closed,2)
 let a={i:0};for(let n=0;n<12;n++)updatePlantStress(a,new Set([n%2]),[1,-1])
 assert.equal(a.stressMonths,1);assert.equal(a.stressAt,1)
 for(let n=0;n<11;n++)updatePlantStress(a,new Set([1]),[1,-1])
 assert.equal(a.stressMonths,12)
 s=init();let e=factory23(1);factory23(2);s.m=36;s.towns.姫.index=90
 step23([]);step23([]);assert.equal(e.state,6);assert.equal(s.towns.姫.closed,1)
 s=init()
 let k=s.apps.findIndex(a=>a.major),i=s.apps[k].i
 s.sites[i].slots=s.sites[i].n
 function follow23(kind){
  review(k)
  let fn=[...sheet.innerHTML.matchAll(/onclick="(build[(][0-9,]+[)])"/g)].find(x=>x[1].startsWith('build('+kind+','))[1]
  let [op,from,to,id]=fn.match(/[0-9]+/g).map(Number)
  assert.equal(id,k);fromSite.value=String(from);toSite.value=String(to);quote.dataset={review:String(id)}
  new Function(fn)()
  assert(sheet.innerHTML.includes('value="'+from+'" selected'));assert(sheet.innerHTML.includes('value="'+to+'" selected'))
  assert(sheet.innerHTML.includes('申請詳細へ戻る'));assert(quote.innerHTML.includes('申請を含めた完工後'))
  assert.equal(s.apps[k].state,0);assert(!s.jobs.length)
  for(let a of sheet.innerHTML.matchAll(/on(?:click|change|input)="([^"]+)"/g))new Function(a[1].replaceAll('&quot;','"'))
 }
 follow23(2);assert.equal(draft.b,i);assert.equal(s.sites[draft.i].area,s.sites[i].area)
 assert(draft.valid);order();assert.equal(s.apps[k].state,0);assert.equal(s.jobs.length,1);assert(sheet.innerHTML.includes(s.apps[k].name))
 s=init();s.edges=s.edges.filter(e=>e.a!==i&&e.b!==i);routeCache.delete(s);for(let v of s.sites)v.feed=v.c;s.sites[i].feed=s.sites[i].d;s.apps[k].w=10
 assert.equal(assess(k).check.missing,10)
 follow23(1);assert.equal(draft.i,i);assert(draft.b!==i)
 console.log('Plant-specific congestion, exit spacing, recovery, migration and direct construction previews passed')
}
{
 let mem={}
 localStorage.setItem=(k,v)=>mem[k]=v;localStorage.getItem=k=>mem[k]??null
 s=init();tab=3;reading=false;zone='';carePanel()
 assert(sheet.innerHTML.includes('健全度が低い順に予算内で一括実行'))
 let all=inventory().sort((a,b)=>a.grade-b.grade||b.weight-a.weight)
 previewCare();let plan=carePreview
 assert.equal(plan.list.length,24)
 assert.equal(s.cash,160);assert.equal(careAccount().used,0)
 assert.equal(plan.list.map(a=>a.grade).join(),all.slice(0,24).map(a=>a.grade).join())
 for(let a of sheet.innerHTML.matchAll(/on(?:click|change)="([^"]+)"/g))new Function(a[1])
 carePanel();confirmCare(plan.token);assert.equal(s.cash,160)
 previewCare(2,3);plan=carePreview;assert(plan.list.every(a=>a.line));assert.equal(plan.list.length,3)
 confirmCare(plan.token);confirmCare(plan.token)
 assert.equal(s.cash,157);assert.equal(careAccount().used,3);assert(plan.list.every(a=>a.x.careUntil===36))
 s=expand(JSON.parse(mem[key]));assert.equal(careAccount().left,21)
 s.cash=4;previewCare(1,4);plan=carePreview;assert.equal(plan.list.length,4);assert(plan.list.every(a=>!a.line))
 plan.list[0].x.inspection=3;confirmCare(plan.token);assert.equal(s.cash,4)
 assert(!careBatch(1).some(a=>a.x.inspection))
 previewCare(1);s.cash=1;assert.equal(carePreview.list.length,21)
 previewCare(1);confirmCare(carePreview.token);assert.equal(s.cash,-20);assert.equal(careBatch(0).length,0)
 beginOffice(0);let before=remaining()
 previewCare();plan=carePreview;assert.equal(plan.list.length,6);assert(plan.list.every(a=>s.sites[a.i].area==='但'))
 confirmCare(plan.token);assert.equal(careAccount().left,0);assert.equal(remaining(),before);assert.equal(s.cash,66)
 assert(!careBatch(0).length);assert.equal(s.reliability.cost,6)
 console.log('Bulk prevention: sorting, filters, scope, confirmation, cancellation, cash, stale selection, persistence and duplicate protection passed')
}
{
 let mem={},fields={}
 localStorage.setItem=(k,v)=>mem[k]=v;localStorage.getItem=k=>mem[k]??null
 globalThis.document={getElementById(k){return fields[k]??={}}}
 s=init();zone='';tab=3;reading=false;render()
 assert(page.innerHTML.includes('予算の繰越'))
 let y=fiscal(),initial=s.cash
 budgetPanel()
 fillBudget(true);assert.equal(fields.toCare.value,180)
 fillBudget(false);assert.equal(fields.workOut.value,180);assert.equal(fields.careOut.value,24)
 assert.equal(remaining(),180);assert.equal(ledger().toCare,undefined)
 setAllocation(y,0,180,24,false);assert(!branchPanel().includes('NaN'))
 for(let [k,v] of Object.entries({toCare:10,workOut:40,careOut:4}))document.getElementById(k).value=String(v)
 document.getElementById('autoCarry').checked=false
 readAllocation(y,true);readAllocation(y,true)
 assert.equal(remaining(),130);assert.equal(remaining(y+1),220)
 assert.equal(careAccount().left,30);assert.equal(careAccount(y+1).left,28)
 assert.equal(s.cash,initial)
 for(let n of [-1,1.2,NaN,181])assert(allocation(y,n,0,0).error)
 assert(allocation(y,0,0,25).error)
 s=expand(JSON.parse(mem[key]));assert.equal(remaining(),130)
 queueUnit(2,y+1);assert.equal(remaining(y+1),196)
 updateBudget(y+1,0);assert.equal(remaining(y+1),16)
 assert(allocation(y,10,0,4).error)
 updateBudget(y+1,180)
 for(let n=0;n<3;n++)next()
 assert.equal(remaining(),196);assert.equal(careAccount().left,28);assert.equal(ledger().orders,24)
 carryYear(y);assert.equal(remaining(),196)
 beginOffice(0);tab=3;y=fiscal();setAllocation(y,10,15,2,true)
 assert.equal(remaining(),47);assert.equal(careAccount().left,14)
 let a=inventory().find(a=>!a.line)
 prevent(a.i,a.id,false,1)
 assert.equal(careAccount().left,13);assert.equal(s.cash,71)
 assert(allocation(y,0,0,6).error)
 ledger().orders=20
 assert(allocation(y,0,53,0).error)
 s.m=14;next()
 assert.equal(remaining(),114);assert.equal(careAccount().cap,21)
 assert.equal(remaining(y),0);assert.equal(careAccount(y).left,0)
 assert.equal(ledger().workIn,42);assert.equal(ledger().careIn,15)
 s=init();zone='';tab=3;dispatch=null;assetType=1;assetList()
 assert(fields.assetHits.innerHTML.includes('最大融通'))
 assert(lineOverview(0).includes('1回線停止'))
 let e=s.edges[0],m=lineStats(0)
 assert.equal(m.cap,e.c);assert(m.peak>=Math.abs(m.flow))
 for(let f of [lineGuide,budgetPanel,()=>edge(0),()=>specific(6,e.a,0)]){
  f();for(let a of sheet.innerHTML.matchAll(/on(?:click|change|input)="([^"]+)"/g))new Function(a[1].replaceAll('&quot;','"'))
 }
 assert(sheet.innerHTML.includes('1回線停止時の最大不足'))
 fromSite.value=String(e.a);toSite.value=String(e.b);quote.dataset={review:'-1'};build(1,e.a,e.b)
 assert(quote.innerHTML.includes('通常時の経路不足'))
 assert(lineImpact({normal:15,loss:25},{normal:0,loss:10}).includes('15 MW減らせます'))
 console.log('Budget allocation, annual carry, reservation guards, persistence and line explanations passed')
}
{
 s=init();tab=3;zone='';reading=false
 previewCare(1,1)
 let {token,list:[u]}=carePreview,e=inventory().find(a=>a.line&&a.id===0)
 let other=inventory().find(a=>!a.line&&a.i!==u.i&&a.id===u.id)
 orderWear(u.i,u.id,false,0);orderWear(e.i,e.id,true,0)
 assert.equal(s.jobs.length,2)
 let cash=s.cash,used=careAccount().used
 confirmCare(token)
 assert.equal(s.cash,cash);assert.equal(careAccount().used,used)
 s=expand(copy(s))
 for(let a of [u,e]){
  let x=wearTarget(a.i,a.id,a.line).x
  assert(!x.workStop);assert(replacing(a.i,a.id,a.line))
  assert(!careCandidates().some(p=>p.x===x))
  assert(!careBatch(0).some(p=>p.x===x))
  assert(maintenanceButton(x,a.i,a.id,a.line).includes('取替工事中'))
  prevent(a.i,a.id,a.line)
  assert(!x.careUntil);assert.equal(s.cash,cash);assert.equal(careAccount().used,used)
 }
 assert(careCandidates().some(a=>!a.line&&a.id===other.id&&a.i===other.i))
 let finished=s.jobs.find(j=>j.kind===4);change(s,finished);s.jobs=s.jobs.filter(j=>j!==finished)
 assert(!replacing(u.i,u.id,false));assert(replacing(e.i,e.id,true))
 console.log('Active transformer and line replacements excluded across all prevention paths, stale previews and reloads passed')
}
{
 s=init();district=0;tab=0;reading=false;zone='';dispatch=null
 let fake={};globalThis.document={getElementById(k){return fake[k]??={}}}
 region('姫');voltage(33);localList()
 assert.equal(sheet.innerHTML.split('豊岡変電所').length,2)
 assert(sheet.innerHTML.includes('42 MW'));assert(sheet.innerHTML.includes('溝口変電所'))
 let m=s.sites.findIndex(v=>v.code==='姫BD');locate(m,33)
 assert.equal(layer,33);assert(fake.network.innerHTML.includes('>溝口<'))
 assert(placement.姫DE.includes('地域図10'));assert(placement.京K.includes('地域図7'))
 let [i,k,l]=s.sites.flatMap((v,i)=>tower(i)&&v.area==='京'&&v.kv===33?[i]:[])
 assert(mergeIssue([i,i]));assert(mergeIssue([i,m]));assert(mergeIssue([i,s.sites.findIndex(v=>v.kv===22)]))
 let sum=s.sites[i].d+s.sites[k].d+s.sites[l].d
 s.apps.push({i:k,w:1,state:2,profile:0,name:'移設試験'})
 towerMenu();assert(sheet.innerHTML.includes('配電塔'))
 towerMenu(i);sheet.querySelectorAll=()=>[{value:k},{value:l}]
 towerQuote(i);assert(draft.valid);let end=draft.end
 order();delete sheet.querySelectorAll
 assert.equal(s.jobs.length,1);assert(s.sites[k].n);assert(replacing(k,1,false))
 assert(crewIssue([{kind:0,i:l,n:1}]))
 let g=future();assert.equal(g.sites[k].n,0);assert.equal(g.sites[i].d,sum)
 assert.equal(g.apps.at(-1).i,i);assert.equal(g.sites[i].n,3)
 assert(!g.edges.some(e=>[k,l].includes(e.a)||[k,l].includes(e.b)||e.a===e.b))
 s=expand(copy(s));s.m=end-1;dispatch=null;next()
 assert.equal(s.sites[i].n,3);assert.equal(s.sites[k].n,0)
 assert.equal(expand(copy(s)).sites[i].name,g.sites[i].name)
 assert(!tower(i));assert(!tower(k));assert.equal(originalGrid.sites[i].merged,undefined)
 assert.equal(Object.keys(placement).length,498)
 for(let [key,[d]] of Object.entries(sketch))assert(belongs(key,d),key)
 for(let [key] of localBanks){let [x,y]=positions[key];assert(x>=0&&x<=470&&y>=0&&y<=560,key)}
 s=init()
 let e=s.edges.find(e=>e.id==='奈79'),other=s.edges.at(-1)
 let job={kind:7,line:s.edges.length-1,i:other.a};s.jobs.push(job)
 let oldCount=s.edges.length
 change(s,{i:e.a,merge:[e.a,e.b],n:3,mw:20,end:20})
 assert(s.edges.length<oldCount);assert.equal(s.edges[job.line],other)
 assert(!s.edges.some(e=>e.a===e.b))
 console.log('Regional 33 kV sources, schematic positioning, tower consolidation, contracts and reload passed')
}
{
 s=init();tab=1;dispatch=null
 let fake={};globalThis.document={getElementById(k){return fake[k]??={}}}
 let i=s.sites.findIndex(v=>v.name==='九日市'),v=s.sites[i]
 v.d=32;let r=study(),parts=unitShares(v,groupsAt(r,i))
 assert.deepEqual([...parts.values()].map(x=>x.load),[16,16])
 let sampleHour={h:12,weekend:false,net:{[i]:23}}
 let actual=runningShares(v,hourlyBanks(s,i,sampleHour))
 assert.deepEqual([...actual.values()],[11.5,11.5])
 assert.equal(r.load[i],32);site(i);assert.equal(sheet.innerHTML.split('16 / 19 MW').length,3)
 assert(!receiptOptions(i).includes('22 kV'));assert(!study(s,{i,w:1,receive:22}).ok)
 for(let [key,val] of Object.entries({testSite:i,testType:3,testKV:22,testMW:5,testDue:24,testFee:8}))document.getElementById(key).value=String(val)
 let count=s.apps.length;submitCase();assert.equal(s.apps.length,count)
 s=init();i=s.sites.findIndex(v=>v.name==='富田'&&receiptLevels(v).includes(22))
 let a={i,w:23,state:0,receive:22,profile:3,due:60,budget:100,name:'電圧試験'},k=s.apps.push(a)-1
 let p=assess(k);assert(!p.direct&&p.bundle);assert.equal(p.plan[0].low,22)
 assert.equal(p.now.over[i],1);assert.equal(firstLimit(a),22)
 assert(optionsFor(a).every(o=>receiptLevels(s.sites[o.i]).includes(22)))
 chooseReceipt(k,33);assert.equal(a.receive,22)
 chooseReceipt(k,6.6);assert(assess(k).direct)
 chooseReceipt(k,22);contract(k,true,22)
 assert.equal(a.state,1);assert.equal(s.jobs[0].low,22)
 let now=groupsAt(study(s,null,false),i),futureGrid=future()
 for(let d of operations(s).days){
  let groups=hourlyBanks(s,i,d),actual=runningShares(s.sites[i],groups)
  assert(Math.abs([...actual.values()].reduce((a,b)=>a+b,0)-d.net[i])<1e-6)
 }
 assert.equal(now.get(22).load,47);assert.equal(now.get(6.6).load,31)
 assert.equal(groupsAt(study(futureGrid),i,futureGrid).get(22).load,48)
 assert.equal(expand(copy(s)).apps[k].receive,22)
 s=init();for(let m=1;m<=150;m++){s.m=2*m;newCase()}
 for(let x of s.apps)assert(receiptLevels(s.sites[x.i]).includes(x.receive),x.name)
 assert(s.apps.some(x=>x.receive===22))
 console.log('Voltage eligibility, multi-bank limits, unit balance, negotiation, migration and automatic applications passed')
}
{
 let fake={};globalThis.document={getElementById(k){return fake[k]??={}}}
 s=init();tab=0;reading=false;district=0;zone='';dispatch=null
 let at=k=>s.sites.findIndex(v=>v.code===k),sw=at('開M')
 let lines=s.edges.filter(e=>[e.a,e.b].includes(sw))
 assert.deepEqual(lines.map(e=>e.name).sort(),['大河内線','播磨北線'].sort())
 assert(!s.sites[sw].n&&!s.sites[sw].feed&&!s.sites[sw].units.length)
 let old=copy(s);delete old.yards29
 old.sites=old.sites.filter(v=>!v.yard)
 old.edges=old.edges.filter(e=>!trunkRoutes[e.id]||['3','11'].includes(String(e.id)))
 let keep=old.edges.findIndex(e=>e.id==11)
 Object.assign(old.edges[keep],{a:at('A'),b:at('D'),c:3750})
 old.jobs=[{i:at('A'),line:keep,kind:7,end:6,begin:0,cost:6,paid:1,title:'線路更新'}]
 expand(expand(old));assert.equal(old.edges.length,s.edges.length);assert.equal(old.edges[keep].c,3750)
 assert.equal(old.sites[old.edges[keep].b].name,'大河内開閉所')
 assert.equal(old.jobs[0].line,keep)
 results('大川内');assert(fake.hits.innerHTML.includes('大河内開閉所'))
 region('姫');voltage(500);assert(fake.network.innerHTML.includes('大河内開閉所'))
 showJunction(6);assert(sheet.innerHTML.includes('大河内線'));assert(sheet.innerHTML.includes('播磨北線'))
 let grid=copy(s);grid.edges=grid.edges.filter(e=>['10','11','12'].includes(String(e.id)))
 for(let v of grid.sites){v.d=0;v.feed=0}
 grid.sites[at('A')].d=60;grid.sites[at('D')].feed=60
 assert.equal(study(grid).missing,0)
 grid.edges.find(e=>e.id==11).c=0
 assert.equal(study(grid).missing,60)
 beginOffice(Object.keys(branches).indexOf('京'),true)
 let i=at('新京500'),b=at('開M'),j=at('新京275')
 assert(projectEnd(2,i,b));assert(!projectEnd(2,i,at('AM')))
 assert(projectEnd(2,j,at('C')));assert(projectEnd(2,j,at('開宝')))
 assert(!projectEnd(2,j,at('開M')));assert(!projectEnd(2,at('新京77'),at('北A')))
 assert(!projectEnd(2,at('新姫500'),at('D')))
 fromSite.value=i;toSite.value=b;build(2,i,b)
 assert(draft.valid);assert.equal(draft.transfer,-1);assert(sheet.innerHTML.includes('他管内・姫路'))
 assert(!s.sites[i].n);let plan=future();change(plan,draft)
 assert.equal(plan.sites[i].n,2);assert.equal(plan.sites[i].d,0);assert.equal(plan.edges.at(-1).b,b)
 order();assert.equal(s.jobs.length,1);let job=s.jobs[0];change(s,job);s.jobs=[];dispatch=null
 region('京');voltage(500);assert(fake.network.innerHTML.includes('姫路・大河内開閉所'))
 assert(tieList().includes('大河内開閉所'));assert(crewIssue([{kind:1,i:b,b:i,vendor:0}]))
 let from=at('新京275'),src=at('AM'),d=s.sites[src].d
 fromSite.value=from;toSite.value=src;build(2,from,src);assert.equal(draft.transfer,-1)
 change(s,draft);assert.equal(s.sites[src].d,d);assert.equal(s.edges.at(-1).kv,275)
 console.log('Switchyards, route continuity, v28 migration and cross-office trunk construction passed')
}
{
 s=init();tab=1
 let old=copy(s);delete old.siting30
 let i=old.sites.findIndex(v=>v.name==='八鹿')
 assert(i>0)
 let cases=[[9,-8],[8,-12],[1,30],[3,24],[9,-8]].map(([profile,w],j)=>({profile,w,i,receive:6.6,state:j===4?2:0,name:'旧案件 #'+(44+j),due:50}))
 old.apps.push(...cases)
 let score=economy();s=expand(old);lostCases()
 assert.equal(economy(),score);assert(s.apps.slice(-5,-1).every(a=>a.invalidSite&&a.counted&&a.state===3))
 assert.equal(s.apps.at(-1).state,2)
 assert.equal(expand(copy(s)).apps.filter(a=>a.invalidSite).length,4)
 let seen=new Set()
 for(let office of Object.keys(branches)){
  s=init();s.office=office;branchSetup(s);s.apps=[];s.sequence=0;s.business.serial=0
  for(let j=1;j<=64;j++){s.m=j*2;newCase();if(j%3===0)factoryCase();if(j%12===0)addMajor(s)}
  for(let a of s.apps){
   let v=s.sites[a.i];assert.equal(v.area,office)
   if(largeSource(a)){
    assert(plantOK(v,a));assert.equal(a.receive,v.kv);seen.add(a.receive)
    assert(!['但','奈','滋'].includes(office))
    let r=study(s,a);assert.equal(r.bus[a.i],-a.w);assert.equal(r.gen[a.i],0)
    if(a.profile===8)assert.equal(v.code,'AX')
   }else{
    assert(receiptLevels(v).includes(a.receive));assert(amount(a)<=limitMW(a.receive))
    if(office==='但'&&a.profile===1)assert(a.w<=2)
   }
  }
 }
 assert(seen.has(154)&&seen.has(275))
 s=init();s.office='南';branchSetup(s);s.apps=[];s.business.serial=7
 addMajor(s)
 let a=s.apps[0];assert.equal(a.receive,154);assert.equal(a.profile,9)
 assert(!assess(0,{...a,i,receive:6.6,w:-8}).direct)
 review(0);assert(sheet.innerHTML.includes('一次母線に直接連系'))
 let before=operations(s);sign(0);assert.equal(a.state,2)
 let after=operations(s);assert(after.days[12].gen>before.days[12].gen)
 assert.equal(after.peak[a.i],before.peak[a.i])
 assert.equal(study(expand(copy(s))).bus[a.i],150)
 console.log('v30 coastal generation, direct bus flows, all offices, regional sizes and legacy applications passed')
}
{
 let fields={};globalThis.document={getElementById(k){return fields[k]??={}}}
 s=init();tab=1;beginOffice(0,true)
 let at=c=>s.sites.findIndex(v=>v.code===c),i=at('新但500'),j=at('新但77')
 assert(i>=0&&j>=0)
 assert(!requestSites(-1,4).includes('但馬新設500'))
 change(s,{kind:2,i,b:at('D'),mw:300,transfer:-1})
 change(s,{kind:2,i:j,b:at('姫G'),mw:60,low:6.6})
 s.sites[i].d=94;s.sites[j].d=22
 s=expand(copy(s));dispatch=null
 assert.equal(s.sites[i].c,600);assert.equal(s.sites[j].c,120)
 customRequest(-1,4);assert(sheet.innerHTML.includes('但馬新設500'));assert(sheet.innerHTML.includes('但馬新設77'))
 assert(requests(i).includes('データセンター'));assert(!requestSites(-1,3).includes('但馬新設500'))
 customRequest(i,4);assert(sheet.innerHTML.includes('value="275"'))
 for(let [id,val] of Object.entries({testSite:i,testType:4,testMW:100,testKV:275,testDue:36,testFee:20}))document.getElementById(id).value=String(val)
 let count=s.apps.length;submitCase();assert.equal(s.apps.length,count+1)
 let a=s.apps[count];assert.equal(a.receive,275);assert.equal(study(s,a).load[i]-study().load[i],100)
 assert(assess(count).direct);assert(!assess(count,{...a,receive:77}).direct)
 a.i=j;a.receive=6.6
 movePanel(count);assert(sheet.innerHTML.includes('但馬新設500'));previewMove(count,i)
 assert(fields.movePreview.innerHTML.includes('6.6 → 275'))
 moveCase(count,i);assert.equal(a.receive,275);assert.equal(a.i,i)
 sign(count);assert.equal(a.state,2);s=expand(copy(s));assert.equal(s.apps[count].receive,275)
 s.apps=[];s.business.serial=3;addMajor(s);assert.equal(s.apps[0].i,i);assert.equal(s.apps[0].receive,275)
 console.log('Tajima DC new station, voltage changes, contract, reload and major application passed')
}
{
 let fields={};globalThis.document={getElementById(k){return fields[k]??={}}}
 s=init();tab=1;beginOffice(0,true);s.m=yearStart(2050);ledger().limit=110
 let i=s.sites.findIndex(v=>v.area==='但'&&v.kv===500&&v.n)
 ledger().limit=72;ledger().workIn=38;s.cash=0
 fromSite.value=i;fields.sizeChoice={value:'300'};fields.bankCount={value:'1'}
 build(0,i);assert.equal(draft.cost,42);assert(draft.valid)
 for(let t of ['2051年3月末','110 億円','68 億円','着工時'])assert(quote.innerHTML.includes(t),t)
 assert(!quote.innerHTML.includes('資金がそろう'));order();assert.equal(remaining(),68)
 assert.equal(s.cash,-8);assert.equal(unpaid(),34)
 s.m+=8;fund(s.jobs[0]);assert.equal(remaining(),68)
 ledger().orders=80;build(0,i);assert(!draft.valid);assert(quote.innerHTML.includes('再見積もり'))
 resizeQuote(150,1);assert.equal(draft.cost,24);assert(draft.valid);order();assert.equal(remaining(),6)
 s=init();zone='';s.m=2;tab=3;s.cash=0;ledger().limit=400;dispatch=null
 assert(workBoard().includes('年度末の一括発注'))
 for(let n=0;n<12;n++)fields['renew'+n]={checked:true}
 let total=renewalSelection().reduce((t,j)=>t+j.cost,0)
 ledger().limit=total;renewalQuote();orderRenewals();assert.equal(s.jobs.length,12);assert.equal(remaining(),0)
 assert(s.jobs.some(j=>j.begin>s.m));assert(s.jobs.filter(j=>j.begin>s.m).every(j=>!j.paid))
 assert.equal(ledger().orders,total);assert(jobsView().includes('着工待ち'))
 s=expand(copy(s));next();assert.equal(ledger().orders,0);assert.equal(ledger(2026).orders,total)
 assert.equal(s.jobs.length,12)
 for(let m=0;m<90&&s.jobs.length;m++){
  assert(!staffShortage(s.jobs.filter(j=>j.begin<=s.m)))
  next()
 }
 assert.equal(s.jobs.length,0);assert.equal(ledger(2027).orders,0)
 console.log('Annual allocation, immediate carry use, staggered March batch, save and installments passed')
}
{
 let fields={};globalThis.document={getElementById(k){return fields[k]??={}}}
 let pick=(key,value)=>fields[key]={value:String(value)}
 let at=code=>s.sites.findIndex(v=>v.code===code)
 s=init();tab=3;zone='';dispatch=null;ledger().limit=900
 let i=at('新京500'),src=at('D'),node=at('CJ')
 fromSite.value=i;toSite.value=src
 pick('bankCount',1);pick('sizeChoice',150);pick('transferSite',-1)
 for(let kv of [275,154,77]){
  pick('secondaryKV',kv);pick('secondaryKV2',0);build(2,i,src)
  assert(sheet.innerHTML.includes('2号器の二次電圧'))
  assert(draft.valid);assert.equal(draft.low,kv);assert.equal(draft.low2,kv)
  assert(quote.innerHTML.includes('500 / '+kv+' kV 変圧器'))
  let g=future();change(g,draft);assert.deepEqual(g.sites[i].units.map(u=>u.low),[kv,kv])
 }
 pick('secondaryKV',154);pick('secondaryKV2',77);preview(2)
 assert(quote.innerHTML.includes('500 / 154 kV'));assert(quote.innerHTML.includes('500 / 77 kV'))
 order();assert.equal(s.jobs[0].low2,77);assert.equal(s.sites[i].n,0)
 s=expand(copy(s));assert.deepEqual(future().sites[i].units.map(u=>u.low),[154,77])
 let job=s.jobs[0];change(s,job);s.jobs=[];s=expand(copy(s))
 assert.deepEqual(receiptLevels(s.sites[i],4),[77,154]);assert.equal(linkVoltage(s.sites[i],s.sites[node]),154)
 assert(projectEnd(2,at('新京154'),i));assert(projectEnd(2,at('新京77'),i))
 assert(!projectEnd(2,at('新京275'),i))
 assert(study(s,{i,profile:4,w:100,receive:154}).ok)
 assert(!study(s,{i,profile:4,w:160,receive:154}).ok)
 pick('secondaryKV',275);fromSite.value=i;build(0,i);assert(draft.valid);assert.equal(draft.low,275);order()
 assert(!receiptLevels(s.sites[i],4).includes(275));let g=future()
 assert.deepEqual(receiptLevels(g.sites[i],4),[77,154,275]);assert.equal(g.sites[i].units[1].low,77)
 s=init();pick('secondaryKV',154);fromSite.value=at('AH');build(0,at('AH'));assert.equal(draft.low,154)
 queueUnit(at('D'),2027,77);assert.equal(s.business.queue[0].low,77);s=expand(copy(s));s.m=3;runQueue()
 assert.equal(s.jobs[0].low,77);assert.equal(future().sites[at('D')].units.at(-1).low,77)
 console.log('500 kV secondary options, mixed commissioning, feeder links, DC limits and long-term reservations passed')
}
{
 s=init();tab=1;dispatch=null
 let fields={};globalThis.document={getElementById(k){return fields[k]??={}}}
 let set=o=>{for(let [k,v] of Object.entries(o))document.getElementById(k).value=String(v)}
 for(let p=0;p<kinds.length;p++){
  assert(feeLimit(p,1)>0);assert(feeLimit(p,50)<feeLimit(p,100))
  assert.equal(feeLimit(p,50),feeLimit(p,-50))
 }
 for(let k=1;k<=32;k++){s.m=k*2;newCase();if(k%3===0)factoryCase();if(k%8===0)addMajor(s)}
 for(let a of s.apps)assert.equal(a.budget,feeLimit(a.profile,a.w),a.name)
 s=init();customRequest(2,4)
 assert(sheet.innerHTML.includes('15 億円'));assert(sheet.innerHTML.includes('oninput="refreshFee()"'))
 set({testSite:2,testType:4,testMW:50,testKV:77,testDue:40,testFee:8})
 refreshFee();assert.equal(fields.testFee.value,7.5)
 set({testType:3});refreshRequest(true);assert.equal(fields.testFee.value,5)
 set({testMW:100});refreshFee();submitCase();let a=s.apps.at(-1)
 assert.equal(a.budget,10);assert(!a.manualFee);assert(sheet.innerHTML.includes('申請者の負担金上限'))
 fields.feeManual.checked=true;set({testFee:1.25});refreshFee();submitCase()
 assert.equal(s.apps.at(-1).budget,1.25);assert.equal(expand(copy(s)).apps.at(-1).budget,1.25)
 fields.feeManual.checked=false;let i=s.sites.findIndex(v=>v.code==='CW')
 plantRequest(i,9);assert(sheet.innerHTML.includes('19.5 億円'))
 set({testSite:i,testType:9,testKV:154,testMW:200});refreshFee();submitCase();assert.equal(s.apps.at(-1).budget,26)
 s=init();revise(0,100);revise(0,'reply');assert.equal(s.apps[0].budget,feeLimit(4,83))
 s=init();s.apps.push({...s.apps[0],name:'追加',profile:3,w:10,budget:1});revise(0,'joint');assert.equal(s.apps[0].budget,17.5)
 s=init();revise(0,'limit');assert.equal(assess(0).share,16.5);contract(0,true);assert.equal(s.apps[0].contribution,16.5)
 let old=copy(s);old.apps[1].budget=99
 s=expand(old);assert.equal(s.apps[0].contribution,16.5);assert.equal(s.apps[1].budget,5.7)
 console.log('Fee by type and MW, automatic cases, preview, override, shrink, joint, negotiation and saves passed')
}
{
 let fields={};globalThis.document={getElementById(k){return fields[k]??={}}}
 let pick=(key,value)=>fields[key]={value:String(value)}
 let at=code=>s.sites.findIndex(v=>v.code===code)
 s=init();tab=3;zone='';dispatch=null;ledger().limit=900
 let i=at('新京500'),src=at('D')
 fromSite.value=i;toSite.value=src
 pick('bankCount',1);pick('sizeChoice',150);pick('transferSite',-1)
 pick('secondaryKV',275);pick('primaryKV2',275);pick('secondaryKV2',77)
 build(2,i,src);assert(sheet.innerHTML.includes('2号器の一次電圧'))
 assert(draft.valid);assert(quote.innerHTML.includes('275 / 77 kV 変圧器'))
 order();s=expand(copy(s));let job=s.jobs[0];change(s,job);s.jobs=[];s=expand(copy(s))
 let v=s.sites[i];assert.equal(v.c,150);assert.equal(v.units[1].high,275)
 s.apps.push({i,w:100,profile:4,receive:77,state:2,name:'DC',start:0})
 let r=study(),groups=groupsAt(r,i)
 assert.equal(r.load[i],100);assert.equal(groups.get(275).load,100);assert.equal(groups.get(77).load,100)
 assert(!study(s,{i,w:60,profile:4,receive:275}).ok)
 assert(receiptReview(0,s.apps.at(-1),r).includes("上段 275 kV"))
 let stop=copy(s);stop.sites[i].units[1].off=true;assert(operations(stop).energy>operations(s).energy)
 let d=current().now,h=hourlyBanks(s,i,d)
 assert.equal(h.get(275).net,h.get(77).net)
 assert(unitPanel(i).includes('275 / 77 kV'))
 v.units[0].off=true;assert(!study(s,{i,w:5,profile:4,receive:77}).ok);delete v.units[0].off
 specific(5,i,1);assert(!draft.valid);assert(sheet.innerHTML.includes('下段の変圧器'))
 pick('primaryKV',275);pick('secondaryKV',154);build(0,i)
 assert(draft.valid);assert.equal(draft.high,275);assert.equal(draft.low,154)
 let g=future();change(g,draft);let x=g.sites[i];assert.equal(x.c,150)
 addUnit(x,0,150,77,154);assert.equal(x.c,150)
 let b=groupsAt(study(g),i,g);assert.equal(b.get(154).load,50);assert.equal(b.get(275).load,100)
 change(g,{kind:4,i,unit:2,mw:300});assert.equal(x.c,150)
 queueUnit(i,2027,77,275);assert.equal(s.business.queue[0].high,275)
 s=expand(copy(s));s.m=3;runQueue();assert.equal(s.jobs[0].high,275);assert.equal(future().sites[i].c,150)
 console.log('v36 cascade, primary choice, retirement, reservation and save passed')
}
{
 s=init();tab=4;dispatch=null
 for(let mode of ['all','office']){
  if(mode==='office')beginOffice(0,true)
  let zones=townStatus(),html=regionalBoard()
  assert.equal(Object.keys(zones).length,s.office?9:8)
  assert.equal(html.split('負荷上限（合計）').length-1,Object.keys(zones).length)
  for(let [k,z] of Object.entries(zones)){
   let local=s.sites.filter(v=>v.n&&v.area===k)
   assert.equal(z.capacity,local.reduce((n,v)=>n+v.c,0))
   assert(html.includes(regionTotals(z)))
   regionView(k);assert(sheet.innerHTML.includes(regionTotals(z)))
  }
  let k=s.office||'姫',i=s.sites.findIndex(v=>v.area===k&&v.n&&v.units.some(u=>u.low===6.6)),v=s.sites[i]
  let before=zones[k],unit=v.units[0]
  unit.off=true
  let app={i,receive:6.6,profile:3}
  s.apps.push({...app,w:10,state:2},{...app,w:15,state:1,early:4},{...app,w:5,state:1},{...app,w:-3,state:2,profile:15},{...app,w:-2,state:2,profile:12})
  dispatch=null
  let after=townStatus()
  assert.equal(after[k].mw,before.mw+17)
  assert.equal(after[k].capacity,before.capacity-unit.mw)
  for(let other of Object.keys(zones))if(other!==k)assert.equal(after[other].mw,zones[other].mw)
  delete unit.off
  assert.equal(townStatus()[k].capacity,before.capacity)
 }
 console.log('v37 regional totals: all areas, AI, modal, partial loads, storage and outages passed')
}
`,context)
