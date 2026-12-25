// #plan — 目标路线向导（只读渲染：不写 state、不调用 save()）。
// 数据全部来自 architecture.js 的 archGoals / archStates / archGoalView 等只读 helper；
// 这里只负责把“目标 + 当前条件 + 已有进度”排成可读的路线页。
let archPlanFilter='all';

const archPlanIcons={
 compass:'<circle cx="12" cy="12" r="8.5"/><path d="M15.4 8.6l-2 4.8-4.8 2 2-4.8 4.8-2z"/>',
 check:'<path d="M4.5 12.5l4.6 4.6L19.5 6.8"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 chev:'<path d="M9 5l7 7-7 7"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
 flag:'<path d="M6 21V4m0 1h11l-2.5 4L17 13H6"/>',
 users:'<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5c0-3 2.3-5 5.5-5s5.5 2 5.5 5M16 5.3a3.2 3.2 0 0 1 0 5.4M17.5 14.6c2 .6 3 2.2 3 4.9"/>',
 target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.3"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
 book:'<path d="M4 5.5h5.5A2.5 2.5 0 0 1 12 8v12a2.5 2.5 0 0 0-2.5-2.5H4zM20 5.5h-5.5A2.5 2.5 0 0 0 12 8v12a2.5 2.5 0 0 1 2.5-2.5H20z"/>',
 route:'<path d="M4 6.5h5l4 11h7M16 3.5l4 3-4 3"/>',
 archive:'<path d="M12 3l9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
 info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5m0-8h.01"/>',
 laptop:'<rect x="4" y="5" width="16" height="10.5" rx="2"/><path d="M2.5 19h19M9 19h6"/>',
 chip:'<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9.5 3.5V7M14.5 3.5V7M9.5 17v3.5M14.5 17v3.5M3.5 9.5H7M3.5 14.5H7M17 9.5h3.5M17 14.5h3.5"/><rect x="10.2" y="10.2" width="3.6" height="3.6" rx=".6"/>',
 code:'<path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.6 5l-3.2 14"/>',
 ruler:'<path d="M3.5 16.5L16.5 3.5 20.5 7.5 7.5 20.5z"/><path d="M7 13l1.8 1.8M10 10l1.8 1.8M13 7l1.8 1.8"/>',
 robot:'<rect x="4" y="8.5" width="16" height="7.5" rx="2.5"/><path d="M8 8.5V6M16 8.5V6M7 12.5h.01M12 12.5h.01M17 12.5h.01"/><circle cx="8" cy="18" r="2"/><circle cx="16" cy="18" r="2"/>',
 spark:'<path d="M11 3l1.8 4.8L17.5 9.5l-4.7 1.7L11 16l-1.8-4.8L4.5 9.5l4.7-1.7L11 3z"/><path d="M18.5 15l.8 2.1 2.2.9-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.9.8-2.1z"/>',
 pcb:'<rect x="4" y="5" width="16" height="14" rx="2.5"/><path d="M8 9h3.5l2 2H18M8 15h4l2-2M16 9v2.5"/><circle cx="8" cy="9" r="1" fill="currentColor" stroke="none"/><circle cx="8" cy="15" r="1" fill="currentColor" stroke="none"/><circle cx="18" cy="11" r="1" fill="currentColor" stroke="none"/>'
};

// 阶段指南内容：按 goal id + 阶段下标读取；只用于展示，不参与完成判定、不写入存储。
// 每条建议都指向站内已有的课程 / 实验 / 排错入口，不新增课程 ID，也不写固定日程。
const archPlanGuides={
 robot:{
  before:[
   '先确认电脑能跑 C 程序、浏览器能打开互动实验；没有开发板也能先走完阶段 1 和阶段 2 的大部分内容。',
   '把零基础预备课当作热身：先会读程序、会算电流、会用表，再碰板子和寄存器。',
   '准备一个固定的笔记位置（站内技术笔记或本地文档），每完成一项就记下条件、现象和下一步。'
  ],
  how:[
   '每阶段先扫一遍内容清单，挑一个能立刻动手的入口；遇到概念卡住，再回对应课程补，不要求从头看到尾。',
   '按「课程 → 实验/排错 → 写一条记录」的节奏走，别把看完或看懂当成完成。',
   '卡住时把问题写成一句话：期望什么、实际什么、已经排除了什么，再带着它去 #studio 或对应课程查。'
  ],
  stages:[
   {
    tips:[
     '先跑通 #start/print 的第一行 C，再按变量、单位、欧姆定律的顺序推进；每节预备课都能运行和自测。',
     '算限流电阻时把「电源电压、LED 压降、目标电流」分开写再代入，用 #start/led 与 #start/ohm 互相对照。',
     '用表前先想清楚表笔放在哪两点、串并联关系是什么，再看 #start/meter 的示范。'
    ],
    pitfalls:[
     '把「看懂了」当成会了：自测或终端输出对不上，通常说明某个变量、单位或条件还没弄清。',
     '单位前缀混用（mA 与 A、kΩ 与 Ω），算完不检查数量级。'
    ],
    practice:'挑一条支路，写下电源电压、电阻与计算结果，再用 #start/meter 或实物表测一次，对照差异。'
   },
   {
    tips:[
     '先跟 #stm32/rails 与 #stm32/bootstack 画清「电源 → 复位 → main」的路径，再碰寄存器。',
     '下载失败按 #stm32/swdebug 的分层顺序查供电、下载器、接线与配置，把排查结果写下来，别只记「重插好了」。',
     '点灯先跑通一次可重复的下载，再改 #stm32/regbits 的写法，对照标准库与寄存器两种视角。'
    ],
    pitfalls:[
     '灯不亮就先怀疑代码：先确认供电、共地、极性与限流电阻、引脚定义，再看程序。',
     '把「接上了」当成「下载成功」：下载器识别、固件烧录与程序运行是三件事。'
    ],
    practice:'把下载器连不上时逐层排查的过程，按「现象 → 怀疑 → 验证 → 结论」写成一份简短记录。'
   },
   {
    tips:[
     '输入侧从 #stm32/sensor 与 #stm32/halfdma 入手：先看一次 ADC 采样，再理解半满/全满中断的时机。',
     '输出侧按 #guide/tick → #stm32/pwm → #guide/loopback 走：先算周期与占空比，再用一根跳线回测。',
     '把「采样窗口」写成明确的数：多久采一次、读的是哪一段、什么时候刷新。'
    ],
    pitfalls:[
     '只看波形「像」就结束：没把周期、脉宽或采样时刻记下来，后面很难比较。',
     '把 PWM 占空比当成模拟电压：引脚只有高/低两种输出，注意负载与有效电平。'
    ],
    practice:'选一个输入和一个输出，各留一组读数或波形，并在旁边写清采样周期与测量点。'
   },
   {
    tips:[
     '先用 #guide/rtos 与 #guide/mail 看清「任务、队列、超时」的分工，再读 #unit/14-5 与 #unit/13-3 的延迟视角。',
     '把 #unit/9-6 的编码器增量与里程计当作「反馈从哪来」的例子，连到上一阶段的 #stm32/quad 实验。',
     '在 #guide/mail 里试一次覆盖队列与超时：观察旧速度指令为什么不该继续排队。'
    ],
    pitfalls:[
     '以为用了 RTOS 就没有延迟：采样、排队、计算和执行都可能让指令过期。',
     '把「任务能跑」当成「实时」：没有时间戳和超时判断，很难解释旧指令的影响。'
    ],
    practice:'画一条从采样到执行的时间线，标出采样时刻、排队时长、过期判定与执行结果四个点。'
   },
   {
    tips:[
     '先在 #map 的「移动机器人」场景从阶段 1 走到阶段 7：每阶段先读任务与验收，再动手做对照。',
     '卡壳先查工程排错 #studio/topic0 与 #studio/age0，它们分别对应「收不到图像」与「检测对了却不动」。',
     '把每次验收的条件、读数、失败对照写进笔记，最后用 #capstones/rover-parking 的阶段检查收尾。'
    ],
    pitfalls:[
     '把「看过或跑过 demo」当作完成验收：场景里的「我已完成验收」是自评，需要可复盘的记录支撑。',
     '只留成功结果不留失败对照，复盘时说不清哪里限制了表现。'
    ],
    practice:'至少做一次可复现的失败对照（同条件只改一个变量），把两次结果并排写入作品卡。'
   }
  ]
 },
 firmware:{
  before:[
   '会一点 C 或做过 Arduino 会更顺；如果指针、位运算或启动流程生疏，先补阶段 1 的 #start/bits、#start/address 与 #start/config。',
   '有 F103 板可以直接按课烧录验证；没有板时先用 #guide 的网页实验、回放和主机侧实验理解时序，等有板再复现。',
   '准备一份自己的「引脚 / 时钟 / 外设配置」速查笔记，每次实验都记下配置与测量点。'
  ],
  how:[
   '外设不要只背配置步骤：每学一个外设，都写清「输入是什么、输出是什么、怎么测」。',
   '把 #stm32 对应小节与 #guide 的交互实验配对：先在网页预测，再到板子上验证。',
   '每阶段至少留一份可复查的记录（配置、读数、波形或日志），最后阶段再整理成交付。'
  ],
  stages:[
   {
    tips:[
     '先把 #start/bits 与 #start/address 过一遍：位操作与指针是后面读寄存器、处理缓冲区的基础。',
     '沿 #stm32/bootstack 与 #stm32/regbits 走一遍「复位 → main → 点灯」，再用 #stm32/swdebug 建立自己的下载排错顺序。',
     '用 #start/config 认识「配引脚 → 生成代码 → 看变量」的链路，但别只停留在点按钮。'
    ],
    pitfalls:[
     '把寄存器当魔法数字背：不理解位掩码和地址，换一个引脚或外设就不会改。',
     '跳过下载链路检查直接写业务代码：连不上时无法判断问题在工具、接线还是芯片。'
    ],
    practice:'用一段话或一张图写出「复位 → 启动文件 → main → 点灯」每一步发生了什么，并标出你能验证的证据。'
   },
   {
    tips:[
     '按「时钟 → 定时器 → PWM → 输入捕获」的顺序学：先用 #stm32/pll 与 #guide/tick 搞清计数单位，再做 #stm32/pwm 与 #guide/loopback。',
     '每组波形都同时记录「配置、周期、脉宽、测量点」，让数字能互相对上。',
     '把 #stm32/exti 与 #stm32/counting 放在一起看：外部事件怎样变成中断与计数。'
    ],
    pitfalls:[
     '只改 PSC/ARR 不看时钟源：分频与重装值的含义混了，算出来的频率就对不上。',
     '把捕获值直接当周期：上升沿到上升沿、上升沿到下降沿测的是不同的量。'
    ],
    practice:'用 #guide/loopback 的双通道回测记录一组周期与脉宽，并手算一次理论值对照，写清公式与单位。'
   },
   {
    tips:[
     '沿一条数据链走：先用 #stm32/sensor 与 #stm32/impedance 解释采样值，再过 #stm32/halfdma、#stm32/packet 到串口帧。',
     '通信把 #stm32/idle 与 #stm32/packet 连起来做：先收到字节，再拼成帧；SPI/I²C 按 #stm32/spimode、#stm32/imu、#stm32/nor 的顺序推进。',
     '每加一种外设，都回到「采样 → 处理 → 传输 → 显示」这条链，标出这一段落在哪。'
    ],
    pitfalls:[
     '串口调通就以为协议没问题：半包、错行、粘包才是常态，要按帧解析并处理边界。',
     'ADC 读数偏低只怪软件：先确认采样时间、参考电压与输入条件，再判断是不是算法问题。'
    ],
    practice:'做一次从采样到串口输出的完整记录：输入是什么、怎么换算、一帧长什么样、收到后怎么校验。'
   },
   {
    tips:[
     '先跑 #guide/rtos 与 #guide/mail，再读 #stm32/rtosport、#stm32/notify：任务、队列与超时各自解决什么问题。',
     '可靠性成对看：#stm32/wear 与 #stm32/dualcopy、#stm32/handoff 与 #stm32/rollback、#stm32/guard 与超时；每条都写下「正常 / 故障时分别发生什么」。',
     '把 #stm32/standby 与 #stm32/otheros 当扩展视角：换 RTOS 或做低功耗时，哪些概念能迁移。'
    ],
    pitfalls:[
     '以为保存就是写一个变量：擦写寿命、掉电时机与回滚路径要一起考虑。',
     '看门狗和指令超时混为一谈：一个防系统卡死，一个防旧指令继续生效，职责要分开。'
    ],
    practice:'选一个故障场景（掉电改写、超时、回退失败之一），按「触发 → 现象 → 保护动作 → 恢复结果」写一次复盘。'
   },
   {
    tips:[
     '把 #stm32/schematic → #stm32/layout → #stm32/route → #stm32/review 当作一条检查链：先看懂图，再谈布局与交付。',
     '固件侧用 #make/port、#make/duty、#make/queue 做最小联调，再用 #stm32/bringup 与 #stm32/latency 把故障隔离到小块、量出最慢响应。',
     '至少做一次 #studio/lamp0 的排错，把测点和读数写进记录，而不是只写「已修复」。'
    ],
    pitfalls:[
     '规则检查通过就以为能装：封装、孔位、接口方向与结构干涉仍要人工核对。',
     '联调时一次改太多变量：灯不亮、串口不通、按键误触要分开定位。'
    ],
    practice:'整理一份交付清单：原理/布局核对、最小固件与读数、故障隔离记录各指向哪个文件或位置，并标出未验证项。'
   }
  ]
 },
 embodied:{
  before:[
   '这条路线默认你会编程、做过 AI 项目；如果 C 或 Linux 生疏，先用阶段 1 的 #unit/1-5、#unit/1-6、#unit/14-5 补齐共同语言。',
   '不需要先买板：延迟、排队、控制与场景验收的大部分内容可在 #bench、#trace、#drive 等网页实验里观察。',
   '准备一个「系统假设」清单：每条写清输入、输出、时限与验证方式，后面用 #trace 与 #bench 找反例。'
  ],
  how:[
   '先画闭环再读章节：每个知识点都问「它在输入 → 处理 → 执行 → 反馈的哪一段」。',
   '用故障反推原理：从 #studio/topic0、#studio/age0 与 #trace 的具体现象回到对应的技术栈课程。',
   '每条结论都配一组对照数据（只改一个变量），不要把「跑通了」当结论。'
  ],
  stages:[
   {
    tips:[
     '先用 #unit/1-5 建立「目标 → 控制 → 反馈」的闭环视角，再用 #unit/1-6 补边界测试习惯。',
     '把 #unit/14-5 的「旧指令失效」和 #stm32/idle、#stm32/packet 连起来：消息从字节到语义，哪些字段决定它是否还有效。',
     '对照 #loop 的机器人闭环图，把每个环节标上本阶段对应的入口。'
    ],
    pitfalls:[
     '把变量/循环当纯语法复习：不考虑边界输入、超时和旧数据，后面的延迟问题会反复出现。',
     '一上来就追算法：先弄清数据从哪来、到哪去、时间戳是哪一端的。'
    ],
    practice:'画出自己版本的闭环图，在通信、采样、决策、执行四段各写一句可能失效的点。'
   },
   {
    tips:[
     '按「节点/话题 → 时钟/录制回放 → 回调阻塞 → 网络边界」的顺序学：#unit/8-1、#unit/8-9、#unit/8-8、#unit/6-6 一起看。',
     '用 #trace 的逐帧联调做对照：先定位延迟发生在采集、传输、处理中的哪一段，再回 #unit/8-9 看时间对齐。',
     '把 #unit/7-6 设备树与 #stm32/packet 串口帧当作「边界」的例子：一边是驱动找硬件，一边是字节到帧。'
    ],
    pitfalls:[
     '看到节点存在就认为链路通：话题名、消息类型、时钟与网络边界都可能让数据到不了。',
     '把时钟偏差当成网络延迟（或反过来）：先对时或记录两端时间，再下结论。'
    ],
    practice:'录一段消息链或手工列一条时间线，给每个环节写上时间戳来源，算出时延的主要组成部分。'
   },
   {
    tips:[
     '按「反馈 → 估计 → 延迟 → 规划」串起来：#unit/9-3 的 PID 与 #unit/9-6 的里程计做底座，再读 #unit/10-6、#unit/11-6。',
     '用 #drive 的差速底盘实验与 #lab 的双连杆逆解实验做对照：先预测，再调参数看误差。',
     '把 #stm32/quad 的正交编码放回这里：测速或位置不准时，先查反馈源，再查控制参数。'
    ],
    pitfalls:[
     '只调增益不看误差来源：轮滑、量化、延迟与模型偏差都可能让「调参」越调越乱。',
     '把仿真里好看的曲线当作真机结论：模型条件不同，结论要写边界。'
    ],
    practice:'做一组对照：同一目标、只改一个参数（或只改延迟），记录两次误差曲线，并写出你认为的误差来源。'
   },
   {
    tips:[
     '先用 #bench 调整推理延迟看小车能否及时停下，再用 #trace 逐帧看积压与过期；把 #unit/13-3、#unit/13-5、#unit/14-8 对上现象。',
     '排错从 #studio/topic0 与 #studio/age0 入手：一个测「收不到图像」，一个测「检测对了却不动」，覆盖两段典型链路。',
     '读 #unit/10-5 的固定偏差隔离实验，学会一次只改一个假设。'
    ],
    pitfalls:[
     '看到检测框正确就认为端到端没问题：图像年龄、排队与执行延迟才是小车不动的常见原因。',
     '把「没买板」当作不能估算算力：#unit/13-5 给的是估算方法，结论要标注假设。'
    ],
    practice:'复现一次超时或丢帧：记下触发条件、观察到的现象、如何恢复，以及下次如何提前发现。'
   },
   {
    tips:[
     '以 #map 的「机械臂」场景为主线：从运动学、视觉定位到抓取，逐阶段读任务与验收，再决定用哪套实验记录去支撑。',
     '把前面的 #trace、#bench、#studio 记录收进一条时间线：目标、现象、证据、结论、边界。',
     '最后打开 #capstones/arm-grasp 做阶段检查与作品卡自检；如果更想做移动机器人，可把 #capstones/rover-parking 当作备选作品。'
    ],
    pitfalls:[
     '把「跑过 demo」当验收：场景验收是你自己的记录，要有条件、读数与复现步骤。',
     '只贴结果不写边界：没有说清仿真、回放还是实测，作品卡会被误读。'
    ],
    practice:'写一份含目标、日志、失败对照和边界的项目复盘，并列出 3 个仍待验证的问题。'
   }
  ]
 },
 hardware:{
  before:[
   '没有开发板也能起步：这条路线围绕读图、EDA、SolidWorks 与打样前检查，先备好嘉立创 EDA 和 SolidWorks。',
   '如果欧姆定律、串并联或万用表不熟，先做阶段 1 的预备课，不要直接开始画板。',
   '把「能交给人独立检查」当作每阶段的交付标准：文件、命名与检查记录都要别人看得懂。'
  ],
  how:[
   '先读图再画图：每接一条线都问「电流从哪来、回哪去」；先能手算，再用工具验证。',
   'EDA 与 SolidWorks 交替用：画完板就放进装配里试孔位、接口与合盖，发现干涉再回改。',
   '每阶段留一份检查记录（文件、截图或核对表），最后用来做打样前复核与作品卡。'
  ],
  stages:[
   {
    tips:[
     '按 #start/units → #start/path → #start/ohm → #start/led 的顺序走：先单位与回路，再算电流，最后落到限流电阻。',
     '用 #start/network 练串并联等效电阻，用 #start/meter 练表笔位置；两者都在 #start 预备课里可直接动手。',
     '在 #electronics/setup 与 #electronics/draw 里完成第一次建工程与画图，先追求「能被人检查」。'
    ],
    pitfalls:[
     '算限流电阻只套公式不核对电源电压与 LED 压降：单位不统一时结果会差一个数量级。',
     '画图只追求好看：网络标签、元件方向与引脚定义不清，别人无法复核。'
    ],
    practice:'留一份限流电阻计算（写清电压、压降、目标电流与结果）和一张带网络标注的电路图，互相能对上。'
   },
   {
    tips:[
     '按 #make/nets → #make/header → #make/outline → #make/copper → #make/handoff 的次序做：先读图，再画符号与封装，再摆件布线铺铜，最后核交接。',
     '配合 #stm32/schematic、#stm32/layout 的课程视角检查自己的板；每个阶段的产出都要能自己复核。',
     '布线时打开飞线并回头看回流路径；导出 Gerber/STEP 后逐项核对文件是否齐全。'
    ],
    pitfalls:[
     '封装凭感觉画：引脚编号、焊盘方向与孔距若与手册对不上，打样后才发现装不上。',
     '规则检查过了就交付：丝印、装配方向、接插件位置与接口高度仍需人工核对。'
    ],
    practice:'导出一次 Gerber/STEP 与检查记录，写明每项核对的依据（手册、封装或规则检查）以及未确认项。'
   },
   {
    tips:[
     '先从 #make/model 拆读开源装配、找到设计基准；再用 #make/sketch 画可改宽的底板，把孔距与盖高做成可改尺寸。',
     '用 #make/holes 从 PCB 孔表建立贯穿切除，用 #make/mates 把 STEP 板装到底板上，最后在 #make/fit 或装配试验台检查插拔与合盖。',
     '每改一次孔距或盖高，都回装一遍，看接口位置、螺丝与外壳是否干涉。'
    ],
    pitfalls:[
     '只画静态零件不做装配检查：孔位差一点、接口被外壳挡住，在装配里才看得出来。',
     '把「能合上」当「能装好」：插头能不能拔出、螺丝能不能拧、装配顺序是否可行都要试。'
    ],
    practice:'记录一次参数修改（孔距或盖高）前后的装配检查结果，并标出仍未验证的干涉或插拔情况。'
   },
   {
    tips:[
     '先让最小固件跑通：从 #make/port 把 PA7 点灯移到 PB0，再用 #make/duty 与 #make/queue 练 PWM 与串口命令。',
     '配合 #stm32/regbits、#stm32/exti、#stm32/idle 与 #guide/output、#guide/pulse，把灯、按键、串口的电气条件写清。',
     '调试时先确认供电与共地、有效电平、限流电阻，再核对引脚配置。'
    ],
    pitfalls:[
     '把「写高就亮」当默认：LED 可能低电平点亮，按键也可能低有效，先确认电路再接固件。',
     '串口发半条命令灯就亮：没有帧边界与超时处理，半包会被误当成完整命令。'
    ],
    practice:'留一份能点灯、读按键并说明有效电平与串口协议的固件记录，附一段实际读数或现象。'
   },
   {
    tips:[
     '先把 #studio/lamp0 与 #studio/key0 的排查做一遍，再用 #electronics/scope 学会读电平、周期和尖峰。',
     '每条故障按「现象 → 怀疑 → 测点 → 读数 → 结论」写，能隔离到一小块就停下来记录。',
     '用 #tests 复习易错点，再对照 #capstones/light-board 的阶段检查整理证据包与未验证项。'
    ],
    pitfalls:[
     '只写「已修复」不写怎么定位：换一块板或换一个人就复现不了。',
     '把仿真或离线审图写成实测通过：没有实物就不能说实测。'
    ],
    practice:'选一次真实排错写成短记录，并在末尾列出 2–3 个仍不确定或未验证的点。'
   }
  ]
 }
};

function archPlanEsc(v){
 return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]||c});
}
function archPlanIcon(name){
 const p=archPlanIcons[name]||'';
 if(!p)return '';
 return '<svg class="archPlan-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+p+'</svg>';
}
function archPlanHref(href){
 const h=String(href==null?'':href);
 if(/^(#|https?:\/\/)/i.test(h))return archPlanEsc(h);
 return '#plan';
}
function archPlanTarget(href){return /^https?:\/\//i.test(String(href||''))?' target="_blank" rel="noopener noreferrer"':''}
function archPlanPad(n){return String(n).padStart(2,'0')}
function archPlanTone(id){return ['robot','firmware','embodied','hardware'].indexOf(id)>=0?id:'robot'}
function archPlanGoalIcon(id){return archPlanIcon({robot:'robot',firmware:'chip',embodied:'spark',hardware:'pcb'}[id]||'target')}
function archPlanStateIcon(id){return archPlanIcon({ 'no-board':'laptop','has-f103':'chip','ai-exp':'code','hardware':'ruler' }[id]||'target')}

function archPlanBar(pct,label,extra){
 const p=Math.max(0,Math.min(100,Math.round(Number(pct)||0)));
 return '<div class="archPlan-bar'+(extra?' '+extra:'')+'" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+p+'" aria-label="'+archPlanEsc(label||'完成进度')+'"><i style="width:'+p+'%"></i></div>';
}
function archPlanTags(tags){
 const list=(tags||[]).filter(Boolean);
 if(!list.length)return '';
 return '<div class="archPlan-tags">'+list.map(t=>'<span class="archPlan-tag">'+archPlanEsc(t)+'</span>').join('')+'</div>';
}
function archPlanNext(view){
 const items=(view.stages||[]).reduce((all,s)=>all.concat(s.items||[]),[]);
 const next=items.find(it=>!it.done);
 if(next)return {href:next.href||'#plan',label:(view.progress&&view.progress.done)?'继续下一步':'从第一步开始',item:next};
 return {href:'#plan/'+view.id,label:'回顾完整路线',item:null};
}
function archPlanStageState(stage,isCurrent){
 const p=stage.progress||{done:0,total:0,pct:0};
 if(p.total>0&&p.done>=p.total)return {key:'done',label:'已完成'};
 if(p.done>0)return {key:'doing',label:'进行中'};
 if(isCurrent)return {key:'current',label:'从这里开始'};
 return {key:'todo',label:'待开始'};
}

function archPlanItem(it){
 const done=!!it.done;
 const href=archPlanHref(it.href);
 return '<li><a class="archPlan-item'+(done?' is-done':'')+'" href="'+href+'"'+archPlanTarget(it.href)+' title="'+archPlanEsc(it.label||it.href)+(done?' · 已完成':'')+'">'
  +'<span class="archPlan-check" aria-hidden="true">'+(done?archPlanIcon('check'):'')+'</span>'
  +'<span class="archPlan-itemMain"><span class="archPlan-itemLabel">'+archPlanEsc(it.label||it.href)+'</span><span class="archPlan-itemTag">'+archPlanEsc(it.tag||'内容')+'</span></span>'
  +'<span class="archPlan-itemArrow" aria-hidden="true">'+archPlanIcon('arrow')+'</span>'
  +(done?'<span class="archPlan-sr">已完成</span>':'')
  +'</a></li>';
}
function archPlanExtra(it){
 return '<a class="archPlan-extra" href="'+archPlanHref(it.href)+'"'+archPlanTarget(it.href)+'>'
  +'<span class="archPlan-extraTag">'+archPlanEsc(it.tag||'延伸')+'</span><span>'+archPlanEsc(it.label||it.href)+'</span>'+archPlanIcon('chev')+'</a>';
}

function archPlanStartGuide(goalId){
 const g=archPlanGuides[goalId];
 if(!g||!g.before||!g.how)return '';
 const list=function(arr){return (arr||[]).map(function(x){return '<li>'+archPlanEsc(x)+'</li>'}).join('')};
 return '<details class="archPlan-start archPlan-startFold">'
  +'<summary class="archPlan-startSummary"><span class="archPlan-startIcon" aria-hidden="true">'+archPlanIcon('compass')+'</span><span class="archPlan-startSummaryText"><span class="archPlan-kicker">路线指南 · 开始前建议</span><b id="archPlanStartTitle">适合怎么学这条路线</b><small>开始前先确认什么、适合怎么学 — 点开看 '+(g.before.length+g.how.length)+' 条建议</small></span><span class="archPlan-startChev" aria-hidden="true">'+archPlanIcon('chev')+'</span></summary>'
  +'<div class="archPlan-startGrid">'
  +'<div class="archPlan-startCol archPlan-startCol--before"><h3>开始前，先确认</h3><ul class="archPlan-startList">'+list(g.before)+'</ul></div>'
  +'<div class="archPlan-startCol archPlan-startCol--how"><h3>适合这样学</h3><ul class="archPlan-startList">'+list(g.how)+'</ul></div>'
  +'</div></details>';
}

function archPlanGuideHtml(goalId,i,isCurrent){
 const g=archPlanGuides[goalId];
 const s=g&&g.stages?g.stages[i]:null;
 if(!s)return '';
 const list=function(arr){return (arr||[]).map(function(x){return '<li>'+archPlanEsc(x)+'</li>'}).join('')};
 return '<details class="archPlan-guide">'
  +'<summary class="archPlan-guideSummary"><span class="archPlan-guideLabel">'+archPlanIcon('compass')+'<span>阶段指南</span></span><span class="archPlan-guidePreview">学习建议 · 常见误区 · 练习记录</span><span class="archPlan-guideChev" aria-hidden="true">'+archPlanIcon('chev')+'</span></summary>'
  +'<div class="archPlan-guideBody"><div class="archPlan-guideGrid">'
  +'<section class="archPlan-guideCol archPlan-guideCol--tips"><h4>学习建议</h4><ol class="archPlan-guideList archPlan-guideList--num">'+list(s.tips)+'</ol></section>'
  +'<section class="archPlan-guideCol archPlan-guideCol--pitfalls"><h4>常见误区</h4><ul class="archPlan-guideList archPlan-guideList--warn">'+list(s.pitfalls)+'</ul></section>'
  +'<section class="archPlan-guideCol archPlan-guideCol--practice"><h4>练习 / 记录</h4><p>'+archPlanEsc(s.practice)+'</p></section>'
  +'</div></div></details>';
}

function archPlanStage(stage,i,total,isCurrent,goalId){
 const p=stage.progress||{done:0,total:0,pct:0};
 const st=archPlanStageState(stage,isCurrent);
 const items=stage.items||[],extras=stage.extras||[];
 const guide=archPlanGuideHtml(goalId,i,isCurrent);
 const cls='archPlan-stage archPlan-stage--'+st.key+(st.key==='done'?' is-done':'')+((st.key==='current'||st.key==='doing')?' is-current':'');
 const itemsHtml=items.length?'<ul class="archPlan-items">'+items.map(archPlanItem).join('')+'</ul>':'';
 const extrasHtml=extras.length?'<div class="archPlan-extras"><span class="archPlan-extrasLabel">延伸资源</span><div class="archPlan-extraLinks">'+extras.map(archPlanExtra).join('')+'</div></div>':'';
 const deliverable=stage.deliverable?'<div class="archPlan-deliverable"><span class="archPlan-deliverableIcon" aria-hidden="true">'+archPlanIcon('flag')+'</span><div><span class="archPlan-deliverableLabel">阶段交付物</span><p>'+archPlanEsc(stage.deliverable)+'</p></div></div>':'';
 return '<article class="'+cls+'" data-arch-plan-stage data-done="'+(st.key==='done'?'1':'0')+'">'
  +'<div class="archPlan-stageRail" aria-hidden="true"><span class="archPlan-stageNum">'+(st.key==='done'?archPlanIcon('check'):archPlanPad(i+1))+'</span></div>'
   +'<details class="archPlan-stageFold"'+(isCurrent?' open':'')+'>'
   +'<summary class="archPlan-stageSummary">'
   +'<div class="archPlan-stageHead"><div class="archPlan-stageHeading"><p class="archPlan-stageKicker">阶段 '+archPlanPad(i+1)+' / '+archPlanPad(total)+'</p><h3>'+archPlanEsc(stage.title)+'</h3></div><span class="archPlan-stageStatus archPlan-stageStatus--'+st.key+'">'+st.label+'</span></div>'
   +'<div class="archPlan-stageProgress">'+archPlanBar(p.pct,'阶段 '+(i+1)+' 完成进度')+'<span class="archPlan-stageCount">'+p.done+' / '+p.total+' 项已完成</span></div>'
   +'<div class="archPlan-stageBrief">'+archPlanEsc(stage.brief)+'</div>'
   +'<span class="archPlan-stageMore"><span class="archPlan-stageMoreOpen">收起阶段内容</span><span class="archPlan-stageMoreClosed">展开阶段内容 · 条目与指南</span>'+archPlanIcon('chev')+'</span>'
   +'</summary>'
   +'<div class="archPlan-stageBody">'+guide+itemsHtml+extrasHtml+deliverable+'</div>'
   +'</details></article>';
}

function archPlanGoalCard(view,i){
 const p=view.progress||{done:0,total:0,pct:0};
 const tone=archPlanTone(view.id);
 const allDone=p.total>0&&p.done>=p.total;
 const start=archPlanNext(view);
 const stages=view.stages||[];
 const pips=stages.map(function(s,si){
  const sp=s.progress||{done:0,total:0,pct:0};
  return '<span class="archPlan-pip" title="阶段 '+(si+1)+'：'+archPlanEsc(s.title)+'（'+sp.done+' / '+sp.total+'）"><i style="width:'+Math.max(0,Math.min(100,sp.pct||0))+'%"></i></span>';
 }).join('');
 return '<article class="archPlan-goal archPlan-tone--'+tone+(allDone?' is-done':'')+'">'
  +'<div class="archPlan-goalTop"><span class="archPlan-goalIndex">'+archPlanPad(i+1)+'</span><span class="archPlan-goalIcon" aria-hidden="true">'+archPlanGoalIcon(view.id)+'</span></div>'
  +'<h3><a href="#plan/'+archPlanEsc(view.id)+'">'+archPlanEsc(view.title)+'</a></h3>'
  +'<p class="archPlan-goalShort">'+archPlanEsc(view.short)+'</p>'
  +archPlanTags(view.tags)
  +'<dl class="archPlan-goalFacts"><div><dt>适合</dt><dd>'+archPlanEsc(view.audience)+'</dd></div></dl>'
  +'<div class="archPlan-goalProgress">'
  +'<div class="archPlan-goalProgressHead"><span>路线进度</span><span>'+p.done+' / '+p.total+' 项 · '+stages.length+' 个阶段</span></div>'
  +archPlanBar(p.pct,'路线「'+view.title+'」完成进度')
  +'<div class="archPlan-goalPips" aria-hidden="true">'+pips+'</div>'
  +'</div>'
  +'<p class="archPlan-goalMeta">'+archPlanIcon('clock')+'<span>'+archPlanEsc(view.hours)+'</span></p>'
  +'<div class="archPlan-goalActions"><a class="archPlan-btn archPlan-btn--primary" href="#plan/'+archPlanEsc(view.id)+'">查看路线'+archPlanIcon('arrow')+'</a>'
  +'<a class="archPlan-btn archPlan-btn--ghost" href="'+archPlanHref(start.href)+'">'+archPlanEsc(start.label)+archPlanIcon('chev')+'</a></div>'
  +'</article>';
}

function archPlanStateCard(st){
 const tone=archPlanTone(st.goal);
 const goal=typeof archGoal==='function'?archGoal(st.goal):null;
 const goalTitle=goal&&goal.title?goal.title:st.goal;
 const start=st.start||{href:'#plan/'+st.goal,label:'看对应路线'};
 return '<article class="archPlan-state archPlan-tone--'+tone+'">'
  +'<div class="archPlan-stateHead"><span class="archPlan-stateIcon" aria-hidden="true">'+archPlanStateIcon(st.id)+'</span><div class="archPlan-stateTitle"><h3>'+archPlanEsc(st.title)+'</h3><p class="archPlan-stateShort">'+archPlanEsc(st.short)+'</p></div></div>'
  +'<p class="archPlan-stateDesc">'+archPlanEsc(st.desc)+'</p>'
  +'<div class="archPlan-stateActions">'
  +'<a class="archPlan-stateStart" href="'+archPlanHref(start.href)+'">'+archPlanEsc(start.label||'开始')+archPlanIcon('arrow')+'</a>'
  +'<a class="archPlan-stateRoute" href="#plan/'+archPlanEsc(st.goal)+'">看「'+archPlanEsc(goalTitle)+'」路线'+archPlanIcon('chev')+'</a>'
  +'</div></article>';
}

function archPlanLoop(){
 const steps=[['选目标','按想做出的东西，或按现在的条件'],['走路线','阶段 + 交付物，不排固定日程'],['做实践','课程、实验与场景验收'],['留作品','Capstone 作品卡与学习档案']];
 return '<aside class="archPlan-loop" aria-label="一条路线怎么走"><p class="archPlan-loopKicker">一条路线怎么走</p><ol class="archPlan-loopList">'
  +steps.map(function(s,i){return '<li><span class="archPlan-loopNum">'+archPlanPad(i+1)+'</span><div><b>'+s[0]+'</b><p>'+s[1]+'</p></div></li>'}).join('')
  +'</ol></aside>';
}

function archPlanFootNav(){
 const links=[['plan','back','全部目标路线'],['road','route','按起点看路线图'],['capstones','flag','作品中心'],['portfolio','archive','学习档案'],['labs','target','实践中心']];
 return '<nav class="archPlan-footNav" aria-label="路线相关入口">'+links.map(function(l){
  return '<a href="#'+l[0]+'">'+archPlanIcon(l[1])+'<span>'+l[2]+'</span></a>';
 }).join('')+'</nav>';
}

function archPlanIntroLast(){
 try{
  const c=state&&state.course?state.course:{};
  const hasProgress=Object.keys(c.read||{}).length+Object.keys(c.scores||{}).length+Object.keys(c.done||{}).length>0||!!(state.zeroBasicsV1&&state.zeroBasicsV1.pages&&Object.keys(state.zeroBasicsV1.pages).length);
  const lastId=hasProgress&&c.last?c.last:null;
  if(!lastId||typeof getLesson!=='function')return null;
  const t=getLesson(lastId);
  if(!t)return null;
  return {id:lastId,title:(t.row&&t.row[0])||lastId};
 }catch(e){return null}
}

function archPlanIndex(){
 archPlanFilter='all';
 const goals=archAllGoalViews();
 const last=archPlanIntroLast();
 return '<section class="archPlan-page archPlan-index" id="archPlanPage">'
  +archRouteTabs('plan')
  +'<header class="archPlan-hero archPlan-hero--index">'
  +'<div class="archPlan-heroMain">'
  +'<p class="archPlan-kicker">目标向导 · TARGET TRACKS</p>'
  +'<h1>选一个目标，开始走。</h1>'
  +'<p class="archPlan-heroLead">不用先研究九大学科。想清楚“我想做出什么”，或看看手里有什么，选一条路线按阶段走——每一步都对应站内已有课程、实验和交付物。</p>'
  +'<div class="archPlan-heroActions">'
  +'<a class="archPlan-btn archPlan-btn--primary" href="#plan/robot">零基础推荐：机器人全栈'+archPlanIcon('arrow')+'</a>'
  +'<button type="button" class="archPlan-btn" onclick="archPlanOpenStates()">按当前条件选'+archPlanIcon('chev')+'</button>'
  +'<a class="archPlan-btn archPlan-btn--ghost" href="#capstones">看看作品中心</a>'
  +'</div>'
  +'<div class="archPlan-heroLinks">'
  +(last?'<a class="archPlan-textLink" href="#unit/'+archPlanEsc(last.id)+'">'+archPlanIcon('book')+'<span>继续上次学习：'+archPlanEsc(last.title)+'</span></a>':'')
  +'<a class="archPlan-textLink" href="#road">'+archPlanIcon('route')+'<span>按起点看路线图</span></a>'
  +'<a class="archPlan-textLink" href="#portfolio">'+archPlanIcon('archive')+'<span>学习档案</span></a>'
  +'</div>'
  +'</div>'
  +archPlanLoop()
  +'</header>'
  +'<section class="archPlan-section" aria-labelledby="archPlanGoalsTitle">'
  +'<div class="archPlan-sectionHead"><div><p class="archPlan-kicker">四条目标路线</p><h2 id="archPlanGoalsTitle">你想先做出什么？</h2></div><p class="archPlan-sectionNote">点开路线看阶段与交付物；进度只读取你已有的学习记录，不新增完成规则。</p></div>'
  +'<div class="archPlan-goals">'+goals.map(archPlanGoalCard).join('')+'</div>'
  +'</section>'
  +'<section class="archPlan-section" id="archPlanStates" aria-labelledby="archPlanStatesTitle">'
  +'<details class="archPlan-statesFold" id="archPlanStatesFold">'
  +'<summary class="archPlan-sectionHead archPlan-statesSummary"><div><p class="archPlan-kicker">按当前条件</p><h2 id="archPlanStatesTitle">还没想好？看看手里有什么</h2></div><span class="archPlan-statesSummaryHint">4 种起点 · 不知道从哪开始时点开'+archPlanIcon('chev')+'</span></summary>'
  +'<p class="archPlan-sectionNote archPlan-statesNote">四种状态对应四个不同的起点，随时可以换路线；先开始，再决定要不要买板。</p>'
  +'<div class="archPlan-states">'+archStates.map(archPlanStateCard).join('')+'</div>'
  +'</details>'
  +'</section>'
  +'<section class="archPlan-foot">'
  +'<div class="archPlan-footNote"><span class="archPlan-noteIcon" aria-hidden="true">'+archPlanIcon('info')+'</span><p><b>关于进度：</b>路线进度只根据你在这台设备上已有的学习记录派生（课程、预备课、实验、排错与场景验收），不新增完成规则；勾选只是学习自评，不等于平台认证。不写固定日程，按建议投入与自己的节奏推进。</p></div>'
  +archPlanFootNav()
  +'</section>'
  +'</section>';
}

function archPlanCap(goalId){
 const raw=archCapstone(goalId);
 if(!raw)return null;
 let view=raw;
 try{view=archCapstoneView(raw)}catch(e){view=raw}
 return {raw:raw,view:view};
}

function archPlanDetail(raw){
 archPlanFilter='all';
 const goal=archGoalView(raw);
 const all=archAllGoalViews();
 const idx=all.findIndex(g=>g.id===goal.id);
 const total=all.length;
 const tone=archPlanTone(goal.id);
 const p=goal.progress||{done:0,total:0,pct:0};
 const stages=goal.stages||[];
 const doneStages=stages.filter(s=>s.progress.total>0&&s.progress.done>=s.progress.total).length;
 const allDone=p.total>0&&p.done>=p.total;
 const currentIndex=stages.findIndex(s=>s.progress.done<s.progress.total);
 const next=archPlanNext(goal);
 const capInfo=archPlanCap(goal.capstone);
 const cap=capInfo?capInfo.view:null;
 const capRaw=capInfo?capInfo.raw:null;
 const capGoalRaw=capRaw&&capRaw.goal&&capRaw.goal!==goal.id?archGoal(capRaw.goal):null;
 const sharedCapTitle=capGoalRaw?capGoalRaw.title:'';
 const capTitle=cap&&cap.title?cap.title:goal.capstone;
 const cp=cap&&cap.progress?cap.progress:null;
 const capStageCount=cap&&cap.steps?cap.steps.length:0;
 const capDeliverableCount=cap&&cap.deliverables?cap.deliverables.length:0;
 const capHref='#capstones/'+archPlanEsc(goal.capstone);
 const stageHtml=stages.map(function(s,i){return archPlanStage(s,i,stages.length,i===currentIndex,goal.id)}).join('');
 const capSide=(cp&&capStageCount)?('<span class="archPlan-finishSideNote">'+[capStageCount+' 个阶段',capDeliverableCount+' 项交付物','已完成 '+cp.done+' / '+cp.total+' 项'].join(' · ')+'</span>'):'';
 return '<section class="archPlan-page archPlan-detail archPlan-tone--'+tone+'" id="archPlanPage">'
  +archRouteTabs('plan')
  +'<header class="archPlan-hero archPlan-detailHero">'
  +'<div class="archPlan-heroMain">'
  +'<a class="archPlan-back" href="#plan">'+archPlanIcon('back')+'<span>全部目标路线</span></a>'
  +'<p class="archPlan-kicker">目标路线 '+archPlanPad(idx+1)+' / '+archPlanPad(total)+'</p>'
  +'<h1>'+archPlanEsc(goal.title)+'</h1>'
  +'<p class="archPlan-heroShort">'+archPlanEsc(goal.short)+'</p>'
  +archPlanTags(goal.tags)
  +'<div class="archPlan-facts">'
  +'<div class="archPlan-fact"><span class="archPlan-factLabel">'+archPlanIcon('users')+'适合这样的你</span><p>'+archPlanEsc(goal.audience)+'</p></div>'
  +'<div class="archPlan-fact"><span class="archPlan-factLabel">'+archPlanIcon('target')+'走完能做到</span><p>'+archPlanEsc(goal.outcome)+'</p></div>'
  +'</div>'
  +'<p class="archPlan-hours">'+archPlanIcon('clock')+'<span>'+archPlanEsc(goal.hours)+'</span></p>'
  +'</div>'
  +'<aside class="archPlan-summary'+(allDone?' is-done':'')+'" aria-label="路线总进度">'
  +'<div class="archPlan-summaryHead"><span>路线总进度</span><span>'+doneStages+' / '+stages.length+' 阶段已完成</span></div>'
  +'<div class="archPlan-summaryPct"><b>'+p.pct+'</b><span>%</span></div>'
  +'<p class="archPlan-summaryMeta">'+p.done+' / '+p.total+' 项内容已完成</p>'
  +archPlanBar(p.pct,'路线「'+goal.title+'」完成进度')
  +'<a class="archPlan-btn archPlan-btn--primary archPlan-btn--wide" href="'+archPlanHref(next.href)+'">'+archPlanEsc(next.label)+archPlanIcon('arrow')+'</a>'
  +'<a class="archPlan-summaryCap" href="'+capHref+'"><span>对应作品</span><b>'+archPlanEsc(capTitle)+'</b>'+archPlanIcon('chev')+'</a>'
  +(sharedCapTitle?'<p class="archPlan-shareNote">与「'+archPlanEsc(sharedCapTitle)+'」路线共用同一件作品；两条路线侧重不同，作品进度按同一份记录计算。</p>':'')
  +'</aside>'
  +'</header>'
  +archPlanStartGuide(goal.id)
  +(goal.id==='robot'?'<p class="archPlan-legacyPath">想把零基础走成一条完整项目线？<a href="#path">零基础实践主线</a> 把 C、电路、STM32 与小车串成 7 个环节。</p>':'')
  +archAnalogReviewStrip('plan/'+goal.id)
  +'<div class="archPlan-stagesHead"><div><p class="archPlan-kicker">路线阶段</p><h2 id="archPlanStagesTitle">'+stages.length+' 个阶段，一步一个交付物</h2></div>'
  +'<div class="archPlan-filter" role="group" aria-label="筛选阶段"><button type="button" class="is-on" data-arch-plan-filter="all" aria-pressed="true" onclick="archPlanStageFilter(\'all\')">全部阶段</button><button type="button" data-arch-plan-filter="todo" aria-pressed="false" onclick="archPlanStageFilter(\'todo\')">只看未完成</button></div></div>'
  +'<div class="archPlan-stages" id="archPlanStages" aria-labelledby="archPlanStagesTitle">'+stageHtml+'</div>'
  +'<p class="archPlan-empty" id="archPlanFilterEmpty" hidden>所有阶段都已完成，去下面的 Capstone 收个尾吧。</p>'
  +'<section class="archPlan-finish archPlan-tone--'+tone+'" aria-labelledby="archPlanFinishTitle">'
  +'<div class="archPlan-finishMain"><p class="archPlan-kicker">终点 · 作品收束</p><h2 id="archPlanFinishTitle">把这条路线，收成一个能展示的作品。</h2>'
  +'<p class="archPlan-finishLead">作品不是另起一个项目：它就是你在这条路线里已完成的阶段交付物，加上场景与排错记录，整理成一份可复盘的作品卡。完成《'+archPlanEsc(capTitle)+'》各阶段后，按对应作品主线自检并导出。</p>'
  +(sharedCapTitle?'<p class="archPlan-shareNote">与「'+archPlanEsc(sharedCapTitle)+'」路线共用《'+archPlanEsc(capTitle)+'》：两条路线侧重不同，作品进度按同一份记录计算。</p>':'')
  +'<div class="archPlan-finishActions"><a class="archPlan-btn archPlan-btn--primary" href="'+capHref+'">打开 Capstone：'+archPlanEsc(capTitle)+archPlanIcon('arrow')+'</a><a class="archPlan-btn" href="#portfolio">查看学习档案</a></div></div>'
  +'<div class="archPlan-finishSide"><span class="archPlan-finishSideLabel">对应作品进度</span><div class="archPlan-finishSideRow"><b>'+((cp&&cp.pct)||0)+'%</b><span>'+((cp&&cp.total)?(cp.done+' / '+cp.total+' 项'):'进入作品主线查看')+'</span></div>'
  +archPlanBar((cp&&cp.pct)||0,'对应 Capstone 完成进度','archPlan-bar--side')
  +capSide
  +'</div>'
  +'</section>'
  +archPlanFootNav()
  +'</section>';
}

function archPlanPage(param){
 const raw=String(param==null?'':param).replace(/^\/+|\/+$/g,'');
 const id=raw?archGoal(raw):null;
 const html=id?archPlanDetail(id):archPlanIndex();
 if(typeof app!=='undefined'&&app)app.innerHTML=html;
 return html;
}

// 轻量交互：只看未完成 / 全部阶段（只切换当前页 DOM 的 hidden，不写 state）。
function archPlanStageFilter(mode){
 archPlanFilter=mode==='todo'?'todo':'all';
 if(typeof document==='undefined'||!document.getElementById)return;
 const root=document.getElementById('archPlanPage');
 if(!root||!root.querySelectorAll)return;
 let visible=0;
 root.querySelectorAll('[data-arch-plan-stage]').forEach(function(st){
  const hide=archPlanFilter==='todo'&&st.getAttribute('data-done')==='1';
  st.hidden=hide;
  if(!hide)visible++;
 });
 root.querySelectorAll('[data-arch-plan-filter]').forEach(function(btn){
  const on=btn.getAttribute('data-arch-plan-filter')===archPlanFilter;
  btn.setAttribute('aria-pressed',String(on));
  btn.classList.toggle('is-on',on);
 });
 const empty=document.getElementById('archPlanFilterEmpty');
 if(empty)empty.hidden=visible>0;
}
function archPlanScrollTo(id){
 if(typeof document==='undefined'||!document.getElementById)return;
 const el=document.getElementById(id);
 if(el&&typeof el.scrollIntoView==='function')el.scrollIntoView({behavior:'smooth',block:'start'});
}
function archPlanOpenStates(){
 try{const d=document.getElementById('archPlanStatesFold');if(d)d.open=true}catch(e){}
 archPlanScrollTo('archPlanStates');
}
