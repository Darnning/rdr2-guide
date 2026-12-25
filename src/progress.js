import {byId,repeats} from './planner.js'
import {animals,recipes,gear,totals} from '../data/kit.js'
import locations from '../data/locations.js'

export const key='rdr2v8_story'
export const legacyKeys=['rdr2v7_exec','rdr2v6_exec','rdr2v5_linked']
export function fresh(){
  return {version:8,at:'camp',cash:null,fund:null,bars:null,focus:'',emerald:false,
    tasks:{},visible:{},gear:{},materials:{},conditions:{},crafted:{},defer:{},closed:{},
    prefs:{horse:'red',bag:true,treasure:false,near:false}}
}
const oldGoals=['travel','tools','belt','horse','var','rifle','lancaster','shotgun','trinket','satchel','deadeye','saddle']
const dict=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)
const check=(ok,k)=>{if(!ok)throw Error('格式或数值无效 · '+k)}
const validMoney=(x,max)=>x===null||Number.isFinite(x)&&x>=0&&x<=max
export function statusOK(id,value){
  return value==='done'&&!repeats.includes(id)||value==='auto'&&id==='OIL2'||
    ['skip','missed'].includes(value)&&!byId[id].required&&!repeats.includes(id)
}
export function parse(raw,current=fresh()){
  check(dict(raw)&&[5,6,7,8].includes(raw.version)&&dict(raw.tasks),'version / tasks')
  const out=fresh(),notes=[],old=raw.version!==8
  const entries=k=>{check(raw[k]===undefined||dict(raw[k]),k);return Object.entries(raw[k]??{})}
  if(!old){
    for(const k of Object.keys(out))check(Object.hasOwn(raw,k),k)
    for(const k of Object.keys(raw))check(Object.hasOwn(out,k),k)
    for(const k of ['cash','fund','bars']){
      check(validMoney(raw[k],k==='bars'?999:99999999)&&(k!=='bars'||raw.bars===null||Number.isInteger(raw.bars)),k)
      out[k]=raw[k]
    }
    check(typeof raw.at==='string'&&(!raw.at||Object.hasOwn(locations,raw.at)),'地点')
    check(typeof raw.focus==='string'&&(!raw.focus||Object.hasOwn(byId,raw.focus)),'下一站')
    check(typeof raw.emerald==='boolean','翡翠牧场')
    out.at=raw.at;out.focus=raw.focus;out.emerald=raw.emerald
  }
  for(const [id,v] of entries('tasks')){
    if(old){
      check(['done','skip'].includes(v),id)
      if(!Object.hasOwn(byId,id)||['END','M11','M13','DEBT','M16','M17','D8','A2','B4','B6','B7'].includes(id)||repeats.includes(id)){
        if(['A2','B4','B6','B7'].includes(id))out.defer[id]=true
        notes.push(id+' 旧状态 '+v+' 需重核（拆分、库存或重复服务）')
        continue
      }
      if(v==='skip'&&byId[id].required){notes.push(id+' 主线跳过已恢复');continue}
    }
    check(Object.hasOwn(byId,id)&&statusOK(id,v),id)
    out.tasks[id]=v
    if(old&&v==='done'&&byId[id].goal)notes.push(id+' 目标请另核实')
  }
  const pools={visible:Object.keys(byId).filter(id=>byId[id].marker),gear:Object.keys(gear),
    conditions:Object.keys(recipes).slice(0,-1),crafted:Object.keys(recipes),defer:Object.keys(byId),closed:['vg','rg','sg','rf','ef','vf','sf','vs','stable']}
  if(!old){
    for(const [k,list] of Object.entries(pools))for(const [name,v] of entries(k)){
      check(list.includes(name)&&typeof v==='boolean',name)
      if(k==='defer')check(!out.tasks[name]||!v,name)
      out[k][name]=v
    }
  }else{
    for(const [id,v] of entries('goals')){
      check(typeof v==='boolean',id)
      if(Object.hasOwn(oldGoals,id)&&/^\d+$/.test(id))out.gear[oldGoals[id]]=v
      else notes.push('忽略旧目标 '+id)
    }
    for(const [id,v] of entries('deferred')){
      check(typeof v==='boolean',id)
      if(v&&Object.hasOwn(byId,id)&&!out.tasks[id])out.defer[id]=true
    }
    if(entries('urgent').length)notes.push('旧插队不证明任务出现，请重选标记')
    notes.push('资金与位置需重填。仅迁移明确勾选的装备，未推断掉落。')
    out.at=''
  }
  for(const [k,v] of entries('materials')){
    const a=old?Object.keys(animals).find(a=>animals[a][0]===k||k===a):k
    if(old&&!a){notes.push('忽略旧材料 '+k);continue}
    check(Object.hasOwn(animals,a)&&Number.isInteger(v)&&v>=0&&v<=totals[a],k)
    out.materials[a]=v
  }
  for(const [k,v] of entries('prefs')){
    if(old&&k==='satchel'){check(['now','later'].includes(v),k);out.prefs.bag=v==='now';continue}
    if(old&&!['horse','treasure'].includes(k))continue
    if(old&&k==='horse'&&v==='keep'){out.prefs.horse='keep';notes.push('保留现有马');continue}
    check(Object.hasOwn(out.prefs,k)&&(k==='horse'?['red','white','keep'].includes(v):typeof v==='boolean'),k)
    out.prefs[k]=v
  }
  const changes=[]
  for(const k in out){
    if(dict(out[k])){
      for(const n of new Set([...Object.keys(current[k]),...Object.keys(out[k])])){
        if(current[k][n]!==out[k][n])changes.push(k+'.'+n+' '+(current[k][n]??'—')+' → '+(out[k][n]??'—'))
      }
    }else if(out[k]!==current[k])changes.push(k+' '+(current[k]??'—')+' → '+(out[k]??'—'))
  }
  return {out,notes,changes}
}
export function save(storage,next,backup){
  if(backup)check(backup.version===8,"备份")
  if(backup)storage.setItem(key+'_backup',JSON.stringify(backup))
  storage.setItem(key,JSON.stringify(next))
}
export function finish(s,id,value='done'){
  check(Object.hasOwn(byId,id)&&statusOK(id,value),id)
  s.tasks[id]=value
  delete s.visible[id]
  delete s.defer[id]
  if(s.focus===id)s.focus=''
}
