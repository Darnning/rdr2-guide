import tasks from '../data/tasks.js'
import {materials,animals} from '../data/kit.js'
import {stop,hops,region} from './map-adapter.js'

export const byId=Object.fromEntries(tasks.map(t=>[t.id,t]))
export const hunts=['C8','D1','D4','D6']
export const repeats=['A8','D7','M17',...hunts]
export const treasure=['A3','A4','B5','B7']
export const gold={A2:1,B4:2,B6:3,B7:2}
export const urgent=['OIL2','PARTY','M10','CHARLES','M11','MARY','OIL3','M13']
export const done=(s,id)=>['done','auto'].includes(s.tasks[id])
export const ledger=s=>s.gear.ledger||done(s,'M4')
export const stable=s=>s.gear.stable||done(s,'M3')
export const bag=s=>s.prefs.bag&&!materials(s).final
export const missingAt=(s,id)=>Object.keys(materials(s).missing).filter(a=>animals[a][2]===id)
export function cost(s){
  const g=s.gear
  const U01=g.travel?0:g.dutch?325:545
  const B9=g.tools||!bag(s)?0:225
  const A5=g.var?0:72,RIFLE=g.rifle?0:120,C9=g.trinket?0:22
  const build=U01+B9,personal=A5+RIFLE+C9
  // Donations count once. Optional wagon tiers, food and ammo are outside this minimum.
  const need=Math.max(0,build-(s.fund||0))+personal
  const gap=s.cash===null?null:Math.max(0,need-s.cash)
  const more=gap===null||s.bars===null?null:Math.max(0,gap-500*s.bars)
  return {U01,B9,A5,RIFLE,C9,build,personal,need,gap,more}
}
export function blocked(t,s){
  const id=t.id,g=s.gear,b=cost(s),route=stop(t,s)
  if(s.tasks[id])return {done:'已完成',auto:'已代办',missed:'已错过',skip:'已跳过'}[s.tasks[id]]
  if(done(s,'END'))return '已进章'
  if(s.defer[id])return '已暂缓'
  if((t.goal&&g[t.goal])||id==='C3'&&g.trinket||id==='M17'&&materials(s).final||id==='D8'&&g.made)return '目标已有'
  if(id==='C6'&&s.visible.M10&&!s.tasks.M10)return '先处理 Javier 邀请'
  const req=t.req.filter(r=>!done(s,r))
  if(req.length)return '先完成 '+req.join('、')
  if(id==='END'){
    const pending=tasks.filter(x=>x.required&&x.id!=='END'&&!done(s,x.id))
    if(pending.length)return '章末核对 '+pending.map(x=>x.id).join('、')
  }
  if(t.marker&&!s.visible[id])return s.visible[id]===false?'标记未出现':'待确认游戏标记'
  if(['U01','B9'].includes(id)&&!ledger(s))return '先开账本'
  if(['C3','C2','B2','FIT'].includes(id)&&!stable(s))return '先解锁马厩与狩猎'
  if(['C2','B2'].includes(id)&&s.prefs.horse!==(id==='C2'?'red':'white'))return '未选这匹马'
  if(treasure.includes(id)&&!s.prefs.treasure)return '未选额外寻宝'
  if(id==='A3'&&s.cash!==null&&s.cash<5)return '买图至少需 $5'
  if(id==='A7'&&!g.challenge)return '先核对挑战解锁'
  if(id==='A8'&&!s.bars)return s.bars===null?'待填未售金条':'没有金条'
  if(id==='C9'&&!g.antler)return '先确认持有鹿角'
  if(!route.sites.length)return '没有可用商店'
  if(['B9','M17',...hunts].includes(id)&&!bag(s))return '背包已完成或后补'
  if(['B4','B6','A2'].includes(id)){
    if(b.more===0||b.gap===0||!b.need)return '无需再采金'
    if(s.bars>0&&b.more===null)return '先核对变现'
    if(id!=='A2'&&b.more===null)return '先核对资金'
    if(id!=='A2'&&!stable(s)&&!['north','lake','pass'].includes(region(s.at)))return '建议结合猎熊北行'
  }
  if(id==='D7'){
    if((g.gator||g.sold||g.saddle||g.made)&&g.meat)return '无需再猎鳄鱼'
    if(!g.rifle)return '先核对大型步枪'
  }
  if(id==='D8'&&!g.gator&&!g.sold)return '缺完美鳄鱼皮'
  if(id==='FIT'&&!g.made)return '先确认马鞍已制作'
  if(id==='M17'&&(!g.tools||!materials(s).ready.length))return g.tools?'尚无可制配方':'缺皮革工具'
  if(hunts.includes(id)){
    const missing=missingAt(s,id)
    if(!missing.length)return '本区材料已齐'
    if(!missing.some(a=>g[animals[a][1]]))return '缺对应武器'
    if(!g.trinket&&hops(s.at,route.start)>0)return '先制饰品，途中可顺猎'
  }
  if(['A5','RIFLE','C9'].includes(id)&&!(s.cash>=b[id]))return s.cash===null?'待填现金':'个人现金不足'
  if(['U01','B9'].includes(id)&&s.cash+s.fund<b[id])return s.cash===null||s.fund===null?'待核资金':'建设余额不足'
  return ''
}
function rank(t,s){
  const x=stop(t,s),id=t.id,d=hops(s.at,x.start),b=cost(s)
  const near=d===0?'同区连办':d===1?'相邻行程':'跨区'
  let score=({A1:150,A2:140,M1:122,M2:112,M3:157,M4:166,M5:116,F01:109,
    U01:205,B9:150,A5:118,RIFLE:116,C3:131,C9:212,M17:144,
    A6:122,M9:115,M12:112,Q01:104,DEBT:110,M14:102,M15:87,SHEEP:94,M16:137,END:90,
    B6:119,B4:96,A7:87,C2:99,B2:88,C6:76,D7:69,D8:111,FIT:126})[id]??65
  let why=t.reward
  if(id==='A1'&&s.at==='camp'&&!Object.keys(s.tasks).length&&!ledger(s))score=275
  if(id==='A1'&&(s.at!=='camp'||Object.keys(s.tasks).length||ledger(s)))score=5
  if(id==='A2'&&!stable(s)&&d<=1)score=155
  if(id==='F01'&&!d)score=s.at==='flat'?160:151
  if(['A5','RIFLE'].includes(id)&&!d){score=id==='A5'?232:231;why='本地枪店，现金可覆盖原价'}
  if(id==='A8'){score=b.gap===0&&d?45:d>1&&b.more>0?125:190;why='先卖库存，金条未计入现金'}
  if(id==='B6'&&['lake','north'].includes(region(s.at))){score=202;why='已在北部，预算还有缺口，先拿三根'}
  if(id==='B4'&&region(s.at)==='north'&&done(s,'B6'))score=175
  if(id==='B9'&&!s.gear.travel&&s.cash+s.fund<b.build)score=42
  if(id==='M5'&&s.bars&&d<=1)score=210
  if(id==='A8'&&s.bars&&b.gap===0&&d===0)score=90
  if(id==='U01'&&!d)score=260
  if(id==='C9')why='鹿角还没有变成永久加成'
  if(id==='M17')why='已有材料与条件，可以直接制作'
  if(hunts.includes(id))why='只补 '+missingAt(s,id).map(a=>animals[a][0].split(' ')[0]).join('、')
  if(id==='A6'&&s.at==='camp'&&s.visible.M3)score-=10
  if(treasure.includes(id)){score=id==='A3'&&!d?165:80;why='已选寻宝，按图推进'}
  if(urgent.includes(id)){
    score=1500-urgent.indexOf(id)*150
    why=['OIL2','M11'].includes(id)?'避免油车被代办':id==='M13'?'尽早解锁手动标记':'已确认的剧情机会'
  }
  if(id==='C6'&&d>1&&s.focus!==id)score=-1
  if(id==='A8'&&b.gap===0&&d)score=-1
  if(id==='D7'&&d>1&&(s.gear.saddle||s.gear.made||s.gear.gator||s.gear.sold))score=-1
  if(id==='A1'&&score===5)score=-1
  if(s.focus===id&&!urgent.includes(id)){score=360;why='你指定的下一站'}
  return {...x,score:score-23*d,why:near+' · '+why}
}
// A projection reserves shared money. Never mutate inventory, mark future missions
// available, or assume the user collected bars, crafted gear or chose a reward.
export function plan(state){
  const s=structuredClone(state),route=[],used=new Set()
  const start=state.at
  for(let n=0;n<5;n++){
    const choices=tasks.filter(t=>!used.has(t.id)&&!blocked(t,s)&&
      (t.priority!=='A'||treasure.includes(t.id)||s.focus===t.id)&&
      !(t.id==='A1'&&n>0))
      .map(t=>rank(t,s)).sort((a,b)=>b.score-a.score)
    if(!choices.length)break
    const x=choices[0],id=x.taskId
    if(x.score<0)break
    route.push(x)
    used.add(id)
    const c=cost(s)
    if(['A5','RIFLE','C9'].includes(id)){s.cash-=c[id];s.gear[byId[id].goal]=true}
    if(['U01','B9'].includes(id)){
      const use=Math.min(s.fund||0,c[id])
      if(s.fund!==null)s.fund-=use
      if(c[id]>use)s.cash-=c[id]-use
      s.gear[byId[id].goal]=true
    }
    s.at=x.finish
    if(gold[id]||['A3','A8','M5','END','M3','A6','M11','OIL2','M10','PARTY','M16','SHEEP'].includes(id))break
  }
  const visits=[start,...route.flatMap(x=>[x.start,x.finish])].map(region).filter(Boolean)
  const extras=state.prefs.near?tasks.filter(t=>t.priority==='A'&&!treasure.includes(t.id)&&!used.has(t.id)
    &&!blocked(t,state)&&visits.includes(region(t.start))).slice(0,3):[]
  return {route,extras}
}
