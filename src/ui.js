
import tasks from '../data/tasks.js'
import {gear,animals,recipes,materials,totals,tools} from '../data/kit.js'
import {allowed,locations as loc,sources,clusters,stop} from './map-adapter.js'
import {byId,plan,blocked,gold,missingAt,repeats,hunts,cost,urgent,done} from './planner.js'
import {key,legacyKeys,parse,save,finish,fresh,statusOK} from './progress.js'

const $=id=>document.getElementById(id)
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const btn=(act,text,v='',cls='')=>`<button class="${cls}" data-act="${act}" data-id="${v}">${text}</button>`
const link=(url,label,cls='')=>allowed(url)?`<a class="link ${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`:'<small>链接不可用，请用英文名查找。</small>'
const opts=(choices,x)=>Object.entries(choices).map(([k,label])=>`<option value="${k}" ${x===k?'selected':''}>${esc(label)}</option>`).join('')
const check=(k,text,v)=>`<label class="check"><input type="checkbox" data-field="${k}" ${v?'checked':''}>${esc(text)}</label>`
const panel=(title,body)=>`<section class="panel"><h2>${title}</h2>${body}</section>`
const money=x=>x===null?'未知':'$'+x.toFixed(2).replace(/\.00$/,'')
const name=id=>loc[id]?.zh||'位置未知'
const title=t=>t.id==='A1'?'独立存档':t.title.split(' · ')[0]
const dialog=document.querySelector('dialog')
const tabs={home:'行程',index:'全章索引',bag:'背包',state:'游戏状态',data:'进度'}
const labels={done:'已完成',skip:'已跳过',missed:'已错过',auto:'已代办',yes:'标记已出现',no:'尚未出现','':'未知'}
let s=fresh(),history=[],tab='home',selected='',query='',grade='',hide=true,draft,legacy='',pending='',storageError=false
function notice(text=''){$('notice').textContent=text}
try{
  const raw=localStorage.getItem(key)
  if(raw)s=parse(JSON.parse(raw)).out
  legacy=legacyKeys.find(k=>localStorage.getItem(k))||''
}catch{storageError=true;notice('本地记录无法读取，已停止写入。请保留原记录，在可写环境恢复。')}
function commit(change,{follow=true,backup=false,message=''}={}){
  const prev=s,next=structuredClone(s)
  change(next)
  if(next.focus&&blocked(byId[next.focus],next))next.focus=''
  try{parse(next)}catch(e){notice(e.message);return false}
  if(storageError&&backup){notice('本地存储不可写，未替换进度。');return false}
  if(!storageError)try{save(localStorage,next,backup?prev:null)}
  catch{
    if(backup){notice('无法备份，未替换进度。请先导出并检查存储空间。');return false}
    storageError=true
  }
  history.push(prev)
  if(history.length>40)history.shift()
  s=next
  if(follow)selected=''
  notice(storageError?'当前仅在内存中，离开前请导出进度。':message)
  render()
  return true
}
function openModal(label,body){
  $('modal').innerHTML=`<div class="line"><h2 id="dialogTitle">${esc(label)}</h2>${btn('close','关闭')}</div>`+body
  if(!dialog.open)dialog.showModal()
}
function context(){
  $('nav').innerHTML=Object.entries(tabs).map(([id,n])=>btn('tab',n,id,id===tab?'active':'')).join('')
  $('undo').disabled=!history.length
  const places={'':'请选择位置',...Object.fromEntries(Object.entries(loc).filter(([id])=>id!=='next'||s.at==='next').map(([k,v])=>[k,v.zh+' · '+v.en]))}
  $('context').innerHTML=`<label>当前位置<select id="at">${opts(places,s.at)}</select></label>
    ${btn('money','现金 '+money(s.cash)+'　营地 '+money(s.fund)+'　金条 '+(s.bars??'?'))}
    ${btn('tab','同步游戏标记','state','spacer')}
    ${legacy&&!history.length&&!Object.keys(s.tasks).length?btn('legacy','查看旧版进度','','primary'):''}`
}
function locationCard(id){
  const p=loc[id]
  const level={exact_source:'来源选点',area:'区域参考',unverified:'待核位置'}[p.precision]
  return `<div class="place"><div class="line"><strong>${esc(p.zh)}</strong><span class="tag">${level}</span></div>
    <p class="small">${esc(p.en)} · ${esc(p.kind)}</p><p>${esc(p.hint)}</p>
    <div class="actions">${p.links.map(l=>link(l.url,({guide:'来源 '+new URL(l.url).hostname.replace('www.',''),Guides4Gamers:'条目 #'+l.sourceLocationId,'GTA Boss':'地图直达'})[l.provider])).join('')}
    ${btn('copy','复制英文',id)}</div>
    ${p.links.some(l=>l.provider==='Guides4Gamers')?'<small>打开条目后，点名称右侧图钉 Show on the map。</small>':''}</div>`
}
function itinerary(route,extras){
  const stops=[...route]
  if(selected&&!route.some(x=>x.taskId===selected))stops.push(stop(byId[selected],s))
  const groups=clusters(stops)
  return `<section class="route"><div class="line"><h3>行程图 · ${route.length} 站</h3>
    <span class="quiet">虚线为访问顺序，非道路导航 · 完成后重算</span></div>
    <div class="track">${btn('where','起点<br>'+esc(name(s.at)),'','origin')}
    ${groups.map(g=>`<div class="group">${g.stops.map(x=>{
      const n=route.findIndex(y=>y.routeStopId===x.routeStopId)
      return btn('select',`<span class="num">${n<0?'☆':n+1}</span><span><strong>${esc(name(x.start))}</strong><small>${n<0?'查看 · ':''}${esc(title(byId[x.taskId]))}</small></span>`,x.taskId,x.taskId===selected?'selected':'')
    }).join('')}</div>`).join('')}</div>
    ${extras.length?'<div class="actions">顺路可选 '+extras.map(t=>btn('select',esc(title(t)),t.id)).join('')+'</div>':''}
    </section>`
}
function nextCard(item){
  if(!item)return `<section class="hero"><div><div class="eyebrow">CHAPTER 02　 /　HORSESHOE OVERLOOK</div>
    <h1>${done(s,'END')?'第二章已收尾':'核对游戏里的标记'}</h1><p>${done(s,'END')?'进度已保留，随时可以导出。':'查看地图和营地，确认出现的黄色或白色标记。也可检查暂缓项目。'}</p>
    ${btn('tab',done(s,'END')?'备份进度':'更新游戏状态',done(s,'END')?'data':'state','primary')}</div></section>`
  const t=byId[item.taskId],p=loc[item.start],l=p.links[0]
  return `<section class="hero"><div><div class="eyebrow">CHAPTER 02　 /　下一站　 ·　${t.priority}　${t.id}</div>
    <h1>${esc(t.title)}</h1><p>${esc(p.zh)} · ${esc(p.en)}</p>
    <p>${esc(item.why)}</p>
    ${urgent.includes(t.id)||['END','SHEEP','B4','D6','C2','B2','M14','A6'].includes(t.id)?'<p class="saveHint">存档 · '+esc(t.save)+'</p>':''}
    <div class="actions">
    ${btn('select','查看步骤 ↓',t.id,'primary')}
    ${l.provider==='guide'?link(l.url,'图文'):link(l.url,l.provider==='GTA Boss'?'打开地图':'地图条目')}
    ${btn('defer','暂缓',t.id)}</div></div></section>`
}
function huntList(keys){
  const {missing}=materials(s)
  return keys.map(a=>{
    const [label,gun,task,hint]=animals[a]
    return `<div class="entry"><strong>${esc(label)} × ${missing[a]}</strong>　<span class="tag">${s.gear[gun]?'✓ ':'缺 '}${tools[gun]}</span>
      <p class="small">${esc(hint)}</p>${tab==='bag'?btn('select','看猎区 · '+name(byId[task].start),task):''}</div>`
  }).join('')
}
function detail(id,route){
  if(!id)return ''
  const t=byId[id],x=stop(t,s),reason=blocked(t,s),sites=[...new Set([x.start,...t.via,...x.ends])]
  const i=route.findIndex(r=>r.taskId===id)
  const following=route[i<0?0:i+1]
  const missing=t.req.filter(k=>!done(s,k))
  const own={M10:'shotgun',M15:'lancaster',M9:'shotgun',A6:'rifle',M14:'belt',M13:'deadeye'}[id]
  return `<section id="detail" class="grid" tabindex="-1"><article class="panel">
  <div class="line"><span class="eyebrow">${id}　/　${t.priority}　·　${reason||'可以安排'}</span>${i!==0&&route.length?btn('return','回到推荐'):''}</div>
  <h2>${esc(t.title)}</h2><p class="small">${name(x.start)}${x.ends.length===1&&x.finish===x.start?' · 当地完成':' → '+x.ends.map(name).join(' 或 ')}</p>
  <div class="warn"><b>存档</b>　${esc(t.save)}</div>
  <p><b>条件</b>　${esc(t.pre)}</p>
  ${missing.length?'<div class="actions">'+missing.map(k=>btn('select','先看 '+title(byId[k]),k)).join('')+'</div>':''}
  <ol>${t.steps.map(a=>'<li>'+esc(a)+'</li>').join('')}</ol>
  ${hunts.includes(id)?huntList(missingAt(s,id)):''}
  <p><b>确认</b>　${esc(t.reward)}</p>
  ${id==='M16'?'<div class="warn">当前记录 · '+['MARY','M10','CHARLES','OIL2'].map(k=>title(byId[k])+' '+(labels[s.tasks[k]]||'待核对')).join(' / ')+'</div>':''}
  ${id==='M17'?'<p>已满足条件与材料 · '+(materials(s).ready.map(k=>recipes[k][0]).join('、')||'暂无')+'</p>':''}
  ${own?check('gear.'+own,gear[own],s.gear[own]):''}
  <div class="actions">
  ${!reason?btn('complete',repeats.includes(id)?'更新成果':'完成并继续',id,'primary'):''}
  ${s.tasks[id]?btn('reset','恢复未完成',id):s.defer[id]?btn('reset','恢复安排',id):btn('defer','暂缓',id)}
  ${!reason&&i!==0?btn('focus','设为下一站',id):''}
  ${t.marker||!s.tasks[id]?btn('sync','同步实际进度',id):''}
  ${!t.required&&!repeats.includes(id)&&!s.tasks[id]?btn('skip','跳过',id):''}
  ${(hunts.includes(id)||['M17','B9'].includes(id))?btn('tab','背包明细','bag'):''}
  </div>
  ${following?'<div class="actions">'+btn('select','接着看 → '+title(byId[following.taskId]),following.taskId)+'</div>':''}
  <details><summary>为什么现在做 · 失败补救</summary><p>${esc(t.why)}</p><p>${esc(t.fail)}</p></details>
  <details><summary>来源与核对日期 · 2026-12-24</summary><p class="small">外部攻略可能含后续剧情。未做 PC 存档实测。</p><div class="actions">${t.sources.map(k=>link(sources[k].url,sources[k].title)).join('')}</div></details>
  </article><aside class="panel"><h2>地点与入口</h2>
  <p class="small">仅在来源站显示地图。打不开时，按下方地标在游戏内设路标。</p>
  ${sites.map(locationCard).join('')}
  ${x.sites.length>1?'<details><summary>其他可用地点</summary>'+x.sites.slice(1).map(locationCard).join('')+'</details>':''}
  </aside></section>`
}
function home(){
  const {route,extras}=plan(s)
  selected||=route[0]?.taskId||''
  const question=done(s,'END')?'':!s.at?'你现在在哪？先选上方位置。':s.cash===null?'现金还有多少？填入后再判断采购与采金。':s.bars===null?'有未卖出的金条吗？没有请填 0。':s.fund===null?'账本里有多少钱？营地资金只能抵建设费用。':''
  const wait=Object.keys(s.defer).filter(k=>s.defer[k]).length
  const reminders=tasks.filter(t=>t.marker&&!s.tasks[t.id]&&!s.defer[t.id]&&s.visible[t.id]===undefined&&
    (s.at===t.start||['F01','M1','M2'].includes(t.id)&&!done(s,'M3'))&&t.priority!=='A'&&!t.req.some(id=>!done(s,id)))
  return nextCard(route[0])+`<div class="actions">${question?btn(s.at?'money':'where',question):''}
    ${wait?btn('tab','暂缓 '+wait+' 项 · 查看','state'):''}
    ${selected&&byId[selected].marker&&!s.visible[selected]&&!s.tasks[selected]?btn('sync','核对标记',selected):''}</div>
    ${!done(s,'END')&&reminders.length&&!route.some(x=>urgent.includes(x.taskId))?
    '<details class="reminders"><summary>核对游戏标记 · '+reminders.slice(0,3).map(t=>esc(title(t))).join(' / ')+'</summary><div class="actions">'+reminders.map(t=>btn('sync',title(t),t.id)).join('')+'</div></details>':''}`+itinerary(route,extras)+detail(selected,route)
}
function catalog(){
  const norm=v=>v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’‘\s-]/g,'')
  const list=tasks.filter(t=>{
    const names=[...stop(t,s).sites,...t.ends,...t.via,t.start].map(k=>loc[k].en+loc[k].zh+(loc[k].aliases||[]).join('')).join(' ')
    const keys=Object.values(animals).filter(a=>a[2]===t.id).flat().join(' ')
    return (!grade||grade===t.priority)&&(!hide||!!query||!s.tasks[t.id])&&norm([t.id,t.title,t.reward,t.pre,t.steps.join(' '),names,keys].join(' ')).includes(norm(query))
  })
  return list.map(t=>btn('select',`<span>${t.priority}　${esc(t.title)}<small>${t.id} · ${name(stop(t,s).start)}</small></span><span>${blocked(t,s)||'可安排'}</span>`,t.id,'item'+(selected===t.id?' selected':''))).join('')||'<p>没有匹配项，试试英文地点或清除筛选。</p>'
}
function indexView(){
  return panel('全章索引',`<p class="small">仅筛选清单，不改变下一站。搜索也会查找已完成的项目。</p>
    <div class="row"><input type="search" id="search" value="${esc(query)}" placeholder="地点、任务、动物或编号" aria-label="搜索">
    <select id="grade" aria-label="优先级">${opts({'':'全部级别','S+':'S+','S':'S','A':'A'},grade)}</select>
    ${check('hide','隐藏已处理',hide)}</div><div id="catalog">${catalog()}</div>`)
}


function bagView(){
  const {missing,spent,ready,unlocked,final}=materials(s)
  const n=Object.values(missing).reduce((a,b)=>a+b,0)
  const listed=Object.keys(missing)
  return panel('皮尔逊 · Pearson　'+(21-n)+' / 21',
    `<p>只记已交给 Pearson 制作的完美皮，包含做掉的份数。捕兽人另计。已做配方会抵扣缺口。</p>
    <div class="row">${check('prefs.bag','本章补背包',s.prefs.bag)}${check('gear.tools','已买工具',s.gear.tools)}${check('gear.satchel','已有最终背包',s.gear.satchel)}</div>
    <h3>还缺 ${n} 份 · ${listed.length} 种</h3>
    <p class="small">先看三星与图鉴。搜索区和时段只作建议。重要皮料先交付，别为最后一张反复读档。</p>
    <div class="cols">${huntList(listed)}</div>`)+
    panel('累计交付',`<div id="bagRecord" class="cols">${Object.entries(animals).map(([a,r])=>`<label class="line entry">${r[0]}<span>
    <input type="number" min="0" max="${totals[a]}" data-field="materials.${a}" value="${s.materials[a]||0}"> / ${totals[a]}</span></label>`).join('')}</div>`)+
    panel('逐项解锁与制作',Object.entries(recipes).map(([k,[label,req,list]])=>`<div class="entry">
    <h3>${label}　<span class="tag">${final||s.crafted[k]?'已制':ready.includes(k)&&s.gear.tools?'现在可制':unlocked[k]?'再核对材料和工具':'待解锁'}</span></h3>
    <p>${list.split(' ').map(a=>animals[a][0]+' '+((s.materials[a]||0)>(spent[a]||0)?'✓':'')).join('　')}</p><div class="row">
    ${k==='legend'?req:check('conditions.'+k,req,s.conditions[k])}${check('crafted.'+k,'已制作',s.crafted[k])}</div></div>`).join('')+
    '<p class="small">✓ 代表仍有可用份额。多个可制配方可能共用同一张皮，每做一件就更新一次。工具 $225，马车升级另计。</p>'+link(sources[35].url,'配方图文'))
}
function statusSelect(t){
  const id=t.id
  const choices=Object.fromEntries(Object.entries(labels).filter(([k])=>!k||statusOK(id,k)||t.marker&&['yes','no'].includes(k)))
  return `<select aria-label="${id} 游戏进度" data-status="${id}">${opts(choices,s.tasks[id]||(s.visible[id]===undefined?'':s.visible[id]?'yes':'no'))}</select>`
}
function stateView(){
  const wait=tasks.filter(t=>s.defer[t.id])
  const progress=tasks.filter(t=>t.marker).sort((a,b)=>Number(urgent.includes(b.id))-Number(urgent.includes(a.id)))
  return (wait.length?panel('暂缓中 · 条件已恢复时点选',wait.map(t=>btn('reset','恢复 '+title(t),t.id)).join(' ')):'')+
    panel('游戏里的任务标记',`<p>只需更新已出现或已做的项目。游戏存档优先，标记不能越过前置。选择已完成只同步剧情，不会推断装备。</p>
    <div class="actions">${btn('tab','返回行程','home','primary')}${btn('jump','装备与偏好','equipment')}</div>
    <div class="cols">${progress.map(t=>`<div class="entry line"><span>${t.id} · ${esc(title(t))}</span>${statusSelect(t)}</div>`).join('')}</div>`)+
    `<div id="equipment">`+panel('装备与解锁',`<p>以轮盘、账本和马厩为准。已拥有等效替代品也可勾选。</p><div class="cols">${Object.entries(gear).map(([k,n])=>check('gear.'+k,n,s.gear[k])).join('')}</div>`)+
    panel('路线偏好',`<label>主马 <select data-field="prefs.horse">${opts({red:'红栗色阿拉伯马',white:'白色阿拉伯马',keep:'保留现有马'},s.prefs.horse)}</select></label>
      ${check('prefs.bag','本章补背包，关闭可留到第三章',s.prefs.bag)}
      ${check('prefs.treasure','主动寻找 Jack Hall 宝藏',s.prefs.treasure)}
      ${check('prefs.near','附带显示同行程 A 级项目',s.prefs.near)}
      ${check('emerald','已确认翡翠牧场黑市开放',s.emerald)}
      <details><summary>临时排除关门或不可达的商店</summary><div class="cols">${['vg','rg','sg','rf','ef','sf','vf','vs','stable'].map(k=>check('closed.'+k,'停用 '+name(k),s.closed[k])).join('')}</div></details>
      ${btn('tab','查看新行程','home','primary')}`)+'</div>'
}
function dataView(){
  return panel('进度与备份',`<p>只存在当前站点的浏览器中，清除网站数据会丢失。跨设备请导出 JSON。导入时先核对变化，确认后整份替换，不会清除 V5–V7 原记录。</p>
    <p>已记录 ${Object.keys(s.tasks).length} 项 · 本次可撤销 ${history.length} 步</p>
    <div class="actions">${btn('export','导出 V8','','primary')}${btn('import','导入 V5–V8')}${legacy?btn('legacy','预览旧版记录'):''}
    ${btn('backup','恢复导入前备份')}</div>`)+
    panel('使用说明',`<p>根据游戏地图手动更新位置、资金与标记。完成时核对任务终点。多站预览假设按顺序前进，分支和交易后重新计算。</p>
    <p>地图按钮打开外部来源，需联网。地点标为「来源选点」表示核过来源所选对象，室内入口、刷新和补丁差异仍以实机为准。</p>
    <p>iPad Safari 可用“分享 → 添加到主屏幕”。主页入口可能使用独立存储，请先导出。已加载页面可断网操作，离线重开不保证。</p>
    <p>不依赖重复药剂漏洞。Ginseng Elixir、Aged Pirate Rum、Valerian Root 顺手捡即可。若看中马匹亲密度，日常喂食刷毛即可，不专程跨图取 Shark Tooth Trinket。</p>`)
}
function render(){
  context()
  $('page').innerHTML=({home,index:indexView,bag:bagView,state:stateView,data:dataView})[tab]()
}
function go(id){
  tab=id;render();window.scrollTo(0,0)
}
function select(id){
  tab='home';selected=id;render()
  document.querySelector('.route').scrollIntoView({block:'start'})
  document.querySelector('.track .selected')?.scrollIntoView({block:'nearest',inline:'nearest'})
}
function field(label,k,v){
  return `<label>${label}<input id="edit-${k}" type="number" min="0" max="${k==='bars'?999:99999999}" step="${k==='bars'?1:'0.01'}" placeholder="未知" value="${v??''}"></label>`
}
function funds(){
  const c=cost(s)
  openModal('现有资金',`<p>填游戏里的余额，未知留空。金条按每根 $500 估算，卖出前不算现金。</p>
  ${field('个人现金 $','cash',s.cash)}${field('营地资金 $','fund',s.fund)}${field('未售金条','bars',s.bars)}
  <p>建设 ${money(c.build)} · 个人装备与饰品 ${money(c.personal)}。当前现金缺口 ${money(c.gap)}，卖完金条后约缺 ${money(c.more)}。</p>
  <p class="small">建设含尚未购买的住宿与所选工具。暂按营地未知为 0 估算。不含补给、马车追加升级、折扣和鞍具。</p>
  ${btn('balances','保存并重算','','primary')}`)
}
function readMoney(next){
  for(const k of ['cash','fund','bars']){
    const el=$('edit-'+k)
    if(el)next[k]=el.value===''?null:el.valueAsNumber
  }
}
function complete(id){
  const t=byId[id]
  if(blocked(t,s))return
  if(hunts.includes(id)||id==='M17'){
    go('bag')
    $('bagRecord')?.scrollIntoView()
    return
  }
  pending=id
  const x=stop(t,s)
  const gearMap={M10:['shotgun'],M15:['lancaster'],M9:['shotgun'],A6:['rifle'],M14:['belt'],D8:['sold','made'],M13:['deadeye'],D7:['gator','meat'],C3:['antler'],A7:['belt','sidearm']}
  const keys=gearMap[id]||[t.goal].filter(Boolean)
  const changeFunds=['A8','A5','RIFLE','C9','U01','B9','D8','A7','A3','M4'].includes(id)
  const gain=gold[id]||0
  const purchase=cost(s)[id]||0
  const build=['U01','B9'].includes(id)
  const estimate=build?Math.max(0,purchase-(s.fund||0)):purchase
  const cash=changeFunds&&purchase&&s.cash!==null?s.cash-estimate:null
  const fund=build&&s.fund!==null?Math.max(0,s.fund-purchase):s.fund
  openModal(title(t),`<p>${esc(t.reward)}</p>
    ${id==='END'?'<div class="warn">请确认已经进入第三章。保存后本章不再推荐任务。</div>':''}
    <label>实际结束位置<select id="arrival">${opts(Object.fromEntries([...new Set([...x.ends,...x.sites,s.at,...Object.keys(loc)])].map(k=>[k,name(k)])),x.finish)}</select></label>
    ${keys.map(k=>`<label class="check"><input type="checkbox" data-reward="${k}" ${s.gear[k]?'checked':''}>${gear[k]}</label>`).join('')}
    ${keys.length?'<small>只勾游戏内已确认的收获。未勾选不会加入库存。</small>':''}
    ${changeFunds?'<p class="warn">请核对交易后的余额。按原价预填，留空记为未知。</p>'+field('现有现金 $','cash',cash):''}
    ${['U01','B9','M4'].includes(id)?field('营地余额 $','fund',fund):''}
    ${gain||id==='A8'?field('剩余未售金条','bars',gain&&s.bars!==null?s.bars+gain:null):''}
    ${gain?'<p class="small">本处最多 '+gain+' 根。请核实背包总数。</p>':''}
    ${id==='M11'?'<label class="check"><input type="checkbox" id="wagon">已看见油罐车标记</label>':''}
    ${id==='A6'?'<label class="check"><input type="checkbox" id="party">仍有营救当晚的庆祝机会</label>':''}
    <div class="actions">${btn('confirm','确认并继续',id,'primary')}</div>`)
}
function preview(value,version){
  const raw=JSON.parse(value)
  if(version&&raw.version===undefined)raw.version=version
  draft=parse(raw,s)
  const {out,notes,changes}=draft
  openModal('导入预览 · V'+raw.version,`<p>替换当前进度，导入 ${Object.keys(out.tasks).length} 项任务，${changes.length} 处变化。旧版原记录保留。</p>
  <div class="history">${changes.map(a=>'<div>'+esc(a)+'</div>').join('')}</div>
  ${notes.length?'<p class="warn">'+notes.map(esc).join('<br>')+'</p>':''}
  <div class="actions">${btn('replace','备份并替换','','primary')}${btn('close','取消')}</div>`)
}
function download(){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([JSON.stringify(s,null,2)],{type:'application/json'}))
  a.download='rdr2-v8-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}


function sync(id){
  const t=byId[id]
  openModal('同步 · '+title(t),`<p>按实际游戏状态更正，不改变位置和现金。未解锁的前置仍需单独记录。同步任务后，实际拿到的装备请另行勾选。</p>
    ${repeats.includes(id)?btn('tab','更新材料与装备',hunts.includes(id)||id==='M17'?'bag':'state'):statusSelect(t)}
    ${t.goal?check('gear.'+t.goal,gear[t.goal],s.gear[t.goal]):''}
    <div class="actions">${btn('close','完成','','primary')}</div>`)
}
function changeStatus(id,v){
  commit(n=>{
    delete n.defer[id];delete n.tasks[id];delete n.visible[id]
    if(['yes','no'].includes(v))n.visible[id]=v==='yes'
    else if(v)finish(n,id,v)
  },{follow:!dialog.open})
}
function validateModal(){
  return [...dialog.querySelectorAll('input')].every(e=>e.reportValidity())
}
const actions={
  tab:id=>{dialog.close();go(id)},select,complete,money:funds,sync,
  close:()=>dialog.close(),where:()=>{window.scrollTo(0,0);$('at').focus();try{$('at').showPicker()}catch{}},jump:id=>$(id).scrollIntoView(),
  return:()=>{selected='';go('home')},
  focus:id=>{if(!blocked(byId[id],s))commit(n=>{n.focus=id});window.scrollTo(0,0)},
  skip:id=>{commit(n=>finish(n,id,'skip'));window.scrollTo(0,0)},
  defer:id=>{
    commit(n=>{n.defer[id]=true},{message:'已暂缓。可在游戏状态中恢复，或重新确认任务标记。'})
    window.scrollTo(0,0)
  },
  reset:id=>commit(n=>{delete n.tasks[id];delete n.defer[id]}),
  balances:()=>{if(validateModal()){dialog.close();commit(readMoney)}},
  confirm:id=>{
    if(id!==pending||blocked(byId[id],s)||!validateModal())return
    const fields=[...dialog.querySelectorAll('[data-reward]')]
    const target=id==='D8'?'made':byId[id].goal
    if(target&&!fields.some(e=>e.dataset.reward===target&&e.checked)){
      const box=dialog.querySelector('[data-reward="'+target+'"]')
      if(box){box.setCustomValidity('完成此项前请确认实际获得。尚未拿到请关闭后暂缓。');box.reportValidity();box.onchange=()=>box.setCustomValidity('');return}
    }
    const ok=commit(n=>{
      if(!repeats.includes(id))finish(n,id)
      n.at=$('arrival').value
      readMoney(n)
      for(const e of fields)n.gear[e.dataset.reward]=e.checked
      if(id==='D8'&&n.gear.made){n.gear.gator=false;n.gear.sold=true}
      if(id==='A6'&&$('party').checked)n.visible.PARTY=true
      if(id==='M11'&&$('wagon').checked)n.visible.OIL2=true
      n.focus=''
    },{message:'已更新。按真实库存与标记继续。'})
    if(ok){dialog.close();window.scrollTo(0,0)}
  },
  undo:()=>{
    if(!history.length)return
    s=history.pop();selected=''
    try{if(!storageError)save(localStorage,s)}catch{storageError=true}
    notice(storageError?'已撤销，当前仅存在内存中。':'已撤销上一步')
    render()
  },
  copy:async id=>{
    try{await navigator.clipboard.writeText(loc[id].en);notice('已复制 '+loc[id].en)}
    catch{openModal('长按复制英文名','<p>'+esc(loc[id].en)+'</p>')}
  },
  export:download,import:()=>$('file').click(),
  legacy:()=>preview(localStorage.getItem(legacy),Number(legacy[5])),
  backup:()=>preview(localStorage.getItem(key+'_backup')),
  replace:()=>{
    const ok=commit(n=>{for(const k of Object.keys(n))n[k]=draft.out[k]},{backup:true,message:'已替换，可撤销或恢复备份。'})
    dialog.close()
    if(ok)go('home')
  }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button[data-act]')
  if(!b)return
  try{actions[b.dataset.act](b.dataset.id)}catch(err){notice('无法读取或操作，请检查备份。'+err.message)}
})
document.addEventListener('input',e=>{
  if(e.target.id==='search'){query=e.target.value;$('catalog').innerHTML=catalog()}
})
document.addEventListener('change',async e=>{
  const el=e.target,v=el.value,k=el.dataset.field
  if(el.id==='file'){
    try{
      const f=el.files[0]
      if(!f)return
      if(f.size>250000)throw Error('文件过大')
      preview(await f.text())
    }catch(error){notice('导入失败，进度未变。'+error.message)}
    el.value=''
  }else if(el.id==='grade'){grade=v;$('catalog').innerHTML=catalog()}
  else if(k==='hide'){hide=el.checked;$('catalog').innerHTML=catalog()}
  else if(el.id==='at')commit(n=>{n.at=v})
  else if(el.dataset.status)changeStatus(el.dataset.status,v)
  else if(k){
    if(!el.reportValidity())return
    const [group,field]=k.split('.')
    const value=el.type==='checkbox'?el.checked:el.type==='number'?Number(v):v
    commit(n=>{if(field)n[group][field]=value;else n[group]=value},{follow:tab!=='home'})
  }
})
render()

