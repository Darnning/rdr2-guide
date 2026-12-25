import {test} from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {existsSync} from 'node:fs'
import {byId,plan,blocked,missingAt,cost,treasure} from '../src/planner.js'
import {parse,fresh,finish,save,key,legacyKeys} from '../src/progress.js'
import {hops,locations,allowed,sources,clusters,stop} from '../src/map-adapter.js'
import {animals,gear,recipes,totals,materials} from '../data/kit.js'
import tasks from '../data/tasks.js'

const state=(updates={})=>Object.assign(fresh(),{cash:0,fund:0,bars:0,tasks:{A1:'done'}},updates)
const ids=s=>plan(s).route.map(x=>x.taskId)
const first=s=>ids(s)[0]
const block=(s,id)=>blocked(byId[id],s)
test('complete catalog, references, stable location IDs and acyclic chapter graph',()=>{
  assert.equal(Object.keys(byId).length,tasks.length)
  const seen=new Set(),stack=new Set(),links=new Set(),places=new Set()
  function walk(id){
    assert(!stack.has(id),id)
    const t=byId[id]
    assert(t,id)
    if(seen.has(id))return
    stack.add(id)
    for(const key of ['title','pre','reward','save','fail','why'])assert(t[key],id+key)
    assert(['S','S+','A'].includes(t.priority))
    assert(t.steps.length>=1&&t.steps.length<=5,id)
    assert(t.sources.length&&t.sources.every(k=>sources[k]),id)
    assert(!t.goal||gear[t.goal])
    for(const k of [t.start,...t.ends,...t.via,...stop(t,state({emerald:true})).sites]){
      assert(locations[k],id+' '+k)
      places.add(k)
    }
    for(const parent of t.req){if(t.priority!=='A')assert.notEqual(byId[parent].priority,'A');walk(parent)}
    stack.delete(id);seen.add(id)
  }
  tasks.forEach(t=>walk(t.id))
  assert.equal(places.size,Object.keys(locations).length)
  for(const [k,p] of Object.entries(locations)){
    assert(p.id===k&&p.zh&&p.en&&p.kind&&p.checkedAt&&p.hint&&p.links.length,k)
    assert(Number.isFinite(hops('camp',k)),k)
    assert(['exact_source','area','unverified'].includes(p.precision))
    assert.equal(p.coords,null)
    if(p.precision==='exact_source')assert.notEqual(p.links[0].provider,'guide')
    for(const l of p.links){
      assert(l.sourceLocationId&&allowed(l.url),l.url)
      if(l.provider!=='guide'){assert(!links.has(l.url),l.url);links.add(l.url)}
    }
  }
  for(const v of Object.values(sources))assert(allowed(v.url)&&v.checkedAt&&v.title,v.url)
  for(const url of ['http://www.rdr2.org/','javascript:alert(1)','https://www.rdr2.org.evil.com','https://user@www.rdr2.org','//guides4gamers.com'])assert(!allowed(url))
  console.log({tasks:tasks.length,locations:places.size,externalPOIs:links.size,sources:Object.keys(sources).length})
})
test('all V7 IDs covered or explicitly retired',()=>{
  if(!existsSync('.git')){
    const old='A1 A2 F01 A3 A4 M1 M2 M3 M4 M5 A8 A5 A6 A7 M7 U01 B4 B5 B6 B7 B8 B9 M10 C6 C5 C2 C3 C9 B2 C8 M9 Q01 M11 M12 M13 M14 M15 D3 D1 D4 D6 D7 D8 M17 M8 M6 CHARLES DEBT MARY M16 END BUG BOUNTY RIFLE'.split(' ')
    assert.deepEqual(old.filter(id=>!byId[id]),['B8','BUG'])
    return
  }
  const text=execFileSync('git',['show','4f507d3:index.html'],{encoding:'utf8'})
  const old=JSON.parse(text.match(/id="data"[^>]*>(.*?)<\/script>/)[1])
  assert.equal(Object.keys(old.rows).length,54)
  assert.equal(old.stages.flatMap(x=>x[3]).length,53)
  assert.deepEqual(Object.keys(old.rows).filter(id=>!byId[id]),['B8','BUG'])
})
test('fresh camp, nearby gold and gated services',()=>{
  const s=fresh()
  assert.equal(first(s),'A1');finish(s,'A1');assert.equal(first(s),'A2')
  for(const id of ['C3','B9','C9','U01','M11','M10','M13','A8','M17','M5'])assert(block(s,id))
})
test('one bar does not interrupt nearby Flatneck before unlocks',()=>{
  const s=state({at:'limp',bars:1,tasks:{A1:'done',A2:'done'},visible:{F01:true,M1:true}})
  assert.equal(first(s),'F01');assert.equal(stop(byId.F01,s).finish,'camp')
})
test('Valentine single shop and limited balance',()=>{
  const s=state({at:'val',cash:192})
  assert.deepEqual(ids(s).slice(0,2),['A5','RIFLE'])
  assert.equal(clusters(plan(s).route)[0].stops.length,2)
  s.cash=120;assert(!ids(s).includes('RIFLE'))
  s.cash=0;s.fund=9999;assert(block(s,'A5'))
})
test('camp lodging then tools, no double spending',()=>{
  const s=state({gear:{ledger:true},cash:225,fund:545})
  assert.deepEqual(ids(s).slice(0,2),['U01','B9'])
  s.cash=0;assert(!ids(s).includes('B9'))
  s.gear.dutch=true;assert.equal(cost(s).U01,325)
})
test('Hosea choices and northern marginal gold',()=>{
  const s=state({at:'lake',tasks:{M3:'done'}})
  assert.deepEqual(stop(byId.M3,s).ends,['lake','camp'])
  assert.equal(first(s),'B6')
  s.bars=3;assert.equal(first(s),'A8')
  assert.equal(cost(s).gap,984);assert.equal(cost(s).more,0)
  assert(block(s,'B4'));assert(block(s,'A2'))
  s.at='emer';assert.notEqual(plan(s).route[0].start,'ef')
  s.tasks.M5='done';assert.equal(plan(s).route[0].start,'ef')
  s.closed.ef=true;assert.notEqual(plan(s).route[0].start,'ef')
})
test('John cannot bypass prerequisites, wagon before detours, auto does not skip III',()=>{
  const s=state({visible:{M11:true,OIL2:true,OIL3:true,M13:true},focus:'M11'})
  assert(block(s,'M11'));assert(block(s,'OIL2'));assert(block(s,'M13'))
  s.tasks.A6='done';s.tasks.M9='done';assert.equal(first(s),'M11')
  finish(s,'M11');assert.equal(first(s),'OIL2')
  finish(s,'OIL2','auto');assert.equal(first(s),'OIL3');assert(block(s,'M13'))
  finish(s,'OIL3');assert.equal(first(s),'M13')
})
test('Sean does not grant rifle and party takes priority',()=>{
  const s=state({at:'val',cash:195,gear:{var:true},visible:{PARTY:true}})
  finish(s,'A6');assert(!s.gear.rifle);assert.equal(first(s),'PARTY')
  finish(s,'PARTY');assert.equal(first(s),'RIFLE')
})
test('Javier invitation survives shotgun ownership and deferral is reversible',()=>{
  const s=state({visible:{M10:true},gear:{shotgun:true}})
  assert(block(s,'M10'));finish(s,'A6');assert.equal(first(s),'M10')
  assert(block(s,'C6'));s.defer.M10=true;assert.notEqual(first(s),'M10')
  delete s.defer.M10;assert.equal(first(s),'M10')
})
test('one horse does not suppress buck or beaver',()=>{
  const s=state({at:'red',gear:{horse:true,var:true,stable:true}})
  assert(block(s,'C2')&&block(s,'B2'));assert(!block(s,'C3'));assert(!block(s,'C8'))
  s.gear.antler=true;s.cash=22;assert.equal(first(s),'C9');assert(!s.gear.trinket)
  s.gear.trinket=true;assert(block(s,'C9'))
})
test('seven recipes, 21 skins, 14 species, 19 delivered and already spent',()=>{
  assert.equal(Object.keys(recipes).length,7)
  assert.equal(Object.keys(animals).length,14)
  assert.equal(Object.values(totals).reduce((x,y)=>x+y),21)
  const s=state({materials:{...totals,iguana:0,panther:0},gear:{var:true,rifle:true,trinket:true,tools:true}})
  assert.deepEqual(materials(s).missing,{panther:1,iguana:1})
  assert.deepEqual(missingAt(s,'D4'),['iguana']);assert(block(s,'D1'));assert(block(s,'C8'))
  s.conditions.tonic=true;assert(!block(s,'M17'));s.crafted.tonic=true
  assert(block(s,'M17'));delete s.materials.buck;assert(!materials(s).missing.buck)
  s.gear.satchel=true;assert(block(s,'D4'));assert(!block(s,'D7'))
  s.gear.sold=true;assert(!block(s,'D8'));s.gear.made=true;assert(block(s,'D8'))
})
test('A filters, treasure opt-in and sequential maps',()=>{
  const s=state({at:'val',visible:{M6:true}})
  const before=first(s);assert(!plan(s).extras.length)
  s.prefs.near=true;assert.equal(first(s),before);assert(plan(s).extras.some(t=>t.id==='M6'))
  assert(treasure.every(id=>block(s,id)))
  s.prefs.treasure=true;s.cash=10
  for(const id of treasure){assert(!block(s,id));finish(s,id)}
  assert(!byId.BUG)
})
test('normal marker-driven chapter can close with no treasure, no equipment and no optional tasks',()=>{
  const s=state()
  for(const id of ['M1','M2','F01','M3','M4','M5','M9','Q01','DEBT','A6','M11','OIL2','OIL3','M12','M13','M14','SHEEP','M16','END']){
    if(byId[id].marker)s.visible[id]=true
    assert.equal(block(s,id),'',id);finish(s,id)
  }
  assert.deepEqual(ids(s),[])
})
for(const version of [5,6,7])test('V'+version+' migration preview, conflict, backup and semantic splits',()=>{
  const before=state({cash:245})
  const {out,notes,changes}=parse({version,tasks:{A6:'done',M15:'done',M3:'skip',M8:'skip',M11:'done',END:'done',B8:'done',A2:'done'},goals:{3:true},materials:{'鹿 Deer':4},urgent:{M10:true},prefs:{horse:'white',satchel:'later'}},before)
  assert.equal(before.cash,245);assert(notes.length&&changes.length)
  assert(out.defer.A2);assert(!out.tasks.END&&!out.tasks.M3&&!out.tasks.A2&&!out.gear.rifle&&!out.gear.lancaster)
  assert.equal(out.tasks.M8,'skip');assert.equal(out.materials.deer,4);assert(out.gear.horse)
  assert(!out.visible.M10&&!out.prefs.bag);assert.equal(out.cash,null)
  const store=new Map([[legacyKeys[0],'saved']])
  save({setItem:(...args)=>store.set(...args)},out,before)
  assert.equal(store.get(legacyKeys[0]),'saved')
  assert.deepEqual(parse(JSON.parse(store.get(key+'_backup'))).out,before)
})
test('unknown keys, prototype, invalid status, bad numbers fail closed',()=>{
  for(const patch of [{cash:'100'},{bars:-1},{materials:{deer:8}},{tasks:{M3:'skip'}},{at:'__proto__'},{gear:{var:'yes'}},{visible:{END:1}},{tasks:{M1:'auto'}},{version:9},JSON.parse('{"__proto__":{"bad":1}}')]){
    assert.throws(()=>parse({...fresh(),...patch}))
  }
})
test('deterministic ranking and valid first stop across regions and constraints',()=>{
  let n=0
  for(const at of Object.keys(locations))for(const cash of [null,0,72,225,545,1200])for(const bars of [null,0,3]){
    const s=state({at,cash,bars,visible:{M10:true,M13:true,OIL2:true,M5:true,M3:true},gear:{stable:true,ledger:true}})
    const initial=JSON.stringify(s),r=plan(s)
    assert.equal(JSON.stringify(s),initial);if(r.route.length)assert.equal(block(s,r.route[0].taskId),'')
    assert.equal(new Set(r.route.map(x=>x.taskId)).size,r.route.length)
    n++
  }
  console.log(n+' simulated states')
})
test('fresh state cannot force the six legacy quick actions; no cross-map detour for Watson',()=>{
  for(const id of ['U01','B9','M11','M13','M10','C9']){
    const s=fresh()
    s.focus=id
    if(byId[id].marker)s.visible[id]=true
    assert(block(s,id));assert(!ids(s).includes(id))
  }
  const s=state({at:'limp',tasks:{A1:'done',A2:'done'},cash:null,bars:null})
  assert.deepEqual(ids(s),[])
  s.at='watson';assert.equal(first(s),'C6')
})
test('oil wagon outranks a closer companion, and chapter review cannot be skipped',()=>{
  const s=state({tasks:{A6:'done',M11:'done'},visible:{OIL2:true,M10:true},focus:'M10'})
  assert.equal(first(s),'OIL2')
  assert.throws(()=>finish(s,'M16','skip'))
  assert.throws(()=>save({setItem:()=>{}},fresh(),true))
})
test('all independent unlocks and multiple entry points stay distinct',()=>{
  const g=locations
  assert.equal(new Set(['vd','vg','keane','smith','sheriff','stable','trap','max','cal','spring','islet'].map(k=>g[k].links[0].url)).size,11)
  for(const id of ['red','white','island','fen','buck'])assert.equal(g[id].precision,'area')
  assert.equal(g.limp.links[1].sourceLocationId,'17315')
  assert.notEqual(g.climb.precision,'exact_source')
  const s=state({at:'flat',cash:20,prefs:{...fresh().prefs,treasure:true},visible:{F01:true}})
  assert.equal(first(s),'A3')
  s.prefs.treasure=false;assert.equal(first(s),'F01')
})
test('transaction preview uses fund plus cash only once and marker escalation is monotonic',()=>{
  const s=state({at:'camp',cash:225,fund:545,gear:{ledger:true},bars:0})
  const before=structuredClone(s)
  assert.deepEqual(ids(s).slice(0,2),['U01','B9']);assert.deepEqual(s,before)
  s.tasks.M3='done';s.tasks.M4='done';s.visible.M5=true
  s.visible.M11=true;assert(block(s,'M11'))
  s.tasks.A6='done';s.tasks.M9='done'
  assert.equal(first(s),'M11')
})
test('a near Emerald Ranch mission is preferred to a long trip to a different Fence',()=>{
  const s=state({at:'emer',bars:2,tasks:{M3:'done',M4:'done'},visible:{M5:true}})
  assert.equal(first(s),'M5')
  finish(s,'M5')
  assert.equal(plan(s).route[0].routeStopId,'A8@ef')
})
