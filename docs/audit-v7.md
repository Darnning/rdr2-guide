# V7 复查与 V8 取舍

2026-12-24（本机日期）。基线 4f507d3，干净克隆。根目录只有交接、README 和 index.html，没有依赖清单、框架、任务脚本或 Actions。仓库交接与提供的附件 cmp 相同。Pages API 返回 built / legacy / main /，线上响应和本地下载文件的 Git blob 均为 0c1d4be4a230f5e76314bae0db9361ad2af17cd2。可用 git show 4f507d3:index.html 对照以下位置。

|严重度|复查方法与实测|处理|
|---|---|---|
|P0|解析第 18 行 data，按 mode 得 game 26、search 14、direct 10、group 4。逐项查看 renderDetail，外链没有选点保证。V7 没有地理底图，不能从此代码重现 V4 的河中点。|按地点独立核对来源，不沿用 X/Y。|
|P0|第 33–36 行，urgent.C9=true 时 blocked 在缺 C3 时也返回空，顺序来自两个 find。没有地点和现金输入。|硬门槛先于排序，分开核对标记、库存和行动。|
|P0|req 无 M10，M13 仅 M9，END 只查 M16/M13。|拆开油车与章末，记录自动解决。冲突触发条件见核验记录。|
|P1|stages.flatMap(s=>s[3]) 得 53 项，差集 B8。routeIds 只换第 02 段。|B8 合入可重复的 A8，任务终点参与重算。|
|P1|第 19/41/48 行，M15 自动计枪，资金偏好可写取金状态，导入直接合并；主线 skip、deferred 可以长期滞留。|保留旧键，预览后替换、备份、撤销；完成任务不推断独立装备。|
|P2|V7 的 43 个不同 links 目标中，普通请求 36 个返回 200，7 个受验证页阻挡。三段 YouTube 有标题，不能据此证明演示。|只向已列出的 HTTPS 来源出站。保留可用图文，撤下未经画面验证的操作保证。|

## 复用评估

- [GTAMapFinder](https://gtamapfinder.com/rdr2/chapters/2) 章节仍列 123 步、38 挑战、8 项可错过内容。实开有首访设置，类别链接不能作为唯一选点。响应 X-Frame-Options DENY，CSP frame-ancestors 'none'。[条款](https://gtamapfinder.com/terms)允许分享链接，未将整站素材授权再发布。仅用作机会清单。未能核对 [Jimbatron 原帖](https://gtaforums.com/topic/922595-rdr2-100-completion-strategy-guide/?tab=comments)。
- [belcaik/rdr2-map](https://github.com/belcaik/rdr2-map/tree/458754edf75e669aed46823f6894823c36b05f2d) 最近推送 2026-09-21，1 star，0 fork。README 声明代码 MIT，[第三方说明](https://github.com/belcaik/rdr2-map/blob/main/THIRD_PARTY_NOTICES.md)不授权底图。[坐标调查](https://github.com/belcaik/rdr2-map/blob/main/docs/source-discovery.md)值得借鉴。导入器、服务端与本项目不匹配。rdr2map.com 普通访问返回 Client Challenge，停止，不代理。
- [mcallist3r/RDR2-Progress-Map](https://github.com/mcallist3r/RDR2-Progress-Map/tree/e58275a259b43de3aa2648bd22e42caa69cbe87b) 最近推送 2026-11-19，0 star、0 fork，根目录未见统一 LICENSE。[第三方授权](https://github.com/mcallist3r/RDR2-Progress-Map/blob/main/THIRD_PARTY_NOTICES.md)需分来源，瓦片和照片另取。依赖本地服务，不移植。两库查询时无 open issue、无 GitHub release，缺少广泛使用证据。
- 采用 [GTA Boss](https://www.gtaboss.gg/terms) 自带分享链接和 [Guides4Gamers](https://guides4gamers.com/terms/) 的公开地点锚点。前者 SAMEORIGIN，后者需要用户点对应图钉。上述站点抽查响应未见公开跨源读取授权。无站外脚本、iframe、瓦片、图片或数据库导入。站点可用不代表获得转载权。第三方链接可能改版、展示广告或后续剧情。每次更新人工核对选中对象，失效降级为文字。
- 采用同一份任务和地点引用驱动本地行程序列、清单、详情与出站定位。没有授权完整底图和故事模式路网，不能展示地理导航或从屏幕反算坐标。站内编号只代表访问顺序。静态页面无运行时包依赖。测试单独使用 Playwright。
