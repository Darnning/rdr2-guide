export const gear = {
  ledger:'账本 Ledger', stable:'马厩与传说狩猎', dutch:'Dutch 住宿 I', travel:'快速旅行 Fast Travel',
  tools:'皮革工具 Leather Working Tools', challenge:'副手枪套可买', belt:'副手枪套', sidearm:'第二把单手枪',
  var:'捕猎步枪 Varmint', rifle:'春田 / 栓动或合适替代', arrows:'小型猎物箭 Small Game', lancaster:'兰卡斯特 Lancaster',
  shotgun:'满意的霰弹枪', horse:'满意的主马', antler:'已有传说鹿角', trinket:'已制公鹿角饰品',
  satchel:'东部传说背包', deadeye:'手动标记 Dead Eye', meat:'已有足够金核食物',
  gator:'持有完美鳄鱼皮', sold:'皮已售给捕兽人', made:'马鞍已制好', saddle:'已装备满意马鞍'
}
export const recipes = {
  tonic:['补剂 Tonics','医疗马车升级两次','deer buck elk'],
  ingredient:['原料 Ingredients','给 Pearson 捐 5 具动物尸体','deer badger squirrel'],
  kit:['装备 Kit','捐款箱捐 3 件贵重品','deer elk panther'],
  provisions:['补给 Provisions','食物马车升级两次','deer bison raccoon'],
  materials:['材料 Materials','侦察篝火制作 3 次','deer boar iguana'],
  valuables:['贵重物品 Valuables','捐款箱捐 $50','deer beaver rabbit'],
  legend:['东部传说 Legend of the East','先制齐前六种','deer cougar wolf']
}
// Search regions, never guaranteed spawns. Each species has one primary shopping-list stop.
export const animals = {
  deer:['鹿 Deer','rifle','D1','Heartlands 林缘或沿途，清晨和傍晚多观察。'],
  buck:['公鹿 Buck','rifle','C8','Big Valley 河谷草地，找普通雄鹿。传说皮不计。'],
  elk:['马鹿 Elk','rifle','C8','Little Creek River 北边林缘，留出马背大皮空间。'],
  badger:['獾 Badger','var','D1','傍晚找 Riggs Station 周围石地，或营地东侧草坡。'],
  squirrel:['松鼠 Squirrel','arrows','D1','白天在营地外围林地找。拾整只，先查制作用途，必要时分解取皮。'],
  panther:['豹 Panther','rifle','D6','Old Harry Fen 林缘，先存档，在路上观察，别进密林硬找。'],
  bison:['野牛 Bison','rifle','D1','Heartland Overflow 西侧草原。带一张大皮就先回营。'],
  raccoon:['浣熊 Raccoon','var','D1','傍晚沿 Dakota River 林岸，去东南也可查湿地。'],
  boar:['野猪 Boar','rifle','C8','Owanjila 北侧林间或 Bayou Nwa 沼泽陆地。'],
  iguana:['鬣蜥 Iguana','var','D4','Clemens Point 西侧大岛，白天看沙地和灌木。'],
  beaver:['河狸 Beaver','var','C8','Owanjila 湖岸，等上岸再动手，避免沉水。'],
  rabbit:['兔 Rabbit','var','D1','Heartlands 沿路草丛。兔皮与夹克请求的整兔分开。'],
  cougar:['美洲狮 Cougar','rifle','C8','Owanjila 向北林道，留意路边伏击，先存档。'],
  wolf:['狼 Wolf','rifle','C8','Big Valley 或北部林道，留意夜间狼群，不主动追群。']
}
export const tools={var:'Varmint Rifle',rifle:'Springfield / Bolt Action',arrows:'小型猎物箭'}
export const totals=Object.fromEntries(Object.keys(animals).map(k=>[k,Object.values(recipes).filter(r=>r[2].split(' ').includes(k)).length]))
export function materials(s){
  const spent={},missing={},ready=[],unlocked={}
  const final=s.gear.satchel||s.crafted.legend
  for(const [key,r] of Object.entries(recipes)){
    if(s.crafted[key]||final) for(const a of r[2].split(' ')) spent[a]=(spent[a]||0)+1
  }
  for(const [a,n] of Object.entries(totals)){
    const need=n-Math.max(s.materials[a]||0,spent[a]||0)
    if(need) missing[a]=need
  }
  for(const [key,r] of Object.entries(recipes)){
    unlocked[key]=key==='legend'?Object.keys(recipes).every(k=>k==='legend'||s.crafted[k]):!!s.conditions[key]
    if(!final&&!s.crafted[key]&&unlocked[key]&&r[2].split(' ').every(a=>s.materials[a]>(spent[a]||0))) ready.push(key)
  }
  return {spent,missing,ready,unlocked,final}
}
