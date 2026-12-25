# 边境手记 · RDR2 第二章 V8

PC 剧情模式，中文攻略与英文地名。优先解锁长期能力、保留限时剧情、减少无效折返。无需账号、数据库、MOD 或运行时第三方库。

## 怎么用

1. 新档先保留独立存档。旧档先在「进度」预览旧记录，再到「游戏状态」同步真实任务与装备。只记录看见的标记。不要把阶段清单当成游戏存档。
2. 用顶部选择实际位置，点资金栏分别填现金、营地余额、未售金条。未知留空。商店无法使用时可在偏好里暂时排除，用完恢复。
3. 点击行程编号看步骤和对应地标。地图直达打开 GTA Boss；条目链接打开 Guides4Gamers 后点名称旁的图钉。来源图在新标签页打开，返回本页继续。没有地理底图、道路计算或实时游戏定位。
4. 完成时核对实际终点、交易余额和独立收获。不能做就暂缓，在「游戏状态」恢复。用「全章索引」查询额外路线。A级顺路提示、Jack Hall 单独选择，过滤器不改推荐。
5. 背包只录交给 Pearson 的累计数，含已消耗部分。已做配方可以单独确认。主线和补皮并行，不需要背包毕业再进章。进度只存在当前浏览器，请定期导出 JSON。

## 数据与规划

[任务](data/tasks.js) 用稳定 ID 关联 [地点](data/locations.js) 和 [攻略来源](data/sources.js)。[材料](data/kit.js) 按已做配方扣除消耗。[规划器](src/planner.js) 先排除不满足条件的任务，再比较紧急机会、收益、同区和相邻区域。位置权重是启发式判断，不代表里程。最多展望五站，遇到交易、取金或重要剧情分叉可提前停止，按实际结果继续。纯静态 ES modules，地图站不可用时文字和本地进度不依赖它们。

[基线与复用取舍](docs/audit-v7.md) · [点位证据与攻略争议](docs/field-checks.md) · [验收记录](docs/validation.md)

## 本地复查

从完整仓库根目录运行。Node 22.23.3，Playwright 1.63.0 只用于开发测试。第一组启动本机预览，第二组在另一终端运行。

```sh
mkdir -p ../preview
ln -s "$PWD" ../preview/rdr2-guide
python3 -m http.server 8832 --bind 127.0.0.1 --directory ../preview
```

```sh
node --test tests/core.mjs
npm install --no-save --package-lock=false --ignore-scripts playwright@1.63.0
npx playwright install chromium webkit
SHOTS=../screens node tests/browser.mjs chromium
SHOTS=../screens node tests/browser.mjs webkit
```

打开 [子路径预览](http://127.0.0.1:8832/rdr2-guide/)。已有 Playwright 安装可复用。请勿提交 node_modules、真实进度或第三方截图。项目内浏览器测试拦截外站，来源选点须按核验表另行实开。

## 迁移、部署与回滚

- V8 写入 `rdr2v8_story`。检测 `rdr2v7_exec`、`rdr2v6_exec`、`rdr2v5_linked`，默认预览最近代际。支持含 version 和 tasks 的 V5–V8 JSON，校验后整份替换，上一份 V8 存入 `rdr2v8_story_backup`。本页会话最多撤销 40 步。浏览器禁止存储时及时导出。
- B8 → 可重复 A8。BUG 不再使用。M11 → M11 / OIL2，M13 → OIL3 / M13，END → SHEEP / M16 / END。变义的 DEBT、D8、M17、旧服务记录须按实际重核。旧取金 A2 / B4 / B6 / B7 因资金偏好可能误勾，迁移为暂缓，查背包与任务后恢复。主线旧 skip 不继承，旧 urgent 不等于可接，自动赠品不推断。可保留明确勾选的装备、累计皮料、马匹和寻宝偏好。资金与位置重填。
- 只有获得批准再合并。保持 [GitHub Pages 分支发布](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) 为 main 根目录。合并后等待 Pages 构建成功，访问 [原地址](https://darnning.github.io/rdr2-guide/)。确认标题 V8、JS/CSS 无 404，复查旧版预览、导入导出、Limpany、油车和横竖屏。日常使用无需安装工具。Safari 可分享至主屏幕，存储空间可能隔离，先导出再切换。未安装 service worker，不保证断网重新打开。
- 回滚前分别导出需要保留的 JSON。若用普通 merge，另开分支对合并提交执行 git revert -m 1；若 squash 则对 squash 提交执行 git revert。经审查后发布回滚，验证 V7 标题和旧键。V7 不读取 V8 的新增进度，V8 JSON 留待再次升级。不要强推、改 Pages 源或清空浏览器存储。
