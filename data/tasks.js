export default [
  {
    "title": "出发前 · 独立存档与同步",
    "priority": "S+",
    "reward": "保留早期存档，核对已完成的主线。",
    "steps": [
      "暂停 → Story → Save Game，选新槽，保留第二章早期存档。",
      "在 Progress → Story 对照主线，用「游戏状态」同步已做任务和已有装备。",
      "检查营地白标与来信。把冬装放上马，多余枪械可在营地 Weapon Locker 收起。"
    ],
    "pre": "第二章自由活动",
    "save": "出发前保留最近的自由探索存档。",
    "fail": "先看实际库存和菜单。条件不符就暂缓，下一趟再核对。",
    "why": "先校准旧存档，避免把已买过的枪和用过的箱子再跑一遍。",
    "id": "A1",
    "start": "camp",
    "ends": [
      "camp"
    ],
    "req": [],
    "sources": [
      "1",
      "0",
      "pc",
      "locker"
    ],
    "goal": null,
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "利姆帕尼废墟 · Limpany",
    "priority": "S+",
    "reward": "警长办公室桌下：金条 $500、马匹兴奋剂配方。",
    "steps": [
      "从营地向西南骑行，沿 Dakota River 东侧寻找 Flatneck Station 北边的 Limpany。",
      "进入烧毁的小镇，找西北侧挂 SHERIFF 字样的残破建筑；不要误进监狱或其他房屋。",
      "从门进入后找左侧办公桌，低头看桌底的锁箱（lockbox），交互拉出并打开。",
      "拾取金条和 Special Horse Stimulant 配方；背包贵重物品栏确认 Gold Bar，再去黑市出售。",
      "路上可剥 3 只鹿或采 6 株蓍草。用捕兽人菜单确认对应副手枪套是否解锁，别为挑战特地折返。"
    ],
    "pre": "第二章自由活动，尚未拿过",
    "save": "普通：到镇前存档即可；没有必要用复制金条漏洞。",
    "fail": "若箱子空了，先检查背包或是否已经拿过。不要为不保证的刷新重跑。",
    "why": "营地附近极低成本 $500；带上金条，在下一次经过开放黑市时卖。没有必要为了单根金条跨地图往返。",
    "id": "A2",
    "start": "limp",
    "ends": [
      "limp"
    ],
    "req": [],
    "sources": [
      "limp",
      "mapA2"
    ],
    "goal": null,
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "priority": "S",
    "why": "同一路上推进剧情；不必刷扑克胜场。",
    "title": "证明无罪 · Who Is Not without Sin",
    "reward": "完成早期主线；自然体验剧情。",
    "steps": [
      "从 Limpany 沿路向南到 Flatneck Station，找黄色任务标记（Swanson）。",
      "跟随任务提示；不必为挑战留在牌桌上。"
    ],
    "save": "任务或危险行动前，在自由活动时手动存档。",
    "fail": "先核对已完成记录、标记和时段。离开后再看，不反复等刷新。",
    "pre": "第二章",
    "id": "F01",
    "start": "flat",
    "ends": [
      "camp"
    ],
    "req": [],
    "sources": [
      "48"
    ],
    "goal": null,
    "marker": true,
    "required": true,
    "via": []
  },
  {
    "title": "杰克霍尔帮藏宝图 1 · Jack Hall Gang",
    "priority": "A",
    "reward": "向 Máximo 买第一张藏宝图；最终整条链 $1,000。",
    "steps": [
      "在 Flatneck Station 西北悬崖找陌生人 Máximo（All That Glitters）。",
      "交谈购买藏宝图，报价 $10；拒绝一次可能降到 $5。",
      "打开背包 Documents/Treasure Maps 看图。",
      "如果黄色 Swanson 任务标记在车站，可顺便做 Who is Not without Sin；若想马上赶路则先拿图。"
    ],
    "pre": "第二章自由活动",
    "save": "出发前保留最近的自由探索存档。",
    "fail": "Máximo 不在时到黑市查看 Jack Hall 藏宝图，不必追杀他。",
    "why": "在 Flatneck 的 Swanson 主线之前顺路拿图；该主线可能把你带回营地，不要为了同一个陌生人折返。默认关闭此藏宝链。",
    "id": "A3",
    "start": "max",
    "ends": [
      "max"
    ],
    "req": [],
    "sources": [
      "60",
      "6"
    ],
    "goal": null,
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "杰克霍尔帮藏宝图 2 · Caliban’s Seat",
    "priority": "A",
    "reward": "沿山顶岩架找 Jack Hall 第2张图；阅读。",
    "steps": [
      "从 Caliban’s Seat 缓坡上山，找向下的窄岩架，不从悬崖直接下跳。",
      "贴岩壁沿岩架行走，跳过断口，寻找岩石缝隙的交互提示。",
      "拿下一张图，打开阅读；北部 Cotorra Springs 才是下一站。"
    ],
    "pre": "已取得 Jack Hall 第1张图",
    "save": "到山顶之前手动存档；岩架跳跃失误可能摔死。",
    "fail": "先看实际库存和菜单。条件不符就暂缓，下一趟再核对。",
    "why": "只在已接 Jack Hall 时顺路。",
    "id": "A4",
    "start": "cal",
    "ends": [
      "cal"
    ],
    "req": [
      "A3"
    ],
    "sources": [
      "6",
      "60"
    ],
    "goal": null,
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "礼貌社会，瓦伦丁风格 · Polite Society, Valentine Style",
    "priority": "S",
    "reward": "开放城镇主线；顺路熟悉商店。",
    "pre": "营地 Uncle 黄色任务出现（Polite Society, Valentine Style）",
    "steps": [
      "在营地找 Uncle，随队前往瓦伦丁。",
      "完成街上求助，恢复自由后看酒馆与枪店。"
    ],
    "save": "启动黄色任务前存档。",
    "fail": "未出现就查看现有主线标记。",
    "why": "推动早期任务可用，顺路认识城镇。",
    "id": "M1",
    "start": "camp",
    "ends": [
      "val"
    ],
    "req": [],
    "sources": [
      "43"
    ],
    "goal": null,
    "marker": true,
    "required": true,
    "via": [
      "val"
    ]
  },
  {
    "title": "美式休息 · Americans at Rest",
    "priority": "S",
    "reward": "解锁后续 Sean 等主线。",
    "pre": "Valentine 酒馆黄色标记出现",
    "steps": [
      "进 Smithfield’s Saloon 找 Javier、Charles 等人，按剧情完成。",
      "自由活动后留意 Sean 营救标记；不要在进入任务前抢医生。"
    ],
    "save": "酒馆外自由活动时存档。",
    "fail": "未出现先完成营地初访 Valentine 等可用任务。",
    "why": "同一次 Valentine 行程完成；解锁 Sean、Strauss 等早期内容。",
    "id": "M2",
    "start": "smith",
    "ends": [
      "val"
    ],
    "req": [],
    "sources": [
      "44"
    ],
    "goal": null,
    "marker": true,
    "required": true,
    "via": []
  },
  {
    "title": "自尊，负伤离场 · Exit Pursued by a Bruised Ego",
    "priority": "S+",
    "reward": "解锁马厩与传说动物；为好马、公鹿饰品开路。",
    "pre": "完成 M1 后看营地 Hosea 标记",
    "steps": [
      "跟随 Hosea 到 Valentine 马厩。手头紧就先选便宜的马。",
      "完成狩猎教学，确认传说动物地图和马厩可用。",
      "缺钱且无紧急活动可留在湖边，否则跟他返营。结束地点按实际选择。"
    ],
    "save": "接触 Hosea 前存档；选择留在熊区则再次存档后再追踪。",
    "fail": "标记未出现就先做可用的早期主线，不要提前去抓马或追踪传说动物。",
    "why": "利用主线已经带你到北部的机会接黄金路线；避免从营地再跑一趟。",
    "id": "M3",
    "start": "camp",
    "ends": [
      "lake",
      "camp"
    ],
    "req": [
      "M1"
    ],
    "sources": [
      "45",
      "9"
    ],
    "goal": null,
    "marker": true,
    "required": true,
    "via": [
      "vs"
    ]
  },
  {
    "title": "放债与更多罪孽 I–II · Money Lending and Other Sins",
    "priority": "S+",
    "reward": "解锁营地账本，打开快速旅行与皮革工具。",
    "pre": "先看 M2 与 Strauss 标记",
    "steps": [
      "在营地找 Strauss，选最近一笔债，如 Painted Sky 的 Wróbel。",
      "回营在捐款箱交债，确认旁边能看账本。",
      "住宿优先。其余债务去翡翠牧场时顺路办，Downes 单独记。"
    ],
    "save": "首次找 Strauss 前另存，收债返回后再存。",
    "fail": "账本未出现确认已交回至少一笔债款；不要把后续 Downes Ranch 当成升级必需步骤。",
    "why": "账本是快速旅行和背包的共同前置。先做一笔即可，不必为了其他债务绕地图。",
    "id": "M4",
    "start": "camp",
    "ends": [
      "camp"
    ],
    "req": [
      "M2"
    ],
    "sources": [
      "46",
      "22"
    ],
    "goal": null,
    "marker": true,
    "required": true,
    "via": [
      "paint"
    ]
  },
  {
    "title": "美国脊梁 · The Spines of America",
    "priority": "S",
    "reward": "解锁 Emerald Ranch 黑市，后续卖金条更方便。",
    "pre": "先查猎熊和账本，再看翡翠牧场 Hosea 标记。资料另提到 Kieran 或推进债务，以游戏为准。",
    "steps": [
      "到 Emerald Ranch 找 Hosea 与 Seamus，跟随任务完成马车活动。",
      "完成后确认 Fence 和马车销赃可用。",
      "如果未触发，不必等待它才卖金条，可直接用 Rhodes 黑市。"
    ],
    "save": "接任务前存档。",
    "fail": "未出现先做早期主线；不影响其他黑市。",
    "why": "去 Emerald Ranch 时一次解锁黑市，交债、卖黄金可同趟处理；没出现就暂缓，不专程折返。",
    "id": "M5",
    "start": "emer",
    "ends": [
      "emer",
      "camp"
    ],
    "req": [
      "M3",
      "M4"
    ],
    "sources": [
      "50",
      "fence",
      "spines"
    ],
    "goal": null,
    "marker": true,
    "required": true,
    "via": [
      "ef"
    ]
  },
  {
    "title": "出售金条 · Sell Gold Bars",
    "priority": "S+",
    "reward": "出售金条；优先快速旅行和狩猎装备。",
    "steps": [
      "选开放的 Fence，在 Sell 查看 Gold Bar，每根通常 $500。",
      "保留制作材料。只按实际成交更新现金与剩余金条。",
      "罗兹或圣丹尼斯可同城补枪，钱够就停采金。"
    ],
    "pre": "手中有金条，选已营业的 Fence。翡翠牧场需 M5。",
    "save": "出发前保留最近的自由探索存档。",
    "fail": "先看实际库存和菜单。条件不符就暂缓，下一趟再核对。",
    "why": "尽早让黄金成为可用资金。",
    "id": "A8",
    "start": "rf",
    "ends": [
      "rf"
    ],
    "req": [],
    "sources": [
      "fence",
      "50"
    ],
    "goal": null,
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "购买捕猎步枪 · Varmint Rifle",
    "priority": "S+",
    "reward": "购买捕猎步枪 Varmint Rifle（约 $72）、.22 弹药及基础补给。",
    "steps": [
      "在枪店看 Varmint Rifle（约 $72）和 .22 弹药，确认武器轮盘。",
      "同时检查 Springfield 或 Bolt Action，有一把就够。",
      "顺手补 Gun Oil，杂货店或马厩备 Horse Reviver。"
    ],
    "pre": "枪店开放，未持有此枪，预算按原价",
    "save": "出发前保留最近的自由探索存档。",
    "fail": "先看实际库存和菜单。条件不符就暂缓，下一趟再核对。",
    "why": "一次购物处理两种狩猎枪；如果本来就去枪店，不为省 $120 让后续西行狩猎卡住。",
    "id": "A5",
    "start": "vg",
    "ends": [
      "vg"
    ],
    "req": [],
    "sources": [
      "var",
      "41"
    ],
    "goal": "var",
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "大型动物步枪 · Springfield / Bolt Action",
    "priority": "S+",
    "reward": "Springfield Rifle 春田步枪（约 $120）或已有 Bolt Action Rifle 栓动步枪。",
    "steps": [
      "先检查轮盘和马背：已有 Springfield 或 Bolt Action 就标记完成。",
      "没有就趁 A5 同一次购物在 Valentine、Rhodes 或 Saint Denis 买 Springfield（约 $120）；配步枪弹药。草莓镇没有枪店。",
      "如果明确打算先完成 Sean 营救，而且本趟不集中猎大型动物，可以暂缓购买，尝试免费拿 Bolt Action。失败后只在下次经过有枪店的城镇补买，不专程返回。"
    ],
    "pre": "有可用枪店及足够现金；如果已有大型动物步枪，无需购买。",
    "save": "普通存档。",
    "fail": "枪店关门时等营业或先前往最近可用枪店；不要无枪去集中狩猎大型动物。",
    "why": "默认优先一次购齐狩猎工具；若更喜欢免费拿枪，可暂缓而不是返回重复路线。",
    "id": "RIFLE",
    "start": "vg",
    "ends": [
      "vg"
    ],
    "req": [],
    "sources": [
      "41",
      "var"
    ],
    "goal": "rifle",
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "在前的，将要在后 · The First Shall Be Last",
    "priority": "S",
    "reward": "营救 Sean，顺手检查 Bolt Action Rifle，掉落有不确定性。",
    "steps": [
      "北坡找 Javier，避开黑水镇。",
      "社区方法：处理河边守卫后，上坡前留意下一对中的左侧敌人，警觉换枪前可能掉落栓动步枪。",
      "完成营救后查轮盘和马背，确认保留再勾选。",
      "有庆祝机会就先回营。"
    ],
    "pre": "任务尚未完成；此标记仅为任务区域",
    "save": "接触 Javier / 开始营救 Sean 之前另存一槽。任务开始后不能依赖手动存档。",
    "fail": "没掉或没保留就顺路买 Springfield。重玩任务不等于把枪带回当前存档。",
    "why": "与西行合并，接任务前保存。免费栓动步枪错过也不用重开；当晚营地庆祝是独特剧情，可优先返回体验。",
    "id": "A6",
    "start": "hill",
    "ends": [
      "hill",
      "camp"
    ],
    "req": [
      "M2"
    ],
    "sources": [
      "49",
      "13"
    ],
    "goal": null,
    "marker": true,
    "required": true,
    "via": []
  },
  {
    "id": "PARTY",
    "start": "camp",
    "ends": [
      "camp"
    ],
    "req": [
      "A6"
    ],
    "sources": [
      "party",
      "49",
      "0"
    ],
    "goal": null,
    "marker": true,
    "required": false,
    "via": [],
    "title": "返回营地 · Sean’s Party",
    "reward": "营救当晚的营地互动",
    "pre": "刚救下 Sean，仍有庆祝机会",
    "why": "只在营救后的窗口内值得回营。",
    "save": "自由活动后、离开营地前另存。",
    "fail": "若已过夜且活动消失，标记错过。无需重开。",
    "steps": [
      "回 Horseshoe Overlook，先听营火附近的对话。",
      "想体验就留在现场，不要先睡觉或开始下个任务。",
      "庆祝结束后确认已体验。"
    ],
    "priority": "S"
  },
  {
    "title": "提前双持 · Off-hand Holster",
    "priority": "S",
    "reward": "解锁副手位，另需第二把单手枪。",
    "steps": [
      "顺路剥 3 只鹿或采 6 株 Yarrow，查 Master Hunter 1 / Herbalist 1。",
      "到捕兽人 Reinforced Equipment 看副手枪套是否实际可买。",
      "确认副手槽和第二把单手枪，缺枪可用已有短管霰弹枪。"
    ],
    "pre": "挑战已在 Trapper 菜单解锁对应枪套。提前双持来自玩家报告。",
    "save": "出发前保留最近的自由探索存档。",
    "fail": "若菜单或轮盘未开放，等 Micah 主线，不用刷挑战。",
    "why": "西行经过 Riggs Station 或西部捕兽人时顺便买；若已通过剧情拿副手枪套就跳过。",
    "id": "A7",
    "start": "riggs",
    "ends": [
      "riggs"
    ],
    "req": [],
    "sources": [
      "belt",
      "52"
    ],
    "goal": "belt",
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "医生后室 · 免费斯科菲尔德 Schofield",
    "priority": "A",
    "reward": "免费 Schofield，通缉风险较高；不必为它破坏荣誉玩法。",
    "pre": "先在诊所后面发现秘密活动",
    "steps": [
      "到医生诊所外后门/窗户调查，解锁后室选项。",
      "进店触发后室事件，按游戏提示进入。",
      "房间武器箱拾取 Schofield，确认武器，再安全离开。",
      "不要恋战、不要为普通现金扩大通缉。"
    ],
    "save": "强烈建议：开始调查/事件前独立存档。",
    "fail": "如通缉或意外失败，读事件前存档；也可选择以后正常购买。",
    "why": "免费优秀左轮，但通缉或荣誉成本可能超过节省的钱。",
    "id": "M7",
    "start": "vd",
    "ends": [
      "vd"
    ],
    "req": [],
    "sources": [
      "34"
    ],
    "goal": "sidearm",
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "priority": "S+",
    "why": "一旦满足条件就插队购买，后面几趟均可少骑一程。",
    "title": "营地住宿升级 · Fast Travel",
    "reward": "Dutch $220 + Arthur $325 = $545；野外扎营也可快速旅行。",
    "steps": [
      "打开捐款箱旁账本，住宿页买 Dutch 的 First Things First（$220）。",
      "再买 Arthur 的 Next in Line（$325），确认马车旁出现快速旅行地图。",
      "在更新后的剧情模式，野外扎营也能快速前往可用目的地，包括营地。未发现的目的地、任务或通缉状态可能限制使用。"
    ],
    "save": "任务或危险行动前，在自由活动时手动存档。",
    "fail": "先看实际库存和菜单。条件不符就暂缓，下一趟再核对。",
    "pre": "已解锁账本；营地资金及可用现金足够",
    "id": "U01",
    "start": "camp",
    "ends": [
      "camp"
    ],
    "req": [],
    "sources": [
      "11",
      "22"
    ],
    "goal": "travel",
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "脱轨火车 · Derailed Train",
    "priority": "S",
    "reward": "从上方进入竖立车厢，取两根金条。",
    "steps": [
      "温泉西南找铁路桥下的残骸和竖立车厢。取金要从高处入车，别在谷底硬爬。",
      "按 Ashley Baker 图文，从铁路隧道东口越过铁轨，向左上坡回转。找到孤松，先对照缺口照片。",
      "沿崖壁走窄岩架，确认每处落脚平台再助跑跳过缺口，从上方进竖立车厢。",
      "车底拿两根金条，安全离开后核对贵重物品。",
      "有攻略提到 Valerian Root 和 Aged Pirate Rum，未独立确认。看到再拿。"
    ],
    "pre": "第二章自由活动",
    "save": "到隧道东口、开始攀爬前另存。马留在远离铁轨的安全地带。",
    "fail": "看不清攀爬口就退回安全处，改走雕像。药剂位置未核实，不为药剂再跑。",
    "why": "只有预算仍缺且已在北部，才值得承担攀爬风险。",
    "id": "B4",
    "start": "train",
    "ends": [
      "train"
    ],
    "req": [],
    "sources": [
      "train",
      "mapB4",
      "xp"
    ],
    "goal": null,
    "marker": false,
    "required": false,
    "via": [
      "climb"
    ]
  },
  {
    "title": "杰克霍尔帮藏宝图 3 · Cotorra Springs",
    "priority": "A",
    "reward": "Jack Hall 第3张图，石堆中；先阅读前一张。",
    "steps": [
      "先确认 Caliban’s Seat 已拿到下一张图。",
      "找 Cotorra Springs 间歇泉旁排列成形的石堆，检查中央对应的石堆。",
      "取得最后一张图，查看后去 O’Creagh’s Run。"
    ],
    "pre": "已取得 Jack Hall 第2张图",
    "save": "出发前保留最近的自由探索存档。",
    "fail": "先看实际库存和菜单。条件不符就暂缓，下一趟再核对。",
    "why": "已接寻宝链才去，恰在火车附近。",
    "id": "B5",
    "start": "spring",
    "ends": [
      "spring"
    ],
    "req": [
      "A4"
    ],
    "sources": [
      "60",
      "6"
    ],
    "goal": null,
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "神秘雕像 · Strange Statues",
    "priority": "S",
    "reward": "按手指数2、3、5、7的雕像按钮，3根金条。断臂也计算。",
    "steps": [
      "从 Bacchus Station 向东北寻找 Donner Falls 东侧、AMBARINO 字样附近岩壁狭缝。",
      "进入洞穴看到七座人形雕像围绕中央鸟形雕像。",
      "分别按总手指数为 2、3、5、7 的雕像按钮；断臂雕像把地上断臂的三根也计入。",
      "中央雕像机关打开，拿三根金条；不必先去 Window Rock 看壁画。"
    ],
    "pre": "第二章自由活动",
    "save": "进入洞前存档；解谜错误通常可以在雕像背面重置，无需重开游戏。",
    "fail": "先看实际库存和菜单。条件不符就暂缓，下一趟再核对。",
    "why": "三根金条，通常比火车攀爬更省力；从湖区开始时先做本项。若资金已够，可省略后续专门采金。",
    "id": "B6",
    "start": "cave",
    "ends": [
      "cave"
    ],
    "req": [],
    "sources": [
      "19",
      "mapB6"
    ],
    "goal": null,
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "杰克霍尔帮宝藏 · O’Creagh’s Run",
    "priority": "A",
    "reward": "湖心小岛岩石下2根金条。若尚未完成Hosea猎熊，可尽量把该主线与湖区行程合并。",
    "steps": [
      "到 O’Creagh’s Run，确认最后一张 Jack Hall 图已经拿到。",
      "从靠近小岛的岸边短距离过水，不要横渡整片湖。",
      "岛上寻找岩石交互提示，取两根金条。",
      "若 Hosea 猎熊任务刚完成，可在返回营地前顺手拿；若已经做过则只需补藏宝。"
    ],
    "pre": "已取得 Jack Hall 第3张图",
    "save": "游泳前存档；确保 Arthur 耐力充足，马留在安全处。",
    "fail": "先看实际库存和菜单。条件不符就暂缓，下一趟再核对。",
    "why": "完成藏宝链；可与 Hosea 湖区任务合并，避免专程回头。",
    "id": "B7",
    "start": "islet",
    "ends": [
      "islet"
    ],
    "req": [
      "B5"
    ],
    "sources": [
      "60",
      "6"
    ],
    "goal": null,
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "皮革工具与背包解锁 · Leather Working Tools",
    "priority": "S+",
    "reward": "皮革工具 $225；按需购买医疗、食物马车升级。",
    "steps": [
      "若尚未购买，买 Leather Working Tools（$225）；已买就只核对背包前置。",
      "打算本章做背包时，查看账本并将医疗与食物马车分别升两次。",
      "顺手完成捐5具动物尸体、3件贵重物、$50，侦察篝火制作3个物品。无需同一时间完成。"
    ],
    "pre": "账本可用且还缺工具",
    "save": "出发前保留最近的自由探索存档。",
    "fail": "先看实际库存和菜单。条件不符就暂缓，下一趟再核对。",
    "why": "与住宿升级同一次营地停留完成；不要专门回来购买。",
    "id": "B9",
    "start": "camp",
    "ends": [
      "camp"
    ],
    "req": [],
    "sources": [
      "22",
      "64"
    ],
    "goal": "tools",
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "哈维尔同伴活动 · Chez Porter",
    "priority": "S",
    "reward": "限时同伴剧情、现金、免费泵动式霰弹枪。",
    "pre": "已救 Sean，营地可见 Javier 邀请。出现时间不固定。",
    "steps": [
      "在营地接受 Javier 的 Home Robbery，别先单独清场。",
      "跟他去 Chez Porter，跟提示搬动重物、找钱。",
      "需要枪就爬住宅内梯子搜楼上武器箱。结束后查 Pump-Action Shotgun。"
    ],
    "save": "强烈建议：接受白色活动前存档；任务完结确认武器与钱。",
    "fail": "白色活动不在时回营换时间；如果已提前清理，可能影响活动，不必为一把霰弹枪重开。",
    "why": "属于限时同伴剧情，一旦营地白标出现就插队完成。已拿泵动式霰弹枪，则 Watson 不需要再去。",
    "id": "M10",
    "start": "camp",
    "ends": [
      "porter",
      "camp"
    ],
    "req": [
      "A6"
    ],
    "sources": [
      "companions",
      "0"
    ],
    "goal": null,
    "marker": true,
    "required": false,
    "via": []
  },
  {
    "title": "免费半自动霰弹枪 · Semi-Auto Shotgun",
    "priority": "S",
    "reward": "地下室武器箱免费半自动霰弹枪；已有泵动式可直接跳过。",
    "steps": [
      "从 Wallace Station 向西，沿 Little Creek River 北侧道路寻找独立木屋。",
      "进屋与老太太接触，她会误认身份；不要在她眼前乱搜。",
      "走到屋内后部，找下到地下室的梯子。",
      "地下室桌上的长武器箱中拿 Semi-Auto Shotgun；原路离开。",
      "确认枪入轮盘，必要时用枪油清洁。已有优秀霰弹枪可跳过。"
    ],
    "pre": "第二章自由活动",
    "save": "第一次进 Watson 小屋前另存；不要随手杀老太太或误触其他事件。",
    "fail": "先看实际库存和菜单。条件不符就暂缓，下一趟再核对。",
    "why": "没有满意的霰弹枪才进 Watson。已拿泵动式或满意现有霰弹枪，就省掉这一站。",
    "id": "C6",
    "start": "watson",
    "ends": [
      "watson"
    ],
    "req": [],
    "sources": [
      "25",
      "mapC6"
    ],
    "goal": "shotgun",
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "矿工帽 · Miner’s Hat",
    "priority": "A",
    "reward": "引爆装置打开堵塞通道；矿工帽、宽刃刀。",
    "steps": [
      "找 Beryl’s Dream 废矿入口，洞口被岩石堵住。",
      "寻找入口附近的引爆装置，互动打开通道。",
      "进矿洞，在遗骸附近找矿工帽与宽刃刀；拿到帽子后通过衣柜/马匹轮盘管理。"
    ],
    "pre": "第二章自由活动",
    "save": "引爆和进洞前存档；离爆破口远一些。",
    "fail": "先看实际库存和菜单。条件不符就暂缓，下一趟再核对。",
    "why": "照明免手持提灯，洞穴和夜间体验改善。",
    "id": "C5",
    "start": "mine",
    "ends": [
      "mine"
    ],
    "req": [],
    "sources": [
      "26",
      "mapC5"
    ],
    "goal": null,
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "红栗色阿拉伯马 · Red Chestnut Arabian",
    "priority": "S",
    "reward": "免费红栗色阿拉伯马；只需一匹满意主马。",
    "steps": [
      "沿 Owanjila 西边向 Pagan Ritual 方向观察林间空地。",
      "缓慢靠近、安抚、上马，按提示抵消挣扎。",
      "喂食、刷毛并转移马鞍，确认主马。"
    ],
    "pre": "马厩已解锁；红马与白马择一",
    "save": "接近野马前存档；若只狩猎河狸则建议存档。",
    "fail": "未出现先离开区域。已有好马可直接跳过，不承诺刷新时间。",
    "why": "默认在 Owanjila 顺路抓红栗色阿拉伯马；白马方案只在你主动选择时推荐雪山。",
    "id": "C2",
    "start": "red",
    "ends": [
      "red"
    ],
    "req": [],
    "sources": [
      "27"
    ],
    "goal": "horse",
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "传说公鹿 · Legendary Buck",
    "priority": "S+",
    "reward": "猎杀后保留鹿角；黑市 $22 制作。普通三星公鹿皮另算。",
    "steps": [
      "湖区以北见传说领地提示，用 Eagle Eye 找发光线索并逐个调查。",
      "沿足迹追踪并猎取，剥皮后查 Legendary Buck Antler。",
      "传说皮给 Trapper，鹿角带到 Fence。Pearson 另需普通三星公鹿。"
    ],
    "pre": "完成 Hosea 猎熊",
    "save": "进入传说动物区域前另存；离开后确认鹿角仍在。",
    "fail": "活动太多时先离开。若遗失皮，先查 Trapper 制作与 Fence 材料，再决定是否读档。",
    "why": "先做饰品再集中收皮；不要等背包狩猎结束。",
    "id": "C3",
    "start": "buck",
    "ends": [
      "buck"
    ],
    "req": [],
    "sources": [
      "28",
      "21",
      "mapC3"
    ],
    "goal": "antler",
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "制作公鹿角饰品 · Buck Antler Trinket",
    "priority": "S+",
    "reward": "黑市制作后才有被动；可选任意黑市。",
    "steps": [
      "到任意已开放 Fence，进入 Craft（制作）而非 Sell。",
      "选择 Buck Antler Trinket，使用传说公鹿角并支付约 $22。",
      "在 Player / 物品信息中核对已制作；不需要装备。",
      "之后再集中狩猎缺少的完美皮；不要把二星当成三星。"
    ],
    "pre": "黑市可用、已获得传说鹿角",
    "save": "出发前保留最近的自由探索存档。",
    "fail": "先看实际库存和菜单。条件不符就暂缓，下一趟再核对。",
    "why": "必须黑市制作才获得被动收益。",
    "id": "C9",
    "start": "rf",
    "ends": [
      "rf"
    ],
    "req": [],
    "sources": [
      "trink",
      "21"
    ],
    "goal": "trinket",
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "白色阿拉伯马 · White Arabian",
    "priority": "A",
    "reward": "若想要白色阿拉伯马，沿湖西岸找；安抚、驯服、转移马鞍。已满意现有马可跳过雪山。",
    "steps": [
      "完成 Hosea 马厩教学；马背带冬装和马匹复苏剂。",
      "沿 Lake Isabella 西岸到西北岸，放慢速度，用望远镜确认 White Arabian。",
      "缓慢靠近、反复安抚，按游戏提示上马并反向抵消挣扎；不要在陡崖附近追逐。",
      "驯服后转移马鞍，喂食并确认主马。若已经满意红马或其他马，跳过整个雪山分支。"
    ],
    "pre": "完成 Hosea 猎熊；仅选择白马方案",
    "save": "进入 Lake Isabella 西岸前在安全处单独存档；抓到后装鞍、确认主马，再存一次。",
    "fail": "没刷新时离开区域、睡几天或重新进入；已经拥有该马则不会再刷同一匹。不要持续原地找。",
    "why": "只有明确要白马才从西部向北接雪山分支，之后返回黑市。不要为了两匹阿拉伯马跑两次。",
    "id": "B2",
    "start": "white",
    "ends": [
      "white"
    ],
    "req": [],
    "sources": [
      "27"
    ],
    "goal": "horse",
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "西部顺猎 · Big Valley",
    "priority": "S",
    "reward": "只顺手收三星皮；制作公鹿饰品后再集中补缺。",
    "steps": [
      "在欧万吉拉湖（Owanjila）岸边留意三星河狸（Varmint），大山谷（Big Valley）顺猎鹿、公鹿、马鹿；美洲狮、狼用游戏推荐步枪。",
      "公鹿饰品尚未制作时只拿路上遇到的三星动物，不为刷皮专程绕路。若有大量完美皮，优先回营交付。",
      "返程到黑市制作公鹿饰品后，才安排缺失皮料的集中补猎；不能保证所有动物在一趟中出现。"
    ],
    "pre": "有合适武器，优先做好公鹿饰品。",
    "save": "出发前保留最近的自由探索存档。",
    "fail": "先看实际库存和菜单。条件不符就暂缓，下一趟再核对。",
    "why": "不强制等待饰品：路上见到三星就拿；公鹿饰品做好后再集中找缺少的，不要特地回西部找同一物种。",
    "id": "C8",
    "start": "valley",
    "ends": [
      "valley"
    ],
    "req": [],
    "sources": [
      "21",
      "hunting"
    ],
    "goal": null,
    "marker": false,
    "required": false,
    "via": [
      "red",
      "valley"
    ]
  },
  {
    "title": "拜访老朋友 · Paying a Social Call",
    "priority": "S",
    "reward": "推进 John 相关任务；顺手可取双管霰弹枪。",
    "pre": "营地 Kieran 黄色任务标记出现",
    "steps": [
      "与 Kieran 交谈并完成主线。",
      "进入任务小屋后留意免费 Double-Barreled Shotgun，按提示拾取；有优秀霰弹枪也不必额外买。",
      "完成后回营注意 John 的邀请与 Pearson 请求机会。"
    ],
    "save": "启动任务前存档。",
    "fail": "如果已完成，不必为了双管枪重开。",
    "why": "在营地找 Kieran，推进后查看 Dutch 和 John 标记。",
    "id": "M9",
    "start": "camp",
    "ends": [
      "six"
    ],
    "req": [
      "M2"
    ],
    "sources": [
      "47"
    ],
    "goal": null,
    "marker": true,
    "required": true,
    "via": []
  },
  {
    "priority": "S",
    "why": "剧情推进所需，不为金牌挑战停留。",
    "title": "安静时光 · A Quiet Time",
    "reward": "推进剧情；自然体验任务。",
    "steps": [
      "营地找 Dutch 对应黄色任务，随 Lenny 去 Valentine。",
      "按任务提示完成，不必为金牌反复重玩。"
    ],
    "save": "任务或危险行动前，在自由活动时手动存档。",
    "fail": "先核对已完成记录、标记和时段。离开后再看，不反复等刷新。",
    "pre": "看营地 Dutch 黄标，各攻略对前置有分歧，先推进 Kieran 和 Strauss。",
    "id": "Q01",
    "start": "camp",
    "ends": [
      "val",
      "heart"
    ],
    "req": [
      "M9"
    ],
    "sources": [
      "51"
    ],
    "goal": null,
    "marker": true,
    "required": true,
    "via": []
  },
  {
    "title": "约定计划 · Pouring Forth Oil I",
    "priority": "S+",
    "reward": "开启限时油罐车窗口",
    "pre": "先核对营救 Sean 与 Kieran，再确认 John 黄标。资料对解锁顺序有分歧。",
    "steps": [
      "在营地找 John，听完计划。",
      "立刻看地图是否出现油车标记，单独记录 II。"
    ],
    "save": "强烈建议：与 John 交谈前单独存档；接到任务立即做。",
    "fail": "II 可能被自动跳过；如果游戏已推进到 III/IV，记录为「跳过」，不要为补油罐车而重开。III/IV 仍可继续。",
    "why": "油罐马车 II 可能被自动跳过。",
    "id": "M11",
    "start": "camp",
    "ends": [
      "camp"
    ],
    "req": [
      "A6",
      "M9"
    ],
    "sources": [
      "55",
      "32"
    ],
    "goal": null,
    "marker": true,
    "required": true,
    "via": []
  },
  {
    "id": "OIL2",
    "start": "cart",
    "ends": [
      "drop"
    ],
    "req": [
      "M11"
    ],
    "sources": [
      "55",
      "32",
      "0"
    ],
    "goal": null,
    "marker": true,
    "required": true,
    "via": [],
    "title": "偷运油罐车 · Pouring Forth Oil II",
    "reward": "亲自完成可被代办的一段",
    "pre": "John 交代计划后，地图有油车图标",
    "why": "拖延时 John 可能替你取车。",
    "save": "最好在接 I 前另存。任务中不要依赖手动存档。",
    "fail": "图标消失先回营看 John 对话。确定已代办才选自动解决。",
    "steps": [
      "看移动的车标。瓦伦丁方向往往比闯油田容易。",
      "上车后按交付区行驶，避开交火。",
      "交车后回营找 John。"
    ],
    "priority": "S+"
  },
  {
    "id": "OIL3",
    "start": "camp",
    "ends": [
      "camp"
    ],
    "req": [
      "OIL2"
    ],
    "sources": [
      "55",
      "33"
    ],
    "goal": null,
    "marker": true,
    "required": true,
    "via": [],
    "title": "回营复命 · Pouring Forth Oil III",
    "reward": "安排下一段列车行动",
    "pre": "已交车或 John 代办，营地有后续对话",
    "why": "先报到，等待期间可顺做钓鱼。",
    "save": "回营对话前存档。",
    "fail": "若对话和自动取车连在一起，按游戏实际分别同步。",
    "steps": [
      "与 John 交谈。",
      "离开任务区后看新的会合标记，未出现就做其他事。"
    ],
    "priority": "S"
  },
  {
    "title": "得人的渔夫 · A Fisher of Men",
    "priority": "S",
    "reward": "解锁钓鱼，留意 Jack 的请求。",
    "pre": "回营复命后查 Abigail 标记，没出现先推进其他营地剧情。",
    "steps": [
      "找 Abigail，带 Jack 随标记到河边完成钓鱼教学。",
      "回营留意 Penny Dreadful 漫画和 Thimble 顶针，收到请求才顺路交。"
    ],
    "save": "接任务前保存。",
    "fail": "未出现先做 John 等可用主线；不用先找传说鱼。",
    "why": "钓鱼解锁与人物剧情。",
    "id": "M12",
    "start": "camp",
    "ends": [
      "camp"
    ],
    "req": [
      "OIL3"
    ],
    "sources": [
      "54",
      "0"
    ],
    "goal": null,
    "marker": true,
    "required": true,
    "via": []
  },
  {
    "title": "列车行动 · Pouring Forth Oil IV",
    "priority": "S+",
    "reward": "战斗系统关键升级；优先于继续收集普通饰品。",
    "pre": "已完成 III，等会合标记出现。",
    "steps": [
      "前往交车区附近会合，跟随剧情。",
      "按教程在 Dead Eye 内手动标记目标，PC 默认 Q，以键位设置为准。",
      "回自由探索确认功能。属性药剂只补经验。"
    ],
    "save": "启动 IV 前手动存档。",
    "fail": "若未出现先按任务标记推进，不需要完成所有收藏品。",
    "why": "手动 Dead Eye 比继续搜普通物品更有价值。",
    "id": "M13",
    "start": "drop",
    "ends": [
      "drop"
    ],
    "req": [
      "OIL3"
    ],
    "sources": [
      "33",
      "oil"
    ],
    "goal": null,
    "marker": true,
    "required": true,
    "via": []
  },
  {
    "title": "温顺的人有福了 · Blessed are the Meek?",
    "priority": "S",
    "reward": "剧情副手枪套；已通过挑战双持可稍后。",
    "pre": "完成 A Quiet Time 后看草莓镇监狱标记",
    "steps": [
      "在进入 Strawberry 任务区域前检查是否已通过捕兽人拿副手枪套。",
      "想继续主线时再接 Micah 任务；跟随游戏提示完成。",
      "结束后查看副手枪套和通缉。"
    ],
    "save": "强烈建议任务前独立存档。",
    "fail": "已完成就无需提前双持节点；不必为了暂缓它而停滞其他主线。",
    "why": "在西行经过 Strawberry 时处理；如任务尚未出现就暂缓，不为它专程跑。",
    "id": "M14",
    "start": "straw",
    "ends": [
      "straw"
    ],
    "req": [
      "Q01"
    ],
    "sources": [
      "52"
    ],
    "goal": null,
    "marker": true,
    "required": true,
    "via": []
  },
  {
    "title": "美国田园风光 · An American Pastoral Scene",
    "priority": "S",
    "reward": "主线免费连发步枪；可省 Rhodes 抢枪。",
    "pre": "Micah 救援及后续任务标记出现",
    "steps": [
      "按黄色标记找 Micah，完成 An American Pastoral Scene。",
      "任务中确认 Lancaster Repeater 已获得，回自由探索检查武器轮盘。",
      "已有 Lancaster 就只体验剧情。"
    ],
    "save": "开始任务前独立保存。",
    "fail": "如果没有主线标记，继续其他可用主线或选择 Rhodes 隐藏武器。",
    "why": "西部任务已出现就顺路做；若还没出现就暂缓，等正常剧情开放。不为免费 Lancaster 单独折返。",
    "id": "M15",
    "start": "micah",
    "ends": [
      "micah"
    ],
    "req": [
      "M14"
    ],
    "sources": [
      "53",
      "end"
    ],
    "goal": null,
    "marker": true,
    "required": false,
    "via": []
  },
  {
    "title": "免费兰卡斯特 · Lancaster Repeater",
    "priority": "A",
    "reward": "无 Lancaster 且短期不做 Micah 主线时可提前取得。",
    "steps": [
      "到 Rhodes 枪店外侧右边地下室小窗，和被困者交谈。",
      "进店，与店主交互选择地下室相关的秘密事件，跟随进入。",
      "完成解救互动后找地下室武器箱，确认 Lancaster Repeater。",
      "离开后检查通缉及枪械；如果不出现事件，先检查是否已经做过，主线也会赠送。"
    ],
    "pre": "第二章自由活动",
    "save": "调查枪店侧窗前单独保存。若准备近期做 Micah 的 An American Pastoral Scene，则直接跳过。",
    "fail": "先看实际库存和菜单。条件不符就暂缓，下一趟再核对。",
    "why": "如果尚无 Lancaster 且路过 Rhodes，同时短期内不会完成 Micah 的后续任务，才选择这个隐藏事件。",
    "id": "D3",
    "start": "basement",
    "ends": [
      "basement"
    ],
    "req": [],
    "sources": [
      "34",
      "53"
    ],
    "goal": "lancaster",
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "心脏地带顺猎 · Heartlands",
    "priority": "S",
    "reward": "Heartlands顺猎鹿、野牛；出发前清空可交付兽皮。",
    "steps": [
      "从营地向东看开阔草原和林缘，只找下方仍缺的动物。",
      "先看三星与图鉴。松鼠用小型猎物箭，整只拾起。到 Pearson 先查用途，若只收皮，再从背包分解。",
      "回营选 Donate for Crafting，看到制作用途再交。"
    ],
    "pre": "第二章自由活动",
    "save": "出发前保留最近的自由探索存档。",
    "fail": "先看实际库存和菜单。条件不符就暂缓，下一趟再核对。",
    "why": "背包大部分材料可在营地周边积累。",
    "id": "D1",
    "start": "heart",
    "ends": [
      "heart"
    ],
    "req": [],
    "sources": [
      "21",
      "hunting"
    ],
    "goal": null,
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "绿色鬣蜥 · Green Iguana",
    "priority": "S",
    "reward": "Clemens Point 西侧大岛，三星鬣蜥用捕猎步枪。注意马匹耐力，优先找船或短距离过水。",
    "steps": [
      "在 Clemens Point 西边的 Flat Iron Lake 大岛找绿色鬣蜥。",
      "选岸边短距离渡水或找小船，勿让马游到耗尽耐力。",
      "用 Varmint Rifle 打三星鬣蜥，剥皮后交 Pearson。",
      "若见西侧沉船，可顺查陈年海盗朗姆酒 Aged Pirate Rum。单源线索，没看到就走。"
    ],
    "pre": "第二章自由活动",
    "save": "上船或骑马下水前保存；检查马匹耐力与体力。",
    "fail": "先看实际库存和菜单。条件不符就暂缓，下一趟再核对。",
    "why": "只有决定本章升级背包且还缺鬣蜥时才绕去岛上；否则跳过。",
    "id": "D4",
    "start": "island",
    "ends": [
      "island"
    ],
    "req": [],
    "sources": [
      "shack",
      "ig",
      "21",
      "xp"
    ],
    "goal": null,
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "完美豹皮 · Panther",
    "priority": "S",
    "reward": "需要背包才专程狩猎三星豹；先存档。",
    "steps": [
      "Catfish Jacksons 附近 Old Harry Fen 森林，白天也可能出现豹。",
      "带步枪与高威力弹药，准备药剂和鹰眼；从安全道路观察，不要盲目冲入灌木。",
      "确认三星，尽量干净击杀并剥皮。若遇到追击，安全第一。",
      "直接交给 Pearson；不要用来做豹皮马鞍，除非已另有一张。"
    ],
    "pre": "第二章自由活动",
    "save": "进入林区前单独存档；完美兽皮丢失风险较高。",
    "fail": "低星或未出现则离开、休息再试；不需要反复硬刷，可先完成其他材料。",
    "why": "仅在还缺豹皮且选择本章背包时做；危险，提前独立存档。",
    "id": "D6",
    "start": "fen",
    "ends": [
      "fen"
    ],
    "req": [],
    "sources": [
      "cats",
      "pan",
      "21"
    ],
    "goal": null,
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "鳄鱼、大型猎物肉 · Alligator / Big Game Meat",
    "priority": "S",
    "reward": "补大型猎物肉和马鞍用皮，两项独立记录。",
    "steps": [
      "沿岸观察 American Alligator，保持距离。需要鞍时取三星完美皮给 Trapper。",
      "在有烤架的篝火烹饪 Big Game Meat。薄荷补金色生命核心，牛至补耐力，百里香补 Dead Eye。",
      "用不完就停，背包皮另交 Pearson。"
    ],
    "pre": "第二章自由活动",
    "save": "进沼泽前存档；已满载完美皮先交付。",
    "fail": "先看实际库存和菜单。条件不符就暂缓，下一趟再核对。",
    "why": "大型猎物肉和好马鞍都在沼泽；同一趟完成。",
    "id": "D7",
    "start": "lag",
    "ends": [
      "lag"
    ],
    "req": [],
    "sources": [
      "meat",
      "saddle"
    ],
    "goal": null,
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "鳄鱼马鞍 · Alligator Ranch Cutter Saddle",
    "priority": "S",
    "reward": "制作鳄鱼马鞍，装备另记。",
    "steps": [
      "把一张完美鳄鱼皮卖给 Trapper。",
      "查看 Saddles，制作 Alligator Ranch Cutter Saddle，费用以菜单为准。",
      "已制作就直接去马厩，不再猎鳄鱼。"
    ],
    "pre": "持有完美鳄鱼皮或已卖给捕兽人",
    "save": "出发前保留最近的自由探索存档。",
    "fail": "先看实际库存和菜单。条件不符就暂缓，下一趟再核对。",
    "why": "高级马鞍是长期收益；与鳄鱼、Saint Denis 城镇补给合并。",
    "id": "D8",
    "start": "trap",
    "ends": [
      "trap"
    ],
    "req": [],
    "sources": [
      "saddle",
      "mapD8"
    ],
    "goal": "saddle",
    "marker": false,
    "required": false,
    "via": [
      "stable"
    ]
  },
  {
    "id": "FIT",
    "start": "stable",
    "ends": [
      "stable"
    ],
    "req": [],
    "sources": [
      "saddle"
    ],
    "goal": "saddle",
    "marker": false,
    "required": false,
    "via": [],
    "title": "装备马鞍 · Stable",
    "reward": "让新鞍在主马上生效",
    "pre": "已制作或持有满意马鞍，马厩开放",
    "why": "圣丹尼斯市场与马厩分两处。",
    "save": "更换主马前保存。",
    "fail": "找不到时核对捕兽人制作记录和当前主马。",
    "steps": [
      "骑主马进任意开放马厩。",
      "在装备的预制马鞍中选新鞍，出门核对。"
    ],
    "priority": "S"
  },
  {
    "title": "东部传说背包 · Legend of the East Satchel",
    "priority": "S+",
    "reward": "东部传说背包；大多数物品容量99。",
    "pre": "已购皮革工具，材料与对应营地条件满足。先制作已解锁的背包，不必等21份全部齐。",
    "steps": [
      "打开 Pearson（皮尔逊）制作菜单，逐个核对背包配方及前置条件。六种普通背包完成后才可制作最终背包。",
      "材料必须是完美品质，捐赠选 Donate for Crafting。记录累计交付量（含已消耗），不要把已制作的兽皮再猎一次。",
      "下方背包配方表可核对每个背包的材料和解锁条件。",
      "如果只差一两项但刷动物变成负担，就暂缓；第三章仍可继续制作。"
    ],
    "save": "制作前在自由探索时存档。",
    "fail": "某背包显示锁定时看 Pearson 菜单的具体条件；材料不够只补缺。",
    "why": "交皮时立即制作能做的背包。缺少一两种难找动物就先推剧情，第三章补齐；不要为了达成 100% 留在第二章。",
    "id": "M17",
    "start": "camp",
    "ends": [
      "camp"
    ],
    "req": [],
    "sources": [
      "35",
      "64",
      "21"
    ],
    "goal": "satchel",
    "marker": false,
    "required": false,
    "via": []
  },
  {
    "title": "皮尔逊兔子请求 · Pearson / Scout Jacket",
    "priority": "A",
    "reward": "第二章限时牛仔夹克；收藏价值高，不提升战斗力。",
    "pre": "第二章上午在食品车旁看 Pearson。约 10–12 点端啤酒是玩家报告，不能保证。",
    "steps": [
      "上午10点前在营地附近保存。",
      "看 Pearson 是否在食品马车边的小桌后喝啤酒，选择打招呼。",
      "接到兔子请求后再猎一只，保持完整尸体，按请求交付（不要剥皮）。",
      "衣柜 Coats 中检查 Scout Jacket；若正在 Kieran 任务标记状态可先完成再试。"
    ],
    "save": "强烈建议：上午10点前独立存档；交付前再存。",
    "fail": "没触发就做其他活动。外观奖励可放弃，不必故意耗空核心。",
    "why": "独特夹克容易错过，但纯外观，不能凌驾于核心装备。",
    "id": "M8",
    "start": "camp",
    "ends": [
      "camp"
    ],
    "req": [],
    "sources": [
      "jacket",
      "0"
    ],
    "goal": null,
    "marker": true,
    "required": false,
    "via": []
  },
  {
    "title": "最高尚的男人和一个女人 · The Noblest of Men, and a Woman",
    "priority": "A",
    "reward": "解锁 Flaco、Granger、Midnight 等独特武器事件。",
    "pre": "Valentine 小酒馆陌生人标记",
    "steps": [
      "到小酒馆（不是大型 Smithfield’s Saloon）找 Theodore Levin。",
      "接受任务后打开背包照片，逐张查看并翻到背面阅读。",
      "只在经过对应区域时做；决斗前手动保存，结束立即捡枪。"
    ],
    "save": "接任务前建议存档；每次决斗前强烈建议。",
    "fail": "未显示目标先翻读照片。部分独特枪要在现场捡，普通替代枪可用，不建议为此重开。",
    "why": "路过瓦伦丁小酒馆可接取；不为低价值独特枪专门跑四个决斗地点。",
    "id": "M6",
    "start": "keane",
    "ends": [
      "keane"
    ],
    "req": [],
    "sources": [
      "38"
    ],
    "goal": null,
    "marker": true,
    "required": false,
    "via": []
  },
  {
    "priority": "S",
    "why": "限时同伴剧情，第一遍值得体验；不用专门刷触发。",
    "title": "查尔斯同伴狩猎 · Charles",
    "reward": "第二章同伴活动，体验人物互动。",
    "steps": [
      "在营地留意 Charles 的白色同伴活动标记，出现时接受邀请。",
      "跟随游戏提示完成狩猎。不要为挑战或材料额外重复刷猎物。"
    ],
    "save": "任务或危险行动前，在自由活动时手动存档。",
    "fail": "先核对已完成记录、标记和时段。离开后再看，不反复等刷新。",
    "pre": "第二章",
    "id": "CHARLES",
    "start": "camp",
    "ends": [
      "heart",
      "camp"
    ],
    "req": [],
    "sources": [
      "companions",
      "0"
    ],
    "goal": null,
    "marker": true,
    "required": false,
    "via": []
  },
  {
    "priority": "S",
    "why": "把东侧债务和东行黑市合并；回营时再检查后续。",
    "title": "放债 III · Money Lending and Other Sins",
    "reward": "推进 Money Lending and Other Sins 系列。",
    "steps": [
      "东行时可顺手收 Chick、Lilly 的债，想体验就别留到章末。",
      "按后续黄标去 Downes Ranch，跟随任务返回。",
      "确认 III 完成，不把其他债务当成交回第一笔的条件。"
    ],
    "save": "任务或危险行动前，在自由活动时手动存档。",
    "fail": "先核对已完成记录、标记和时段。离开后再看，不反复等刷新。",
    "pre": "账本第一笔后，看 Strauss / Downes Ranch 黄标",
    "id": "DEBT",
    "start": "down",
    "ends": [
      "camp"
    ],
    "req": [
      "M4"
    ],
    "sources": [
      "46"
    ],
    "goal": null,
    "marker": true,
    "required": true,
    "via": []
  },
  {
    "priority": "S",
    "why": "有意义的限时人物剧情；不为物品价值忽略故事。",
    "title": "真爱易逝 · We Loved Once and True",
    "reward": "第二章可错过的人物支线。",
    "steps": [
      "留意 Arthur 帐篷中的来信，阅读后前往对应标记。",
      "愿意体验人物支线就接受她的请求，沿黄色／白色任务标记完成。"
    ],
    "save": "读信前另存，可能连带触发债务剧情。",
    "fail": "未见信件先查帐篷桌面，推进 Strauss。拒绝后别指望重复触发。",
    "pre": "第二章",
    "id": "MARY",
    "start": "camp",
    "ends": [
      "val"
    ],
    "req": [],
    "sources": [
      "58",
      "0"
    ],
    "goal": null,
    "marker": true,
    "required": false,
    "via": []
  },
  {
    "title": "章末限时内容检查 · Missables",
    "priority": "S",
    "reward": "核对会随进章消失的机会，确认取舍。",
    "pre": "畜栏任务结束后，进章之前",
    "steps": [
      "检查 Mary 来信、Javier 抢劫、Charles 狩猎、营地请求与想做的早期债务。",
      "油车 II 若已代办无需回刷。Pearson 外观、Lenny 小游戏随缘。",
      "留一个独立档。确认愿意继续就完成此检查，背包可后补。"
    ],
    "save": "强烈建议章末独立存档，不覆盖。",
    "fail": "已经进入第三章时大部分物品仍可补拿；限时内容只可读旧存档补。",
    "why": "只查有意义的不可逆内容；不需要收集率100%。",
    "id": "M16",
    "start": "camp",
    "ends": [
      "camp"
    ],
    "req": [
      "SHEEP"
    ],
    "sources": [
      "0",
      "57",
      "end"
    ],
    "goal": null,
    "marker": false,
    "required": true,
    "via": []
  },
  {
    "id": "SHEEP",
    "start": "yard",
    "ends": [
      "val"
    ],
    "req": [
      "M13"
    ],
    "sources": [
      "56"
    ],
    "goal": null,
    "marker": true,
    "required": true,
    "via": [],
    "title": "绵羊和山羊 · The Sheep and the Goats",
    "reward": "推进 John 主线",
    "pre": "完成火上浇油 IV，畜栏附近出现 John",
    "why": "开场前把瓦伦丁的购物办完，留意同伴活动。",
    "save": "到畜栏前另存新槽。",
    "fail": "先脱离危险再核对实际位置。未出现则看剩余黄标。",
    "steps": [
      "到拍卖场找 John。",
      "跟随剧情取得任务武器，无需提前买同款。",
      "恢复自由后看营地和通缉状态。"
    ],
    "priority": "S"
  },
  {
    "priority": "S",
    "why": "已完成想体验的限时剧情就出发。M15 的触发顺序资料有分歧，先看实际黄标。",
    "title": "罕见的善举 · A Strange Kindness",
    "reward": "进入第三章，停止本章规划",
    "steps": [
      "确认看完章末提示。",
      "找 Dutch，跟随 Charles 完成行动。",
      "进入下一章后再标记完成。"
    ],
    "save": "接任务前保留第二章独立存档。",
    "fail": "没有黄标就先做余下剧情，普通背包材料不影响进章。",
    "pre": "检查章末主线与营地 Dutch 标记",
    "id": "END",
    "start": "camp",
    "ends": [
      "next"
    ],
    "req": [
      "SHEEP",
      "M14",
      "F01",
      "M16"
    ],
    "sources": [
      "57",
      "end",
      "0"
    ],
    "goal": null,
    "marker": true,
    "required": true,
    "via": []
  },
  {
    "title": "童叟无欺的蛇油 · Good, Honest, Snake Oil",
    "priority": "A",
    "reward": "短支线，$50 奖励及赏金任务系统。",
    "pre": "警长办公室出现任务标记",
    "steps": [
      "到 Valentine 警长办公室接任务。",
      "跟随游戏标记完成首次赏金教学。",
      "交付后收取奖励，再继续当前路线。"
    ],
    "save": "接任务前正常手动保存。",
    "fail": "未出现先完成营地初访 Valentine 等可用任务。",
    "why": "只在 Valentine 已经经过且愿意体验时做；不是核心装备前置。",
    "id": "BOUNTY",
    "start": "sheriff",
    "ends": [
      "sheriff"
    ],
    "req": [
      "M1"
    ],
    "sources": [
      "59"
    ],
    "goal": null,
    "marker": true,
    "required": false,
    "via": []
  },
  {
    "id": "CAT",
    "title": "猫眼饰品 · Cat Eye Trinket",
    "priority": "A",
    "reward": "延长强化药剂效果，在背包确认饰品。",
    "steps": [
      "只在附近有船且想用强化药剂时考虑。",
      "从 Braithwaite Manor 西侧湖岸找小岛，靠岸后查木箱。",
      "带回 Cat Eye Trinket，不用找黑市制作。"
    ],
    "pre": "顺路、有安全的渡水方式，未取过。",
    "save": "上船前另存，带了完美皮先回营。",
    "why": "永久效果，但额外绕岛通常不值专程。",
    "fail": "没有船、没找到或箱空就跳过。具体入口和版本未实测。",
    "start": "cat",
    "ends": [
      "cat"
    ],
    "via": [],
    "req": [],
    "goal": null,
    "marker": false,
    "required": false,
    "sources": [
      "trink",
      "cat"
    ]
  }
]
