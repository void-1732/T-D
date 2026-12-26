const assert=require('node:assert/strict'), vm=require('node:vm'),fs=require('node:fs')
const src=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
let saved
const context={assert,console,navigator:{},window:{scrollTo(){}},localStorage:{setItem(k,v){saved=v},getItem(){return saved}},setTimeout(){},clearTimeout(){},sheet:{showModal(){},close(){}}}
for(let k of ['topbar','page','tabs','quote','toast','fromSite','toSite'])context[k]={}
vm.runInNewContext(src+`
assert(study().ok)
assert.equal(study(s,s.apps[0]).over[2],70)
assert(study(s,s.apps[1]).ok)
function plan(k,i,b){fromSite.value=i;toSite.value=b;build(k,i,b);assert(!quote.innerHTML.includes('disabled'),quote.innerHTML);order()}
plan(0,2);assert.equal(s.cash,136);review(0);sign(0);assert.equal(s.apps[0].state,1)
next();next();assert.equal(s.apps[0].state,1);next();assert.equal(s.apps[0].state,2)
assert.equal(s.sites[2].c,435)
s=JSON.parse(localStorage.getItem(key));assert.equal(study().load[2],355)
for(let i=0;i<5;i++)go(i)
s=init();let prior=risk();plan(1,2,6);for(let i=0;i<5;i++)next();assert.equal(s.edges.length,987);assert(risk()<prior)
plan(2,9,1);for(let i=0;i<9;i++)next();assert.equal(s.sites[9].d,120)
plan(3,9,1);for(let i=0;i<4;i++)next();assert.equal(s.sites[1].d,255);assert.equal(s.sites[9].n,0)
assert.equal(s.apps[0].state,4)
s=init();sign(2);assert.equal(study().gen[3],240)
for(let i=0;i<120;i++)next()
assert(Number.isFinite(s.cash));console.log('All scenarios passed')
s=init();assert.equal(s.sites.filter(v=>v.n).length,915);assert.equal(s.edges.length,986)
assert.equal(s.sites.filter(v=>v.kv===77&&v.n).length,803)
let fake={}, documentStub={getElementById(k){return fake[k]??={}}}
globalThis.document=documentStub
go(0)
function shown(){return +fake.caption.textContent.split(' ')[0]}
assert.equal(shown(),112)
for(let kv of [500,275,154,77]){voltage(kv);assert.equal(shown(),s.sites.filter(v=>v.n&&v.kv===kv).length)}
for(let area of Object.keys(areas)){region(area);assert(zoom>=2.45);assert(shown()>0);assert(!fake.network.innerHTML.includes('NaN'))}
region('');scaleAt(3);assert(zoom===3)
results('上牧');assert(fake.hits.innerHTML.includes('上牧'))
let low=s.sites.findIndex(v=>v.code==='北A')
locate(low);assert(fake.network.innerHTML.includes('木代'));site(low);assert(sheet.innerHTML.includes('77 / 22'))
plan(0,low);let oldCap=s.sites[low].c;next();next();next();assert.equal(s.sites[low].c,oldCap+30)
let old=seed();old.apps[1].state=2;old.jobs.push({kind:0,i:2,end:3});s=expand(old);assert.equal(s.apps[1].state,2);assert.equal(s.jobs[0].i,2);assert.equal(expand(s).edges.length,986)
console.log('Map layers, zoom, lookup, migration and 77kV passed')

s=init()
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
`,context)
