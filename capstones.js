// #capstones — 全栈作品中心（只读渲染：不写 state、不调用 save()）。
// 作品阶段、进度与引用全部来自 architecture.js 的 archCapstones / archCapstoneView；
// 这里只做“作品主线 + 阶段检查 + 交付物 + 证据边界”的展示，不新增课程内容。
let archCapFilter='all';

const archCapIcons={
 compass:'<circle cx="12" cy="12" r="8.5"/><path d="M15.4 8.6l-2 4.8-4.8 2 2-4.8 4.8-2z"/>',
 check:'<path d="M4.5 12.5l4.6 4.6L19.5 6.8"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 chev:'<path d="M9 5l7 7-7 7"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 flag:'<path d="M6 21V4m0 1h11l-2.5 4L17 13H6"/>',
 users:'<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5c0-3 2.3-5 5.5-5s5.5 2 5.5 5M16 5.3a3.2 3.2 0 0 1 0 5.4M17.5 14.6c2 .6 3 2.2 3 4.9"/>',
 target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.3"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
 shield:'<path d="M12 3l7 2.6v5.7c0 4.3-2.9 7.6-7 9.7-4.1-2.1-7-5.4-7-9.7V5.6L12 3z"/><path d="M8.7 12l2.3 2.3 4.3-4.6"/>',
 warn:'<path d="M12 4l9 16H3L12 4z"/><path d="M12 10v4m0 2.6h.01"/>',
 map:'<path d="M3.5 6.5l5-2 7 2 5-2v13l-5 2-7-2-5 2z"/><path d="M8.5 4.5v13M15.5 6.5v13"/>',
 route:'<path d="M4 6.5h5l4 11h7M16 3.5l4 3-4 3"/>',
 archive:'<path d="M12 3l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
 flask:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/>',
 book:'<path d="M4 5.5h5.5A2.5 2.5 0 0 1 12 8v12a2.5 2.5 0 0 0-2.5-2.5H4zM20 5.5h-5.5A2.5 2.5 0 0 0 12 8v12a2.5 2.5 0 0 1 2.5-2.5H20z"/>',
 pcb:'<rect x="4" y="5" width="16" height="14" rx="2.5"/><path d="M8 9h3.5l2 2H18M8 15h4l2-2M16 9v2.5"/><circle cx="8" cy="9" r="1" fill="currentColor" stroke="none"/><circle cx="8" cy="15" r="1" fill="currentColor" stroke="none"/><circle cx="18" cy="11" r="1" fill="currentColor" stroke="none"/>',
 rover:'<rect x="4" y="8.5" width="16" height="7.5" rx="2.5"/><path d="M8 8.5V6M16 8.5V6M7 12.5h.01M12 12.5h.01M17 12.5h.01"/><circle cx="8" cy="18" r="2"/><circle cx="16" cy="18" r="2"/>',
 arm:'<path d="M3.5 20.5h6M6.5 20.5v-4"/><circle cx="6.5" cy="16.5" r="1.8"/><path d="M6.5 16.5l5.2-6.2"/><circle cx="11.7" cy="10.3" r="1.8"/><path d="M11.7 10.3l5.8 3.2"/><circle cx="17.5" cy="13.5" r="1.8"/><path d="M17.5 13.5l3.2-2.6m0 0h-2.7m2.7 0v2.7"/>'
};

// 阶段实施指南 + 作品卡自检 + 示例作品卡模板。
// 只做展示与提示：不参与完成判定、不写 state / localStorage；所有内容只围绕站内已有课程、实验与排错。
const archCapGuides={
 'light-board':{
  selfCheck:[
   '五项交付物都能指到具体文件或记录：需求、原理/PCB/装配、最小固件与读数、故障隔离、复盘。',
   '原理图、PCB、装配的每项结论都写了依据：手册、封装、规则检查或实物检查，而不是「看着没问题」。',
   '固件记录写清有效电平、引脚与接线条件；读数或波形能对应到具体测点。',
   '排错记录有现象、怀疑、测点、读数与结论，别人能照着复核。',
   '没有把离线审图、网页仿真或外站仿真写成实物实测；未验证项单独列出。',
   '下一步只写最值得做的一两件事，并说明为什么。'
  ],
  template:[
   '# 作品卡：灯键板全栈交付',
   '',
   '## 一句话',
   '〔这块板解决什么问题；目前交付到哪一步：离线审图 / 仿真 / 实物〕',
   '',
   '## 我实际完成的部分',
   '- 需求与验收清单：〔文件或笔记位置 + 一两条「什么算通过」〕',
   '- 原理图 / PCB / 装配：〔文件名与版本、检查记录位置、关键核对项〕',
   '- 最小固件与读数：〔引脚、有效电平、观察到的现象；测点与读数〕',
   '- 故障隔离：〔现象 → 怀疑 → 测点 → 读数 → 结论〕',
   '',
   '## 证据与条件',
   '- 证据等级：〔E0 学习自测 / E1 可执行契约 / E2 仿真与回放 / E3 受控实测〕',
   '- 运行条件：〔EDA 版本、板卡或器件版本、是否实物、仪器或仿真条件〕',
   '- 可复现步骤：〔从哪个文件、哪条命令或哪张图开始看〕',
   '',
   '## 失败对照与边界',
   '- 对照：〔改过的一个变量与两次结果〕',
   '- 未验证项：〔无实物时：打样、焊接、上电与实测都未验证；有实物时写未测项〕',
   '- 安全与合规：〔上电前检查、供电与限流、打样前检查〕',
   '',
   '## 下一步',
   '- 〔最值得做的一两件事，以及为什么〕',
   '',
   '--- 填写示例（节选） ---',
   '- 故障隔离：〔现象〕上电后灯不亮 → 〔怀疑〕LED 极性、限流电阻或引脚定义 → 〔测点〕PB0 对地、限流电阻两端 → 〔结论〕〔填写你实际看到的读数与判断〕'
  ],
  stages:[
   {
    steps:[
     '先写一页需求与验收清单：这块板给谁用、要证明什么、在「无实物 / 有实物」两种条件下各自什么算通过。',
     '跟着 #make/nets 沿电流读图，把电源、地、按键、LED 与串口等网络逐个标出来；再用 #electronics/draw 把图整理成可检查的原理图。',
     '对照 #stm32/schematic 的课程作业自查符号、网络标签与引脚定义，把不确定的地方记成待确认项。'
    ],
    example:'一页《需求与验收清单》+ 原理图 PDF/工程文件（文件名带版本）。',
    checks:[
     '需求页写明目标、使用条件与「什么算通过」，并标出是否依赖实物。',
     '原理图能顺着电源、地、按键、LED、串口网络读通；网络名不重复、不悬空。',
     '符号、封装、引脚与极性有手册或课程示例作依据，不确定项单独列出。'
    ],
    pitfalls:[
     '先画图再补需求：说不清验收标准，后面布局、固件与排错都会返工。',
     '网络标签随意命名或复用：看起来连上了，实际网络关系对不上。'
    ]
   },
   {
    steps:[
     '先做封装与板框：#make/header 从手册核对 J1 的符号、封装与引脚编号；#make/outline 先放安装孔，再摆接口。',
     '按 #make/copper 追飞线与回流路径，完成布线、铺铜；结合 #stm32/layout、#stm32/route 检查器件方向与回流。',
     '用 #make/handoff 从 Gerber 到 STEP 逐项核对交接文件，把规则检查与人工检查分开记录。'
    ],
    example:'PCB 工程文件 + Gerber/STEP 压缩包 + 一页《制板前核对记录》。',
    checks:[
     'J1 等接插件的引脚编号、焊盘方向与孔距和手册一致，并留有核对痕迹。',
     '安装孔、板框、接口位置与外壳/底板需求对得上；丝印能区分方向与极性。',
     '规则检查结果与人工检查项（方向、回流、交接文件）都记录在案，未确认项写明。'
    ],
    pitfalls:[
     '封装凭感觉画或直接套用：引脚编号或方向错位，打样回来才发现装不上。',
     '把「规则检查通过」当「可以打样」：装配方向、孔位、接插件高度仍需人工核对。'
    ]
   },
   {
    steps:[
     '先用 #make/model 拆读开源装配、找到设计基准，再按 #make/sketch 画出可改宽的参数化底板，把孔距与盖高做成可改尺寸。',
     '按 #make/holes 从 PCB 孔表做贯穿切除，再用 #make/mates 把 STEP 板装到底板上。',
     '在 #make/fit 或交互装配试验台里实际试合盖与插拔，把干涉、插拔结果记下来并回改参数。'
    ],
    example:'参数化底板零件 + 装配体 + 一页《干涉/插拔检查记录》。',
    checks:[
     '底板孔距、盖高能通过参数修改；改完后孔位仍与 PCB 孔表一致。',
     '接口、接插件、螺丝与外壳没有干涉；插头可插拔、装拆顺序可行。',
     '记录里写了检查条件与未验证项（例如尚未做实物打印或手板验证）。'
    ],
    pitfalls:[
     '只画零件不做装配：孔位差一点、接口被外壳挡住，只有装配与插拔检查能发现。',
     '改了孔距或盖高却没有回做装配检查：旧的检查记录已经不适用。'
    ]
   },
   {
    steps:[
     '从 #make/port 把 PA7 点灯迁到 PB0，先确认最小点灯链路；再用 #make/duty 拆出单通道 PWM。',
     '把按键与串口加进来：#stm32/exti 理解边沿中断，#make/queue 处理半条命令、帧边界与超时。',
     '用 #guide/output 与 #guide/pulse 对照推挽/开漏与 PWM 波形；把有效电平、占空比与测点写进记录。'
    ],
    example:'最小固件工程 + 一页《引脚 / 有效电平 / 串口协议与读数记录》。',
    checks:[
     '点灯、按键、PWM、串口四件事各有现象或读数；能说清 LED 与按键的有效电平。',
     '串口命令有帧边界与半包、错行处理，不把半条命令当完整指令。',
     '引脚分配与原理图一致；GPIO 模式（推挽 / 开漏 / 上下拉）与外部电路匹配。'
    ],
    pitfalls:[
     '默认「写高就亮、按键高有效」：LED 可能低电平点亮、按键可能低有效，先看电路再接固件。',
     '串口收到半条命令就动作：缺少帧边界或超时处理，会把半包误当完整命令。'
    ]
   },
   {
    steps:[
     '按 #studio/lamp0 做一次从现象到测点的灯路排查，把「现象 → 怀疑 → 测点 → 读数 → 结论」写下来。',
     '把一次真实故障（如按键误触、PWM 占空比不符）用 #studio/key0、#guide/pulse 的思路隔离，再按 #electronics/scope 的读法核验电平、周期与尖峰。',
     '整理五项交付物与证据等级，用下方作品卡自检与模板收尾；未验证项照实写。'
    ],
    example:'《故障隔离记录》+《验收证据包》+ 一页作品卡（含未验证项）。',
    checks:[
     '故障记录能复核：有现象、怀疑、测点或操作、读数与结论，而不是「已修复」。',
     '证据包里的每项结论都标了证据等级与条件（离线 / 仿真 / 实物），未验证项单列。',
     '作品卡写明已验证、未验证与下一步，并链接到对应文件与阶段。'
    ],
    pitfalls:[
     '记录只留结果不留过程：换一块板或换一个人就无法复现定位过程。',
     '把离线审图或仿真当作实测：没有实物却写「实测通过」，会让整张作品卡失真。'
    ]
   }
  ]
 },
 'rover-parking':{
  selfCheck:[
   '7 个阶段都有场景验收记录：每阶段能指出条件、读数与结论，并注明是自评。',
   '端到端时间线能对上号：从图像或指令采集到执行都有时间戳，能说清主要延迟在哪。',
   '失败对照可复现：同一条件只改一个变量，两次结果都有记录。',
   '没有把仿真或回放写成实车实测；涉及实车时另附条件与安全边界。',
   '作品卡链接到了用过的课程、实验或排错入口，别人能按图索骥。',
   '未验证项与下一步写清了吗？'
  ],
  template:[
   '# 作品卡：移动机器人 · 视觉停车',
   '',
   '## 一句话',
   '〔在什么场景下，让小车完成什么任务；目前跑到哪一步〕',
   '',
   '## 我实际完成的部分（对应 7 个阶段）',
   '1. 差速底盘模型：〔预测、计算与对照结果 + 记录位置〕',
   '2. 让两轮保持同速：〔目标/实测/输出表 + 横向偏差与轮速误差〕',
   '3. 底盘通信与看门狗：〔帧约定 + 停发与旧包日志〕',
   '4. 定位与地图：〔里程计 vs 激光定位 + 闭环位置误差〕',
   '5. 自主绕障：〔到达次数、最小距离、路径长度 + 封路原因〕',
   '6. 多站点配送：〔成功、取消、歧义三条分支回放〕',
   '7. 让小车跟上移动目标：〔两种处理策略的图像年龄、丢失次数、跟随误差〕',
   '',
   '## 端到端时间线与延迟',
   '- 链路：〔采集 → 传输 → 处理 → 控制 → 执行〕',
   '- 主要延迟来源：〔由哪段日志或读数支持〕',
   '',
   '## 证据与条件',
   '- 证据等级：〔E0 学习自测 / E1 可执行契约 / E2 仿真与回放 / E3 受控实测〕',
   '- 运行条件：〔仿真器或回放素材、场景设置、参数；实车条件若有则另附〕',
   '- 场景验收：〔自评记录，不是平台认证〕',
   '',
   '## 失败对照与边界',
   '- 同一条件只改一个变量：〔变量 → 两次结果〕',
   '- 未验证项：〔没跑的场景、没做的实车测试、没确认的假设〕',
   '- 边界：〔仿真与回放不能写成实车实测；实车需另附条件与安全边界〕',
   '',
   '## 下一步',
   '- 〔最值得做的一两件事，以及为什么〕',
   '',
   '--- 填写示例（节选） ---',
   '- 失败对照：〔变量〕只保留最新帧 vs 按序处理 → 〔两次结果〕图像年龄与跟随误差各是多少 → 〔解释〕哪一步限制了表现'
  ],
  stages:[
   {
    steps:[
     '先在 #drive 里设置等速、单侧静止、等速反向三种工况，先动笔预测轨迹再运行对照；用 #unit/1-5 的目标停车思路理解「模型 → 反馈」。',
     '把轮速换算成线速度、角速度与位姿的过程写成公式，算出直行 4 秒的位移并核对单位。',
     '按 #map 中「移动机器人 · 差速底盘模型」的任务与验收自评，把条件、读数与结论记进笔记。'
    ],
    example:'一页《差速底盘三种工况对照》：预测轨迹、计算结果、实际轨迹与解释。',
    checks:[
     '三种工况的轨迹能解释；直行 4 秒的位移有计算过程与单位。',
     '先写预测再运行，记录里能看到预测与结果的差异。',
     '场景验收标明是自评，并给出条件与读数。'
    ],
    pitfalls:[
     '只动参数不先预测：调出「看起来对」的轨迹，却说不清差速模型为什么这样转。',
     '轮速、线速度、角速度单位混用，或把「单侧静止」当成直行。'
    ]
   },
   {
    steps:[
     '在 #drive 的轮速与轨迹实验里给一侧车轮加负载，先记录无反馈时的目标转速与两轮实测值。',
     '再按 #unit/9-3 的 PID、饱和与前馈思路加入反馈：固定其他条件只改一个参数，比较同一距离下的横向偏差与轮速误差。',
     '用 #guide/output 检查驱动级的推挽/开漏与有效电平；把目标、实测、控制输出与采样时刻记进同一张表。'
    ],
    example:'《轮速对照记录》：目标 / 两轮实测 / 控制输出表 + 同距离下的横向偏差与轮速误差对比。',
    checks:[
     '有反馈与无反馈两组数据在同一条件下可比；至少改了一个参数并说明牺牲了什么。',
     '记录里能区分轮速误差与横向偏差，并解释两者的关系。',
     '驱动与电平假设写清（推挽或开漏、有效电平）；未确定处标注待验证。'
    ],
    pitfalls:[
     '只调大增益追求「跟得快」：过冲、振荡或饱和会让横向偏差更大。',
     '条件变了没写清：两组曲线不可比，结论站不住。'
    ]
   },
   {
    steps:[
     '跟着 #stm32/idle 与 #stm32/packet 梳理「速度指令 → 串口帧 → 底盘执行 → 里程计反馈」的链路与帧格式。',
     '在仿真里拆分速度发布、底盘控制与里程计反馈：故意停发命令、回放旧包，观察多久进入仿真停车。',
     '用 #guide/mail 的覆盖队列与超时思路决定旧指令何时失效，记录最后有效指令、失效时间与停车日志。'
    ],
    example:'《通信与超时记录》：接口约定、帧格式，以及正常、停发、旧包三次日志与时间线。',
    checks:[
     '能给出最后有效指令、失效时间和进入仿真停车状态的日志。',
     '命令带序号、时间、有效期等字段，接收端能拒绝旧包；半包、错行有处理。',
     '接口约定写清字节序、单位与重启后的会话语义。'
    ],
    pitfalls:[
     '只测「能发能收」不测停发与旧包：没有超时，旧速度会一直生效。',
     '把「串口收到字节」当「底盘收到有效指令」：帧不完整或过期时不该执行。'
    ]
   },
   {
    steps:[
     '先用 #unit/9-6 把编码器增量换算成里程计，再读 #unit/10-6 理解不确定性如何影响融合权重。',
     '按场景任务在仿真里沿闭合路线行驶，对照纯轮式里程计与激光定位结果，用仿真真值计算闭环位置误差。',
     '结合 #loop 的闭环图检查坐标与时间对齐；把轮滑等影响因素写进结论，而不是只报误差数字。'
    ],
    example:'《定位对照记录》：闭合路线的里程计与激光定位轨迹、闭环位置误差、轮滑影响说明。',
    checks:[
     '用仿真真值比较闭环位置误差；两种定位结果放在同一路线与坐标下。',
     '能指出轮滑对里程计的影响，并说明误差是读出来的而不是猜的。',
     '坐标、TF 与时间对齐的条件写清；未验证的实车条件单列。'
    ],
    pitfalls:[
     '只画两条看起来重合的轨迹：不报误差数值与比较口径，无法复盘。',
     '把定位误差全归到算法：先排查轮滑、时间同步与坐标引用是否正确。'
    ]
   },
   {
    steps:[
     '按场景任务在同一路线上分别放入静态箱子、移动障碍与完全封路的障碍，先写下预期行为。',
     '运行后报告到达次数、最小距离与路径长度；结合 #trace 与 #unit/11-6 的延迟视角，判断是否因为「刹车太晚」失败。',
     '用 #unit/14-5 的过期检查对照规划与控制指令；封路时说明失败原因，而不是只报「没到」。'
    ],
    example:'《绕障试验表》：三种障碍场景 × 到达次数、最小距离、路径长度与失败原因。',
    checks:[
     '三类障碍都跑了；每种给出到达次数、最小距离与路径长度。',
     '封路场景能说明失败原因（路径无解、反应距离不足、规划或控制失效等）。',
     '记录中写清地图、速度与延迟条件；未验证的真实场地条件单列。'
    ],
    pitfalls:[
     '只测静态障碍：移动障碍与封路才暴露规划与制动边界。',
     '把「到了一次」当稳定通过：次数、最小距离与路径长度缺一不可。'
    ]
   },
   {
    steps:[
     '把任务组织成状态机（取件 → 配送 → 返航），在第二站取消任务，观察系统是否还能回到安全状态。',
     '再测试目标名称有歧义的情况，检查系统是请求澄清或报错，而不是猜一个目标；结合 #unit/14-8 的回归测试与 #unit/8-8 的回调阻塞。',
     '用 #studio 的工坊案例对照「通信与状态异常」的排查顺序，回放成功、取消、目标歧义三条分支。'
    ],
    example:'《任务分支回放》：成功、取消、目标歧义三条分支的状态序列与日志。',
    checks:[
     '成功、取消、目标不明确三条分支都能回放，日志里能看出状态迁移。',
     '取消后系统回到可继续的安全状态；歧义时请求澄清或拒绝，而不是误执行。',
     '把关键假设写成可重复的回归检查；未验证的场景条件标注。'
    ],
    pitfalls:[
     '只测顺利路径：取消与歧义才是状态机的漏洞高发区。',
     '把「停下来了」当「恢复好了」：要确认任务状态、反馈与后续可继续执行。'
    ]
   },
   {
    steps:[
     '回放同一段目标视频，分别用「按序处理」与「只保留最新帧」两种策略，记录检测、跟踪与控制各自的输出。',
     '按 #trace 与 #unit/13-3、#unit/13-5 统计图像年龄、丢失目标次数与跟随误差；没买板也可以先做估算实验。',
     '用 #unit/8-7 的排查顺序核对数据链路，对照 #studio/age0 的思路检查「检测正确但不动」的延迟来源。'
    ],
    example:'《延迟对照记录》：两种处理策略的图像年龄、丢失次数、跟随误差与瓶颈环节。',
    checks:[
     '两种策略使用相同视频、相同条件；给出图像年龄、丢失目标次数与跟随误差。',
     '能解释哪一步限制了性能，并区分检测、跟踪、排队与控制各自的贡献。',
     '结论写明是回放或仿真条件，不外推为实车性能。'
    ],
    pitfalls:[
     '只看检测框准不准：图像年龄与排队延迟更可能让小车跟不上。',
     '两种策略用了不同视频或不同参数，对照不成立。'
    ]
   }
  ]
 },
 'arm-grasp':{
  selfCheck:[
   '7 个阶段验收记录齐全：每阶段的仿真或实物条件与结论写清，未完成照实标记。',
   '逆解、控制、视觉的对照记录能对应到具体数据：轨迹、阶跃响应、抓取试验表。',
   '失败条件写清：至少包含限位拒绝、被挡路径或碰撞、首次抓取失败环节之一。',
   '安全边界写清：真实机械臂与视觉抓取有风险；场景与仿真不等于安全认证或真机泛化保证。',
   '没有用「看过」替代「验收」；未完成的阶段照实标记。',
   '作品卡链接到用过的 #lab、#drive、#trace、#stm32 等内容，别人能复现。'
  ],
  template:[
   '# 作品卡：机械臂 · 视觉抓取',
   '',
   '## 一句话',
   '〔面向什么任务或场景完成抓取；目前做到仿真、回放还是实物〕',
   '',
   '## 我实际完成的部分（对应 7 个阶段）',
   '1. 二维机械臂与运动学：〔10 点自测 + 连续轨迹 + 限位拒绝 + 关节角曲线〕',
   '2. 单关节闭环控制：〔两组阶跃响应 + 超调、稳定时间、末段误差〕',
   '3. 上下位机与通信：〔接口约定 + 重复/乱序/损坏/断连注入日志〕',
   '4. 六轴机械臂仿真：〔三个目标 + 一次被挡路径；规划与执行分开记〕',
   '5. 视觉定位与自主抓取：〔5 个位置 × 4 次；首次与重试成功率 + 失败环节〕',
   '6. 语言指令与技能调用：〔12 条指令 × 四类响应；模型选错与执行失败次数〕',
   '7. 从示范学习与部署：〔数据对齐回放 + 按回合/位置划分 + 20 次对照〕',
   '',
   '## 关键对照与证据',
   '- 逆解/控制/视觉对照：〔数据或图表位置；哪些是仿真，哪些是实物〕',
   '- 失败条件：〔目标无逆解 / 沿途碰撞 / 控制器未跟上 / 首次抓取失败环节〕',
   '- 证据等级：〔E0 学习自测 / E1 可执行契约 / E2 仿真与回放 / E3 受控实测〕',
   '',
   '## 安全与边界',
   '- 真实机械臂与视觉抓取有安全风险；本站场景与仿真不等于安全认证或真机泛化保证。',
   '- 未完成与未验证项：〔照实列出，不用「看过」替代「验收」〕',
   '- 若涉及实物：〔急停、限位、工作空间与防护等条件按实际填写〕',
   '',
   '## 下一步',
   '- 〔最值得做的一两件事，以及为什么〕',
   '',
   '--- 填写示例（节选） ---',
   '- 失败条件：〔现象〕首次抓取失败 → 〔环节〕定位偏差、夹取未夹稳或抬升后滑落 → 〔数据〕失败次数与复测结果 → 〔结论〕优先修复哪一类'
  ],
  stages:[
   {
    steps:[
     '先用 #lab 的双连杆逆解实验完成 10 点自测，再用 NumPy 与 Matplotlib 画连杆、目标与可达圆环。',
     '沿直线采样多个目标，比较「固定分支」与「选最近关节解」；再加入关节限位，找一个几何可达但实际受限的点。',
     '按 #map 中「机械臂 · 二维机械臂与运动学」的任务与验收自评，保存原始测试、连续轨迹与关节角曲线；角度跳变先检查角度表示。'
    ],
    example:'《运动学记录》：10 点自测结果、连续轨迹图、限位拒绝示例与关节角随时间曲线。',
    checks:[
     '原始测试保留且通过；连续轨迹、限位拒绝与关节角曲线都拿得出来。',
     '几何可达但受限的点有明确说明；±180° 附近的角度表示已核对。',
     '说明固定分支与最近解各自的取舍；场景验收标注自评。'
    ],
    pitfalls:[
     '把「逆解算得出」当「机械臂能做到」：还要检查关节限位与轨迹连续性。',
     '角度在 ±180° 附近跳变就以为机械臂反转：先核对角度表示与展开。'
    ]
   },
   {
    steps:[
     '在仿真里给关节 0° 到 30° 的阶跃目标，固定采样周期与负载；先用比例反馈，再按观察到的误差加入积分或微分。',
     '用 #guide/pulse 与 #guide/loopback 对照 PWM 与回测；有硬件时用带编码器的单关节重复采集，没有硬件则只用仿真并注明。',
     '把目标、实测角、控制输出与采样时刻写入同一张表；标出最大超调、进入并保持 ±1° 的时间、最后 1 秒的平均绝对误差。'
    ],
    example:'《阶跃响应对照》：两组响应的同图曲线 + 目标/实测/输出/时刻表 + 指标计算。',
    checks:[
     '固定了采样周期与负载，只改控制参数；两组响应画在同一张图上。',
     '给出最大超出、进入并保持 ±1° 的时间、最后 1 秒平均绝对误差；未稳定就照实写。',
     '解释「改一个参数得到了什么、牺牲了什么」；仿真或硬件条件写清。'
    ],
    pitfalls:[
     '不稳定却挑一段好看的曲线：未稳定就写「观察期内未稳定」。',
     '只报超调不看稳定时间与稳态误差：不同指标会给出相反的「更好」。'
    ]
   },
   {
    steps:[
     '先写接口约定：命令带节点号、递增序号、生成时刻、有效期、目标角与校验；反馈带对应序号、实测角与故障码；约定字节序、弧度与时间单位。',
     '用两个进程或两块板实现收发；参考 #stm32/idle 与 #stm32/packet 处理串口帧，用 #guide/mail 处理覆盖队列与超时。',
     '在仿真里注入重复、乱序、损坏与断连，记录哪条命令被拒绝、何时超时、如何重新建立会话；跨设备时间戳先对时再比较。'
    ],
    example:'《通信协议与故障注入记录》：接口约定、四类异常日志、超时与重连说明。',
    checks:[
     '接口约定覆盖序号、时间、有效期、校验、单位与重连语义。',
     '重复、乱序、损坏、断连四类注入都有日志：拒绝原因、超时时刻、恢复过程。',
     '时间戳先对时；未对时时用接收端单调时钟监测断连，往返耗时单独报告。'
    ],
    pitfalls:[
     '只测正常收发的快乐路径：异常注入才检验协议是否可靠。',
     '跨设备时间戳直接相减：没对时就下结论，会把时钟偏差当成延迟。'
    ]
   },
   {
    steps:[
     '先用现成模型在 RViz 核对基座、末端与相机坐标轴；再在 MoveIt 2 里加入桌面与障碍物。',
     '规划接近、下降、抬升、移送与放置；接入仿真控制器后，用 rosbag2 录制目标、关节状态与坐标变换。',
     '设置三个不同目标与一条故意被挡的路径，保存成功轨迹与一次失败回放；结合 #unit/10-6、#unit/11-6 与 #map 的任务验收对照结果。'
    ],
    example:'《MoveIt 仿真记录》：三个目标 + 一次被挡路径的规划/执行结果、rosbag2 回放与失败分类。',
    checks:[
     '三个不同目标与一条被挡路径都做了；成功轨迹与失败回放保存并注明。',
     '能区分「目标无逆解 / 沿途碰撞 / 控制器未跟上」三类失败。',
     '规划演示与执行效果分开写；只做规划时记为「规划可行」，不写成执行成功。'
    ],
    pitfalls:[
     '把规划动画当成执行成功：规划可行与控制器执行是两回事。',
     '不录 rosbag2 或坐标数据，失败后说不清是目标、碰撞还是控制器问题。'
    ]
   },
   {
    steps:[
     '固定相机、光照与积木高度，用 OpenCV 找红色区域中心；用已知高度平面上的对应点建立映射，并留出独立检查点。',
     '把观测 → 定位 → 接近 → 夹取 → 抬升复查 → 放置串成状态机；先用 #trace 与 #unit/10-5 的隔离实验检查固定偏差与延迟。',
     '在仿真里选 5 个位置各试 4 次，记录首次成功、重试成功与每次首次失败的环节；优先修出现最多的一类后复测。'
    ],
    example:'《抓取试验表》：5 个位置 × 4 次、首次与重试成功率、失败环节分类及复测结果。',
    checks:[
     '映射有独立检查点；5 个位置各 4 次，每次记录首次/重试成功与失败环节。',
     '首次抓取按任务定义判定（离开桌面保持 2 秒、释放到托盘内）；未达成就如实记失败。',
     '仿真与实物成绩分开；未验证项（真实安全、泛化）写明。'
    ],
    pitfalls:[
     '用「试几次总能成功」代替首次成功率：重试数据另记，不能混在一起。',
     '只修自己觉得最可能的环节：先用失败分类找出出现最多的一类再改。'
    ]
   },
   {
    steps:[
     '把「找物体、抓取、放置、复查」做成带参数与返回状态的技能；先用规则解析，再尝试让视觉语言模型选择目标与技能。',
     '执行前由程序核对目标唯一、位姿有效、规划通过；按 #unit/8-9 对时、#unit/14-9 用反例验证整条链路、#unit/12-7 理解 VLA 输出。',
     '准备 12 条指令（目标明确、同色歧义、目标缺失、目标不可达各 3 条），检查正常执行、请求澄清、报告缺失、拒绝不可达是否符合预期。'
    ],
    example:'《指令测试表》：12 条指令 × 预期/实际响应、模型选错技能与执行失败次数统计。',
    checks:[
     '四类各 3 条共 12 条指令都有预期与实际结果；歧义时请求澄清而非猜测。',
     '目标缺失、不可达时由程序拒绝并给出原因；执行前校验生效。',
     '记录模型选错技能与技能执行失败次数；未完成或未验证项照实写。'
    ],
    pitfalls:[
     '只准备清晰指令：同色歧义、目标缺失与不可达才检验系统边界。',
     '把模型选的技能直接执行：没有程序层核对目标唯一、位姿有效、规划通过。'
    ]
   },
   {
    steps:[
     '同步记录图像、关节状态与动作，先回放检查错帧；确认对齐后，用 PyTorch 与 LeRobot 训练 ACT，让策略一次预测一段动作。',
     '按完整示范回合与物体位置划分训练、验证、测试集，避免相邻帧泄漏；留出新位置，和项目 5 的规则方案在相同条件下比较。',
     '用 #unit/13-5 估算算力、#unit/14-8 把假设变成回归测试；两种方法各做相同的 20 次测试，报告成功次数、完成时间中位数与失败类型。'
    ],
    example:'《学习方法对照》：数据对齐回放、按回合/位置划分的数据集，以及 20 次测试的成功率、时间中位数与失败类型。',
    checks:[
     '数据划分按完整回合与物体位置，没有让相邻帧跨训练/测试泄漏；先回放确认无错帧。',
     '规则方案与学习方法在相同新位置、相同次数（各 20 次）下测试并对比。',
     '区分训练损失与实际任务表现；小样本结论只用于决定下一轮实验，安全边界照实写。'
    ],
    pitfalls:[
     '把训练损失下降当作任务变好：实际任务表现要用独立测试回合衡量。',
     '随机切帧导致相邻帧泄漏：训练集「见过」测试帧，成功率虚高。'
    ]
   }
  ]
 }
};

function archCapEsc(v){
 return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]||c});
}
function archCapIcon(name){
 const p=archCapIcons[name]||'';
 if(!p)return '';
 return '<svg class="archCap-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+p+'</svg>';
}
function archCapHref(href){
 const h=String(href==null?'':href);
 if(/^(#|https?:\/\/)/i.test(h))return archCapEsc(h);
 return '#capstones';
}
function archCapTarget(href){return /^https?:\/\//i.test(String(href||''))?' target="_blank" rel="noopener noreferrer"':''}
function archCapPad(n){return String(n).padStart(2,'0')}
function archCapTone(id){return {'light-board':'hardware','rover-parking':'rover','arm-grasp':'arm'}[id]||'hardware'}
function archCapIconName(cap){return cap&&cap.id==='rover-parking'?'rover':cap&&cap.id==='arm-grasp'?'arm':'pcb'}
function archCapKind(cap){
 if(cap&&cap.track==='rover')return '移动机器人 · 场景主线';
 if(cap&&cap.track==='arm')return '机械臂 · 场景主线';
 return '硬件 · 全栈交付';
}
function archCapScene(cap){
 if(!cap||!cap.track)return '';
 try{if(typeof tracks!=='undefined'&&tracks&&tracks[cap.track]&&tracks[cap.track].title)return tracks[cap.track].title}catch(e){}
 if(cap.track==='arm')return '机械臂';
 if(cap.track==='rover')return '移动机器人';
 return '';
}
function archCapBar(pct,label,extra){
 const p=Math.max(0,Math.min(100,Math.round(Number(pct)||0)));
 return '<div class="archCap-bar'+(extra?' '+extra:'')+'" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+p+'" aria-label="'+archCapEsc(label||'完成进度')+'"><i style="width:'+p+'%"></i></div>';
}
function archCapTags(tags){
 const list=(tags||[]).filter(Boolean);
 if(!list.length)return '';
 return '<div class="archCap-tags">'+list.map(t=>'<span class="archCap-tag">'+archCapEsc(t)+'</span>').join('')+'</div>';
}
function archCapNext(cap){
 const items=(cap.steps||[]).reduce((all,s)=>all.concat(s.items||[]),[]);
 const next=items.find(it=>!it.done);
 if(next)return {href:next.href||'#capstones',label:(cap.progress&&cap.progress.done)?'继续下一步':'从第一项开始',item:next};
 return {href:'#portfolio',label:'去学习档案整理作品',item:null};
}
function archCapStageState(stage,isCurrent){
 const p=stage.progress||{done:0,total:0,pct:0};
 if(p.total>0&&p.done>=p.total)return {key:'done',label:'已完成'};
 if(p.done>0)return {key:'doing',label:'进行中'};
 if(isCurrent)return {key:'current',label:'从这里开始'};
 return {key:'todo',label:'待开始'};
}

function archCapItem(it){
 const done=!!it.done;
 return '<li><a class="archCap-item'+(done?' is-done':'')+'" href="'+archCapHref(it.href)+'"'+archCapTarget(it.href)+' title="'+archCapEsc(it.label||it.href)+(done?' · 已完成':'')+'">'
  +'<span class="archCap-check" aria-hidden="true">'+(done?archCapIcon('check'):'')+'</span>'
  +'<span class="archCap-itemMain"><span class="archCap-itemLabel">'+archCapEsc(it.label||it.href)+'</span><span class="archCap-itemTag">'+archCapEsc(it.tag||'内容')+'</span></span>'
  +'<span class="archCap-itemArrow" aria-hidden="true">'+archCapIcon('arrow')+'</span>'
  +(done?'<span class="archCap-sr">已完成</span>':'')
  +'</a></li>';
}
function archCapExtra(it){
 return '<a class="archCap-extra" href="'+archCapHref(it.href)+'"'+archCapTarget(it.href)+'>'
  +'<span class="archCap-extraTag">'+archCapEsc(it.tag||'延伸')+'</span><span>'+archCapEsc(it.label||it.href)+'</span>'+archCapIcon('chev')+'</a>';
}
function archCapMapCta(cap){
 const scene=archCapScene(cap);
 return '<div class="archCap-mapCta"><div class="archCap-mapCtaMain"><span class="archCap-mapCtaKicker">'+archCapIcon('map')+'场景验收</span><p>在场景页选择对应场景'+(scene?'「'+archCapEsc(scene)+'」':'')+'，完成本阶段并记录条件、读数与结论。</p></div><a class="archCap-btn archCap-btn--primary" href="#map">去应用场景验收'+archCapIcon('arrow')+'</a></div>';
}

function archCapGuideHtml(capId,i,isCurrent){
 const g=archCapGuides[capId];
 const s=g&&g.stages?g.stages[i]:null;
 if(!s)return '';
 const list=function(arr){return (arr||[]).map(function(x){return '<li>'+archCapEsc(x)+'</li>'}).join('')};
 return '<details class="archCap-guide"'+(isCurrent?' open':'')+'>'
  +'<summary class="archCap-guideSummary"><span class="archCap-guideLabel">'+archCapIcon('compass')+'<span>实施指南</span></span><span class="archCap-guidePreview">步骤 · 交付物清单 · 常见坑</span><span class="archCap-guideChev" aria-hidden="true">'+archCapIcon('chev')+'</span></summary>'
  +'<div class="archCap-guideBody"><div class="archCap-guideGrid">'
  +'<section class="archCap-guideCol archCap-guideCol--steps"><h4>实施步骤</h4><ol class="archCap-guideList archCap-guideList--num">'+list(s.steps)+'</ol></section>'
  +'<section class="archCap-guideCol archCap-guideCol--checks"><h4>交付物检查清单</h4>'+(s.example?'<p class="archCap-checkExample"><span>示例</span>'+archCapEsc(s.example)+'</p>':'')+'<ul class="archCap-guideList archCap-guideList--check">'+list(s.checks)+'</ul></section>'
  +'<section class="archCap-guideCol archCap-guideCol--pitfalls"><h4>常见坑</h4><ul class="archCap-guideList archCap-guideList--warn">'+list(s.pitfalls)+'</ul></section>'
  +'</div></div></details>';
}

function archCapKit(cap){
 const g=cap?archCapGuides[cap.id]:null;
 if(!g||!g.selfCheck||!g.template)return '';
 const checks=g.selfCheck.map(function(x){return '<li><span class="archCap-kitCheck" aria-hidden="true">'+archCapIcon('check')+'</span><span>'+archCapEsc(x)+'</span></li>'}).join('');
 const code=archCapEsc(g.template.join('\n'));
 return '<section class="archCap-kit" aria-labelledby="archCapKitTitle">'
  +'<div class="archCap-kitHead"><span class="archCap-kitIcon" aria-hidden="true">'+archCapIcon('archive')+'</span><div><p class="archCap-kicker">收尾 · 作品卡</p><h2 id="archCapKitTitle">把证据收成一张能展示的作品卡</h2><p class="archCap-kitLead">作品卡不是证书，而是让别人看懂「你做了什么、证据在哪、边界是什么」的一页记录。先逐项自检，再套用下面的模板；自检不记录到学习档案。</p></div></div>'
  +'<div class="archCap-kitGrid">'
  +'<div class="archCap-selfCheck"><h3>作品卡自检 <span>逐项对照，不保存</span></h3><ul class="archCap-selfCheckList">'+checks+'</ul></div>'
  +'<details class="archCap-template"><summary><span class="archCap-templateTitle">'+archCapIcon('book')+'<span>示例作品卡模板</span></span><span class="archCap-templateHint">Markdown · 复制后按自己的证据填写</span><span class="archCap-templateChev" aria-hidden="true">'+archCapIcon('chev')+'</span></summary><div class="archCap-templateBody"><p class="archCap-templateNote">把〔〕替换成你的实际文件、条件与读数；没做的项保留并写「未验证」，不要删掉。</p><pre class="archCap-templateCode">'+code+'</pre></div></details>'
  +'</div></section>';
}

function archCapStage(cap,stage,i,total,isCurrent){
 const p=stage.progress||{done:0,total:0,pct:0};
 const st=archCapStageState(stage,isCurrent);
 const items=stage.items||[],extras=stage.extras||[];
 const isTrack=!!cap.track;
 const cls='archCap-stage archCap-stage--'+st.key+(st.key==='done'?' is-done':'')+((st.key==='current'||st.key==='doing')?' is-current':'');
 const itemsHtml=items.length?'<div class="archCap-stageBlock"><span class="archCap-blockLabel">'+(isTrack?'场景验收':'对应课程与资源')+'</span><ul class="archCap-items">'+items.map(archCapItem).join('')+'</ul></div>':'';
 const extrasHtml=extras.length?'<div class="archCap-extras"><span class="archCap-extrasLabel">延伸资源</span><div class="archCap-extraLinks">'+extras.map(archCapExtra).join('')+'</div></div>':'';
 const mapCta=isTrack?archCapMapCta(cap):'';
 const deliverable=stage.deliverable?'<div class="archCap-deliverable"><span class="archCap-deliverableIcon" aria-hidden="true">'+archCapIcon('flag')+'</span><div><span class="archCap-deliverableLabel">阶段交付物</span><p>'+archCapEsc(stage.deliverable)+'</p></div></div>':'';
 const guide=archCapGuideHtml(cap.id,i,isCurrent);
 return '<article class="'+cls+'" data-arch-cap-stage data-done="'+(st.key==='done'?'1':'0')+'">'
  +'<div class="archCap-stageRail" aria-hidden="true"><span class="archCap-stageNum">'+(st.key==='done'?archCapIcon('check'):archCapPad(i+1))+'</span></div>'
  +'<details class="archCap-stageFold"'+(isCurrent?' open':'')+'>'
  +'<summary class="archCap-stageSummary">'
  +'<div class="archCap-stageHead"><div class="archCap-stageHeading"><p class="archCap-stageKicker">阶段 '+archCapPad(i+1)+' / '+archCapPad(total)+'</p><h3>'+archCapEsc(stage.title)+'</h3></div><span class="archCap-stageStatus archCap-stageStatus--'+st.key+'">'+st.label+'</span></div>'
  +'<div class="archCap-stageProgress">'+archCapBar(p.pct,'阶段 '+(i+1)+' 完成进度')+'<span class="archCap-stageCount">'+p.done+' / '+p.total+' 项已完成</span></div>'
  +'<div class="archCap-stageBrief">'+archCapEsc(stage.brief)+'</div>'
  +'<span class="archCap-stageMore"><span class="archCap-stageMoreOpen">收起阶段内容</span><span class="archCap-stageMoreClosed">展开阶段内容 · 验收、资源与交付物</span>'+archCapIcon('chev')+'</span>'
  +'</summary>'
  +'<div class="archCap-stageBody">'+guide+itemsHtml+extrasHtml+mapCta+deliverable+'</div>'
  +'</details></article>';
}

function archCapBoundary(cap){
 const rules=[
  ['自评记录','场景和清单里的“已完成”是你自己的学习记录，不是平台认证。'],
  ['仿真≠实测','网页模型、回放与外站仿真的结果，不能写成实物实测通过。'],
  ['安全边界','真实机械臂和硬件有风险；场景与仿真不等于安全认证或真机泛化保证。']
 ];
 const levels=['E0','E1','E2','E3'].map(id=>archEvidence(id)).filter(Boolean);
 const list=cap&&cap.boundaries&&cap.boundaries.length?'<ul class="archCap-boundaryList">'+cap.boundaries.map(b=>'<li>'+archCapIcon('warn')+'<span>'+archCapEsc(b)+'</span></li>').join('')+'</ul>':'';
 const legend=levels.length?'<details class="archCap-legend"><summary>证据等级 E0–E3 怎么看</summary><ul class="archCap-legendList">'+levels.map(e=>'<li><span class="archCap-evId">'+archCapEsc(e.id)+'</span><div><b>'+archCapEsc(e.name)+'</b><span>'+archCapEsc(e.short)+'</span><p>'+archCapEsc(e.desc)+'</p></div></li>').join('')+'</ul></details>':'';
 return '<section class="archCap-boundary'+(cap?'':' archCap-boundary--list')+'" aria-labelledby="archCapBoundaryTitle">'
  +'<div class="archCap-boundaryHead"><span class="archCap-boundaryIcon" aria-hidden="true">'+archCapIcon('shield')+'</span><div><p class="archCap-kicker">证据边界</p><h2 id="archCapBoundaryTitle">'+(cap?'交付前，先看清这些边界':'作品进度与证据，怎么理解')+'</h2></div></div>'
  +'<div class="archCap-rules">'+rules.map(function(r){return '<div class="archCap-rule"><b>'+r[0]+'</b><p>'+r[1]+'</p></div>'}).join('')+'</div>'
  +list+legend
  +'</section>';
}

function archCapQuick(links){
 return '<nav class="archCap-quick" aria-label="作品中心快捷入口">'+links.map(function(l){return '<a href="'+l[0]+'">'+archCapIcon(l[1])+'<span>'+l[2]+'</span></a>'}).join('')+'</nav>';
}
function archCapFootNav(withList){
 const links=[];
 if(withList)links.push(['#capstones','back','全部 Capstone']);
 links.push(['#plan','target','目标路线'],['#labs','flask','实践中心'],['#road','route','学习路线'],['#portfolio','archive','学习档案']);
 return '<nav class="archCap-footNav" aria-label="作品相关入口">'+links.map(function(l){return '<a href="'+l[0]+'">'+archCapIcon(l[1])+'<span>'+l[2]+'</span></a>'}).join('')+'</nav>';
}

function archCapCard(cap,i){
 const p=cap.progress||{done:0,total:0,pct:0};
 const steps=cap.steps||[],deliverables=cap.deliverables||[];
 const tone=archCapTone(cap.id);
 const allDone=p.total>0&&p.done>=p.total;
 const doneStages=steps.filter(s=>s.progress.total>0&&s.progress.done>=s.progress.total).length;
 const goal=typeof archGoal==='function'?archGoal(cap.goal):null;
 const goalTitle=goal&&goal.title?goal.title:cap.goal;
 return '<article class="archCap-card archCap-tone--'+tone+(allDone?' is-done':'')+'">'
  +'<div class="archCap-cardTop"><span class="archCap-cardIndex">'+archCapPad(i+1)+'</span><span class="archCap-cardKind">'+archCapKind(cap)+'</span><span class="archCap-cardIcon" aria-hidden="true">'+archCapIcon(archCapIconName(cap))+'</span></div>'
  +'<h3 class="archCap-cardTitle"><a href="#capstones/'+archCapEsc(cap.id)+'">'+archCapEsc(cap.title)+'</a></h3>'
  +'<p class="archCap-cardShort">'+archCapEsc(cap.short)+'</p>'
  +'<dl class="archCap-cardFacts"><div><dt>适合</dt><dd>'+archCapEsc(cap.audience)+'</dd></div><div><dt>产出</dt><dd>'+archCapEsc(cap.outcome)+'</dd></div></dl>'
  +archCapTags(cap.tags)
  +'<div class="archCap-cardProgress">'
  +'<div class="archCap-cardProgressHead"><span>作品进度</span><span>'+p.done+' / '+p.total+' 项</span></div>'
  +archCapBar(p.pct,'作品「'+cap.title+'」完成进度')
  +'<div class="archCap-cardMeta"><span>'+doneStages+' / '+steps.length+' 阶段已完成</span><span>'+deliverables.length+' 项交付物</span><span class="archCap-cardHours">'+archCapIcon('clock')+archCapEsc(cap.hours)+'</span></div>'
  +'</div>'
  +'<div class="archCap-cardActions"><a class="archCap-btn archCap-btn--primary" href="#capstones/'+archCapEsc(cap.id)+'">查看作品主线'+archCapIcon('arrow')+'</a><a class="archCap-cardRoute" href="#plan/'+archCapEsc(cap.goal)+'">关联路线：'+archCapEsc(goalTitle)+archCapIcon('chev')+'</a></div>'
  +'</article>';
}

function archCapIndex(){
 archCapFilter='all';
 const caps=archAllCapstoneViews();
 const totalStages=caps.reduce((n,c)=>n+(c.steps?c.steps.length:0),0);
 const totalDeliverables=caps.reduce((n,c)=>n+((c.deliverables||[]).length),0);
 return '<section class="archCap-page archCap-index" id="archCapPage">'
  +'<header class="archCap-hero">'
  +'<div class="archCap-heroTop"><p class="archCap-kicker">CAPSTONE · 作品主线</p>'+archCapQuick([['#resources','map','主课清单'],['#plan','target','按目标选路线'],['#labs','flask','实践中心'],['#road','route','按起点看路线图'],['#portfolio','archive','学习档案']])+'</div>'
  +'<div class="archCap-heroGrid">'
  +'<div class="archCap-heroMain">'
  +'<h1>全栈作品中心 <span class="archCap-h1en">Capstone</span></h1>'
  +'<p class="archCap-heroLead">用现有课程和实验完成一个可展示的作品，不新增课程内容。</p>'
  +'<p class="archCap-heroSub">作品中心不是另一套项目：场景与排错负责动手验收，这里只把已有记录收成可展示的交付物与作品卡。三条作品主线把分散的课程、实验、排错和场景验收串成一条线：每个阶段都有要交的东西，做完能收成一份可以拿出手的作品卡。</p>'
  +'<div class="archCap-heroActions"><a class="archCap-btn archCap-btn--primary" href="#plan">先选一条目标路线'+archCapIcon('arrow')+'</a><a class="archCap-btn" href="#labs">去实践中心找实验</a></div>'
  +'</div>'
  +'<aside class="archCap-heroAside" aria-label="作品中心概览">'
  +'<div class="archCap-heroStat"><b>'+caps.length+'</b><span>条作品主线</span></div>'
  +'<div class="archCap-heroStat"><b>'+totalStages+'</b><span>个阶段</span></div>'
  +'<div class="archCap-heroStat"><b>'+totalDeliverables+'</b><span>项交付物</span></div>'
  +'<p class="archCap-heroAsideNote">全部引用站内已有课程、实验与排错，不复制、不新增课程内容；进度只读取你已有的学习记录。</p>'
  +'</aside>'
  +'</div>'
  +'</header>'
  +'<p class="archCap-order"><b>建议从哪开始：</b>没有项目经验，先做《灯键板全栈交付》；想练系统集成，做《移动机器人 · 视觉停车》；想做视觉与机械臂，做《机械臂 · 视觉抓取》。已有项目经历可以直接选后两条。</p>'
  +'<section class="archCap-mini" aria-labelledby="archCapMiniTitle"><div class="archCap-miniHead"><div><p class="archCap-kicker">作品之前 · 先做小步</p><h2 id="archCapMiniTitle">5 个 30 分钟小作品</h2></div><p class="archCap-miniNote">第一次做作品，不必直接上大工程：这 5 个小练习都复用现有课程、实操和工具，不新增进度；做完再选一条 Capstone 主线。</p></div><div class="archCap-miniGrid">'+[
   ['呼吸灯','让 LED 渐亮渐暗：先算频率与占空比，再改一个参数看亮度变化。',[['#electronics/pwm','电子实操 · PWM'],['#stm32/pwm','STM32 · PWM'],['#toolbox','工具箱 · PWM']]],
   ['按键消抖','按一次只翻转一次：比较不消抖、软件延时和定时器采样。',[['#electronics/key','电子实操 · 按键'],['#analog/d5','数模电 · 触发器'],['#stm32/exti','STM32 · 外部中断']]],
   ['串口回声','发什么回什么：先定波特率、帧格式与校验，再看一次抓包。',[['#electronics/uart','电子实操 · UART'],['#stm32/uart','STM32 · 串口'],['#analog/d9','数模电 · 串行接口']]],
   ['轮速读数','手转轮子一圈，算清编码器计数与 RPM 的关系，再对照仿真。',[['#stm32/encoder','STM32 · 编码器'],['#electronics/speed','电子实操 · 轮速'],['#toolbox','工具箱 · 轮速']]],
   ['视觉停车入门','先预测延迟对停车的影响，再只改一个参数，观察小车能否停准。',[['#bench','闭环仿真'],['#unit/1-5','主课程 · 让小车停在目标前'],['#map','应用场景 · 移动机器人']]]
  ].map(([t,d,ls])=>'<article class="archCap-miniCard"><h3>'+archCapEsc(t)+'</h3><p>'+archCapEsc(d)+'</p><div class="archCap-miniLinks">'+ls.map(l=>'<a href="'+l[0]+'">'+archCapEsc(l[1])+' →</a>').join('')+'</div></article>').join('')+'</div><p class="archCap-miniFoot">每个小作品留一句预测、一次结果和一条边界就够了；它们不是额外项目，而是通往三条作品主线的热身。</p></section>'
  +'<section class="archCap-section" aria-labelledby="archCapListTitle">'
  +'<div class="archCap-sectionHead"><div><p class="archCap-kicker">三条主线</p><h2 id="archCapListTitle">挑一个作品，从第一项开始</h2></div><p class="archCap-sectionNote">没有实物也能完成能完成的部分；场景验收是自评记录，仿真与回放不能写成实测。</p></div>'
  +'<div class="archCap-grid">'+caps.map(archCapCard).join('')+'</div>'
  +'</section>'
  +archCapBoundary(null)
  +'<div class="archCap-foot">'+archCapFootNav(false)+'</div>'
  +'</section>';
}

function archCapDetail(raw){
 archCapFilter='all';
 const cap=archCapstoneView(raw);
 const all=archCapstones||[];
 const idx=all.findIndex(c=>c.id===cap.id);
 const total=all.length||1;
 const tone=archCapTone(cap.id);
 const p=cap.progress||{done:0,total:0,pct:0};
 const steps=cap.steps||[];
 const deliverables=cap.deliverables||[];
 const doneStages=steps.filter(s=>s.progress.total>0&&s.progress.done>=s.progress.total).length;
 const allDone=p.total>0&&p.done>=p.total;
 const currentIndex=steps.findIndex(s=>s.progress.done<s.progress.total);
 const next=archCapNext(cap);
 const goal=typeof archGoal==='function'?archGoal(cap.goal):null;
 const goalTitle=goal&&goal.title?goal.title:cap.goal;
 const goalId=archCapEsc(cap.goal);
 const originLinks=cap.track==='rover'?[['#map','应用场景 · 移动机器人'],['#studio','五级排错']]:cap.track==='arm'?[['#map','应用场景 · 机械臂'],['#studio','五级排错']]:[['#make','制作实操'],['#studio','五级排错']];
 const stageHtml=steps.map(function(s,i){return archCapStage(cap,s,i,steps.length,i===currentIndex)}).join('');
 const delivHtml=deliverables.map(function(d,i){return '<li><span class="archCap-delivNum">'+archCapPad(i+1)+'</span><span>'+archCapEsc(d)+'</span></li>'}).join('');
 return '<section class="archCap-page archCap-detail archCap-tone--'+tone+'" id="archCapPage">'
  +'<header class="archCap-hero archCap-detailHero">'
  +'<div class="archCap-heroTop"><a class="archCap-back" href="#capstones">'+archCapIcon('back')+'<span>全部 Capstone</span></a>'+archCapQuick([['#plan/'+goalId,'target','关联目标路线'],['#portfolio','archive','学习档案'],['#labs','flask','实践中心'],['#resources','map','主课清单']])+'</div>'
  +'<div class="archCap-heroGrid">'
  +'<div class="archCap-heroMain">'
  +'<p class="archCap-kicker">CAPSTONE · 作品 '+archCapPad(idx+1)+' / '+archCapPad(total)+'</p>'
  +'<h1>'+archCapEsc(cap.title)+'</h1>'
  +'<p class="archCap-heroShort">'+archCapEsc(cap.short)+'</p>'
  +archCapTags(cap.tags)
  +'<div class="archCap-facts">'
  +'<div class="archCap-fact"><span class="archCap-factLabel">'+archCapIcon('users')+'适合这样的你</span><p>'+archCapEsc(cap.audience)+'</p></div>'
  +'<div class="archCap-fact"><span class="archCap-factLabel">'+archCapIcon('flag')+'做完能留下</span><p>'+archCapEsc(cap.outcome)+'</p></div>'
  +'</div>'
  +'<p class="archCap-hours">'+archCapIcon('clock')+'<span>'+archCapEsc(cap.hours)+'</span></p>'
  +'</div>'
  +'<aside class="archCap-summary'+(allDone?' is-done':'')+'" aria-label="作品总进度">'
  +'<div class="archCap-summaryHead"><span>作品总进度</span><span>'+doneStages+' / '+steps.length+' 阶段已完成</span></div>'
  +'<div class="archCap-summaryPct"><b>'+p.pct+'</b><span>%</span></div>'
  +'<p class="archCap-summaryMeta">'+p.done+' / '+p.total+' 项内容已完成 · '+deliverables.length+' 项交付物</p>'
  +archCapBar(p.pct,'作品「'+cap.title+'」完成进度')
  +'<a class="archCap-btn archCap-btn--primary archCap-btn--wide" href="'+archCapHref(next.href)+'">'+archCapEsc(next.label)+archCapIcon('arrow')+'</a>'
  +'<a class="archCap-summaryRoute" href="#plan/'+goalId+'"><span>关联目标路线</span><b>'+archCapEsc(goalTitle)+'</b>'+archCapIcon('chev')+'</a>'
  +'</aside>'
  +'</div>'
  +'</header>'
  +archAnalogReviewStrip('capstones/'+cap.id)
  +'<div class="archCap-origin" aria-label="作品来源"><span class="archCap-originLabel">'+archCapIcon('flag')+'<span>作品从哪来</span></span><a href="#plan/'+goalId+'">目标路线 · '+archCapEsc(goalTitle)+'</a>'+originLinks.map(function(l){return '<a href="'+l[0]+'">'+archCapEsc(l[1])+'</a>'}).join('')+'<a href="#labs">实验与验收记录</a></div>'
  +'<div class="archCap-stagesHead"><div><p class="archCap-kicker">阶段检查</p><h2 id="archCapStagesTitle">'+steps.length+' 个阶段，逐个交出东西</h2></div>'
  +'<div class="archCap-filter" role="group" aria-label="筛选阶段"><button type="button" class="is-on" data-arch-cap-filter="all" aria-pressed="true" onclick="archCapStageFilter(\'all\')">全部阶段</button><button type="button" data-arch-cap-filter="todo" aria-pressed="false" onclick="archCapStageFilter(\'todo\')">只看未完成</button></div></div>'
  +'<div class="archCap-stages" id="archCapStages" aria-labelledby="archCapStagesTitle">'+stageHtml+'</div>'
  +'<p class="archCap-empty" id="archCapFilterEmpty" hidden>所有阶段都已完成。去学习档案把作品卡整理出来吧。</p>'
  +'<div class="archCap-endGrid">'
  +'<section class="archCap-deliverables" aria-labelledby="archCapDelivTitle"><p class="archCap-kicker">最终交付物</p><h2 id="archCapDelivTitle">做完之后，手里应该有这些</h2><p class="archCap-deliverablesNote">这是作品的交付清单，不会自动打勾；用你的文件、记录和复盘逐项对照。</p><ol class="archCap-delivList">'+delivHtml+'</ol></section>'
  +archCapBoundary(cap)
  +'</div>'
  +archCapKit(cap)
  +'<section class="archCap-related" aria-labelledby="archCapRelatedTitle"><div class="archCap-relatedMain"><p class="archCap-kicker">关联目标路线</p><h2 id="archCapRelatedTitle">想先把基础补上？回到完整路线。</h2><p><b>'+archCapEsc(goalTitle)+'</b>'+(goal&&goal.short?' · '+archCapEsc(goal.short):'')+'</p><p class="archCap-relatedNote">'+(goal&&goal.hours?archCapEsc(goal.hours):'按自己的节奏推进，不排固定日程。')+'</p></div><div class="archCap-relatedActions"><a class="archCap-btn archCap-btn--primary" href="#plan/'+goalId+'">打开目标路线'+archCapIcon('arrow')+'</a><a class="archCap-btn" href="#portfolio">学习档案</a></div></section>'
  +'<div class="archCap-foot">'+archCapFootNav(true)+'</div>'
  +'</section>';
}

function archCapstonePage(param){
 const raw=String(param==null?'':param).replace(/^\/+|\/+$/g,'');
 const id=raw?archCapstone(raw):null;
 const html=id?archCapDetail(id):archCapIndex();
 if(typeof app!=='undefined'&&app)app.innerHTML=html;
 return html;
}

// 轻量交互：只看未完成 / 全部阶段（只切换当前页 DOM 的 hidden，不写 state）。
function archCapStageFilter(mode){
 archCapFilter=mode==='todo'?'todo':'all';
 if(typeof document==='undefined'||!document.getElementById)return;
 const root=document.getElementById('archCapPage');
 if(!root||!root.querySelectorAll)return;
 let visible=0;
 root.querySelectorAll('[data-arch-cap-stage]').forEach(function(st){
  const hide=archCapFilter==='todo'&&st.getAttribute('data-done')==='1';
  st.hidden=hide;
  if(!hide)visible++;
 });
 root.querySelectorAll('[data-arch-cap-filter]').forEach(function(btn){
  const on=btn.getAttribute('data-arch-cap-filter')===archCapFilter;
  btn.setAttribute('aria-pressed',String(on));
  btn.classList.toggle('is-on',on);
 });
 const empty=document.getElementById('archCapFilterEmpty');
 if(empty)empty.hidden=visible>0;
}
