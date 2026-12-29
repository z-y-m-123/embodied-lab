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
- `plan.js` + `plan.css`（第五轮，外部主课路线）：`#plan` 总览 + `#plan/:goalId`；`archPlanTracks` 定义 4 条路线（每条 5 阶段），字段含 `courses[]`、`stages[].watch`（外部主课名/平台/href/范围/hint）、`backup`、`todo[]`、`deliver`、`opt[]`（本站可选补充，默认折叠）。路线页不出现内部题目、题库、章节自测或阶段指南；阶段只呈现“先看 → 再做 → 交付”。`#learn` 已在 index.html 的 render 映射里重定向到 `archPlanPage`；`#road` 仍是旧版按起点路线图（`edRoad()` 在 academy.js，使用 architecture.js 的 `archRouteTabs`，其“回学习路线”指 `#plan`）。改外部主课时同步 `archPlanTracks`、`tests/flow.cjs` 的 `plan/*` 断言与 README/资料页。capstones.js/portfolio.js/practice.js 的既有说明见下。
- `architecture.css` 承载旧架构区、旧路线 tabs 与页脚等壳层样式。`edHeader()` 顶部现在是 **学习路线（`#plan`）/ 项目作品（`#capstones`）/ 实践中心（`#labs`）/ 资料（`#resources`）** 四个直达链接，无下拉菜单；右上账户图标进 `#portfolio`，`#me` 保留旧快捷入口。`edNavigate` 映射：`learn/plan/road/path/quiz/loop → plan`；`capstones → capstones`；`labs/toolbox/map/studio/bench/drive/trace/inside/practice → labs`；`resources/feedback` 及全部本站补充课程（`courses/start/unit/stm32/electronics/analog/make/guide/pinout`）→ `resources`；`portfolio/tests/test/notes/me → portfolio`。新增脚本/样式平铺仓库根目录并加入 index 与 tests/flow.cjs 加载列表。第五轮已删除 `learn.js`，`learn.css` 保留给首页/资料/补充库/图鉴的新样式使用。
- `#road`（`edRoad()`）是明确标注“旧版”的按起点路线图（保留九大学科知识树与可拖拽地图）：顶部 `archRouteTabs` 有“← 回学习路线”（`#plan`）和 `.archLegacyNote` 提示条，不再作为顶部入口。`#labs` 保持旧函数内容（横幅/主实验/随堂实验），只在其顶部插入 `archPracticeExtra()`；`#studio`、`#map`、`#path`、`#tests`、`#notes`、`#me` 等旧路由不删除、不重定向。主导航为 学习路线 / 项目作品 / 实践中心 / 资料；`#courses` 已降为“本站补充课程库（可选）”，不在主导航与首页主路径中。
- 项目语义：`#capstones` 是唯一“作品/项目”层；`#map` 场景页（可见文案用“场景路线/场景进度”）和 `#studio`（“五级排错”）不再自称项目。`archGoals` 收束：robot→rover-parking、embodied→arm-grasp（阶段 5 用 track:arm）、firmware/hardware→light-board（共用作品，plan 详情页显示共用说明）。改 `architecture.js` 目标/作品映射时同步 `plan.js` 的 `archPlanTracks[].capstone`、`tests/flow.cjs` 的映射断言与站内链接。
  - 实践中心 `practice.js`：hero 主操作收敛为 浏览实验索引 / 怎么用 / 作品中心 / 应用场景 / 反馈；其余区块由 `.archPractice-toc` 的“本页目录”按钮（`archPracticeJump`）直达，按钮目标 id 为 `archPracticeHowto / Index / Contracts / Examples / Tools / Tasks / Legend / Old`，另含 `#analog` 链接。保持原“阶段 / 场景 / 排错”词汇（不再写“项目”），129 条索引与筛选逻辑不变。
  - 作品中心 `capstones.js`：总览加 `.archCap-order` 建议顺序；详情在 hero 后加 `.archCap-origin`（由 `cap.track` 决定 `#map` 场景 / 无 track 用 `#make`，再加 `#studio`、`#labs`、`#plan/<goal>`）；阶段改为 `.archCap-stageFold` 手风琴，仅当前未完成阶段默认 `open`（`data-arch-cap-stage` 仍在 `<article>`，`archCapStageFilter` 继续工作）；阶段指南、自检与模板默认收起/折叠不变。
  - 学习档案 `portfolio.js`：`archPortfolioAnalogStats(S)` 只读计算 `S.iaV1.analog`（并用 `analogCourseAnalog/Digital` 统计已学、自测通过）；页面目标路线之后新增“数模电基础 · 独立课程”进度卡（0/24 时有起点链接），`archPortfolioExport()` 增加“独立课程《数模电基础》”一行；不创建/修改 iaV1，不新增存储键。
- 外部主课路线改版（第五轮，2026-12-28 用户反馈后）：定位收束为“主课跟外部公认好课，本站负责选路线 + 动手 + 作品 + 记录”。`#plan` 用 `archPlanTracks` 提供四条路线（robot/firmware/embodied/hardware），每条 5 阶段；首页 `home()` 精简为 Hero（选路线 / 看作品 / 主课清单）+ 四张路线主课卡 + “本站只做三件事” + “为什么没有海量题目？”补充库入口；主导航 4 项；`courses()` 顶部改为“本站补充课程库（可选）/ 回学习路线（推荐）”，保留原有 9 学科、专项入口与 14 章目录；`resources()` 重写为“主课清单（按路线，1:1）+ 开源社区与工具 + 上电前接线错误图鉴 + 安装/手册/资料/反馈”，移除上一轮的 UP 主卡片与外部站卡片；`capstones` 保留 5 个小作品/来源/阶段手风琴，`practice` TOC 改“学习路线”，`portfolio` 操作栏改 `#plan`；`#learn` 重定向 `#plan`；删除 `learn.js`。旧 `#road/#path/#map/#studio/#courses/#tests/#notes/#me`、旧题库与旧 state 全部保留；`archGoals`/`archCapstones` 仍供 portfolio/capstone 进度，不改。
- 新页面渲染必须纯读：不调用 `save()`、不 `state.xxx ??= ...`、不改旧字段、不新增第二个 localStorage key。新状态只能放在 `joint-lab.v1.iaV1` 下，且仅在用户显式操作时写入。旧导出段原样保留；`download()` 只在末尾追加 `archPortfolioExport()` 的行。
- 进度一律由既有 helper/旧字段派生（`zDone`/`fDone`/`labStatus`/`swDone`/`mkStatus`/`state.*`），不要另造完成语义；场景进度注意 `arm` 用顶层旧字段、其它 track 用 `state.tracks[key].done`。
- 指导内容与数据分开放：`archCapGuides`（capstones.js，按 capstone id + 阶段下标）只做展示；调整 capstone 阶段顺序/数量时必须同步。路线页的指导内容已改为 `archPlanTracks[].stages[].watch/hint/backup/deliver`（plan.js）。实践中心的验收示例与外站练习任务在 practice.js，学习档案的阅读/补证指南、自检清单与作品卡模板在 portfolio.js；这些内容不参与完成判定，也不写入存储。

## 《数模电基础》独立课程（`#analog`）

- 文件与加载顺序：`analog-a.js`（`analogCourseAnalog`，模拟 12 讲）、`analog-d.js`（`analogCourseDigital`，数字 12 讲）、`analog.js`（引擎：`archAnalogPage` / `archAnalogAnswer` / `archAnalogMarkDone` / `archAnalogSearchItems` / `archAnalogReviewStrip`）、`analog.css`；均平铺根目录，`index.html` 在 inline script 之前依次加载，`render()` 映射 `analog:archAnalogPage`，`edNavigate` 将 `analog` 归到“资料”（补充库），首页补充库链接、补充课程库、资料与搜索均可进入数模电，搜索通过 `edResults` 中的 `archAnalogSearchItems()` 接入。修改内容/数量时同步 `tests/flow.cjs` 的加载列表与课程断言。
- 数据 schema、24 讲大纲与站内链接白名单见工作区 `.planning/analog-course-spec.md`（维护参考，不随站点发布）；每个课时含 `goals / sections / keyPoints / quiz / practice / related`。站内关联以 `related` 与 `practice.links` 为准。
- 回顾跳转（反向关联）：`analog.js` 的 `analogReviewMap`（键为站内入口，如 `unit/3-2`、`electronics/adc`、`stm32/bridge`、`start/rc`、`plan/robot`、`capstones/light-board`；值为课时 id 数组）+ `analogReviewShort`（短标签）+ `archAnalogReviewStrip(key)`（纯读、无 state，无映射返回空串）。已挂载：`index.html` 的 `lesson()`（主课程）、`primer.js` 的 `start()`（预备课）、`electronics.js` 的 `electronics()`、`mcu.js` 的 `stm32()`（基础 24 课 + Arduino 对照）、`f103.js` 的 `fPage()`（STM32 进阶）、`capstones.js` 的 `archCapDetail()`（新的 `#plan` 不再挂回顾条；`analogReviewMap` 中的 `plan/*` 键保留供以后使用）。新增映射只需改 `analogReviewMap`/`analogReviewShort`；改挂载点时要保持“只读、不动旧 state/导出”，并同步 `tests/flow.cjs` 的回顾断言（校验目标课时存在 + 若干页面出现链接条）。
- 状态：只读渲染不创建 `state.iaV1`、不 `save()`；仅 `archAnalogAnswer` / `archAnalogMarkDone` 显式动作写 `state.iaV1.analog = { done:{}, quiz:{} }`（保留 `iaV1` 其它字段），使用原 `save()`。quiz 全对时自动置 `done[id]=1`，`archAnalogMarkDone` 显式置完成；进度由 `done` 派生，不新增其它存储键。
- 课程是独立于 14 章 120 节的 24 讲；不要把它接入 `edItems()`/`#unit/...` 编号或旧 `verify_course.py` 的课程链接集合。`analog-a.js`/`analog-d.js` 内容文本为纯文本（允许 `**加粗**` 与反引号 code），由引擎转义与格式化；不要在数据里写 HTML。

## 工程师工具箱（#toolbox）

- `toolbox.js` / `toolbox.css` 是独立的工程计算辅助页，`tbTools` 数据包含参数定义、公式、假设、练习、链接、测试及纯函数求解。`tbEvaluate` 做参数范围校验；`tbRelatedMap` 对应课程入口。
- 显式保存才追加旧技术笔记；不写入课程成绩、不新增存储键。保留证据来源“网页计算（未实测）”。新增计算器同步更新测试、README 和目录描述。
- 实践中心、资料、首页与站内搜索可进入；不单独占顶栏项、无外部依赖。

## GitHub Pages 发布

- 在线地址：https://z-y-m-123.github.io/embodied-lab/
- 工作流：`.github/workflows/pages.yml`。push 到 `main` 或手动运行 `workflow_dispatch` 时触发。
- 构建命令：`python3 tools/build_site.py dist/embodied-lab`。工作流只上传该导出目录作为 Pages artifact，并用 `include-hidden-files` 保留 `.nojekyll`；`AGENTS.md`、`tests/`、`examples/`、`labs/`、`tools/` 等维护资料不会进入网页产物。
- 仓库及提交历史现已公开。原 ChatGPT Sites 部署继续保留，仅用于原站私密访问，不参与 GitHub Pages 构建。
- 导出 HTML 自动引用内容指纹文件名的 JS/CSS，避免新旧脚本缓存混用；同时保留旧资源路径兼容历史链接。源文件无需手工更名。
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

## 代码单步调试台（#stepper）

`stepper.js` / `stepper.css` 独立事件轨迹。四个稳定案例 ID（gpio、exti、dma、rtos）不属于旧题库。纯函数 `stepTrace(id,variant)` 输出快照，`stepGraphic` 与状态表均由同一事件渲染。实际时序与完整初始化在模型之外。新增案例要同步更新搜索、相关课程、回归与 README；仅显式笔记保存写入原存储。

## 系统课程实验册（#system）

`system-data.js` 是课程与模型数据；`system-course.js` / `system-course.css` 是渲染、图形、交互、搜索和笔记。稳定独立 ID：`sysL(group,id,...)`；`sysOrder` 明确组内先修顺序，新增必须同步顺序、覆盖说明与测试。模型的数值表、曲线、图示使用同一个纯函数计算，校验单位和边界；参考资料在 `sysRefs` 中集中维护，并标注官方中文/上游翻译、英文原文、社区教程。旧题库及完成状态不变；只在显式保存时追加现有笔记，注明网页模型非实测。新增图形使用现有渲染 schema 或增加可测试类型。示例区区分可独立执行的代码与需要 ROS、板卡、IDE 的指令。

进阶课程在 `system-advanced.js`（紧随 `system-data.js` 加载）。`advL` 保留 sysL 的稳定 ID 并附加 kind、level、checks，测试按 kind 运行独立 C/C++/Python；ROS、Shell、目标板操作单独验证。不要重编号或改变已发布题目语义。

## Linux 逐步实训（#system/linux-workshop）
linux-workshop-data.js 定义独立稳定 lesson ID、5 阶段、详细步骤、模型及 3 题；linux-workshop.js 管理逐步渲染、模型事件重放、自测临时状态和显式技术笔记。examples/linux/ 是源码唯一维护位置，修改后运行 python3 tools/sync_linux_files.py；生成的 linux-workshop-files.js 供页面查看源码。tools/build_site.py 只额外公开显式白名单中的 13 个实验文件 ZIP，其他 examples 仍不公开。tests/linux_workshop.py 运行真实用户态程序及验证打包；内核构建/加载仅在匹配内核的隔离 VM 检查。禁止将网页模型当硬件实测，禁止改旧题目或进度。

## 远端公开课与原创巡检工程（#system/universities、#system/field-course）
field-data.js 登记稳定 ID 和来源；field-models.js 与 examples/inspection/ 的 Python/C/C++ 独立模型保持数值一致。field-course.js 管理目录和大学参考页；linux-workshop.js 复用逐步教程 UI，按 workshop.track 区分课程及笔记，不写旧进度。examples/inspection/ 是代码维护位置，更新后执行 python3 tools/sync_inspection_files.py；build_site.py 只发布显式白名单 ZIP。测试 tests/inspection.py 与 tests/flow.cjs；ROS 示例仅隔离命名空间并显示状态，不向真实控制话题发送指令。大学公开课仅链接，站内项目与测试独立创作。
