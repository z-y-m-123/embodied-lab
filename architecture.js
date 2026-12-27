// Architecture layer: goals, capstones, evidence vocabulary and static tool links.
// This file only references existing lessons/labs/projects; it never defines new content IDs
// or completion rules. All progress is derived from the existing joint-lab.v1 state.
const archEvidenceLevels=[
 {id:'E0',name:'学习自测',short:'读完 / 答对 / 能复述',desc:'课程题、笔记、复习记录。表示“理解了”，不等于动手完成。'},
 {id:'E1',name:'可执行契约',short:'本机命令 / 自动测试',desc:'按给定命令在本机跑通测试或回放，能复现期望输出。'},
 {id:'E2',name:'仿真与回放',short:'网页模型 / 回放 / 外站仿真',desc:'仿真、回放或原理演示；不是实物实测，不能替代硬件验收。'},
 {id:'E3',name:'受控实测',short:'板卡 / 仪器 / 实测记录',desc:'对具体板卡、版本和条件留下读数或波形；不外推到其它硬件。'}
];

const archStates=[
 {id:'no-board',title:'我只有电脑',short:'先不买板也能开始',desc:'先用浏览器、仿真器与回放完成第一轮，再决定买哪块板。',goal:'robot',start:{label:'从预备课第一课开始',href:'#start/print'},tools:['circuitjs','wokwi']},
 {id:'has-f103',title:'我有 F103 开发板',short:'从板卡启动到固件',desc:'从启动、GPIO、时钟和串口开始，把板子真正用起来。',goal:'firmware',start:{label:'打开 STM32 第一课',href:'#stm32/rails'},tools:['wokwi']},
 {id:'ai-exp',title:'我会编程 / 做过 AI 项目',short:'补系统集成与排错',desc:'从系统延迟、通信和控制开始，走向机器人场景验收。',goal:'embodied',start:{label:'从系统联调开始',href:'#unit/13-3'},tools:[]},
 {id:'hardware',title:'我想画板 / 做结构',short:'原理图到装配',desc:'从电路、EDA、PCB 到 SolidWorks 装配与打样前检查。',goal:'hardware',start:{label:'打开灯键板实操',href:'#make/nets'},tools:['circuitjs','tinkercad']}
];

// Each stage only lists existing stable IDs/routes. No new lessons or fixed calendar.
const archGoals=[
 {id:'robot',title:'零基础 → 机器人全栈',short:'从第一行 C 到一辆能停准的小车',audience:'没写过或刚开始写程序，想把硬件和软件连起来。',outcome:'能读电路、配外设、做控制，并完成一个可复盘的机器人小项目。',hours:'建议投入 80–120 小时，按个人节奏推进',capstone:'rover-parking',tags:['零基础','机器人全栈','无需先买板'],stages:[
  {title:'C、电路与测量起步',brief:'先建立能写程序、能算电流、会用表测量的基本动作。',items:[{kind:'zero',id:'print'},{kind:'zero',id:'variable'},{kind:'zero',id:'units'},{kind:'zero',id:'ohm'},{kind:'zero',id:'led'},{kind:'zero',id:'meter'},{kind:'zero',id:'repeat'},{kind:'zero',id:'function'}],extras:[{kind:'href',href:'#start',label:'全部 24 节预备课',tag:'目录'},{kind:'href',href:'#electronics/setup',label:'安装嘉立创 EDA',tag:'工具'}],deliverable:'完成预备课自测，并写下一份限流电阻计算记录。'},
  {title:'在 STM32 上跑通输入输出',brief:'从板卡与下载链路开始，调到 GPIO、时钟和中断。',items:[{kind:'f103',id:'rails'},{kind:'f103',id:'bootstack'},{kind:'f103',id:'swdebug'},{kind:'f103',id:'regbits'},{kind:'f103',id:'exti'},{kind:'f103',id:'pll'},{kind:'kit',id:'boot'},{kind:'kit',id:'blink'}],extras:[{kind:'href',href:'#stm32',label:'STM32 学习导航',tag:'目录'},{kind:'href',href:'#pinout',label:'引脚速查图',tag:'工具'}],deliverable:'一次可重复的下载与点灯实验，留下现象或波形记录。'},
  {title:'采样、波形与控制链',brief:'把输入、定时、PWM 与回测连成一条可验证的链。',items:[{kind:'f103',id:'sensor'},{kind:'f103',id:'halfdma'},{kind:'f103',id:'idle'},{kind:'f103',id:'pwm'},{kind:'f103',id:'capture'},{kind:'f103',id:'quad'},{kind:'guide',id:'output'},{kind:'guide',id:'loopback'}],extras:[{kind:'href',href:'#guide/tick',label:'定时器实验',tag:'实验'},{kind:'href',href:'#bench',label:'闭环仿真',tag:'实验'}],deliverable:'一组输入/输出读数与波形，说明采样窗口和周期。'},
  {title:'实时任务与指令时效',brief:'区分采样、排队、过期和执行，给延迟留出证据。',items:[{kind:'guide',id:'rtos'},{kind:'guide',id:'mail'},{kind:'unit',id:'9-6'},{kind:'unit',id:'14-5'},{kind:'unit',id:'13-3'},{kind:'f103',id:'notify'}],extras:[{kind:'href',href:'#loop',label:'机器人闭环图',tag:'总览'}],deliverable:'一条包含采样、处理、执行和反馈的时间线。'},
  {title:'完成移动机器人作品',brief:'在场景里逐阶段验收，把记录收成一次复盘。',items:[{kind:'track',id:'rover',extra:0},{kind:'track',id:'rover',extra:1},{kind:'track',id:'rover',extra:2},{kind:'track',id:'rover',extra:3},{kind:'track',id:'rover',extra:4},{kind:'track',id:'rover',extra:5},{kind:'track',id:'rover',extra:6},{kind:'studio',id:'topic'},{kind:'studio',id:'age'}],extras:[{kind:'href',href:'#capstones/rover-parking',label:'打开 Capstone：视觉停车',tag:'作品'},{kind:'href',href:'#map',label:'应用场景 · 移动机器人',tag:'验收'}],deliverable:'至少完成一次可复现的失败对照，并导出作品卡与复盘。'}
 ]},
 {id:'firmware',title:'嵌入式软件 / 固件',short:'把外设、实时任务和可靠性做扎实',audience:'会一点 C 或做过 Arduino，想把 MCU 做成可交付固件。',outcome:'能独立配置外设、写中断与实时任务、处理通信和掉电保存，并完成板级排错。',hours:'建议投入 90–140 小时；有 C 基础可跳过部分预备课',capstone:'light-board',tags:['STM32','RTOS','可靠性','有板或无板均可起步'],stages:[
  {title:'C 与板级基础',brief:'先把变量、指针、启动和调试链路弄清楚。',items:[{kind:'zero',id:'bits'},{kind:'zero',id:'address'},{kind:'zero',id:'config'},{kind:'f103',id:'rails'},{kind:'f103',id:'bootstack'},{kind:'f103',id:'swdebug'},{kind:'f103',id:'regbits'},{kind:'kit',id:'setup'},{kind:'kit',id:'boot'}],extras:[{kind:'href',href:'#stm32',label:'STM32 学习导航',tag:'目录'}],deliverable:'从复位入口到第一次点灯，能画出各阶段证据。'},
  {title:'外设与时序',brief:'时钟、中断、定时器、PWM 与输入捕获要能解释和测量。',items:[{kind:'f103',id:'pll'},{kind:'f103',id:'exti'},{kind:'f103',id:'counting'},{kind:'f103',id:'pwm'},{kind:'f103',id:'capture'},{kind:'f103',id:'quad'},{kind:'guide',id:'tick'},{kind:'guide',id:'pulse'},{kind:'guide',id:'loopback'}],extras:[{kind:'href',href:'#stm32',label:'STM32 学习导航',tag:'目录'}],deliverable:'一组定时器/PWM 波形与回测读数。'},
  {title:'采样、通信与显示',brief:'从模拟量、DMA 到串口/I²C/SPI，再到显示与存储。',items:[{kind:'f103',id:'sensor'},{kind:'f103',id:'impedance'},{kind:'f103',id:'halfdma'},{kind:'f103',id:'idle'},{kind:'f103',id:'packet'},{kind:'f103',id:'imu'},{kind:'f103',id:'spimode'},{kind:'f103',id:'nor'}],extras:[{kind:'href',href:'#stm32',label:'STM32 学习导航',tag:'目录'}],deliverable:'一次完整的“采样→处理→传输→显示”记录。'},
  {title:'实时任务与掉电可靠性',brief:'任务调度、消息、看门狗、双页保存、升级与回滚。',items:[{kind:'f103',id:'rtosport'},{kind:'f103',id:'notify'},{kind:'f103',id:'otheros'},{kind:'f103',id:'wear'},{kind:'f103',id:'dualcopy'},{kind:'f103',id:'standby'},{kind:'f103',id:'handoff'},{kind:'f103',id:'rollback'},{kind:'f103',id:'guard'},{kind:'guide',id:'rtos'},{kind:'guide',id:'mail'}],extras:[{kind:'href',href:'#guide/rtos',label:'FreeRTOS 任务抢占',tag:'实验'}],deliverable:'一份任务时序、一次掉电/回退或超时故障复盘。'},
  {title:'板级联调与交付',brief:'把原理图、布局、固件和故障隔离放到同一张板上。',items:[{kind:'f103',id:'schematic'},{kind:'f103',id:'layout'},{kind:'f103',id:'route'},{kind:'f103',id:'review'},{kind:'f103',id:'bringup'},{kind:'f103',id:'latency'},{kind:'make',id:'port'},{kind:'make',id:'duty'},{kind:'make',id:'queue'},{kind:'studio',id:'lamp'}],extras:[{kind:'href',href:'#capstones/light-board',label:'打开 Capstone：灯键板全栈交付',tag:'作品'},{kind:'href',href:'#studio',label:'工程排错工坊',tag:'验收'}],deliverable:'灯键板的原理/布局核对、固件与至少一项故障隔离记录。'}
 ]},
{id:'embodied',title:'机器人系统集成 / 具身智能',short:'把感知、通信、估计、控制和场景验收串起来',audience:'会编程、做过 AI 项目，或希望转向 ROS/机器人系统集成。',outcome:'能定位延迟和失效环节，完成机械臂视觉抓取作品的验收与复盘。',hours:'建议投入 70–120 小时；按已有编程与 AI 基础调整',capstone:'arm-grasp',tags:['ROS 2','系统集成','具身智能','视觉抓取'],stages:[
  {title:'编程与系统基础',brief:'先补齐 C、通信与系统层的共同语言。',items:[{kind:'unit',id:'1-5'},{kind:'unit',id:'1-6'},{kind:'unit',id:'14-5'},{kind:'f103',id:'idle'},{kind:'f103',id:'packet'}],extras:[{kind:'href',href:'#loop',label:'机器人闭环图',tag:'总览'},{kind:'href',href:'#map',label:'五条应用场景',tag:'总览'}],deliverable:'画出从输入到执行再回到反馈的闭环。'},
  {title:'Linux、通信与 ROS 2',brief:'话题、节点、时钟、序列和网络边界是系统集成的底座。',items:[{kind:'unit',id:'7-6'},{kind:'unit',id:'8-1'},{kind:'unit',id:'8-8'},{kind:'unit',id:'8-9'},{kind:'unit',id:'6-6'}],extras:[{kind:'href',href:'#trace',label:'逐帧联调实验',tag:'实验'},{kind:'href',href:'#stm32/packet',label:'串口从波形到字节',tag:'实验'}],deliverable:'一条带时间戳的消息链与时延分解。'},
  {title:'机器人学与控制',brief:'运动学、估计、反馈与路径规划要能连到实现。',items:[{kind:'unit',id:'9-3'},{kind:'unit',id:'9-6'},{kind:'unit',id:'10-6'},{kind:'unit',id:'11-6'},{kind:'f103',id:'quad'}],extras:[{kind:'href',href:'#lab',label:'双连杆逆解实验',tag:'实验'},{kind:'href',href:'#drive',label:'差速底盘实验',tag:'实验'}],deliverable:'一组控制/估计对照数据，能解释误差来源。'},
  {title:'感知、延迟与联调',brief:'从相机积压到指令过期，用证据定位瓶颈。',items:[{kind:'unit',id:'13-3'},{kind:'unit',id:'13-5'},{kind:'unit',id:'14-8'},{kind:'unit',id:'10-5'},{kind:'studio',id:'topic'},{kind:'studio',id:'age'}],extras:[{kind:'href',href:'#bench',label:'闭环仿真',tag:'实验'},{kind:'href',href:'#trace',label:'逐帧排查',tag:'实验'}],deliverable:'复现一次超时或丢帧，并记录恢复过程。'},
  {title:'场景综合与作品',brief:'以机械臂视觉抓取为主线，完成 7 个阶段验收，形成可展示的作品卡。',items:[{kind:'track',id:'arm',extra:0},{kind:'track',id:'arm',extra:1},{kind:'track',id:'arm',extra:2},{kind:'track',id:'arm',extra:3},{kind:'track',id:'arm',extra:4},{kind:'track',id:'arm',extra:5},{kind:'track',id:'arm',extra:6},{kind:'studio',id:'layout'}],extras:[{kind:'href',href:'#capstones/arm-grasp',label:'Capstone：机械臂 · 视觉抓取',tag:'作品'},{kind:'href',href:'#map',label:'应用场景：机械臂（可切换移动机器人）',tag:'场景'}],deliverable:'一份含目标、日志、失败对照和边界的作品复盘。'}
 ]},
 {id:'hardware',title:'硬件设计与装配',short:'从原理图、PCB 到 SolidWorks 装配和测试',audience:'喜欢电子或结构，想自己画一块板并完成装配；没有开发板也能先做。',outcome:'独立完成灯键扩展板从原理图、PCB、结构装配到打样前检查的闭环。',hours:'建议投入 45–80 小时；按 EDA/SolidWorks 基础调整',capstone:'light-board',tags:['嘉立创 EDA','SolidWorks','打样检查','结构装配'],stages:[
  {title:'电路与测量基础',brief:'先会读一条电流路径，再谈画板和装配。',items:[{kind:'zero',id:'units'},{kind:'zero',id:'path'},{kind:'zero',id:'ohm'},{kind:'zero',id:'led'},{kind:'zero',id:'meter'},{kind:'zero',id:'network'},{kind:'kit',id:'setup'},{kind:'kit',id:'draw'}],extras:[{kind:'href',href:'#electronics',label:'嘉立创电子实操目录',tag:'目录'}],deliverable:'一份可检查的限流电阻计算与一张能读的电路图。'},
  {title:'嘉立创 EDA 与 PCB',brief:'从读图、符号封装到布局、布线、铺铜和制板检查。',items:[{kind:'make',id:'nets'},{kind:'make',id:'header'},{kind:'make',id:'outline'},{kind:'make',id:'copper'},{kind:'make',id:'handoff'}],extras:[{kind:'href',href:'#stm32/schematic',label:'原理图作业',tag:'课程'},{kind:'href',href:'#stm32/layout',label:'布局与检查',tag:'课程'}],deliverable:'可以交给人独立检查的 PCB 文件、Gerber/STEP 与检查记录。'},
  {title:'SolidWorks 建模与装配',brief:'把 PCB 孔位、接口和外壳放进同一个装配里检查。',items:[{kind:'make',id:'model'},{kind:'make',id:'sketch'},{kind:'make',id:'holes'},{kind:'make',id:'mates'},{kind:'make',id:'fit'}],extras:[{kind:'href',href:'#make/fit',label:'交互式装配试验台',tag:'实验'}],deliverable:'可改孔距/盖高的参数化底板与一次干涉/插拔检查记录。'},
  {title:'固件与板级联调',brief:'写最少的固件，把按键、灯和串口接到板子上。',items:[{kind:'make',id:'port'},{kind:'make',id:'duty'},{kind:'make',id:'queue'},{kind:'f103',id:'rails'},{kind:'f103',id:'regbits'},{kind:'f103',id:'exti'},{kind:'f103',id:'idle'},{kind:'guide',id:'output'},{kind:'guide',id:'pulse'}],extras:[{kind:'href',href:'#make/port',label:'波特律动对照实操',tag:'实操'}],deliverable:'能点灯、读按键并说明有效电平的固件记录。'},
  {title:'排错与交付',brief:'用测点和读数隔离故障，按证据说明边界。',items:[{kind:'studio',id:'lamp'},{kind:'studio',id:'key'},{kind:'kit',id:'scope'}],extras:[{kind:'href',href:'#capstones/light-board',label:'打开 Capstone：灯键板全栈交付',tag:'作品'},{kind:'href',href:'#tests',label:'测验与复习',tag:'验收'}],deliverable:'至少一次排错记录、一个验收证据包与明确的未验证项。'}
 ]}
];

const archCapstones=[
 {id:'light-board',title:'灯键板全栈交付',short:'从一张原理图到一块可验收的板子',audience:'想把电子、结构、固件和排错串成一个完整作品的人。',outcome:'完成灯键扩展板的原理/PCB/装配/最小固件与一次故障隔离；没有实物也可用离线审图与仿真记录完成前半段。',hours:'约 20–30 小时',tags:['硬件','嘉立创 EDA','SolidWorks','STM32'],goal:'hardware',steps:[
  {title:'需求与原理图',brief:'先定义这块板要证明什么，再画出可检查的图。',items:[{kind:'make',id:'nets'},{kind:'kit',id:'setup'},{kind:'kit',id:'draw'}],extras:[{kind:'href',href:'#electronics/draw',label:'画一张能检查的电路图',tag:'电子实操'}],deliverable:'一页需求与验收清单 + 可读的原理图。'},
  {title:'PCB 布局、铺铜与制板检查',brief:'从封装到走线、回流和交接文件，先做能复核的检查。',items:[{kind:'make',id:'header'},{kind:'make',id:'outline'},{kind:'make',id:'copper'},{kind:'make',id:'handoff'}],extras:[{kind:'href',href:'#stm32/schematic',label:'原理图作业',tag:'课程'},{kind:'href',href:'#stm32/layout',label:'布局与检查',tag:'课程'},{kind:'href',href:'#stm32/route',label:'布线与回流',tag:'课程'}],deliverable:'PCB/Gerber/STEP 与一份核对记录。'},
  {title:'结构建模与装配',brief:'把板、孔、接口、外壳放到一个装配中检查。',items:[{kind:'make',id:'model'},{kind:'make',id:'sketch'},{kind:'make',id:'holes'},{kind:'make',id:'mates'},{kind:'make',id:'fit'}],extras:[{kind:'href',href:'#make/fit',label:'装配试验台',tag:'互动实验'}],deliverable:'参数化底板与干涉/插拔检查记录（含未验证项）。'},
  {title:'固件与板级联调',brief:'用最小固件验证灯、按键和串口链路。',items:[{kind:'make',id:'port'},{kind:'make',id:'duty'},{kind:'make',id:'queue'},{kind:'f103',id:'regbits'},{kind:'f103',id:'exti'},{kind:'guide',id:'output'},{kind:'guide',id:'pulse'}],extras:[{kind:'href',href:'#stm32/rails',label:'逐脚查电源和启动',tag:'课程'},{kind:'href',href:'#guide/loopback',label:'双通道回测',tag:'实验'}],deliverable:'能点灯、读按键并说明有效电平的固件与读数记录。'},
  {title:'排错与交付',brief:'把一次故障隔离过程和最终证据整理成作品卡。',items:[{kind:'studio',id:'lamp'},{kind:'studio',id:'key'},{kind:'kit',id:'scope'}],extras:[{kind:'href',href:'#studio',label:'工程排错工坊',tag:'验收'},{kind:'href',href:'#tests',label:'测验与复习',tag:'复习'}],deliverable:'排错记录、验收证据与复盘（写明仿真/离线/实物边界）。'}
 ],deliverables:['需求与验收清单','原理图与 PCB/装配检查记录','最小固件与读数/波形','一次故障隔离记录','复盘：已验证 / 未验证 / 下一步'],boundaries:['没有实物时只能提交离线审图与仿真记录，不能写成实测通过。','外站仿真（Wokwi 等）结果不计入本站实物证据。']},
 {id:'rover-parking',title:'移动机器人 · 视觉停车',short:'从差速底盘到图像时延，跑通一次闭环',track:'rover',audience:'想把轮速、通信、定位、估计和控制连成一套系统的人。',outcome:'用场景的 7 个阶段完成移动机器人闭环验收，留下能解释的日志和失败对照。',hours:'约 25–40 小时',tags:['移动机器人','闭环控制','视觉延迟','场景验收'],goal:'robot',resources:[
  [{kind:'href',href:'#drive',label:'差速底盘轨迹实验',tag:'互动实验'},{kind:'href',href:'#lab',label:'帧积压与双连杆',tag:'互动实验'},{kind:'unit',id:'1-5'}],
  [{kind:'href',href:'#guide/output',label:'GPIO 推挽与开漏',tag:'动手实验'},{kind:'unit',id:'9-3'},{kind:'href',href:'#drive',label:'轮速与轨迹',tag:'互动实验'}],
  [{kind:'f103',id:'idle'},{kind:'f103',id:'packet'},{kind:'guide',id:'mail'}],
  [{kind:'unit',id:'9-6'},{kind:'unit',id:'10-6'},{kind:'href',href:'#loop',label:'机器人闭环图',tag:'总览'}],
  [{kind:'unit',id:'11-6'},{kind:'unit',id:'14-5'},{kind:'href',href:'#trace',label:'逐帧联调实验',tag:'互动实验'}],
  [{kind:'unit',id:'14-8'},{kind:'unit',id:'8-8'},{kind:'href',href:'#studio',label:'工程排错工坊',tag:'验收'}],
  [{kind:'unit',id:'13-3'},{kind:'unit',id:'13-5'},{kind:'unit',id:'8-7'},{kind:'href',href:'#trace',label:'逐帧排查',tag:'互动实验'}]
 ],deliverables:['场景 7 阶段验收记录','一条端到端时间线/时延分解','一次失败对照与复盘','可展示的项目卡'],boundaries:['场景里的“我已完成验收”是学习者自评记录，不是平台认证。','仿真/回放结果不能写成实车实测；实车需另附条件与安全边界。']},
 {id:'arm-grasp',title:'机械臂 · 视觉抓取',short:'从运动学、闭环到视觉定位与技能调用',track:'arm',audience:'想探索机械臂、视觉抓取或具身智能应用的人。',outcome:'沿机械臂场景的 7 个阶段完成一次从运动学到视觉抓取的验收与复盘。',hours:'约 30–45 小时',tags:['机械臂','运动学','视觉抓取','ROS 2'],goal:'embodied',resources:[
  [{kind:'href',href:'#lab',label:'双连杆逆解实验',tag:'互动实验'},{kind:'unit',id:'9-6'}],
  [{kind:'guide',id:'pulse'},{kind:'guide',id:'loopback'},{kind:'href',href:'#drive',label:'轮速与轨迹',tag:'互动实验'}],
  [{kind:'f103',id:'idle'},{kind:'f103',id:'packet'},{kind:'guide',id:'mail'}],
  [{kind:'unit',id:'10-6'},{kind:'unit',id:'11-6'},{kind:'href',href:'#map',label:'应用场景',tag:'验收'}],
  [{kind:'unit',id:'10-5'},{kind:'unit',id:'13-3'},{kind:'href',href:'#trace',label:'逐帧联调实验',tag:'互动实验'}],
  [{kind:'unit',id:'8-9'},{kind:'unit',id:'14-9'},{kind:'unit',id:'12-7'}],
  [{kind:'unit',id:'12-7'},{kind:'unit',id:'13-5'},{kind:'unit',id:'14-8'}]
 ],deliverables:['场景 7 阶段验收记录','一份逆解/控制/视觉的对照记录','失败条件与边界说明','可展示的项目卡'],boundaries:['机械臂与视觉抓取涉及真实安全风险；本站场景与仿真不等于安全认证或真机泛化保证。','未完成的阶段照实标记，不用“看过”替代“验收”。']}
];

const archContracts=[
 {id:'flow',title:'站点全量回归',files:'tests/flow.cjs',command:'node tests/flow.cjs',expected:'所有分组输出 OK，退出码 0',covers:'路由、答题、笔记、导出、布局、STM32 合并导航等',limits:'验证站点逻辑与数据；不验证真实硬件。',href:'#labs'},
 {id:'arm',title:'双连杆逆解与可达性',files:'labs/arm.py',command:'python3 labs/arm.py',expected:'10 points passed',covers:'平面双连杆正逆解、边界与奇异位形',limits:'理想平面模型；不含关节限位、碰撞与实物误差。',href:'#lab'},
 {id:'f103replay',title:'串口采样与帧恢复',files:'examples/f103_replay.py',command:'python3 examples/f103_replay.py',expected:'输出半包、错行、过滤与恢复示例',covers:'f103 串口回放',limits:'主机回放，不代表目标板实测。',href:'#stm32/packet'},
 {id:'ledqueue',title:'LED 队列串口命令解析',files:'examples/led_queue.c',command:'cc -std=c11 -Wall -Wextra -Werror examples/led_queue.c -o /tmp/led_queue && /tmp/led_queue',expected:'断言通过，退出码 0',covers:'半包、错行、满队列与恢复',limits:'主机 C 模型；需本机 C 编译器，不等于板级实测。',href:'#make/queue'},
 {id:'workshop',title:'LED / PWM / DMA / 时间戳回放',files:'tests/workshop.py',command:'python3 tests/workshop.py',expected:'OK: LED, PWM, DMA and timestamp replay',covers:'工坊回放逻辑',limits:'模型回放，不是实测。',href:'#studio'},
 {id:'primer',title:'30 个 C11 预备课程序',files:'tests/primer.py',command:'python3 tests/primer.py',expected:'Exported 30 C11 desktop programs … OK: every C11 program matched the expected terminal output',covers:'预备课 C 程序输出',limits:'桌面 C 输出对照；不含硬件。',href:'#start/print'},
 {id:'mcu',title:'Arduino 主机桩与计数边界',files:'tests/mcu_host.py',command:'python3 tests/mcu_host.py',expected:'OK: pin CSV, host Arduino stubs, counter wrap, command timeout and ADC bounds',covers:'MCU 逻辑与边界',limits:'主机桩测试，不是 Arduino 实机；需支持 C++17 的 g++。',href:'#stm32/uno'},
 {id:'verify',title:'课程数据与 README 链接核对',files:'tests/verify_course.py',command:'python3 tests/verify_course.py',expected:'Ran 5 tests … OK',covers:'课程结构、题库与旧 ID 兼容',limits:'数据一致性检查，不评价教学效果。',href:'#courses'}
];

const archTools=[
 {id:'wokwi',name:'Wokwi',url:'https://wokwi.com/',tag:'外站 · 浏览器仿真',for:'STM32F103C8 / ESP32 / Arduino / RP2040',note:'支持 STM32F103C8、常用传感器、显示屏和逻辑分析仪。本页只提供入口与练习建议；Wokwi 的运行结果属于外站仿真，不是本站实测记录。',use:['STM32 与 Arduino 课：先按接线清单连线，再运行示例','需要保存/分享项目时请按 Wokwi 自身要求注册或登录']},
 {id:'circuitjs',name:'CircuitJS / Falstad',url:'https://falstad.com/circuit/',tag:'外站 · 电路仿真',for:'欧姆定律、RC、分压、开关与示波器波形',note:'浏览器中的动态电路仿真，可点击开关、拖动元件并观察电流/电压。适合电路预备课“先预测、再验证”；不替代实物测量。',use:['电路预备课：先算分压，再在示例电路里改电阻观察','把读数记入实验笔记，并注明“CircuitJS 仿真”']},
 {id:'tinkercad',name:'Tinkercad Circuits',url:'https://www.tinkercad.com/circuits',tag:'外站 · 虚拟面包板',for:'面包板、Arduino、Micro:bit 电路入门',note:'拖放器件、连线和代码仿真，适合把面包板接线搬到屏幕上；保存/上课可能需要 Autodesk 账号。外站结果不计入本站实测记录。',use:['面包板接线与按键/限流 LED 练习','先预测现象，再运行电路核对']}
];

const archEvidenceTone={E0:'neutral',E1:'green',E2:'blue',E3:'amber'};

function archEvidence(id){return archEvidenceLevels.find(x=>x.id===id)||null}
function archGoal(id){return archGoals.find(g=>g.id===id)||null}
function archCapstone(id){return archCapstones.find(c=>c.id===id)||null}
function archTool(id){return archTools.find(t=>t.id===id)||null}

function archTrackStageDone(key,stage){
 const x=key==='arm'?state:state.tracks?.[key];
 return !!(x?.done&&x.done[stage]);
}

function archDone(kind,id,extra){
 if(kind==='zero'){if(!state.zeroBasicsV1||!state.zeroBasicsV1.pages)return false;return typeof zDone==='function'&&zDone(id)}
 if(kind==='f103')return typeof fDone==='function'&&fDone(id);
 if(kind==='unit')return !!(learning?.done?.[id]||learning?.scores?.[id]===0);
 if(kind==='guide')return typeof labStatus==='function'&&labStatus(id)==='已通过';
 if(kind==='kit')return !!state.electronics?.[id]?.passed;
 if(kind==='make')return !!state.makeV1?.[id]?.ok;
 if(kind==='studio'){if(!state.workshopV1||!state.workshopV1.cases)return false;return typeof swDone==='function'&&swDone(id)>0}
 if(kind==='track')return archTrackStageDone(id,extra??0);
 return false;
}

function archRef(raw){
 const kind=raw.kind,id=raw.id,extra=raw.extra;
 if(kind==='href')return {href:raw.href||'#home',label:raw.label||raw.href||'',tag:raw.tag||'链接',done:false};
 if(kind==='zero'){
  const t=typeof zLessons!=='undefined'?zLessons.find(x=>x.id===id):null;
  return {href:'#start/'+id,label:t?.title||id,tag:'零基础预备课',done:archDone(kind,id,extra)};
 }
 if(kind==='f103'){
  const label=typeof fName==='function'?fName(id):null;
  return {href:'#stm32/'+id,label:label||id,tag:'STM32',done:archDone(kind,id,extra)};
 }
 if(kind==='unit'){
  const t=typeof getLesson==='function'?getLesson(id):null;
  return {href:'#unit/'+id,label:t?.row?.[0]||id,tag:'技术栈课程',done:archDone(kind,id,extra)};
 }
 if(kind==='guide'){
  const g=typeof guides!=='undefined'?guides[id]:null;
  return {href:'#guide/'+id,label:g?.label||id,tag:'动手实验',done:archDone(kind,id,extra)};
 }
 if(kind==='kit'){
  const r=typeof kitRows!=='undefined'?kitRows.find(x=>x[0]===id):null;
  return {href:'#electronics/'+id,label:r?.[1]||id,tag:'电子实操',done:archDone(kind,id,extra)};
 }
 if(kind==='make'){
  const t=typeof mkGet==='function'?mkGet(id):null;
  return {href:'#make/'+id,label:t?.title||id,tag:'制作实操',done:archDone(kind,id,extra)};
 }
 if(kind==='studio'){
  const row=typeof swCases!=='undefined'?swCases[id]:null;
  const v=extra??0;
  return {href:'#studio/'+id+v,label:row?.title||id,tag:'工程排错',done:archDone(kind,id,extra)};
 }
 if(kind==='track'){
  const key=id,stage=extra??0;
  let label=key;
  if(typeof tracks!=='undefined'&&tracks[key])label=tracks[key].title;
  let step=key;
  if(key==='arm'){
   if(typeof armStages!=='undefined'&&armStages[stage])step=armStages[stage][1];
  }else if(tracks?.[key]?.steps?.[stage]){step=tracks[key].steps[stage][0];}
  return {href:'#map',label:label+' · '+step,tag:'应用场景',done:archDone(kind,id,extra)};
 }
 return {href:'#home',label:id||kind,tag:'链接',done:false};
}

function archResolveRefs(refs){return (refs||[]).map(archRef)}
function archStats(items){
 const total=items.length,done=items.filter(x=>x.done).length;
 return {total,done,pct:total?Math.round(100*done/total):0};
}
function archGoalView(goal){
 if(typeof goal==='string')goal=archGoal(goal);
 if(!goal)return null;
 const stages=goal.stages.map(s=>{
  const items=archResolveRefs(s.items);
  return {title:s.title,brief:s.brief,deliverable:s.deliverable,items,extras:archResolveRefs(s.extras),progress:archStats(items)};
 });
 return {...goal,stages,progress:archStats(stages.flatMap(s=>s.items))};
}
function archCapstoneView(cap){
 if(typeof cap==='string')cap=archCapstone(cap);
 if(!cap)return null;
 let raws;
 if(cap.track){
  const t=cap.track==='arm'?null:tracks[cap.track];
  const titles=cap.track==='arm'?armStages.map(s=>[s[1],s[2]]):t.steps.map(s=>[s[0],s[1]]);
  raws=titles.map(([title,brief],i)=>({
   title,brief:brief||'',
   items:[{kind:'track',id:cap.track,extra:i}],
   extras:cap.resources?.[i]||[],
   deliverable:'完成本阶段验收，并在笔记里留下条件、读数与结论。'
  }));
 }else{raws=cap.steps;}
 const steps=raws.map(s=>{
  const items=archResolveRefs(s.items);
  return {title:s.title,brief:s.brief,items,extras:archResolveRefs(s.extras),deliverable:s.deliverable,progress:archStats(items)};
 });
 return {...cap,steps,progress:archStats(steps.flatMap(s=>s.items))};
}
function archAllGoalViews(){return archGoals.map(archGoalView)}
function archAllCapstoneViews(){return archCapstones.map(archCapstoneView)}
function archRouteTabs(active){
 const tabs=[['plan','按目标选路线','4 条目标路线 · 按想做出的东西'],['road','按起点看路线图','3 条经验路线 · 学科全景 · 路线图']];
 return '<nav class="archRouteTabs" aria-label="学习路线视角"><span class="archRouteTabsLabel">学习路线</span>'+tabs.map(([id,label,note])=>'<a class="archRouteTab'+(active===id?' is-on':'')+'" href="#'+id+'"'+(active===id?' aria-current="page"':'')+'><b>'+label+'</b><small>'+note+'</small></a>').join('')+'<a class="archRouteMapLink" href="#learn">← 回学习地图</a></nav>';
}
