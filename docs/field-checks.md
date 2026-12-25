# 地图与攻略核验

2026-12-24，Story Mode，当前来源页面抽查。没有运行游戏，无法证明具体补丁、室内交互半径、刷出概率或每条剧情路径。站内 SVG 只有原创装饰风景。行程编号可点击，不对应世界坐标。

## 地图证据与复验

地点数据见 [locations.js](../data/locations.js)，所有出站地址均可从这里或对应任务的「地点与入口」打开。用 Chromium 在 1024×768 加载实际来源页，对照名称、弹窗、地标和地图，补看缩放细节。野马、鬣蜥、豹用原文的区域图。两种来源的数字不互换，不嵌图、不复制瓦片。原始截图仅供本地个人审查。

- GTA Boss 用来源自己的 slug。应看到位置详情与选中图标，切勿用默认地图中心。例 [Limpany](https://www.gtaboss.gg/red-dead/map/limpany-gold-bar)。
- Guides4Gamers 的 [世界图锚点](https://guides4gamers.com/red-dead-redemption-2/maps/world-map/#17315) 滚到条目，必须再点该行名称右侧的图钉。核验时逐个触控并看地图弹窗。相同商店名靠分组序号、关联任务和城名交叉判断。广告或布局变化可能改变滚动位置。
- “来源选点”只代表来源定位到对象。“区域参考”含动物、剧情范围、城镇。“待核位置”只给文字和外部参考。51 个地点记录中分别有 31、16、4 个。41 个地图链接包含同一地点的备选来源，也包含少数区域地标，不能把它们算成 41 个精确入口。所有 coords 和 coordinateSpace 都为空。

|任务|来源定位与现场识别依据|边界|
|---|---|---|
|A2|GTA Boss limpany-gold-bar，缩放可见 Dakota River 东岸道路内侧残屋。Guides4Gamers [17315](https://guides4gamers.com/red-dead-redemption-2/maps/world-map/#17315) 弹窗图箭头指桌下锁箱，物品说明含 $500 和配方。|GTA Boss 的配图显示 Image Needed，不能作室内证据。TPose 图文有时出现验证页。|
|B4|derailed-train-gold-bar 与 [17453](https://guides4gamers.com/red-dead-redemption-2/maps/world-map/#17453) 均在温泉西南铁路峡谷，后者有指向残骸的照片。|[东侧隧道上方路线](https://nomorebsguides.home.blog/2019/01/19/rdr2-train-wreck-gold/)实看地图、隧道口、孤松与缺口照片。climb 独立待核，不把残骸当岩缝入口。|
|B6|strange-statues-gold-bar 与 [17454](https://guides4gamers.com/red-dead-redemption-2/maps/world-map/#17454) 位于 Donner Falls 东侧。后者弹窗为七人像。按 2、3、5、7，断臂计入，背面按钮重置。[解谜图文](https://www.rdr2.org/guides/red-dead-redemption-2-strange-statues-puzzle-guide/)|洞内目标，不声称精准洞口。Window Rock 壁画仅为线索。|
|瓦伦丁|医生后室 17462 与 schofield-revolver-weapon，枪店 17401，大酒馆 17391，小酒馆 17390，警长办公室海报 17296，马厩 17413。|弹窗分别核对，瓦伦丁枪店关联畜栏任务，诊所后室另有窗户图。独立链接规避站内重叠。|
|A7 / C6 / C5|riggs-station-trapper 在车站旁山地，非铁路站房。semi-auto-shotgun-weapon 与 17494 在 Little Creek River 北侧。miners-hat-found-hat 在 Mount Shann 矿区。|小屋要找地下室梯子，矿工帽指矿内拾取物，未确认单独洞口。|
|C3 / C2 / B2|legendary-buck-first-clue 只表示线索。实开 [红马](https://www.rdr2.org/guides/story-mode/wild-horse-locations-guide/#red-chestnut-arabian) 与 [白马](https://www.rdr2.org/guides/story-mode/wild-horse-locations-guide/#white-wild-arabian) 两节，圈定 Owanjila 西侧、Lake Isabella 西岸。|全为搜索区。没有引入 Online 刷新表。|
|D4 / D6|[Shacknews 第二张图](https://www.shacknews.com/article/115316/iguana-locations-in-red-dead-redemption-2) 圈平铁湖东侧岛群。[GamesRadar+ 的 Panther](https://www.gamesradar.com/red-dead-redemption-2-animal-locations-guide/3/) 有 Lemoyne 南侧与沼泽两圈。|不要用该页 Iguana 的西部地图找第二章绿鬣蜥。豹取南侧林地，不找传说豹。CAT 属另一小岛，具体下船处未核。|
|D8 / FIT|saint-denis-trapper 详情与城市东部市场。17410 Stable 弹窗位于港口铁路北侧。|制作和装备分开。鳄鱼皮交捕兽人，背包皮交 Pearson。|
|Jack Hall|[16343](https://guides4gamers.com/red-dead-redemption-2/maps/world-map/#16343) Máximo → [16345](https://guides4gamers.com/red-dead-redemption-2/maps/world-map/#16345) Caliban’s Seat 岩缝 → [16346](https://guides4gamers.com/red-dead-redemption-2/maps/world-map/#16346) 温泉石堆 → [16347](https://guides4gamers.com/red-dead-redemption-2/maps/world-map/#16347) 湖心小岛。|四个独立弹窗及照片。先读图再往下走。将地图内容编号与拿到的下一张图分开理解。|
|其他复查|营地 16211、Flatneck 16578、Painted Sky 17460、翡翠牧场 16387、六点木屋 16348、Chez Porter 17493 与 pump-action-shotgun-weapon、Strawberry 16381、Lagras 17378、罗兹地下室 17467 与 lancaster-repeater-weapon。|城镇图钉只作地标，移动目标用游戏标记。|
|跨城商店|罗兹枪店 17402，圣丹尼斯枪店 17403。Fence 分别为罗兹 17306、圣丹尼斯 17302、Van Horn 17305、翡翠牧场 17303。|可在游戏状态中停用当前关门、通缉或不便去的商店。|

## 事实、争议与取舍

1. [章节参考](https://gtamapfinder.com/rdr2/chapters/2)、[任务图文](https://guides4gamers.com/red-dead-redemption-2/quests/pouring-forth-oil/)和各任务来源交叉使用。初始不假设任何黄标可接。游戏标记由玩家报告，保守的检查顺序不是官方任务脚本。M9 部分来源说 M1，另有资料写 M2。M5 的 [Hosea 与债务](https://guides4gamers.com/red-dead-redemption-2/quests/the-spines-of-america/) 和 [Kieran 说法](https://www.powerpyx.com/red-dead-redemption-2-the-spines-of-america-walkthrough/) 不同。V8 分别按 M2、M3+M4 检查，均另查实际标记。油车 I 同时确认 Sean、Kieran，II 可由 John 代办，III 和 IV 分开。未承诺固定时限。钓鱼先看 III 后的 Abigail。手动标记是 IV 的能力，经验值不能替代。
2. [营救](https://www.gamepressure.com/red-dead-redemption-2/the-first-shall-be-last/zeb7ad)结束先确认返营庆祝。Javier 邀请按救人后保守推荐，Charles 看白标。Mary 可拒绝，Pearson 兔子时段是社区线索。章末核对清单比最小触发条件更保守，保留主线体验，M16 是产品内确认。M15 的章节限制有分歧，未作为 END 必需项。旧档可直接按实际记录同步。不可用重玩剧情保证保留错过的东西。
3. [快速旅行](https://www.rdr2.org/guides/red-dead-redemption-2-unlock-fast-travel-guide/)按住宿 $220 + $325，已买第一档只算 $325。工具 $225，[Varmint](https://www.gtabase.com/red-dead-redemption-2/weapons/lancaster-varmint-rifle) $72、[Springfield](https://www.gtabase.com/red-dead-redemption-2/weapons/springfield-rifle) $120、饰品 $22。全缺粗算 $984，未含马车后续升级、鞍、折扣、杂费。营地款只抵建设，不知道余额时先按 0 估缺口。买卖弹窗须核对实际余额。普通黑市据 [Schwoby](https://schwobygames.com/RDR2/fence.html) 可早用，翡翠牧场另查马车任务。当地营业情况以游戏为准。
4. [配方](https://www.gamesradar.com/red-dead-redemption-2-satchel-upgrades/)、[条件](https://www.rdr2.org/guides/red-dead-redemption-2-satchel-crafting-guide-increase-inventory-space/)和[用枪表](https://rdr2.schwobygames.com/satchelUpgrades.html)一致。松鼠按完美皮计，整只拾起后先核对制作用途。每份材料只算一次，成品只抵扣对应配方。公鹿饰品没有把低星动物必定变为三星的保证。猎区时段只作找寻建议。金核食物独立于背包。补入营地武器柜、马背冬装、复苏剂、武器保养和可选猫眼饰品。其他偏远饰品不强求。
5. 旧三个视频逐个检查标题，保留 [Chris Bakker 04:45](https://www.youtube.com/watch?v=a-FyXaVX0Rc&t=285s) 已见峡谷交战画面，不能证明当前 PC 版稳定掉落。夹克视频只引说明，不以画面证明触发。XP 漏洞无当前补丁证据，移除操作流程。新增 [猫眼 01:11](https://www.youtube.com/watch?v=BMSdZQ3iZXA&t=71s) 见开箱画面，无精确标点。火车和沉船药剂为单源线索。外部页面可能有后续剧透、地区限制或广告。
