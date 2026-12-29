# 电子学社 · 从第一行代码到第一台机器人

## 工程师工具箱

[打开工程师工具箱](https://z-y-m-123.github.io/embodied-lab/#toolbox)。实践中心与资源中心均有入口，站内搜索及对应课程也可直接跳转。首批七种工具：LED 限流、RC 充电、TIM PWM 参数、ADC 量化、UART 带宽、相机积压、编码器轮速。每个工具给出输入范围、模型假设、公式和验证任务，可把预测及计算结果显式保存为技术笔记；网页计算不等于实物测量，不改变课程进度或旧题库。



[在线网站](https://z-y-m-123.github.io/embodied-lab/) · [GitHub 仓库](https://github.com/z-y-m-123/embodied-lab) · [Apache-2.0 许可](LICENSE) · [开发交接与本地运行](AGENTS.md) · [网站入口源码](index.html) · [静态导出工具](tools/build_site.py)

以下为 GitHub Pages 在线访问链接。
[首页](https://z-y-m-123.github.io/embodied-lab/) · [学习路线](https://z-y-m-123.github.io/embodied-lab/#plan) · [项目作品](https://z-y-m-123.github.io/embodied-lab/#capstones) · [实践中心](https://z-y-m-123.github.io/embodied-lab/#labs) · [资料](https://z-y-m-123.github.io/embodied-lab/#resources) · [学习档案](https://z-y-m-123.github.io/embodied-lab/#portfolio) · [本站补充课程库](https://z-y-m-123.github.io/embodied-lab/#courses) · [数模电基础（独立课程）](https://z-y-m-123.github.io/embodied-lab/#analog)
[STM32 引脚速查图](https://z-y-m-123.github.io/embodied-lab/#pinout) 可按端口、封装脚号或外设查询。进入 [PWM 回测](https://z-y-m-123.github.io/embodied-lab/#guide/loopback)，点击本课引脚即可定位。图按 ST DS5319 图 8 绘制，适用于 STM32F103C8T6 的 LQFP48 封装。实物请按开发板丝印和原理图找同名网络，排针与封装编号不同。

## 这座站怎么定位（2026-12 改版）

- **系统课跟外部公认好课**：每条学习路线的每个阶段，都 1:1 指定一门 B 站 / 开源社区的完整主课（翁恺 C、江协科技 STM32、古月居 / 鱼香ROS 的 ROS 2、林沛群机器人学、李沐 d2l、硬件茶谈、嘉立创 EDA 官方教程等），并写清看哪些部分。
- **本站只做三件事**：排路线（先看哪门主课 → 再做哪个小任务 → 交什么）、给工具与练习（工程师工具箱、上电前接线错误图鉴、实践中心）、收作品与记录（3 条 Capstone + 学习档案）。
- **本站的预备课、数模电、120 节主课程、题库、129 个实验条目仍然保留**，但已降为**可选补充**（`#courses` / `#analog` / `#labs`）：只用于查漏、速查、想多练时，不再要求按顺序刷，也不再出现在目标路线页里。路线页没有零散题目和前置不明的知识点。
- 旧 URL 全部保留：`#learn` 现在打开学习路线总览；`#road` 是标注清楚的旧版按起点路线图；`#path`、`#map`、`#studio`、`#tests`、`#notes`、`#me` 等旧入口仍可直接打开。

## 学习入口

- [学习路线](https://z-y-m-123.github.io/embodied-lab/#plan)：四条目标路线——零基础→机器人全栈、嵌入式软件/固件、机器人系统集成/具身智能、硬件设计与装配。总览给“按基础快速选”和每条路线的**主课表 + 对应作品**；详情页每阶段只有三块：**先看**（1 门外部主课 + 具体范围，附备选与“怎么看”）→ **再做**（1–2 个明确小任务）→ **交付**（一个可检查的结果）。站内补充内容折叠在“本站可选补充（不看也行）”里，默认不打扰。
- [项目作品](https://z-y-m-123.github.io/embodied-lab/#capstones)：灯键板、移动机器人、机械臂三条 Capstone 主线；总览有建议顺序与 **5 个 30 分钟小作品**（呼吸灯、按键消抖、串口回声、轮速读数、视觉停车入门），详情有“作品从哪来”、阶段手风琴、实施指南、交付物检查清单、作品卡自检与模板。
- [实践中心](https://z-y-m-123.github.io/embodied-lab/#labs)：实验索引、验收契约、证据等级、外部仿真、互动实验；顶部“本页目录”直达各区块，另有工程师工具箱、应用场景与本站补充课程入口。
- [资料](https://z-y-m-123.github.io/embodied-lab/#resources)：**主课清单（与各路线阶段 1:1 对应）**、开源社区与工具（立创开源、鱼香ROS、PythonRobotics、Modern Robotics、LeRobot、Adafruit/SparkFun 等）、**上电前自检 · 常见接线错误图鉴**（6 类：现象→根因→检查），以及安装、手册、项目资料与反馈。
- [学习档案 · 作品集](https://z-y-m-123.github.io/embodied-lab/#portfolio)：只读聚合本机进度、证据、笔记与下一步；包含数模电进度；导出沿用旧格式并在末尾追加摘要。
- [本站补充课程库](https://z-y-m-123.github.io/embodied-lab/#courses)：120 节主课程、九大学科、预备课、数模电、题库与速查。页面顶部明确写着“主课请跟学习路线里的外部课程，这里是可选补充”。
- [反馈与内容治理](https://z-y-m-123.github.io/embodied-lab/#feedback)：报错、提问与贡献说明；只使用 GitHub Issues 等外部渠道，不收集本机数据。

## 导航与页面

顶部导航收为四项：**学习路线（`#plan`）/ 项目作品（`#capstones`）/ 实践中心（`#labs`）/ 资料（`#resources`）**；右上角账户图标进入 `#portfolio` 学习档案。首页只保留四块：英雄区（三条主 CTA：选路线 / 看作品 / 主课清单）→ 四条路线的主课卡片 → 本站只做三件事 → “为什么没有海量题目？”说明与补充库入口。

`#plan` 的路线主课表全部为外部链接（新窗口打开），标注平台与作者；失效时按课程名重新搜索最新合集即可。主课包含：翁恺《C 语言程序设计》、江协科技《STM32 入门教程》（F103，50 集）、野火小智《7 天入门 STM32》、太极创客 Arduino、DR_CAN 控制理论、古月居《ROS2 入门 21 讲》、鱼香ROS《动手学 ROS2》（Humble 开源在线书）、林沛群《机器人学之运动学》、李沐《动手学深度学习》、Hugging Face LeRobot、硬件茶谈《硬件工程师入门教程》、嘉立创 EDA 官方教程、立创开源硬件平台等。本站不搬运视频，也不声称任何 UP 主/课程为本站背书。

**项目语义**：`#capstones` 是唯一“作品/项目”层；`#map` 应用场景是场景训练与验收，`#studio` 是五级排错阶梯。目标路线收束为：零基础→机器人全栈对应 `rover-parking`；嵌入式软件/固件与硬件设计与装配共用 `light-board`（页面注明侧重不同）；机器人系统集成/具身智能对应 `arm-grasp`。场景与排错负责动手与记录，作品中心只把记录收成交付物与作品卡，不另记一套进度。

**保留的旧内容**：`#road` 旧版按起点路线图（已标注“旧版”，并指向 `#plan`）；`#path` 零基础实践主线；`#studio`、`#map`、`#tests`、`#notes`、`#me`、`#labs` 的旧互动实验与题库；Capstone 的阶段指南/模板；学习档案指南；数模电 24 讲与回顾跳转；工程师工具箱 7 个计算器。旧路由、旧题目 ID、旧 `joint-lab.v1` 字段与旧导出格式均未改动。


### 数模电基础（独立课程）

- 入口：**`#analog`**（总览）/ **`#analog/<课时>`**（如 `#analog/a1`、`#analog/d1`）；首页“补基础 · 独立课程”和顶部“课程中心”展开菜单均可进入，也可用 Ctrl+K 搜索。
- 结构：**24 讲 / 2 部分 / 12 章**——模拟电子 12 讲（电路语言、RC 动态、二极管与电源、晶体管与驱动、运放与信号调理、采样与 ADC/DAC）与数字电子 12 讲（数制与逻辑代数、门电路与组合逻辑、锁存器/触发器与计数器、状态机与 CDC、串行接口与存储器、数字系统与测量）。
- 定位：应用向、稍微系统；不替代本科教材，不要求微积分/复数。每讲含概念讲解、公式/ASCII 图解、本讲要点、2–3 道即时自测、动手/观察任务与站内关联链接（对应预备课、主课程第 3/4/6 章、电子实操与 STM32 实验）。
- 进度：仅在本机 `joint-lab.v1.iaV1.analog` 保存（`done` / `quiz`）；只在用户显式答题或点“标记本讲完成”时写入并 `save()`，渲染不创建状态、不写存储。自测全部答对会自动标记本讲完成。
- 边界：`#analog` 是独立课程，不混入既有 14 章 120 节与 `#unit/...` 编号；旧课程、旧题目 ID、旧路由与旧导出保持不变。
- 回顾跳转：主课程、零基础预备课、电子实操、STM32 实验、目标路线详情、Capstone 详情中，相关位置会出现“回顾《数模电基础》”链接条，直达对应课时；映射在 `analog.js` 的 `analogReviewMap`，只读、不写进度。每讲的 `related` 同时保留从数模电回到站内课程/实操的对应入口。


零基础先用浏览器运行第一行 C 程序。已有经验可以按编程基础、数学与物理、电子技术、嵌入式系统、Linux 与上位机、机械设计、控制与电机、机器人学、人工智能与具身智能九个方向找课。一个知识点可被几个方向引用，始终共用原课程编号和记录。机械设计以 SolidWorks 和开源机构拆读为主，二维工程图与 DXF 为选修。

### [灯键板实操目录](https://z-y-m-123.github.io/embodied-lab/#make)

* [嘉立创 EDA 专业版](https://z-y-m-123.github.io/embodied-lab/#make/nets) 从 J1 的五个网络出发，按 B 站 Expert电子实验室分集索引查操作，再制作 B 版安装孔、检查回流、导出 Gerber 和 STEP。分 P 编号采用播放器顺序。
* [SolidWorks](https://z-y-m-123.github.io/embodied-lab/#make/model) 从 roboArm 和 Moveo 拆读接口，重建底板，练习配合。[装配试验台](https://z-y-m-123.github.io/embodied-lab/#make/fit) 支持修改孔距、盖高和接头完整性。导出 DXF 含当前底板及两个孔，按 mm 导入，复测 50 × 35 与所选孔距。仅供教学，未校验工艺和实物。
* [波特律动对照实操](https://z-y-m-123.github.io/embodied-lab/#make/port) 从 PA7 迁移到 PB0，用 TIM3 比较脉宽，再验证串口半包、错行、满队列和恢复。编译主机示例并检查断言。

```sh
cc -std=c11 -Wall -Wextra -Werror examples/led_queue.c -o /tmp/led_queue
/tmp/led_queue
node tests/flow.cjs
```

新增实操按稳定的 make 路由保存到 makeV1。题目答对与提交实操记录分别标记，记录可随笔记导出。软件操作、实物测试和网页演示分开记录。


用 Ctrl + K 或 Ctrl + K 搜索课程和实验。右上角的调色盘提供主题、主色、阅读字号、正文宽度、代码背景、动画和专注阅读设置。选择保存在原站浏览器的 joint-lab.v1 数据中，单独使用 appearanceV1 字段。个人中心可继续上次的课、重做错题、查看笔记或导出 Markdown。导出用于阅读和归档。

[继续学习](https://z-y-m-123.github.io/embodied-lab/#unit) · [跨章测评](https://z-y-m-123.github.io/embodied-lab/#test/mix) · [测验与复习](https://z-y-m-123.github.io/embodied-lab/#tests) · [交互实验](https://z-y-m-123.github.io/embodied-lab/#labs) · [技术笔记](https://z-y-m-123.github.io/embodied-lab/#notes) · [应用场景](https://z-y-m-123.github.io/embodied-lab/#map)

## 从一行程序到实时控制

打开[零基础实践主线](https://z-y-m-123.github.io/embodied-lab/#path)，可以按 C 语言、电路、仪器、STM32、嘉立创 PCB、实时系统、机器人控制的顺序做实验。点开学科全景的节点或从课程中心进入学科，可按专题展开。建设中的条目不计入已开课程。

| 动手课 | 你要证明什么 |
| --- | --- |
| [GPIO 推挽和开漏](https://z-y-m-123.github.io/embodied-lab/#guide/output) | 比较写入、读回和电表，解释开漏写 1 时的三种结果 |
| [分频与计数](https://z-y-m-123.github.io/embodied-lab/#guide/tick) | 两套计数参数可以得到同一个周期 |
| [PWM 与示波器](https://z-y-m-123.github.io/embodied-lab/#guide/pulse) | 保持周期，改变高电平的宽度 |
| [双通道 PWM 回测](https://z-y-m-123.github.io/embodied-lab/#guide/loopback) | 用 TI2 的两个捕获通道测周期和脉宽，识别共用时钟带来的误判 |
| [任务调度](https://z-y-m-123.github.io/embodied-lab/#guide/rtos) | 区分主动分段、优先级抢占和计算过载 |
| [消息与过期](https://z-y-m-123.github.io/embodied-lab/#guide/mail) | 解释为什么最后收到的目标也可能已经失效 |

GPIO 和 PWM 回测提供 HAL、标准外设库、寄存器三种写法的局部对照。实物步骤以 F103C8T6、CubeMX 和 HAL 为主，未在实板测试。用 [C11 参考程序](examples/capture.c) 复核波形，实验记录在当前浏览器保存。

实验使用浏览器模型。FreeRTOS 片段需要目标工程，桌面比对使用[独立 C 模型](examples/rtos_trace.c)。本地测试需要 C11 编译器 cc。验收记录与每题历次作答按课程和题目名称标识独立存入 joint-lab.v1 的 guideV1 字段。通过测验与复习页可重练，实验页可将当前记录保存到技术笔记。

## 用思维导图安排学习

打开[学习路线](https://z-y-m-123.github.io/embodied-lab/#road)，根据经验选择起点，也能在「学科全景」里选方向。比如已用 AI 跑通过 YOLO，可点「用 AI 调通过项目」里的「帧积压与延迟」，先看动手任务，再进入课程。右上角可切换回任务清单。

- 单独拖课程可调整位置，拖分支会连同子节点一起移动。点击分支可以折叠和展开。
- 拖空白处平移，滚轮、双指或加减按钮缩放。「全览」把可见节点放回视野，准星定位首个未完成任务。「重置」只恢复当前图在当前屏宽下的默认布局。
- 用 Tab 选中节点，方向键移动，Shift 加方向键可加大步幅。用加减键缩放，0 显示全览，Enter 或空格选择节点。
- 路线、宽屏和窄屏分别记住布局。显示偏好写入本机 joint-lab.v1 的 routeMapV1 字段，不跨浏览器同步。拖动不改变课序，测验和实操仍按原课程 ID 记录。

## 零基础预备课 · 从一个数字到一盏灯

第一次写代码，先读[第一课](https://z-y-m-123.github.io/embodied-lab/#start/print)。可以从浏览器直接开始，课内另附 Windows x64 的 MSYS2 与 GCC 安装步骤。已有经验的同学可以从[预备课目录](https://z-y-m-123.github.io/embodied-lab/#start)跳到需要补的部分。

| 阶段 | 内容 | 独立验证 |
| --- | --- | --- |
| 01—06 | 打印、变量、单位、电流回路、欧姆定律、LED | [改变限流电阻](https://z-y-m-123.github.io/embodied-lab/#start/led)，预测支路电流 |
| 07—12 | 万用表、串并联、面包板、嘉立创 EDA、分压、上拉 | 在[面包板](https://z-y-m-123.github.io/embodied-lab/#start/holes)找同一组孔，再把三排孔画成三张网 |
| 13—18 | 整数除法、条件、循环、数组、函数、位掩码 | [逐步跟踪循环](https://z-y-m-123.github.io/embodied-lab/#start/repeat)，核对每次翻转和模拟时钟 |
| 19—24 | 指针、RC、消抖、读引脚、工程配置、灯键控制 | 做完[结课练习](https://z-y-m-123.github.io/embodied-lab/#start/final)，说明命令正确时灯为什么仍然可能熄灭 |

24 课和 48 道自测独立于原 14 章。每课要达成网页操作目标，并通过预测计算与排错判断。到[复习清单](https://z-y-m-123.github.io/embodied-lab/#start/review)查看未过项。操作、历史错答和草稿存放在浏览器原记录的 zeroBasicsV1 字段，以固定英文课名作为键。保留已有键、题目和选项含义。导出 Markdown 包含已访问的预备课记录。

网页对固定例程做逐行教学回放，支持切换参数、回退和选择代码行。下载的是可在电脑上重新编译的 C 程序。电路读数是理想模型，灯路的实际工作点需按器件、供电、板卡图纸与仪表确认。预备课目录末尾附有江协科技相关视频章节对照。

## 从一盏灯到视觉停车

打开[工程实训](https://z-y-m-123.github.io/embodied-lab/#studio)。第一次学习可从 [PB0 芯片内部实验](https://z-y-m-123.github.io/embodied-lab/#inside)开始。用过 AI 跑通项目的同学可以先做[独立排错](https://z-y-m-123.github.io/embodied-lab/#studio/lamp0)。在同一台设备上选测点、比较读数、只改一处、回到原位复测，再算一道换条件的题。完成后可以把前后读数和结论存成技术笔记。

| 项目 | 要证明的能力 | 两组练习 |
| --- | --- | --- |
| 灯键扩展板 | 分开检查程序、引脚、负载 | [输出](https://z-y-m-123.github.io/embodied-lab/#studio/lamp0) · [按键](https://z-y-m-123.github.io/embodied-lab/#studio/key0) |
| 双路采样器 | 把表笔读数和内存内容对应起来 | [分压](https://z-y-m-123.github.io/embodied-lab/#studio/volt0) · [DMA](https://z-y-m-123.github.io/embodied-lab/#studio/buffer0) |
| 轮速反馈台 | 用波形与实际计数检查比例和方向 | [PWM](https://z-y-m-123.github.io/embodied-lab/#studio/pulse0) · [轮速](https://z-y-m-123.github.io/embodied-lab/#studio/wheel0) |
| 机器人接口板 | 追查封装、焊盘、设备树和实际总线 | [审图](https://z-y-m-123.github.io/embodied-lab/#studio/layout0) · [Linux](https://z-y-m-123.github.io/embodied-lab/#studio/linux0) |
| 视觉停车 | 区分消息没收到、收到太晚与动作未完成 | [ROS 2](https://z-y-m-123.github.io/embodied-lab/#studio/topic0) · [帧龄](https://z-y-m-123.github.io/embodied-lab/#studio/age0) |

每组含 A、B 两台单故障模拟设备。读数是教学回放，PB0 电流采用理想模型。工程项目的作品由学习者自行核验。各节的六步练习可以单独记草稿。新记录保存在原浏览器数据的 workshopV1 下，使用固定的案例和故障名作为键。不要重排 A、B 或复用旧故障名。重练保留曾经通过的标记，详细过程请先保存到笔记。已有题目、错题和实操记录独立统计。

## 看图学 STM32

[专题目录](https://z-y-m-123.github.io/embodied-lab/#stm32) 可按现象找图，也可按讲义页码进入原课。先试 [PWM](https://z-y-m-123.github.io/embodied-lab/#stm32/pwm)，把 25% 改成 75%，指出变化的边沿。再进 [输入捕获](https://z-y-m-123.github.io/embodied-lab/#stm32/capture)，检查为什么断线后的旧值不能用于控制。每张图下方有一个读图任务和可展开的核对说明。

- [中文资料中心](https://z-y-m-123.github.io/embodied-lab/#resources) 按工具、寄存器、信号、通信、存储与画板分类。课内先看「中文资料与接线差异」，再根据需要打开英文手册。中文产品入口不保证附件均有译本。
- 图为本站绘制的教学示意，参数与波形有标注的假设，不作为实测记录。切换图形不会写入成绩或覆盖笔记。
- 图定义、课内问题与解读在 illustrations.js，中文资料及适配说明在 study-cn.js。运行 node tests/flow.cjs 可核对所有课程与图形的对应关系、SVG 输出和资料索引。

## 按 STM32 讲义找课

打开[STM32 专题](https://z-y-m-123.github.io/embodied-lab/#stm32)，展开「按《STM32笔记》页码找课」。页码按 123 页版 PDF 排序。课程使用自己的图示与代码，不附原文件。新手先读 C 和电路预备课，熟悉开发板的读者可直接查引脚或实验。

| 对照章节 | 上机练习 | 验收证据 |
|---|---|---|
| GPIO 与输入 | [低有效与高有效](https://z-y-m-123.github.io/embodied-lab/#stm32/regbits) | 两条电流路径、ODR 和 IDR |
| 定时器 | [双通道回测](https://z-y-m-123.github.io/embodied-lab/#guide/loopback) | 周期与高电平时间，按 TI2 配对 |
| ADC 与 DMA | [缓冲区交接](https://z-y-m-123.github.io/embodied-lab/#stm32/halfdma) | 通道顺序、覆盖期限和漏块 |
| USART 与 SPI | [错误帧重同步](https://z-y-m-123.github.io/embodied-lab/#stm32/packet) · [读取芯片身份](https://z-y-m-123.github.io/embodied-lab/#stm32/nor) | 正常与截断输入的差异、片选范围 |
| I²C 与显示 | [MPU6050](https://z-y-m-123.github.io/embodied-lab/#stm32/imu) · [OLED](https://z-y-m-123.github.io/embodied-lab/#stm32/oled) | 翻面读数和点阵字节 |

工程拓展继续到 RTOS、PCB、升级回退和整机延迟。原课用数值预测，新实验做两道理解题，答错后在测验与复习页回到原课。实验记录标明网页练习、图纸检查、电脑运行或硬件实测。网页记录不能代替硬件验收。

运行 `python3 examples/f103_replay.py` 查看串口和传感器案例。运行 `node tests/flow.cjs` 从实际课程数据核对目录、题库、重试、笔记、历史记录、交互模型和课内 Python 片段。该命令还需要 Python 3 和本机 C 编译器。

## STM32、CubeIDE 与 PCB 实操

[控制板目录](https://z-y-m-123.github.io/embodied-lab/#stm32)以立创地阔星 STM32F103C8T6、LQFP48 和 STM32CubeF1 HAL 为例。原课沿用 mcuLab，新增实验以 f103V1 下独立的课程 ID 和题目标识保存，展示顺序与存储无关。原来的章节顺序、随堂测验与电子实验标识保持不变。

1. 从[用途和故障对照](https://z-y-m-123.github.io/embodied-lab/#stm32/uses)开始，核对板卡原理图和数据手册，用[配脚图](https://z-y-m-123.github.io/embodied-lab/#stm32/pins)找出一处硬件冲突。
2. 按 [CubeMX 与 CubeIDE 教程](https://z-y-m-123.github.io/embodied-lab/#stm32/cube)生成工程，再算时钟和调试外设。下载的 C 片段需要放到生成工程指定的用户代码区。
3. 跟着[原理图作业](https://z-y-m-123.github.io/embodied-lab/#stm32/schematic)在嘉立创 EDA 画一块灯键扩展板。网页覆盖端点连通性，封装、间距、回流和制造检查在 EDA 中完成。下载的 CSV 为教学物料与网络核对表。
4. 用 [Arduino UNO R3](https://z-y-m-123.github.io/embodied-lab/#stm32/uno)对照旋钮调光，再回到 STM32 合并 ADC、按键和 PWM。

执行 `node examples/export_mcu.cjs` 导出示例、48 脚速查表和实验检查表。执行 `python3 tests/mcu_host.py` 在电脑上验证 Arduino 示例逻辑与计数边界。此检查使用模拟接口，不含板端编译与电气测试。完整回归还需 `node tests/flow.cjs` 和 `python3 tests/verify_course.py`。

## 嘉立创电子实操

[实验目录](https://z-y-m-123.github.io/embodied-lab/#electronics)覆盖电路测量、MCU、实时任务、总线和系统验证。原知识点 ID 保持不变。每个电子实验用独立 ID 保存预测记录，实测由学习者另填，保留纸面推算与软件仿真的区别。

1. 先[安装嘉立创 EDA 专业版](https://z-y-m-123.github.io/embodied-lab/#electronics/setup)，画原理图、做[分压仿真](https://z-y-m-123.github.io/embodied-lab/#electronics/divide)，然后用脉冲源学习读波形。
2. 有立创 ESP32S3R8N8 后再[准备 ESP-IDF](https://z-y-m-123.github.io/embodied-lab/#electronics/boot)，看板载灯、面包板和 [PWM](https://z-y-m-123.github.io/embodied-lab/#electronics/pwm)。先核对官方资料中的板次和引脚，断电改线。驱动课只做空载信号验证。
3. 每次只改一项，对比预期与实际，写下测点、单位、误差和反例。机器人学则从任务约束和动作结果入手，再回查感知与控制。

网站本地预览需同时保留 index.html、academy.js、academy.css、road.js、road.css、pathways.js、pathways.css、electronics.js、electronics.css、mcu.js、mcu.css、studio.js、studio.css、primer.js、primer.css。通过 [示例手册](examples/README.md) 导出独立的 ESP-IDF 工程和 Python 脚本。C 例程未在真实开发板编译烧录验证，图示与模拟仪表只作教学用途。

## 先用浏览器跑一次闭环

[学习路线](https://z-y-m-123.github.io/embodied-lab/#home) · [第一课](https://z-y-m-123.github.io/embodied-lab/#unit/1-5) · [1 米停车实验](https://z-y-m-123.github.io/embodied-lab/#bench) · [闭环小测](https://z-y-m-123.github.io/embodied-lab/#test/loop)

1. 用纸笔从 0 m 开始，每次前进剩余距离的一半。解释第 3 步为什么在 0.875 m。
2. 进入实验，观察基线。把采样率改为 5 Hz，记下最大超调。恢复基线，再把延迟从 50 ms 调到 275 ms。网页模型包含惯性和延迟，不能直接套用第一步的数列。
3. 选择通信中断，在 900 ms 暂停观察。比较指令和实际速度，解释为什么指令已经归零，车还在动。点「记录本次实验」，把预测和证据存进笔记。
4. 做闭环小测，按结果页的前置知识补课，再用同一组输入复测。学习记录保存在当前浏览器，不会发往 GitHub。

学习路线按基础推荐学习顺序。你可以从任一步开始，按验收结果决定继续、复习或跳过。零基础从误差和单位开始，用 AI 跑通过项目的人从 ROS 2 订阅关系开始，独立开发者从抢占和最坏响应时间开始。技术栈目录支持按入门必修、项目选修和科研进阶筛选。旧课程的编号继续有效，第一课作为新增内容保留编号 1-5。

## 已经用 AI 跑过 ROS 2 或 YOLO，从这里开始

1. 先预测。相机每秒给出 30 帧，单线程推理每帧花 50 ms。第 4 个结果送到控制器时，画面有多旧？在[逐帧实验](https://z-y-m-123.github.io/embodied-lab/#trace)里切换队列策略，对比同一控制时刻采用的是哪一帧。
2. 再验证。完成[基础实训](https://z-y-m-123.github.io/embodied-lab/#practice)的积压、指令时效、标定排错与选板练习。每项先算原题再换条件复算。实训通过、选择题和实操自评分别记录。
3. 做[跨层联调测验](https://z-y-m-123.github.io/embodied-lab/#test/trace)，先按错题指向的前置课补缺。将实验参数、反例与修正结果存进技术笔记，导出 Markdown 后可用于复盘。

运行 `python3 examples/frame_trace.py` 可对照网页逐帧检查。两种策略使用相同的单线程推理时间，替换只影响等待中的帧。演示只模拟一维运动与固定延迟，真实系统应重新测量链路、制动和时钟误差。

## 先用一帧图像串起技术栈

相机每秒拍 30 帧，检测一次要 50 ms。画面里有识别框，机器人却总是慢半拍。先试着预测 10 秒后有多少帧没处理，再逐层查原因。下面四步不需要买板。

1. **谁收到了图像？** 在[节点与话题](https://z-y-m-123.github.io/embodied-lab/#unit/8-1)里发布一帧，关闭录制订阅，再发一帧。画出发布者、话题和两个订阅者，解释一个订阅者退出后另一个为什么仍能工作。
2. **识别结果有多旧？** 用[帧积压实验](https://z-y-m-123.github.io/embodied-lab/#lab)对比 25 ms 和 50 ms。先算每秒最多处理多少帧，再比较按序处理与只保留最新帧的代价。回看[队列与 QoS](https://z-y-m-123.github.io/embodied-lab/#unit/8-3)。
3. **检测到物体就能一直跟着它吗？** 在[跨帧跟踪](https://z-y-m-123.github.io/embodied-lab/#unit/10-2)画两条交叉轨迹，标注遮挡前后的身份。给出一个检测准确、跟踪仍会失败的例子。
4. **上位机卡住时谁负责？** 阅读[命令时效](https://z-y-m-123.github.io/embodied-lab/#unit/6-4)和[系统分工](https://z-y-m-123.github.io/embodied-lab/#unit/14-1)。在仿真里让新命令中断 100 ms，写出下位机的判断条件、降级动作和恢复条件。

## 技术栈索引 · 14 章 120 节

每节包含原理、例子、动手验证和一道自测。章节示例与交互实验供同一章各节共用。点知识点进入讲解，点右栏进入章节测验。跨章测评从每章抽一道题。

| 章节 | 学完能做什么 | 讲解 | 测验 |
| --- | --- | --- | --- |
| 01 编程与工程基础 | 把传感器读数变成有单位、可测试的程序。 | [Python 与时间序列](https://z-y-m-123.github.io/embodied-lab/#unit/1-1)、[C 的指针、数组与所有权](https://z-y-m-123.github.io/embodied-lab/#unit/1-2)、[C++ 对象生命周期与并发](https://z-y-m-123.github.io/embodied-lab/#unit/1-3)、[数据结构、构建与调试](https://z-y-m-123.github.io/embodied-lab/#unit/1-4)、[第一课 · 让小车停在目标前](https://z-y-m-123.github.io/embodied-lab/#unit/1-5)、[变量、循环与边界测试](https://z-y-m-123.github.io/embodied-lab/#unit/1-6)、[一帧数据在内存里长什么样](https://z-y-m-123.github.io/embodied-lab/#unit/1-7)、[用双端队列还原积压](https://z-y-m-123.github.io/embodied-lab/#unit/1-8) | [8 题](https://z-y-m-123.github.io/embodied-lab/#test/1) |
| 02 数学与物理 | 从离散读数推算运动，识别误差和参照系。 | [微积分、离散化与力矩](https://z-y-m-123.github.io/embodied-lab/#unit/2-1)、[矩阵、坐标系与三维旋转](https://z-y-m-123.github.io/embodied-lab/#unit/2-2)、[概率、协方差与最小二乘](https://z-y-m-123.github.io/embodied-lab/#unit/2-3)、[采样、混叠与滤波](https://z-y-m-123.github.io/embodied-lab/#unit/2-4)、[从刻度到速度 · 单位检查](https://z-y-m-123.github.io/embodied-lab/#unit/2-5)、[向量与投影 · 朝前是哪边](https://z-y-m-123.github.io/embodied-lab/#unit/2-6)、[从运动反推动力需求](https://z-y-m-123.github.io/embodied-lab/#unit/2-7)、[从像素偏差估计横向误差](https://z-y-m-123.github.io/embodied-lab/#unit/2-8) | [8 题](https://z-y-m-123.github.io/embodied-lab/#test/2) |
| 03 电子电路与测量 | 读懂电源、接口电平和测量链路。 | [电压、电流与供电预算](https://z-y-m-123.github.io/embodied-lab/#unit/3-1)、[逻辑电平与开漏输出](https://z-y-m-123.github.io/embodied-lab/#unit/3-2)、[模拟前端与 ADC](https://z-y-m-123.github.io/embodied-lab/#unit/3-3)、[原理图、PCB 与仪器](https://z-y-m-123.github.io/embodied-lab/#unit/3-4)、[从电阻分压到传感器读数](https://z-y-m-123.github.io/embodied-lab/#unit/3-5)、[供电瞬态与示波器触发](https://z-y-m-123.github.io/embodied-lab/#unit/3-6)、[减速器、编码器和回差](https://z-y-m-123.github.io/embodied-lab/#unit/3-7)、[用分流电阻读懂电流遥测](https://z-y-m-123.github.io/embodied-lab/#unit/3-8) | [8 题](https://z-y-m-123.github.io/embodied-lab/#test/3) |
| 04 MCU 与外设 | 用硬件按时采集信号、传输数据和产生输出。 | [MCU、寄存器与启动过程](https://z-y-m-123.github.io/embodied-lab/#unit/4-1)、[GPIO、复用功能与中断](https://z-y-m-123.github.io/embodied-lab/#unit/4-2)、[定时器、PWM 与编码器](https://z-y-m-123.github.io/embodied-lab/#unit/4-3)、[ADC、DMA 与双缓冲](https://z-y-m-123.github.io/embodied-lab/#unit/4-4)、[从复位向量到第一行程序](https://z-y-m-123.github.io/embodied-lab/#unit/4-5)、[把外设驱动拆成状态机](https://z-y-m-123.github.io/embodied-lab/#unit/4-6)、[DMA 缓冲的所有权](https://z-y-m-123.github.io/embodied-lab/#unit/4-7)、[输入捕获与计数器回绕](https://z-y-m-123.github.io/embodied-lab/#unit/4-8) | [8 题](https://z-y-m-123.github.io/embodied-lab/#test/4) |
| 05 实时操作系统 | 把工作分成有截止时间、能被测量的任务。 | [任务状态与抢占](https://z-y-m-123.github.io/embodied-lab/#unit/5-1)、[周期、抖动与截止时间](https://z-y-m-123.github.io/embodied-lab/#unit/5-2)、[队列、信号量与任务通知](https://z-y-m-123.github.io/embodied-lab/#unit/5-3)、[优先级反转与死锁](https://z-y-m-123.github.io/embodied-lab/#unit/5-4)、[周期任务为什么越跑越慢](https://z-y-m-123.github.io/embodied-lab/#unit/5-5)、[抢占和最坏响应时间](https://z-y-m-123.github.io/embodied-lab/#unit/5-6)、[排队还是覆盖旧值](https://z-y-m-123.github.io/embodied-lab/#unit/5-7)、[工作队列的队首阻塞](https://z-y-m-123.github.io/embodied-lab/#unit/5-8) | [8 题](https://z-y-m-123.github.io/embodied-lab/#test/5) |
| 06 通信与系统互联 | 让设备知道数据属于谁、何时产生、还能不能用。 | [UART、RS-485 与吞吐预算](https://z-y-m-123.github.io/embodied-lab/#unit/6-1)、[I²C、SPI 与总线选型](https://z-y-m-123.github.io/embodied-lab/#unit/6-2)、[CAN 仲裁与总线负载](https://z-y-m-123.github.io/embodied-lab/#unit/6-3)、[帧格式、时间戳与过期命令](https://z-y-m-123.github.io/embodied-lab/#unit/6-4)、[TCP、UDP、DDS 与工业网络](https://z-y-m-123.github.io/embodied-lab/#unit/6-5)、[时钟偏差还是网络延迟](https://z-y-m-123.github.io/embodied-lab/#unit/6-6)、[序号回绕与断线重连](https://z-y-m-123.github.io/embodied-lab/#unit/6-7)、[分包、粘包与重新找帧头](https://z-y-m-123.github.io/embodied-lab/#unit/6-8)、[从时间戳分离链路和处理延迟](https://z-y-m-123.github.io/embodied-lab/#unit/6-9) | [9 题](https://z-y-m-123.github.io/embodied-lab/#test/6) |
| 07 Linux 与上位机 | 把一次能运行的演示变成可复现的服务。 | [进程、线程与 IPC](https://z-y-m-123.github.io/embodied-lab/#unit/7-1)、[设备、驱动与权限](https://z-y-m-123.github.io/embodied-lab/#unit/7-2)、[服务启动、容器与交叉编译](https://z-y-m-123.github.io/embodied-lab/#unit/7-3)、[调度、缓存与性能分析](https://z-y-m-123.github.io/embodied-lab/#unit/7-4)、[BSP 和 Linux 启动链](https://z-y-m-123.github.io/embodied-lab/#unit/7-5)、[设备树如何让驱动找到硬件](https://z-y-m-123.github.io/embodied-lab/#unit/7-6)、[交叉编译和目标机调试](https://z-y-m-123.github.io/embodied-lab/#unit/7-7)、[相机缓冲为何越读越旧](https://z-y-m-123.github.io/embodied-lab/#unit/7-8) | [8 题](https://z-y-m-123.github.io/embodied-lab/#test/7) |
| 08 ROS 2 中间件 | 把采集、估计和控制拆成能独立验证的节点。 | [节点、话题与消息类型](https://z-y-m-123.github.io/embodied-lab/#unit/8-1)、[Service、Action 与参数](https://z-y-m-123.github.io/embodied-lab/#unit/8-2)、[DDS、QoS 与旧帧](https://z-y-m-123.github.io/embodied-lab/#unit/8-3)、[Executor 与回调组](https://z-y-m-123.github.io/embodied-lab/#unit/8-4)、[TF2、URDF 与坐标链](https://z-y-m-123.github.io/embodied-lab/#unit/8-5)、[构建、启动、录包与生命周期](https://z-y-m-123.github.io/embodied-lab/#unit/8-6)、[有话题却没数据的排查顺序](https://z-y-m-123.github.io/embodied-lab/#unit/8-7)、[回调阻塞如何影响控制](https://z-y-m-123.github.io/embodied-lab/#unit/8-8)、[录包回放与 TF 时间对齐](https://z-y-m-123.github.io/embodied-lab/#unit/8-9)、[ROS 2 的期限、寿命和应用超时](https://z-y-m-123.github.io/embodied-lab/#unit/8-10) | [10 题](https://z-y-m-123.github.io/embodied-lab/#test/8) |
| 09 机器人学与运动控制 | 把车体或末端的目标换成执行器指令，用反馈修正。 | [正逆运动学与雅可比矩阵](https://z-y-m-123.github.io/embodied-lab/#unit/9-1)、[差速、阿克曼与全向底盘](https://z-y-m-123.github.io/embodied-lab/#unit/9-2)、[PID、饱和与前馈](https://z-y-m-123.github.io/embodied-lab/#unit/9-3)、[驱动、级联控制与轨迹](https://z-y-m-123.github.io/embodied-lab/#unit/9-4)、[状态空间、LQR 与 MPC](https://z-y-m-123.github.io/embodied-lab/#unit/9-5)、[从编码器增量到里程计](https://z-y-m-123.github.io/embodied-lab/#unit/9-6)、[电机电流环与限幅](https://z-y-m-123.github.io/embodied-lab/#unit/9-7)、[辨识惯量和摩擦](https://z-y-m-123.github.io/embodied-lab/#unit/9-8)、[用轮径误差定位里程计偏差](https://z-y-m-123.github.io/embodied-lab/#unit/9-9) | [9 题](https://z-y-m-123.github.io/embodied-lab/#test/9) |
| 10 感知与状态估计 | 区分传感器看见的量和机器人真正想知道的量。 | [相机模型、标定与深度](https://z-y-m-123.github.io/embodied-lab/#unit/10-1)、[检测、分割与跨帧跟踪](https://z-y-m-123.github.io/embodied-lab/#unit/10-2)、[IMU、编码器与滤波](https://z-y-m-123.github.io/embodied-lab/#unit/10-3)、[点云配准与 SLAM](https://z-y-m-123.github.io/embodied-lab/#unit/10-4)、[固定偏差怎样做隔离实验](https://z-y-m-123.github.io/embodied-lab/#unit/10-5)、[不确定性怎样改变融合权重](https://z-y-m-123.github.io/embodied-lab/#unit/10-6)、[SLAM 的回环为何会拉歪地图](https://z-y-m-123.github.io/embodied-lab/#unit/10-7)、[用正反向运动分离标定与滞后](https://z-y-m-123.github.io/embodied-lab/#unit/10-8) | [8 题](https://z-y-m-123.github.io/embodied-lab/#test/10) |
| 11 规划、导航与决策 | 串起地图、路径、控制器与任务恢复。 | [地图、代价与可通行空间](https://z-y-m-123.github.io/embodied-lab/#unit/11-1)、[Dijkstra、A* 与采样规划](https://z-y-m-123.github.io/embodied-lab/#unit/11-2)、[全局路径、局部控制与重规划](https://z-y-m-123.github.io/embodied-lab/#unit/11-3)、[状态机、行为树与恢复](https://z-y-m-123.github.io/embodied-lab/#unit/11-4)、[从车宽到可通行空间](https://z-y-m-123.github.io/embodied-lab/#unit/11-5)、[延迟怎样进入停车距离](https://z-y-m-123.github.io/embodied-lab/#unit/11-6)、[恢复行为何时应该停止](https://z-y-m-123.github.io/embodied-lab/#unit/11-7)、[局部规划要预留多少反应时间](https://z-y-m-123.github.io/embodied-lab/#unit/11-8) | [8 题](https://z-y-m-123.github.io/embodied-lab/#test/11) |
| 12 AI 与具身学习 | 从示范、奖励和语言中学习动作，并检验泛化。 | [张量、监督学习与泛化](https://z-y-m-123.github.io/embodied-lab/#unit/12-1)、[模仿学习、行为克隆与 ACT](https://z-y-m-123.github.io/embodied-lab/#unit/12-2)、[强化学习与仿真迁移](https://z-y-m-123.github.io/embodied-lab/#unit/12-3)、[VLM、VLA 与世界模型](https://z-y-m-123.github.io/embodied-lab/#unit/12-4)、[张量、损失与梯度更新](https://z-y-m-123.github.io/embodied-lab/#unit/12-5)、[构建示范集与防止数据泄漏](https://z-y-m-123.github.io/embodied-lab/#unit/12-6)、[VLA 如何输出一段动作](https://z-y-m-123.github.io/embodied-lab/#unit/12-7)、[奖励设计与策略漏洞](https://z-y-m-123.github.io/embodied-lab/#unit/12-8)、[世界模型与多步预测误差](https://z-y-m-123.github.io/embodied-lab/#unit/12-9)、[逐类评测与长尾失败](https://z-y-m-123.github.io/embodied-lab/#unit/12-10) | [10 题](https://z-y-m-123.github.io/embodied-lab/#test/12) |
| 13 边缘计算与部署 | 按真实负载选板，把时间和内存花在有效计算上。 | [CPU、GPU、NPU 与选板](https://z-y-m-123.github.io/embodied-lab/#unit/13-1)、[模型导出、量化与正确性](https://z-y-m-123.github.io/embodied-lab/#unit/13-2)、[吞吐量、排队与尾延迟](https://z-y-m-123.github.io/embodied-lab/#unit/13-3)、[内存、功耗与持续性能](https://z-y-m-123.github.io/embodied-lab/#unit/13-4)、[没买板怎样估算算力](https://z-y-m-123.github.io/embodied-lab/#unit/13-5)、[异构计算的数据搬运](https://z-y-m-123.github.io/embodied-lab/#unit/13-6)、[量化误差怎样影响动作](https://z-y-m-123.github.io/embodied-lab/#unit/13-7)、[尾延迟与持续压测](https://z-y-m-123.github.io/embodied-lab/#unit/13-8)、[两块候选板怎样做公平对照](https://z-y-m-123.github.io/embodied-lab/#unit/13-9) | [9 题](https://z-y-m-123.github.io/embodied-lab/#test/13) |
| 14 架构、仿真与验证 | 为每个模块分配职责和时限，用失败样例检验设计。 | [上下位机分工与时间预算](https://z-y-m-123.github.io/embodied-lab/#unit/14-1)、[仿真、SIL 与 HIL](https://z-y-m-123.github.io/embodied-lab/#unit/14-2)、[故障检测、降级与恢复](https://z-y-m-123.github.io/embodied-lab/#unit/14-3)、[可观测性、回归与工程交付](https://z-y-m-123.github.io/embodied-lab/#unit/14-4)、[让旧指令失效的两道检查](https://z-y-m-123.github.io/embodied-lab/#unit/14-5)、[从仿真到实机的误差清单](https://z-y-m-123.github.io/embodied-lab/#unit/14-6)、[从失败回放到下一版模型](https://z-y-m-123.github.io/embodied-lab/#unit/14-7)、[把系统假设变成回归测试](https://z-y-m-123.github.io/embodied-lab/#unit/14-8)、[用反例验证整条链路](https://z-y-m-123.github.io/embodied-lab/#unit/14-9) | [9 题](https://z-y-m-123.github.io/embodied-lab/#test/14) |

## 按基础选入口

- **编程刚入门**　从 01、02 开始。能读一段有时间戳的日志、算采样周期、画出误差，再做 03–06 的采集与通信实验。
- **用 AI 调通过项目，想自己排查问题**　先完成上面四步。每次先自己预测，再请 AI 解释。接着补 01、07、05，独立改一个参数并用日志证明变化。
- **能独立写驱动或 ROS 2 节点**　先做跨章测评。挑一道错题复现实验，再用 09–11 串起状态估计与控制。用 12–14 比较算法、端侧性能和故障恢复。

## 本地实验与自检

[实验目录](examples/README.md)包含 13 个章节 Python 示例、2 个跨章仿真、[工程台读数复算](examples/workshop.py)和 [ROS 2 三终端练习](examples/08.md)。先运行 `python examples/01.py`，把最后一个时间戳从 45 改成 30，比较异常间隔和平均频率。用[实验模板](examples/experiment.md)记录预测与实际输出。练习可以复制到单独目录，保留原始示例做对照。

更新课程后，在仓库根目录执行 `python tests/verify_course.py`。它会检查所有课程链接与旧版题目映射、每题选项和解析是否齐全，以及网页示例和文件是否一致。ROS 2 的收发结果需要在装有相应环境的终端验证。

运行 `python examples/closed_loop.py` 可复现网页的四组对照实验。运行 `node tests/flow.cjs`（Node 20 或更高版本）检查旧进度、计分、导出和仿真，并与 Python 结果交叉核对。无需安装第三方包。

执行 `python3 examples/workshop.py` 复算电流、脉宽、DMA 和帧龄。执行 `python3 tests/workshop.py` 检查错误输入与边界。网页流程测试也会逐台检查证据不足、修复前后对照、错答再试、刷新、笔记编辑位置和 Markdown 导出。

## 课程维护

每章的知识点以章号和章内顺序组成固定 ID。新课只追加到该章末尾。每行依次为标题、讲解、算例、练习、题干、正确项、两个干扰项、解析、难度、先修 ID、参考资料、误区和验收条件。选项显示顺序随机，存储的是原选项索引。若要替换一道题，请分配新 ID，保留旧记录对应的原题。

## 保存学习记录

选择「暂时不确定」会把题目加入复习。已读、最近一次答题结果、实操自评分别统计。在技术笔记中记录自己的预测、实际结果和下一次只改的变量。进度只保存在当前浏览器和站点，换设备或清理数据前请导出 Markdown。导出文件可作为私有仓库里的学习日志。

仓库根目录的 `index.html` 是静态网页入口。连同上述脚本和样式一起下载后可直接打开，也可在该目录执行 `python -m http.server 8000 --bind 127.0.0.1`，用浏览器打开 http://127.0.0.1:8000/ 。在线版和本地版的学习记录独立。网页没有自动同步 GitHub 的功能。

# 附录 · 五个应用场景

用不同任务检验同一个知识点。下面保留初测、分阶段实战、选板和岗位方向。机械臂的长篇实验是选修案例。

| 方向 | 任务 | 核心知识 |
| --- | --- | --- |
| 移动机器人 | 室内配送车从起点出发，定位、绕障，到站后确认自己停在正确位置。 | 轮速、里程计、SLAM 与导航 |
| 智能云台 | 让镜头持续对准指定目标，遮挡消失后找回同一个对象。 | 检测、跟踪、视觉伺服与延迟 |
| 四足机器人 | 在仿真中让四足机器人稳定站立、迈步，观察地面和接触变化带来的影响。 | 姿态估计、足端接触与步态 |
| 飞行器仿真 | 在虚拟环境里保持高度，辨别传感器偏差、计算延迟和外界扰动。 | 惯性测量、传感器融合与多速率控制 |
| 机械臂 | 识别、定位并抓取桌面积木，检查物体是否随夹爪离开桌面。 | 正逆运动学、规划与抓取验证 |

**共同基础**　先学 Python 读日志、C 实现周期任务、Linux 与 Git 复现实验，再用 ROS 2 把节点连起来。每个项目写清信号来源、单位、更新频率、超时行为和最终验收条件。选板时先列接口、时限和实际负载。

## 场景练习 · 配送车为什么会转弯？

假设左右轮中心距为 0.4 m，两轮线速度分别为 0.2 和 0.4 m/s。理想无滑移时，车体中心前进速度为两轮速度的平均值 0.3 m/s，角速度为右轮与左轮速度之差除以轮距，即 0.5 rad/s，向左转弯。持续 4 秒后朝向改变约 114.6°。

1. 先预测，再试等速、单侧静止、等速反向三种组合。用终点位置和朝向验证。

2. 用 ROS 2 模拟速度发布、底盘接收与里程计反馈。比较目标速度和实际估计速度，检查单位、时间戳和消息类型。

3. 在仿真中加入障碍物，让激光雷达和相机各自提供信息。关掉图像输入，记录哪些功能还能运行，哪些必须暂停。

**换场景检验理解**　把相同的 100 ms 数据中断分别放到小车、云台和四足仿真里。先说明谁能发现数据过期，再说明什么动作还能继续。不要把一种设备的故障处理方式直接套到另一种设备上。

## 移动机器人 · 七步实践

| 练习 | 操作 | 验收 |
| --- | --- | --- |
| 1. 差速底盘模型 | 在交互实验里分别设置等速、单侧静止、等速反向。先画出预测轨迹，再计算位置和朝向。 | 能解释三种轨迹，并算出直行 4 秒的位移。 |
| 2. 让两轮保持同速 | 仿真一侧车轮负载增加，记录目标转速和两轮实测值，再加入反馈。 | 比较同一距离下的横向偏差和轮速误差。 |
| 3. 底盘通信与看门狗 | 拆分速度发布、底盘控制、里程计反馈。故意停发命令和回放旧包。 | 给出最后有效指令、失效时间和进入仿真停车状态的日志。 |
| 4. 定位与地图 | 在仿真场景沿闭合路线行驶，对照纯轮式里程计和激光定位结果。 | 用仿真真值比较闭环位置误差，指出轮滑对里程计的影响。 |
| 5. 自主绕障 | 在同一路线上分别放置静态箱子、移动障碍与完全封路的障碍。 | 报告到达次数、最小距离与路径长度，封路时能说明失败原因。 |
| 6. 多站点配送 | 组织取件、配送和返航，在第二站取消任务，再测试目标名称有歧义的情况。 | 回放成功、取消和目标不明确三条分支。 |
| 7. 让小车跟上移动目标 | 回放相同视频，对比按序处理与只保留最新帧。分别统计检测、跟踪与控制的输出。 | 比较图像年龄、丢失目标次数和跟随误差，解释哪一步限制了性能。 |

## 智能云台 · 七步实践

| 练习 | 操作 | 验收 |
| --- | --- | --- |
| 1. 画面误差 | 用录制视频画出图像中心和目标中心，计算有符号偏差。 | 测试左、中、右三个位置，验证误差正负号。 |
| 2. 单轴视觉伺服 | 仿真目标左右移动，按偏差调整镜头角速度。 | 对比不同增益下的过冲和稳定时间。 |
| 3. 相机与执行器接口 | 分别记录采图、推理、发令和响应时刻，插入过期画面。 | 能定位旧帧并解释跳过旧观测的依据。 |
| 4. 双轴坐标转换 | 固定焦距，用已知角度的目标核对像素偏移和转角关系。 | 独立测试水平、俯仰和对角线方向的误差。 |
| 5. 从检测到跟踪 | 回放两个同类目标交叉的片段，比较逐帧选框与跨帧关联。 | 统计身份切换次数，并展示一次失败片段。 |
| 6. 遮挡与恢复 | 设置跟踪、短时丢失和重新确认三种状态，模拟目标离场。 | 目标丢失时停止使用旧位置，重新出现时核对身份。 |
| 7. 端侧性能评估 | 在同一视频上比较两种输入尺寸，控制其他条件不变。 | 报告 P95 延迟、丢帧比例与目标中心偏差。 |

## 四足机器人 · 七步实践

| 练习 | 操作 | 验收 |
| --- | --- | --- |
| 1. 单腿运动学 | 用二维模型在机身坐标系下画出一条抬脚轨迹。 | 检查足端是否可达，核对抬脚高度与落脚点。 |
| 2. 站立时的关节跟踪 | 在仿真中对同一站姿施加相同轻微扰动，改变阻尼项。 | 记录关节误差、摆动峰值和恢复时间。 |
| 3. 同步关节与惯性数据 | 对齐关节角、机身姿态和接触信号，再人为错开一组时间戳。 | 找出错位的通道及时间差。 |
| 4. 判断足端是否滑动 | 改变仿真地面摩擦，比较支撑足在世界坐标中的位置。 | 区分抬腿和支撑期滑移，给出滑移距离。 |
| 5. 静态重心与支撑 | 在准静态仿真中抬起一只脚，画出支撑区域与质心投影。 | 比较站姿裕度，说明静态指标不能单独证明动态稳定。 |
| 6. 步态调度 | 用时间图画出四条腿的摆动期与支撑期，改变步频。 | 对比实际触地时刻和计划触地时刻。 |
| 7. 策略泛化实验 | 在未参与调参的坡度和摩擦设置上测试同一控制策略。 | 报告完成率、跌倒次数和机身姿态波动。 |

## 飞行器仿真 · 七步实践

| 练习 | 操作 | 验收 |
| --- | --- | --- |
| 1. 一维高度模型 | 用 Python 模拟竖直运动，统一米、秒和正方向。 | 用匀速和静止两个解析结果检查数值积分。 |
| 2. 悬停反馈 | 在仿真中施加短时竖直扰动，绘制参考高度与实际高度。 | 记录最大偏差和恢复至指定误差带的时间。 |
| 3. 多速率数据 | 模拟两个更新频率不同的传感器，刻意漏掉几帧。 | 能标出重复读数和真正的新观测。 |
| 4. 高度估计 | 分别加入固定偏差和随机噪声，对比原始值、滤波值与仿真真值。 | 比较估计误差和响应延迟，解释偏差是否仍在。 |
| 5. 视觉辅助定位 | 回放地面标记视频，对照仿真相机的位姿估计。 | 对比清晰与模糊两组画面中的定位误差。 |
| 6. 异常状态判断 | 在虚拟环境中模拟高度数据中断，记录何时进入故障状态。 | 能从时序图解释触发条件及恢复判据。 |
| 7. 评估估计方法 | 固定同一批仿真轨迹，比较两种估计方法在不同噪声下的表现。 | 报告高度均方根误差、延迟和失效比例。 |

## 机械臂 · 七步实践

第 4 节保留了完整的七个项目。想检验跨场景迁移，可以把机械臂装到配送车的仿真底盘上，先验证到站位置，再观察底盘误差如何影响抓取。

## 按场景选择研究问题和岗位

| 场景 | 可验证的问题 | 岗位方向 |
| --- | --- | --- |
| 配送车 | 轮滑时加入激光定位能减少多少到站偏差？ | 定位建图、导航规划、底盘控制 |
| 云台 | 减少排队能否降低画面中心误差？ | 视觉跟踪、边缘推理、伺服控制 |
| 四足 | 接触估计延迟会怎样改变步态稳定性？ | 足式运动控制、状态估计、仿真学习 |
| 飞行器仿真 | 两种传感器的时钟偏差如何影响估计？ | 传感器融合、嵌入式实时系统 |
| 机械臂 | 标定误差与抓取成功率如何关联？ | 操作规划、视觉标定、模仿学习 |

## 初测记录 · 2026-12-20

**建议从“看懂并修改一个已跑通的系统”开始。** 做过 AI 辅助的项目，了解 ROS 2 的一些概念，接触过 YOLO 目标检测。先训练预测、解释和排错，再把功能扩展到整台机械臂。

| 题目 | 已表现出的能力 | 下一步验证 |
| --- | --- | --- |
| 编程与 ROS 2 | 有借助 AI 调通程序的经验 | 独立找到一个节点的输入输出，改一次发布频率并用日志自证 |
| 视觉与积压 | 知道 YOLO 能检测目标类别与位置 | 区分检测、跨帧跟踪与处理速度。解释为什么检测正确仍可能抓偏 |
| 实时控制 | 知道把高实时性任务放在下位机 | 说明断连、重复、过期分别怎么判断和记录 |
| 固定偏移 | 提出了标定假设 | 绕过视觉，在仿真中直接下发几个已知基座坐标，比较目标与实测位置 |

## 从运行示例到独立判断

1. **先算再看图。** 单线程每帧 50 ms，每秒最多处理 20 帧。30 帧/秒持续 10 秒，约有 100 帧未处理。若按顺序处理，此时刚完成的图像大约来自 3.33 秒前。只保留最新待处理帧可减少陈旧数据，但会丢帧。真正的跟踪还要关联同一物体在不同帧的身份。
2. **做一个不用板子的实验。** 进入[帧积压实验](https://z-y-m-123.github.io/embodied-lab/#lab)，把耗时调成 25、50、100 ms。每次先预测再看结果。写一个十行以内的 Python 程序计算积压量，再对照网页。完成后，试着解释“积压 100 帧”和“画面旧了几秒”的区别。
3. **在 ROS 2 里找证据。** 启动示例发布和订阅节点。用 `ros2 node list`、`ros2 topic list`、`ros2 topic info /chatter`、`ros2 topic hz /chatter` 查看通信关系与实际接收频率。若话题不同，替换为列表中的名称。调整发布周期并比较测量值。记录一张节点、话题和消息类型表。
4. **模拟故障。** 上位机卡顿 100 ms 相当于 20 个 5 ms 控制周期。用软件模拟编号、有效期和心跳，主动延迟一条命令。拒绝失效指令并记录原因，断连后转入预先定义的故障状态。未同步时钟的两端不能直接相减估算单向延迟。
5. **区分感知和执行。** 先用已知桌面点检查视觉估计，再绕开视觉测末端实际位置。若给定坐标也偏，检查基座、工具中心点、运动学和跟踪误差。若给定坐标准确、视觉估计偏，优先检查相机映射。用独立参考测量，不用同一套待验证的视觉结果自证。

**复盘规则**　每次先写预测，再运行，再解释一条与预期不同的日志。可以让 AI 解释报错，最后自己修改一个条件，并在运行前说出结果。能独立解释这些结果后，再按下方项目路线补缺口。

**第一条技术笔记**　没买板时，先确定模型、输入尺寸、数值精度和目标帧率。优先找同板、同运行库、同功耗模式下的持续测试，查清是否包含预处理与后处理。只有峰值 TOPS 时把端到端延迟记为未知。在第 5 节用实际任务检验选型。

## 如何把对话变成实验记录

每次只选一个有技术价值的问题。保留必要条件、推理、数据和可复现步骤，省去闲聊及敏感信息。文字适合记录设计取舍，坐标、时序和参数变化适合做成交互演示。

```md
# 日期 · 问题
- 原先的理解与具体疑问
- 使用的板卡、程序版本、输入、单位与假设
- 最小实验、对照组和预期结果
- 实际观察、失败样本与日志
- 可以确认的结论与适用条件
- 下次只改变的一个变量
```

网站的测评、验收进度及个人笔记只存于当前浏览器。可导出 Markdown，按主题归档到 `notes/YYYY-MM-DD-topic.md`。网站与仓库分别发布，浏览器里的修改不会自动提交。下载仓库后用浏览器打开 `index.html` 即可离线练习，外部资料需要联网。

---

**机械臂方向补充材料**　以下自测面向机械臂方向。选择其他方向时，按前面的七步实践验收。

# 1　按已有基础选起点

前面的五条路线任选一条。下面给出机械臂方向的详细示例，按技能依赖排列，已掌握的环节可直接做验收练习。其他方向可以先做本方向的第一步，再根据验收结果补基础。

| 你能独立完成什么 | 建议先练什么 | 何时并入主线 |
| --- | --- | --- |
| A　刚开始编程 | 先跟着示例改坐标、读报错。再练函数、循环、三角函数和 Git 提交 | 能自己写出正运动学函数并预测三个姿态，接项目 1 的逆解练习 |
| B　会 Python 或训练过模型 | 先独立通过 10 点测试。再用 C 写固定长度数组、结构体和采样日志 | 能从给定时间戳算出相邻采样间隔，接项目 2 的控制实验 |
| C　做过 STM32 或电机控制 | 先用 Python 回放自己的角度日志。再补矩阵、坐标变换和双连杆逆解 | 能交出阶跃曲线、超时记录和回算测试，可从项目 3 的通信实验开始 |
| D　用过 ROS 2 或做过机械臂 | 先录制一次完整取放。再在仿真中引入延迟、漏帧，定位第一次异常 | 能回放故障且说明控制器如何响应，接项目 5 的视觉抓取。已有抓取基线可直接做对照研究 |

**卡在两行之间时**，先试后一行的验收。例如你会在 ROS 2 里发消息，却说不清一条过期指令如何被拒绝，就先做项目 3 的断连实验。没有硬件时，用两个进程分别模拟上位机和控制板，记录里标明“仿真”。

# 2　机械臂选修实验 · 同一个点有几种解？

假设两根连杆分别长 120 mm 和 80 mm，基座在原点。第一关节相对水平正方向转动，第二关节相对第一根杆转动。先忽略机械限位、碰撞和杆件厚度。完全折叠时最短距离为 40 mm，伸直时最长距离为 200 mm。

**在[实验室](https://z-y-m-123.github.io/embodied-lab/#lab)里先预测，再试一下。** 保持 Y 为 0，把 X 依次调到 100、200、20 和 220 mm。在 100 mm 处切换肘部构型，观察哪一个点始终不动。试着解释另三个位置为什么只剩一种构型或完全够不到。

## 步骤 1　由角度算位置

正运动学（FK）用关节角求末端坐标。先画草图，再用程序验证。两个角度都是 0° 时应得到 (200, 0) mm。只转第一关节 90° 应得到 (0, 200) mm，只转第二关节 90° 则是 (120, 80) mm。若第三个结果不对，检查第二根杆的绝对角是否用了两个关节角之和。

## 步骤 2　由位置反求角度

逆运动学（IK）先用余弦定理求第二个角，再扣掉肘部弯曲造成的方向偏差。目标在 (100, 0) mm 时，两组角度约为 (−41.4°, 124.2°) 和 (41.4°, −124.2°)。两组都对，连续移动时还要比较哪组更接近当前姿态。

将下面代码保存为 `arm.py`。在装有 Python 3 的终端执行 `python arm.py`，也可以按系统使用 `py arm.py` 或 `python3 arm.py`。只用标准库，内部角度单位是弧度。

```python
from math import acos, atan2, cos, sin, hypot

a, b = 120, 80  # mm

def fk(q1, q2):
    x = a*cos(q1) + b*cos(q1 + q2)
    y = a*sin(q1) + b*sin(q1 + q2)
    return x, y

def ik(x, y, sign=1):
    r = hypot(x, y)
    if not abs(a-b) <= r <= a+b:
        return None
    c = (r*r - a*a - b*b) / (2*a*b)
    q2 = sign * acos(max(-1, min(1, c)))
    q1 = atan2(y, x) - atan2(b*sin(q2), a + b*cos(q2))
    return q1, q2

inside = [(40,0), (200,0), (100,0), (0,150),
          (-90,60), (-80,-60), (60,-80)]
outside = [(0,0), (20,0), (220,0)]
for x, y in inside:
    for sign in (1, -1):
        q = ik(x, y, sign)
        u, v = fk(*q)
        error = hypot(u-x, v-y)
        print((x,y), sign, round(error, 6), "mm")
        assert error < 0.1
for p in outside:
    assert ik(*p) is None
print("10 points passed")
```

## 步骤 3　证明结果可信

- [ ] 看到 `10 points passed`。七个可达点都要检查两种角度分支，边界处它们表示同一姿态。三个不可达点应返回空值。

- [ ] 在测试副本中把第二杆的方向改成只用第二关节角，观察哪个用例先失败。修复后再运行，解释为什么只测伸直姿态容易漏掉这个错误。

- [ ] 把程序、运行命令、测试结果和一张双解草图放进同一次 Git 提交。0.1 mm 是数值回算的容差，实物误差还受标定、间隙和传感器影响。

可按需查看 [Python 中文教程](https://docs.python.org/zh-cn/3/tutorial/index.html) 的流程控制与函数章节，以及 [Modern Robotics 第 6 章](https://modernrobotics.northwestern.edu/chapters/chapter6/) 的解析逆解和数值逆解。

# 3　共通知识 · 用一次抓取拆解系统分工

上位机像“大脑”，下位机像“小脑”。做架构设计时，把这个比喻换成三个问题。**谁决定下一步？谁必须准时执行？谁能发现刚才的判断错了？**

```mermaid
flowchart TD
 A["任务：把红色积木放进托盘"] --> B["上位机：识别、定位"]
 B --> C["规划器：生成带时间的轨迹"]
 C --> D["控制板：跟踪关节目标"]
 D --> E["驱动器与机械臂"]
 E --> F["编码器：实际关节角"]
 F --> D
 E --> G{"相机复查：积木到位了吗？"}
 G -->|成功| H["记录完成"]
 G -->|失败且还有重试次数| B
 G -->|次数已用尽| I["记录失败原因"]
```

**关节闭环**比较目标角和实测角。**任务闭环**检查积木是否随夹爪抬起、最终是否留在托盘里。即使每个关节都准确到位，也可能抓空。把这两条反馈分开记录，才能判断该修控制器还是修定位。

## 九个知识领域与前置技能

| 领域 | 最先掌握 | 做什么来验证 |
| --- | --- | --- |
| 编程与工程 | Python、C 的指针与数组、Linux 终端、Git。多模块时补 C++ 和 CMake | 从干净目录构建，并用一条命令重放日志 |
| 数学与机器人学 | 三角函数、向量、矩阵乘法、坐标系。再学雅可比矩阵与轨迹插值 | 从相机坐标换算到基座，再反变换核对同一点 |
| 电子与接口 | 电压、电流、逻辑电平、采样与数据手册。读懂 GPIO、PWM、ADC | 用逻辑分析仪对照程序设定与实际周期 |
| 嵌入式实时系统 | 定时器、中断、DMA、任务优先级与队列 | 并行写日志时，测出采样间隔的最大偏差 |
| 控制与驱动 | 编码器、离散采样、反馈符号、PID、饱和与滤波 | 对比两组参数的过冲、稳定时间和稳态误差 |
| 通信与架构 | 板内 I²C 或 SPI、板间 UART 或 CAN、状态机和超时 | 注入重复包和乱序包，核对拒收原因 |
| ROS 2 与规划 | 话题传状态、动作用于可跟踪的长任务、TF2 管坐标、URDF 描述结构 | 回放一条轨迹，并指出碰撞或坐标错误发生的位置 |
| 视觉与定位 | 颜色分割、相机内外参、平面映射、深度、误差统计 | 用未参与标定的点测毫米误差，检查是否总向一侧偏 |
| 具身学习与部署 | 概率基础、张量、损失函数、训练与测试划分、推理性能 | 比较规则和学习策略的任务成功率、耗时与资源占用 |

**补课顺序**取决于故障。目标框就偏了，先看原图和光照。框正确却总向右偏，检查坐标方向、标定和单位。静止正常、运动时偏，先对齐采图与执行时间，再查轨迹跟踪误差。单个像素点还缺深度或已知平面等几何约束，不能直接当作三维抓取点。

# 4　机械臂方向 · 七个项目详解

**练习顺序**　先理解原理，再跑通最小示例，主动制造一种故障，最后写下定位过程和验证结果。每阶段保留一个能重新运行的版本，后续改动都与它比较。

## 项目 1 · 二维机械臂

先完成前面的 10 点自测，再用 NumPy 和 Matplotlib 画连杆、目标和可达圆环。接着沿直线采样多个目标，比较固定分支和选最近关节解的效果。最后增加关节限位，找一个几何上可达、实际受限的点。

**验收**　保留原始测试，另外展示一条连续轨迹、一处限位拒绝和关节角随时间的曲线。若角度在 ±180° 附近跳变，先检查角度表示，再判断机械臂是否真的反转。

## 项目 2 · 让单个关节跟上目标

先在仿真里给关节一个从 0° 到 30° 的阶跃目标。固定采样周期和负载，先只用比例反馈，再按观察到的误差加入积分或微分项。把目标、实测角、控制输出、采样时刻写进同一张表。具备硬件时再用带编码器的单关节重复采集。

**验收**　把两组响应画在同一张图上。标出最大超出目标的角度、进入并保持在目标 ±1° 范围内的时间、最后 1 秒的平均绝对误差。未稳定就记录“观察期内未稳定”。解释改变一个参数后得到了什么、牺牲了什么。

## 项目 3 · 上下位机通信与异常处理

用两个进程或两块板传递关节目标和反馈。先写下接口约定，再写收发程序。建议命令带节点号、递增序号、生成时刻、有效期、目标角和校验字段，反馈带对应序号、实测角与故障码。约定字节序、弧度和时间单位，明确重启后如何重新建立会话。

**验收**　在仿真中分别注入重复、乱序、损坏和断连。日志要能说明哪条命令被拒绝、何时超时、如何重新开始。跨设备时间戳需先对时，未对时时用接收端单调时钟监测断连，往返耗时单独报告。

## 项目 4 · 六轴机械臂规划与仿真

先用现成模型在 RViz 里核对基座、末端和相机坐标轴。用 MoveIt 2 添加桌面和障碍物，规划接近、下降、抬升、移送和放置。随后接入仿真控制器，用 rosbag2 录制目标、关节状态和坐标变换。

**验收**　设置三个不同目标及一条故意被挡住的路径。保存成功轨迹和一次失败回放，区分目标无逆解、沿途碰撞和控制器未跟上。只有规划演示时把结果记为“规划可行”，执行效果单列。

## 项目 5 · 固定相机自主抓取

固定相机、光照和积木高度，用 OpenCV 找红色区域中心。用已知高度平面上的对应点建立映射，留出独立检查点。把观测、定位、接近、夹取、抬升复查和放置串成状态机。先在仿真完成，实物成绩另记。

**验收**　选择 5 个位置，每处试 4 次。每次首次抓取后，积木随夹爪离开桌面并保持 2 秒，随后释放到托盘内才算首次成功。另记一次重试后的最终成功率。保存每次首次失败的环节，优先修复出现最多的一类，再用相同位置复测。

## 项目 6 · 让语言指令调用已有技能

把“找物体、抓取、放置、复查”做成有参数和返回状态的技能。先用规则解析，再尝试让视觉语言模型选择目标和技能。执行前由程序核对目标是否唯一、位姿是否有效、规划是否通过。

**验收**　准备 12 条指令，各 3 条覆盖目标明确、同色歧义、目标缺失和目标不可达。检查正常执行、请求澄清、报告缺失、拒绝不可达动作是否符合预期。记录模型选错技能与技能执行失败的次数。

## 项目 7 · 从示范学习抓取

同步记录图像、关节状态和动作，先回放几段检查错帧。确认数据对齐后，用 PyTorch 和 LeRobot 训练 ACT，让策略一次预测一段动作。最后把它和项目 5 的规则方案放在相同条件下比较。算力有限时可先用公开仿真数据完成回放和训练流程。

**验收**　按完整示范回合和物体位置划分训练、验证、测试集，避免相邻帧泄漏。留出新位置，两种方法各做相同的 20 次测试，报告成功次数、完成时间中位数和失败类型。区分训练损失和实际任务表现。小样本只用于决定下一轮实验。

# 5　按任务配置工具与开发板

## 按项目搭环境

| 用到哪一步 | 软件与文档 | 硬件或替代方式 |
| --- | --- | --- |
| 做运动学和画曲线 | Python 3、Git、VS Code、NumPy、Matplotlib、pytest | 现有电脑即可。用 CSV 保存角度与时刻 |
| 做采样和关节控制 | C、[STM32CubeIDE](https://www.st.com/en/development-tools/stm32cubeide.html)、串口终端、[FreeRTOS 队列](https://www.freertos.org/Documentation/02-Kernel/02-Kernel-features/02-Queues-mutexes-and-semaphores/01-Queues) | STM32 开发板、调试器、编码器、匹配的驱动器。万用表看供电，逻辑分析仪看时序。也可先用模拟关节 |
| 集成感知和运动 | Linux、C++、CMake、colcon、ROS 2、RViz、[ros2_control](https://control.ros.org/jazzy/doc/getting_started/getting_started.html) | PC 跑仿真。先用录制图像，再接固定相机。需要高度变化时再引入深度信息 |
| 训练与部署 | [OpenCV 标定](https://docs.opencv.org/4.x/d9/d0c/group__calib3d.html)、[LeRobot ACT](https://huggingface.co/docs/lerobot/en/act)、ONNX Runtime 或平台推理工具 | 训练机和部署板分开评估。先用现有电脑建立耗时基线 |

机器人开发环境可选 **Ubuntu 24.04、ROS 2 Jazzy、Gazebo Harmonic**。先按 [Gazebo 兼容表](https://gazebosim.org/docs/harmonic/ros_installation/) 核对组合，再按 [MoveIt 2 入门指南](https://moveit.picknik.ai/main/doc/tutorials/getting_started/getting_started.html) 运行示例。把发行版、依赖版本和启动命令记进项目说明。

## 选板先写任务清单

- **上位机**处理图像、规划与任务状态。先在 PC 上跑通。轻量任务可以测试树莓派，依赖 CUDA 或 TensorRT 的模型可以评估 Jetson，考虑 RK3588 时先用 [RKNN Toolkit2](https://github.com/airockchip/rknn-toolkit2/blob/master/README.md) 检查模型转换、算子支持和输出误差。

- **下位机**负责周期采样、控制输出和故障上报。比较 STM32 和 ESP32 的具体型号时，先列编码器数量、定时器通道、总线、存储和最短周期。若同时启用无线通信，要测通信高负载时控制任务是否仍按时完成。

- **驱动器**可能已内置电流环、速度环或位置环。先读接口说明，确认它接收的是电流、速度还是位置目标，再决定控制板需要实现哪一层。上位机和下位机描述任务分工，同一型号在不同系统里可以承担不同角色。

## 选型实验　平均值、峰值和最慢的一批请求

**峰值 TOPS 用来初筛，最终看真实任务能否持续按时完成。** 不同数值精度、稀疏性和算子支持会影响比较。平均耗时反映常态，P95 表示约 95% 的样本在该时长内完成。下位机还要看最慢周期与错过截止时间的次数。

1. **先定可测目标。** 示例要求每秒处理 20 帧，另设采图到发出新目标的 P95 不超过 80 ms。20 帧对应 50 ms 的平均帧间隔，流水线可以同时处理多帧，单帧延迟需独立测量。

2. **固定输入和条件。** 用同一段视频、分辨率、模型、精度和批量大小，预热后连续跑 30 分钟。记录散热方式和功耗模式。对比仅视觉和视觉、规划、日志同时运行两种负载。

3. **查出慢在哪里。** 记录取帧、预处理、推理、后处理、排队和发令时间。保存实际帧率、丢帧数、平均与 P95 延迟、峰值内存、温度和功耗。可参考 [TensorRT 性能测量](https://docs.nvidia.com/deeplearning/tensorrt/latest/performance/best-practices.html) 与 [Jetson 监测工具](https://docs.nvidia.com/jetson/orin-nano-devkit/user-guide/latest/howto.html)。

4. **独立检查控制周期。** 假设仿真控制任务每 5 ms 释放一次，截止时间也为 5 ms。记录从计划释放到实际完成的时间、周期抖动和超期次数。观测到的最大值只代表本次测试，不能当成最坏情况的理论上界。

**判读示例**　假设一块板能持续处理 23 帧/秒，平均延迟 42 ms，P95 却达到 105 ms。它达到了吞吐量目标，仍未通过 80 ms 的延迟要求。先检查队列是否积压旧帧，再比较改动前后的丢帧率和抓取成功率。

# 6　把项目变成科研题目或求职作品

**建议从机器人系统集成切入，深入实时控制或边缘部署中的一项。** 在配送车、云台和机械臂上比较同一个问题，例如感知延迟怎样影响到站误差、目标居中误差与抓取成功率。记录图像年龄、命令排队与执行响应，解释每个系统最值得优化的一处。

| 方向与岗位关键词 | 可以研究的问题 | 作品集里展示什么 |
| --- | --- | --- |
| 嵌入式固件、运动控制 | 同一负载下，改变日志任务优先级会怎样影响控制抖动和跟踪误差？ | 固件、定时器配置、时序波形、阶跃曲线与超时测试 |
| 机器人系统、ROS 2 集成 | 视觉队列保留最新帧或按序处理所有帧，哪种方式更适合移动目标？ | 节点图、接口文档、故障回放、端到端时间线 |
| 机器人感知、标定与定位 | 当积木高度变化时，平面映射的误差如何变化？深度测量能改善多少？ | 标定方法、独立测试点误差图和抓偏案例 |
| 运动规划、机器人控制算法 | 同一组起终点下，调整轨迹时间分配怎样影响跟踪误差与任务耗时？ | 轨迹对照、限位与碰撞检查、仿真和实机差异 |
| 边缘 AI、推理部署 | 同一模型降低数值精度后，推理时间、定位误差与抓取成功率如何变化？ | 可复现的转换脚本、精度核对、持续负载报告 |
| 具身学习、机器人操作研究 | 同样数量的示范，增加位置多样性是否比重复同一动作更能泛化？ | 数据说明、训练配置、规则基线、未见位置测试与失败录像 |

## 可以直接开题的小实验

**问题**　上位机处理不过来时，只处理最新的图像能否减少移动目标抓偏？先在仿真里使用同一段匀速运动轨迹。记录每次决策所用图像在发令时已经过去多久。

- **建立基线**　固定目标速度、相机频率、控制器和模型，跑通按先后顺序处理图像的基线。准备一组静止目标作为对照。

- **改变队列策略**　只改图像队列策略，比较按序处理和只取最新帧。设定两档处理负载，用相同的初始位置和随机种子做成对试验。控制命令保留原有时序规则。

- **比较结果**　各条件重复 20 次，报告图像年龄 P95、丢帧率、抓取位置误差和成功次数。若延迟下降但成功率没变，检查目标速度和夹爪容差是否让差异难以观察。

- **复盘与验证**　写两页实验报告。保留一例与预期相反的结果，说明哪些结论仅在当前仿真设置下成立。若要继续研究，用不同速度或真实日志验证。

## 一次实验留下哪些材料

**记录模板**　日期与版本 ____　仿真或实机 ____　任务与初始位置 ____　只改变的变量 ____　基线 ____　验收条件 ____　成功数 / 总数 ____　首次异常及时间戳 ____　日志或视频 ____　下一次只改 ____。

**复盘示例（假设数据）**　20 次中首次成功 15 次，首次成功率为 75%。其余 5 次中，定位偏差 3 次、规划失败 1 次、抓空 1 次。下一轮先在桌面边缘增加独立检查点，保持控制参数不变。这样能判断偏差是否随位置增大。

**投递前自检**　让另一个人只看项目说明就能重现实验。准备一段 90 秒演示、一张系统分工图、一份带单位和时间定义的接口表、一组对照结果和一次失败回放。申请研究方向时，补上相关论文、可检验假设、数据划分和实验局限。应聘工程岗位时，重点解释取舍、定位故障的证据以及修复后的回归测试。

## 许可

除文内另有说明或所引用的第三方内容外，本仓库的原创代码、课程内容与文档采用 [Apache License 2.0](LICENSE) 许可。

通过链接引用的第三方手册、视频、图片和商标仍归各自权利人所有，不在本仓库的许可范围内；再利用前请自行确认相应授权。

### 代码单步调试台

[打开单步调试台](https://z-y-m-123.github.io/embodied-lab/#stepper)。四个确定性事件模型：GPIO BSRR 点灯、EXTI 标志清除、ADC DMA 循环半区、FreeRTOS 固定优先级抢占。用上一步／下一步、滑块、代码行定位，观察寄存器、变量、缓冲和 CPU 时间线变化；每个实验可切换一个条件，练习预测和排错。包含 CubeIDE 实物验证建议及官方参考资料。模型非 MCU 仿真器，关键片段并非可独立编译工程，不能替代真实波形及测量。实验不影响主课进度；显式保存才写入旧技术笔记。实践中心、资料、搜索与相应课程均有入口。回归：`node tests/flow.cjs`。

## 系统课程实验册（编程 / Linux / ROS 2 / 机器人学 / 具身智能）

[系统课程实验册](https://z-y-m-123.github.io/embodied-lab/#system) | [中文资料与官方原文](https://z-y-m-123.github.io/embodied-lab/#system/sources)

独立于原 120 节、STM32、数模电与制作课程的新专项。当前五个按序学习的模块共 102 课（编程 16、Linux 32、ROS 2 16、机器人学 20、感知/具身智能 18），含初版 48 课、32 节进阶工程实训、14 节 Linux 逐步实训、8 节原创跨层工程实训。每节有前置、原理、可修改参数的教学模型与图、电脑/实物操作、代码或命令、验收、常见误区、自测解析和参考资料。学习不规定天数；做完专项按交付物汇总。中文索引区分官方原文、项目官网中文、上游部分翻译、作者教材及第三方社区翻译。课程和实验模型不等同真机或 ROS/RMW 仿真器；尚未覆盖的知识点在入口目录明示。主页、学习路线、实践中心、旧课程补充页与搜索可进入。新 ID 从旧课程题库存储隔离；只在用户明确保存时追加旧技术笔记，导出保持兼容。

测试：`node tests/flow.cjs` 覆盖 102 节默认值及参数端点组合、图形、路由、检索、资料、自测、旧笔记与分数；运行独立 Python 标准库、C11、C++17 示例。ROS、目标板、PyTorch 和板上测量必须在对应环境验收，不以网页计算代替。

进阶入口：[Linux 与 BSP](https://z-y-m-123.github.io/embodied-lab/#system/linux)、[中文与原版参考资料](https://z-y-m-123.github.io/embodied-lab/#system/sources)。Linux 参考[百问网](https://linux.100ask.net/)的基础、应用、驱动、项目、移植路线；每课独立 ID，保留旧记录，并要求预测、操作、证据及失败测试。模型只是教学抽象，内核、ROS 与硬件验证需在匹配环境完成。

### Linux 从零到字符设备：逐步实训

[实训目录](https://z-y-m-123.github.io/embodied-lab/#system/linux-workshop) / [第一课](https://z-y-m-123.github.io/embodied-lab/#system/linux-setup) / [下载源码](https://z-y-m-123.github.io/embodied-lab/linux-workshop.zip)。14 课、56 个步骤、42 道配解析理解题；Ubuntu 独立 VM 环境，用户态 C 工程、GDB 与 strace、PTY、交叉编译、Kbuild、misc 字符设备、内核读写、失败回归、DTS 和 Buildroot/QEMU。源码在 examples/linux/，运行 python3 tools/sync_linux_files.py 更新网页源文件视图。

验证：python3 tests/linux_workshop.py 在临时目录编译及运行用户态 C/PTY、短读、EOF、帧截断和超时；构建用户态 device_test，不误对未知设备运行。打包测试逐字节核对 13 份源码。内核模块源码、GDB、strace、ARM 交叉编译、dtc、QEMU 和驱动实测需相应安装环境，本轮不冒充实测。

### 原创跨层工程实训与国际大学公开课
[项目目录](https://z-y-m-123.github.io/embodied-lab/#system/field-course) · [大学公开课](https://z-y-m-123.github.io/embodied-lab/#system/universities) · [源码 ZIP](https://z-y-m-123.github.io/embodied-lab/inspection-workshop.zip)。8 节、32 步、24 题；独立原创协议、C 守护器、Linux IPC、ROS 2 教学包、差速里程计、闭环仿真、合成数据训练与故障回归。大学公开资源为参考，不导入视频、讲义、代码或作业。
源文件 examples/inspection/；修改后运行 python3 tools/sync_inspection_files.py。python3 tests/inspection.py 编译运行 C++17/C11，实际 Python IPC、模拟器、训练和 ZIP；Node 测试比对 8 组共 2000 tick 与 3 组真实 CPU 训练的 JS/Python 数值。ROS 包只验证语法/结构，未安装 ROS 运行；无真实电机控制、实物或安全认证。
