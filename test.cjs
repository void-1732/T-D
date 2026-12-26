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
s=init();let prior=risk();plan(1,2,6);for(let i=0;i<5;i++)next();assert.equal(s.edges.length,9);assert(risk()<prior)
plan(2,9,1);for(let i=0;i<9;i++)next();assert.equal(s.sites[9].d,120)
plan(3,9,1);for(let i=0;i<4;i++)next();assert.equal(s.sites[1].d,255);assert.equal(s.sites[9].n,0)
assert.equal(s.apps[0].state,4)
s=init();sign(2);assert.equal(study().gen[3],240)
for(let i=0;i<120;i++)next()
assert(Number.isFinite(s.cash));console.log('All scenarios passed')
`,context)
