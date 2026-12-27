# 电子学社维护交接

本仓库根目录是完整静态网站。第 18 版迁入时，原站 dist 下的网页文件逐字节平铺到根目录。直接修改根目录源文件，不要再维护一份 dist 副本。无需 npm、数据库或服务端密钥。

## 本地预览

在仓库根目录运行以下命令。输出目录需为空。浏览器打开 http://127.0.0.1:8000/embodied-lab/ ，验证项目子路径和刷新后深链接。

```sh
python3 tools/build_site.py dist/embodied-lab
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

## 修改入口

- index.html 管理脚本顺序、哈希路由、主课程题库、笔记和导出。普通脚本共用全局作用域。新增脚本同步检查 tests/flow.cjs。
- academy.js 管理首页、课程检索和导航。pathways.js 管理各方向知识树。road.js 管理拖拽布局。
- primer.js、electronics.js、mcu.js、studio.js 分别管理预备课、电子实践、单片机基础和工程排错。bench.js 管理工作台。
- f103-lessons.js 和 f103.js 管理 STM32 进阶内容与展示。pinout.js、illustrations.js、study-cn.js 对应引脚、图解和资料。
- making.js 与 making.css 对应 #make、嘉立创、SolidWorks、波特律动、装配演示与 DXF 下载。
- examples 和 labs 是可运行的独立示例。各模块样式见同名 CSS 或 index.html。

## 架构层（目标 / 实践 / 作品 / 档案）

- `architecture.js` 是架构层共享 manifest 与只读 helper：4 条目标路线与 4 个按状态入口（`archGoals`/`archStates`）、3 条 Capstone 主线（`archCapstones`）、验收契约（`archContracts`）、证据等级（`archEvidenceLevels`）与外部仿真工具（`archTools`）。它只引用现有稳定 ID/路由，不定义新课程 ID，也不定义第二套完成规则。
- `plan.js` + `plan.css`：`#plan` 目标向导与 `#plan/:goalId` 路线详情；页面顶部共用 `archRouteTabs('plan')`，总览的条件区（`#archPlanStatesFold`）与路线指南（`archPlan-startFold`）默认折叠。路线详情把 5 个阶段做成手风琴 `.archPlan-stageFold`：只有当前未完成阶段默认展开，其余阶段摘要收起（`data-arch-plan-stage` 仍在 `<article>` 上，`archPlanStageFilter` 的“只看未完成”照常工作）；阶段内的“阶段指南”默认收起。终点 `.archPlan-finish` 负责“作品收束”文案：说明作品不是另起项目，而是阶段交付物 + 场景/排错记录；共用作品路线（firmware/hardware → light-board）在此和 hero 都显示共用说明。`capstones.js` + `capstones.css`：`#capstones` 作品中心与 `#capstones/:id`；`portfolio.js` + `portfolio.css`：`#portfolio` 学习档案/作品集（只读聚合）与导出追加段；`practice.js` + `practice.css`：`#labs` 顶部的实践中心扩展（实验索引、验收契约、外部仿真，并显式链接 `#capstones`/`#map`）；`feedback.js` + `feedback.css`：`#feedback` 无后端反馈页。
- `architecture.css` 承载首页旧架构区、`#plan`/`#road` 共用切换条与页脚等壳层样式。`edHeader()` 顶部现在是 **学习地图 / 课程中心 / 实践中心 / 作品中心 / 学习档案 / 资源中心** 六项：学习地图下拉含 学习地图 `#learn`、按目标选路线 `#plan`、按起点看路线图 `#road`；课程中心下拉含九学科、数模电，以及 STM32 / 电子实操 / 制作实操 / 工具箱四个专项链接；`#capstones` 为顶层入口。`edNavigate` 映射：`learn/plan/road/path/quiz/loop → learn`；`capstones → capstones`；`courses/start/unit/stm32/electronics/analog/make/guide/pinout → courses`；`labs/toolbox/map/studio/bench/drive/trace/inside/practice → labs`；`portfolio/tests/test/notes/me → portfolio`；`resources/feedback → resources`。`#map` 与 `#path` 仍保留旧 URL。右上账户图标进 `#portfolio`，`#me` 保留为旧快捷入口。新增脚本/样式必须平铺在仓库根目录，并在 `index.html` 中 link/script；新脚本若被测试依赖，同时加入 `tests/flow.cjs` 的加载列表。
- `#road`（`edRoad()`）标题为“按起点看路线图”，与 `#plan` 共用 `archRouteTabs`；原“阶段项目”第二首页已移除，只保留零基础主线/实践中心上下文链接。`#labs` 保持旧函数内容（横幅/主实验/随堂实验），只在其顶部插入 `archPracticeExtra()`；`#studio`、`#map`、`#path`、`#tests`、`#notes`、`#me` 等旧路由不删除、不重定向。主导航为 学习地图 / 课程中心 / 实践中心 / 作品中心 / 学习档案 / 资源中心；`#plan`、`#road` 收在学习地图下拉下。
- 项目语义：`#capstones` 是唯一“作品/项目”层；`#map` 场景页（可见文案用“场景路线/场景进度”）和 `#studio`（“五级排错”）不再自称项目。`archGoals` 收束：robot→rover-parking、embodied→arm-grasp（阶段 5 用 track:arm）、firmware/hardware→light-board（共用作品，plan 详情页显示共用说明）。改 `architecture.js` 目标/作品映射时同步 `plan.js` 的 `archPlanGuides`、`tests/flow.cjs` 的映射断言与站内链接。
- 逐页细化（第三轮）：
  - 实践中心 `practice.js`：hero 主操作收敛为 浏览实验索引 / 怎么用 / 作品中心 / 应用场景 / 反馈；其余区块由 `.archPractice-toc` 的“本页目录”按钮（`archPracticeJump`）直达，按钮目标 id 为 `archPracticeHowto / Index / Contracts / Examples / Tools / Tasks / Legend / Old`，另含 `#analog` 链接。保持原“阶段 / 场景 / 排错”词汇（不再写“项目”），129 条索引与筛选逻辑不变。
  - 作品中心 `capstones.js`：总览加 `.archCap-order` 建议顺序；详情在 hero 后加 `.archCap-origin`（由 `cap.track` 决定 `#map` 场景 / 无 track 用 `#make`，再加 `#studio`、`#labs`、`#plan/<goal>`）；阶段改为 `.archCap-stageFold` 手风琴，仅当前未完成阶段默认 `open`（`data-arch-cap-stage` 仍在 `<article>`，`archCapStageFilter` 继续工作）；阶段指南、自检与模板默认收起/折叠不变。
  - 学习档案 `portfolio.js`：`archPortfolioAnalogStats(S)` 只读计算 `S.iaV1.analog`（并用 `analogCourseAnalog/Digital` 统计已学、自测通过）；页面目标路线之后新增“数模电基础 · 独立课程”进度卡（0/24 时有起点链接），`archPortfolioExport()` 增加“独立课程《数模电基础》”一行；不创建/修改 iaV1，不新增存储键。
- 学习地图与导航重构（第四轮，`learn.js` / `learn.css`）：新增顶层 `#learn` 页（`archLearnPage`），是“从哪开始”的唯一总览：Hero + 三起点卡 + 只读“我的进度/下一步”（调用 `archPortfolioSnapshot()`，不写 state）+ 四段旅程（打地基→学主干→练专项→做作品）+ 全站地图（覆盖全部模块含 `#path`）+ 三条推荐走法 + 本周一练（7 组挑战按 ISO 周轮换）+ 五条原则与 7 条 FAQ + 外部学习说明 + CTA。`edLinks` 当前为 `learn,courses,labs,capstones,portfolio,resources`；`edRoutes` 已更名为 `edMapLinks`（learn/plan/road）；`edResults` 增加 `learn` 项；`archRouteTabs()` 尾部加“← 回学习地图”。首页 `home()` 删除旧的“从这里开始”大面板，改为 三起点卡 + 四段旅程 + 4 条目标路线 + 分组九学科 + 演示 + 工具/资料/档案/反馈；新增 `edSpecialGrid()` 供课程中心展示 8 个基础/专项入口，`edAreaGrid()` 改为 3 组×3 卡（基础 / 硬件与系统 / 机器人与智能）。资源中心 `resources()` 增加 7 位 B 站 UP 主（链接为 `search.bilibili.com` 搜索）与 4 个外部学习站、外部视频三原则、`上电前自检 · 常见接线错误图鉴`（`.edPitfalls` 6 卡：现象/根因/检查）；`capstones.js` 总览加 `5 个 30 分钟小作品`（`archCap-mini`）；`practice.js` TOC 增加 `#learn`；`portfolio.js` 操作栏加学习地图。改这些入口时同步 `tests/flow.cjs` 的导航/学习地图/首页/资源断言与 README。
- 新页面渲染必须纯读：不调用 `save()`、不 `state.xxx ??= ...`、不改旧字段、不新增第二个 localStorage key。新状态只能放在 `joint-lab.v1.iaV1` 下，且仅在用户显式操作时写入。旧导出段原样保留；`download()` 只在末尾追加 `archPortfolioExport()` 的行。
- 进度一律由既有 helper/旧字段派生（`zDone`/`fDone`/`labStatus`/`swDone`/`mkStatus`/`state.*`），不要另造完成语义；场景进度注意 `arm` 用顶层旧字段、其它 track 用 `state.tracks[key].done`。
- 架构页的指导内容与数据分开放：`archPlanGuides`（plan.js，按 goal id + 阶段下标）、`archCapGuides`（capstones.js，按 capstone id + 阶段下标）只做展示；调整 manifest 的阶段顺序/数量时必须同步。实践中心的验收示例与外站练习任务在 practice.js，学习档案的阅读/补证指南、自检清单与作品卡模板在 portfolio.js；这些内容不参与完成判定，也不写入存储。

## 《数模电基础》独立课程（`#analog`）

- 文件与加载顺序：`analog-a.js`（`analogCourseAnalog`，模拟 12 讲）、`analog-d.js`（`analogCourseDigital`，数字 12 讲）、`analog.js`（引擎：`archAnalogPage` / `archAnalogAnswer` / `archAnalogMarkDone` / `archAnalogSearchItems` / `archAnalogReviewStrip`）、`analog.css`；均平铺根目录，`index.html` 在 inline script 之前依次加载，`render()` 映射 `analog:archAnalogPage`，`edNavigate` 将 `analog` 归到“课程中心”，菜单入口在“课程中心”展开项，首页“打地基”、学习地图与课程中心专项入口均有数模电入口，搜索通过 `edResults` 中的 `archAnalogSearchItems()` 接入。修改内容/数量时同步 `tests/flow.cjs` 的加载列表与课程断言。
- 数据 schema、24 讲大纲与站内链接白名单见工作区 `.planning/analog-course-spec.md`（维护参考，不随站点发布）；每个课时含 `goals / sections / keyPoints / quiz / practice / related`。站内关联以 `related` 与 `practice.links` 为准。
- 回顾跳转（反向关联）：`analog.js` 的 `analogReviewMap`（键为站内入口，如 `unit/3-2`、`electronics/adc`、`stm32/bridge`、`start/rc`、`plan/robot`、`capstones/light-board`；值为课时 id 数组）+ `analogReviewShort`（短标签）+ `archAnalogReviewStrip(key)`（纯读、无 state，无映射返回空串）。已挂载：`index.html` 的 `lesson()`（主课程）、`primer.js` 的 `start()`（预备课）、`electronics.js` 的 `electronics()`、`mcu.js` 的 `stm32()`（基础 24 课 + Arduino 对照）、`f103.js` 的 `fPage()`（STM32 进阶）、`plan.js` 的 `archPlanDetail()`、`capstones.js` 的 `archCapDetail()`。新增映射只需改 `analogReviewMap`/`analogReviewShort`；改挂载点时要保持“只读、不动旧 state/导出”，并同步 `tests/flow.cjs` 的回顾断言（校验目标课时存在 + 若干页面出现链接条）。
- 状态：只读渲染不创建 `state.iaV1`、不 `save()`；仅 `archAnalogAnswer` / `archAnalogMarkDone` 显式动作写 `state.iaV1.analog = { done:{}, quiz:{} }`（保留 `iaV1` 其它字段），使用原 `save()`。quiz 全对时自动置 `done[id]=1`，`archAnalogMarkDone` 显式置完成；进度由 `done` 派生，不新增其它存储键。
- 课程是独立于 14 章 120 节的 24 讲；不要把它接入 `edItems()`/`#unit/...` 编号或旧 `verify_course.py` 的课程链接集合。`analog-a.js`/`analog-d.js` 内容文本为纯文本（允许 `**加粗**` 与反引号 code），由引擎转义与格式化；不要在数据里写 HTML。

## 工程师工具箱（#toolbox）

- `toolbox.js` / `toolbox.css` 是独立的工程计算辅助页，`tbTools` 数据包含参数定义、公式、假设、练习、链接、测试及纯函数求解。`tbEvaluate` 做参数范围校验；`tbRelatedMap` 对应课程入口。
- 显式保存才追加旧技术笔记；不写入课程成绩、不新增存储键。保留证据来源“网页计算（未实测）”。新增计算器同步更新测试、README 和目录描述。
- 实践中心、资源中心、学习地图、课程中心专项入口与站内搜索可进入；不单独占顶栏项、无外部依赖。

## GitHub Pages 发布

- 在线地址：https://z-y-m-123.github.io/embodied-lab/
- 工作流：`.github/workflows/pages.yml`。push 到 `main` 或手动运行 `workflow_dispatch` 时触发。
- 构建命令：`python3 tools/build_site.py dist/embodied-lab`。工作流只上传该导出目录作为 Pages artifact，并用 `include-hidden-files` 保留 `.nojekyll`；`AGENTS.md`、`tests/`、`examples/`、`labs/`、`tools/` 等维护资料不会进入网页产物。
- 仓库及提交历史现已公开。原 ChatGPT Sites 部署继续保留，仅用于原站私密访问，不参与 GitHub Pages 构建。
- 不要提交根目录的 `dist/`（已在 `.gitignore` 中）。修改根目录网页源文件并 push 到 `main` 即可自动发布。

## 兼容与发布

保留旧锚点、题目 ID、历史错题和 joint-lab.v1。新增课程使用独立稳定 ID，不要重排既有题目编号。存储受浏览器来源隔离，换域名不能自动读取原站进度。个人笔记、API 密钥和本地状态不进仓库。

静态资源保持相对路径，保留 .nojekyll。发布优先使用上面导出的目录内容，避免公开仓库中的维护资料。GitHub Pages 托管权限和仓库权限不同，发布前先确认访问范围。原站独立托管，保留在 migration/sites-hosting.json 的原始配置仅供追溯，不用于 GitHub 发布。

## 回归检查

使用 Node 20+、Python 3 和 C/C++ 编译器。检查首页、#courses、#road、#plan、#capstones、#labs、#portfolio、#feedback、#analog、#analog/a1、#stm32、#make/fit、#tests、#notes，并运行以下命令。

```sh
node tests/flow.cjs
python3 tests/verify_course.py
python3 tests/mcu_host.py
python3 tests/primer.py
python3 tests/workshop.py
python3 labs/arm.py
python3 examples/f103_replay.py
cc -std=c11 -Wall -Wextra -Werror examples/led_queue.c -o /tmp/led_queue
/tmp/led_queue
```
