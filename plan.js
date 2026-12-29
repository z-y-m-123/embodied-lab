// #plan — 学习路线（第四版）：每条路线 = 外部公认主课 1:1 + 每个阶段“先看 → 再做 → 交付”。
// 不再在路线页里混入零散内部知识点、题库或前置不明的条目。本站内部课程降级为可选补充（details）。
// 只读渲染：不写 state、不调用 save()、不新增完成规则。

const archPlanTracks=[
 {id:'robot',tone:'blue',num:'01',title:'零基础 → 机器人全栈',short:'从第一行 C 到一辆能停准的小车',tag:'零基础首选',
  who:'没写过或刚开始学编程，想同时接触代码、电路和机器人。',
  need:'会电脑基本操作即可；不需要编程或电路基础。',
  outcome:'能读懂 C 程序与基础电路，用 STM32 完成输入输出、PWM/ADC 与串口，最后在场景里完成一辆视觉停车小车。',
  hours:'约 80–120 小时，跟着主课走，按自己的节奏推进。',
  capstone:'rover-parking',capTitle:'移动机器人 · 视觉停车',
  courses:[
   {name:'翁恺《C 语言程序设计》',by:'浙江大学 · 翁恺',platform:'B站完整版 · MOOC',href:'https://www.bilibili.com/video/BV1YW411x7eN/',why:'国内公认的 C 入门课：从变量、循环讲到指针；先看入门部分就够用。'},
   {name:'江协科技《STM32 入门教程》',by:'江协科技（江科大）',platform:'B站 · 50 集',href:'https://www.bilibili.com/video/BV1th411z7sn',why:'F103 零基础主线，从建工程到外设一路跟做；路线前四个阶段都靠它。'},
   {name:'DR_CAN 控制理论',by:'DR_CAN',platform:'B站合集（搜索）',href:'https://search.bilibili.com/all?keyword=DR_CAN%20%E8%87%AA%E5%8A%A8%E6%8E%A7%E5%88%B6%E5%8E%9F%E7%90%86',why:'把 PID、反馈与延迟讲成直觉；只做控制阶段，不要求先学高数。'},
   {name:'鱼香ROS《动手学 ROS2》',by:'鱼香ROS',platform:'开源在线书',href:'https://fishros.com/d2lros2',why:'选学：想做 ROS 2 建图/导航时再读；先跳过不影响完成小车。'}
  ],
  stages:[
   {title:'C 语言与电路入门',goal:'先能写一个小程序，并看懂 LED 回路的电流和限流电阻。',prereq:'无；会电脑基本操作即可。',
    watch:{name:'翁恺《C 语言程序设计》· 入门部分',where:'B站完整版',href:'https://www.bilibili.com/video/BV1YW411x7eN/',range:'变量、判断、循环、函数、数组；能独立写出小程序后，指针/文件可留到路线 B 或作品阶段',hint:'不用一天看完；每周按合集顺序看 2–3 段，边看边敲。'},
    backup:{name:'太极创客《零基础入门学用 Arduino》· 基础知识',href:'https://www.bilibili.com/video/BV164411J7GE/',note:'完全没碰过电路时，先看几集建立硬件直觉。'},
    todo:['在电脑上写一个「读入数值、判断范围、输出结果」的小程序，运行成功。','找一张 LED 电路图，用工程师工具箱的 LED 限流算一次电阻，写下算式。'],
    deliver:'一段可运行的 C 程序 + 一页 LED 限流计算（图或算式、结论）。',
    opt:[['#start','本站预备课（可选）'],['#toolbox','工程师工具箱（可选）']]},
   {title:'STM32 入门：点灯、按键、串口',goal:'跑通“建工程 → 点灯 → 按键输入 → 串口输出”这一条线。',prereq:'看过上一阶段；会用 C 的变量与循环。',
    watch:{name:'江协科技《STM32 入门教程》· 建工程 / GPIO / 按键 / 串口部分',where:'B站 · 江协科技',href:'https://www.bilibili.com/video/BV1th411z7sn',range:'按合集顺序：环境与工程 → GPIO 输出 → 按键输入 → 串口；先不跳看定时器/ADC',hint:'用同一块 F103 板或江协资料包；卡住先记下来，不要切去别的课。'},
    backup:{name:'野火小智《7 天入门 STM32》',href:'https://www.bilibili.com/video/BV1ZmGQzsE4N',note:'需要第二遍讲解或换一块板时再用。'},
    todo:['点亮一颗 LED；按键控制 LED 亮灭；串口打印一句“hello + 当前计数”。','写清接线、引脚和现象；没有板就按视频完成代码与接线草图，并标注“未上板”。'],
    deliver:'一个能复现的下载、点灯、按键、串口现象记录（含引脚与接线）。',
    opt:[['#stm32','本站 STM32 补充实验（可选）'],['#electronics/blink','本站电子实操（可选）']]},
   {title:'定时器、PWM、ADC 与传感器',goal:'让芯片能定时、能输出 PWM、能读模拟量。',prereq:'上一阶段能点灯、读按键、串口输出。',
    watch:{name:'江协科技《STM32 入门教程》· 定时器 / PWM / ADC 部分',where:'B站 · 江协科技',href:'https://www.bilibili.com/video/BV1th411z7sn',range:'按合集定位：定时器中断 → PWM 输出 → ADC 单/多通道；输入捕获与编码器可留到下一阶段',hint:'每看一节改一个参数：频率、占空比或采样通道，并记录读数。'},
    backup:{name:'野火小智《7 天入门 STM32》· 外设部分',href:'https://www.bilibili.com/video/BV1ZmGQzsE4N',note:'某个外设没看懂时的第二视角。'},
    todo:['用 PWM 做一次 LED 呼吸灯或电机调速，记录频率与占空比。','用 ADC 读一次电位器/光敏/电池分压，对照估算值解释偏差。'],
    deliver:'一组 PWM 与 ADC 读数记录（输入、计算值、实际值、偏差原因）。',
    opt:[['#toolbox','工具箱 · PWM / ADC（可选）'],['#analog','数模电基础对应讲（可选）']]},
   {title:'反馈、PID 与实时',goal:'理解“采样—计算—输出—反馈”，能解释延迟为什么会停不准。',prereq:'会看周期/占空比读数；不需要先学控制数学。',
    watch:{name:'DR_CAN 控制理论 · PID / 反馈控制合集',where:'B站 · 搜索 DR_CAN',href:'https://search.bilibili.com/all?keyword=DR_CAN%20%E8%87%AA%E5%8A%A8%E6%8E%A7%E5%88%B6%E5%8E%9F%E7%90%86',range:'反馈、PID 直观理解、参数影响；先看前几讲建立直觉，数学推导可后补',hint:'不要求手推公式；先能解释 P/I/D 各自变大会怎样。'},
    backup:{name:'鱼香ROS《动手学 ROS2》· 机器人控制章节',href:'https://fishros.com/d2lros2',note:'以后走 ROS 2 路线时再深入。'},
    todo:['打开本站闭环仿真 #bench，预测延迟变大时小车会冲过头还是提前停；只改一个参数验证。','把“预测 → 改了什么 → 结果 → 解释”写成四行记录。'],
    deliver:'一次控制参数或延迟对照记录（预测、结果、解释）。',
    opt:[['#bench','闭环仿真（本站）'],['#unit/1-5','主课程：让小车停在目标前（可选）']]},
   {title:'移动机器人作品',goal:'把前面学到的东西收成一件能展示的作品。',prereq:'至少完成上一阶段的仿真/控制记录；不要求先学 ROS。',
    watch:{name:'鱼香ROS《动手学 ROS2》· 选学',where:'开源在线书',href:'https://fishros.com/d2lros2',range:'要走建图/导航时读「ROS2 基础 → 建图导航」；只做小车停车仿真可先跳过',hint:'不要因为“还有 ROS 没学”就不开始作品；先按作品阶段做出第一版。'},
    backup:{name:'古月居《ROS2 入门 21 讲》',href:'https://www.bilibili.com/video/BV16B4y1Q7jQ',note:'需要视频系统讲 ROS 2 基础时再看。'},
    todo:['打开「作品中心 → 移动机器人 · 视觉停车」，按阶段 1→7 做场景验收；每次只交一个阶段的东西。','至少留下一次失败对照（遮挡 / 延迟 / 参数变化）与复盘。'],
    deliver:'作品卡 + 7 个场景验收记录 + 一次失败对照复盘。',
    opt:[['#capstones/rover-parking','打开作品：视觉停车'],['#map','应用场景 · 移动机器人（可选）']]}
  ]},
 {id:'firmware',tone:'teal',num:'02',title:'嵌入式软件 / 固件',short:'把外设、实时任务和可靠性做扎实',tag:'会一点 C / Arduino',
  who:'会一点 C 或做过 Arduino，想把 MCU 做成可交付固件。',
  need:'会 C 的变量、循环、函数；做过 Arduino 更容易上手。',
  outcome:'能独立配置 STM32 外设，写中断与实时任务，处理通信、看门狗与掉电保存，并完成灯键板的板级联调。',
  hours:'约 90–140 小时；已有基础可跳过前面会的部分。',
  capstone:'light-board',capTitle:'灯键板全栈交付',
  courses:[
   {name:'翁恺《C 语言程序设计》· 进阶部分',by:'浙江大学 · 翁恺',platform:'B站完整版',href:'https://www.bilibili.com/video/BV1YW411x7eN/',why:'指针、结构体、位运算与文件；写固件前必须真懂的部分。'},
   {name:'江协科技《STM32 入门教程》',by:'江协科技（江科大）',platform:'B站 · 50 集',href:'https://www.bilibili.com/video/BV1th411z7sn',why:'外设、定时器、PWM、ADC、串口/I²C/SPI 的主线；按合集顺序看。'},
   {name:'野火 FreeRTOS 教程',by:'野火',platform:'B站合集（搜索）',href:'https://search.bilibili.com/all?keyword=%E9%87%8E%E7%81%AB%20FreeRTOS%20%E5%86%85%E6%A0%B8%E5%AE%9E%E7%8E%B0%E4%B8%8E%E5%BA%94%E7%94%A8%E5%BC%80%E5%8F%91%E5%AE%9E%E6%88%98',why:'RTOS 任务、队列、通知与调度；做实时任务阶段再看。'},
   {name:'嘉立创 EDA 官方教程',by:'嘉立创 EDA',platform:'官方文档 / B站',href:'https://docs.lceda.cn/',why:'原理图、PCB 与打样；做灯键板联调阶段用。'},
   {name:'硬件茶谈《硬件工程师入门教程》',by:'硬件茶谈',platform:'B站合集（搜索）',href:'https://search.bilibili.com/all?keyword=%E7%A1%AC%E4%BB%B6%E8%8C%B6%E8%B0%88%20%E7%A1%AC%E4%BB%B6%E5%B7%A5%E7%A8%8B%E5%B8%88%E5%85%A5%E9%97%A8%E6%95%99%E7%A8%8B',why:'电源、保护、焊接与硬件调试的直觉；做板级阶段配合看。'}
  ],
  stages:[
   {title:'C 基础与板级入门',goal:'把指针、结构体、位运算学扎实，并能独立建一个 STM32 工程。',prereq:'会 C 的变量与循环；没做过 STM32 也可以从这里开始。',
    watch:{name:'翁恺《C 语言程序设计》· 进阶（指针 / 结构体 / 位运算 / 文件）',where:'B站完整版',href:'https://www.bilibili.com/video/BV1YW411x7eN/',range:'指针、结构体、位运算、文件；遇到实际工程用到哪块补哪块',hint:'每学一个概念，立刻在 STM32 工程里找一个真实用法。'},
    backup:{name:'江协科技《STM32 入门教程》· 建工程 / GPIO',href:'https://www.bilibili.com/video/BV1th411z7sn',note:'没建过 STM32 工程时，先跟一遍建工程与点灯。'},
    todo:['独立建一个工程：按键计数、串口输出计数值；能解释每个全局变量与指针的用途。','把编译错误、接线问题与解决过程记成一条笔记。'],
    deliver:'可编译工程 + 一页“变量 / 指针 / 寄存器”解释。',
    opt:[['#start','本站预备课 C 语言部分（可选）'],['#stm32/regbits','本站 STM32 寄存器课（可选）']]},
   {title:'外设与时序',goal:'让时钟、中断、定时器、PWM 与 ADC 按你的时序工作。',prereq:'能独立建工程并点灯。',
    watch:{name:'江协科技《STM32 入门教程》· 定时器 / 中断 / PWM / ADC 章节',where:'B站 · 江协科技',href:'https://www.bilibili.com/video/BV1th411z7sn',range:'按合集定位：中断 → 定时器 → PWM → ADC → 输入捕获/编码器',hint:'每个外设都回答：谁触发、周期多少、在哪里读结果。'},
    backup:{name:'野火小智《7 天入门 STM32》',href:'https://www.bilibili.com/video/BV1ZmGQzsE4N',note:'需要第二视角时对照。'},
    todo:['用定时器中断做 1 ms 节拍：采样 ADC、输出 PWM，并在串口打印数据。','记录定时周期、实测值与理论误差；有示波器就补一张波形。'],
    deliver:'时序表 + 一组采样/PWM 数据（或波形截图）。',
    opt:[['#toolbox','工具箱 · PWM / ADC（可选）'],['#electronics/scope','本站电子实操：示波器（可选）']]},
   {title:'通信、显示与存储',goal:'把传感器/显示屏通过 UART、I²C、SPI 接进系统，并能定义协议帧。',prereq:'会用定时器和串口。',
    watch:{name:'江协科技《STM32 入门教程》· 串口 / I²C / SPI 章节',where:'B站 · 江协科技',href:'https://www.bilibili.com/video/BV1th411z7sn',range:'串口收发 → I²C 读传感器/OLED → SPI 读写 Flash；先各跑通一个设备',hint:'先跑通例程，再改成自己的数据格式；不要同时换三块屏。'},
    backup:{name:'野火小智《7 天入门 STM32》· 通信部分',href:'https://www.bilibili.com/video/BV1ZmGQzsE4N',note:'时序图看不懂时的第二讲解。'},
    todo:['接一个 I²C 传感器或 OLED，把读数发到串口；定义一帧“帧头 + 长度 + 数据 + 校验”。','记录一次通信失败：是地址、上拉、时序还是线材？'],
    deliver:'一页帧格式说明 + 一次通信/读数记录 + 一次失败排查。',
    opt:[['#electronics/uart','本站串口实操（可选）'],['#analog/d9','数模电：串行接口（可选）']]},
   {title:'RTOS 与可靠性',goal:'把任务拆开、按时执行，并给掉电/超时留下恢复办法。',prereq:'能写裸机外设程序；不要求先学 RTOS。',
    watch:{name:'野火 FreeRTOS 教程',where:'B站合集（搜索）',href:'https://search.bilibili.com/all?keyword=%E9%87%8E%E7%81%AB%20FreeRTOS%20%E5%86%85%E6%A0%B8%E5%AE%9E%E7%8E%B0%E4%B8%8E%E5%BA%94%E7%94%A8%E5%BC%80%E5%8F%91%E5%AE%9E%E6%88%98',range:'任务创建与切换 → 队列/信号量 → 任务通知 → 看门狗与内存',hint:'只挑当前需要的 2–3 个机制；不要第一天就啃完内核源码。'},
    backup:{name:'正点原子 FreeRTOS 教程',href:'https://search.bilibili.com/all?keyword=%E6%AD%A3%E7%82%B9%E5%8E%9F%E5%AD%90%20FreeRTOS%20%E6%95%99%E7%A8%8B',note:'另一套讲解与例程，按需对照。'},
    todo:['把上一阶段功能拆成 2 个任务：一个采样、一个通信；用队列或通知传数据。','加一个看门狗，并模拟一次任务卡死或掉电，写下恢复过程。'],
    deliver:'任务时序图 + 一次看门狗/掉电/回滚故障复盘。',
    opt:[['#stm32/notify','本站 STM32 任务通知（可选）'],['#guide/rtos','本站 FreeRTOS 实验（可选）']]},
   {title:'灯键板作品',goal:'把原理图、布局、固件与故障隔离放到同一块板上。',prereq:'完成任一外设任务；不要求先画过 PCB。',
    watch:{name:'嘉立创 EDA 官方教程',where:'官方文档 / B站',href:'https://docs.lceda.cn/',range:'新建工程 → 元件库 → 原理图 → PCB 布局布线 → DRC/Gerber',hint:'边看边画自己的灯键板，不要只收藏教程。'},
    backup:{name:'硬件茶谈《硬件工程师入门教程》',href:'https://search.bilibili.com/all?keyword=%E7%A1%AC%E4%BB%B6%E8%8C%B6%E8%B0%88%20%E7%A1%AC%E4%BB%B6%E5%B7%A5%E7%A8%8B%E5%B8%88%E5%85%A5%E9%97%A8%E6%95%99%E7%A8%8B',note:'配合电源、保护、焊接与调试部分看。'},
    todo:['打开「作品中心 → 灯键板全栈交付」，按阶段 1→5 依次完成原理/布局/固件/排错；与硬件路线共用这一件作品，侧重固件与可靠性。','至少隔离一次真实或模拟故障（灯不亮 / 按键异常 / 串口无响应），留下测点与结论。'],
    deliver:'作品卡 + 原理/布局核对记录 + 固件现象 + 一次故障隔离复盘。',
    opt:[['#capstones/light-board','打开作品：灯键板全栈交付'],['#studio','五级排错（可选）']]}
  ]},
 {id:'embodied',tone:'violet',num:'03',title:'机器人系统集成 / 具身智能',short:'把感知、通信、估计、控制和场景验收串起来',tag:'会编程 / 做过 AI',
  who:'会编程、做过 AI 项目，或希望转向 ROS / 机器人系统集成。',
  need:'会一门编程语言（Python 或 C++）和基本 Linux 命令；不要求先学机器人学。',
  outcome:'能用 ROS 2 搭起节点与仿真，理解机器人运动学与控制，完成视觉感知实验，并交付机械臂视觉抓取作品。',
  hours:'约 70–120 小时；按已有编程与 AI 基础调整。',
  capstone:'arm-grasp',capTitle:'机械臂 · 视觉抓取',
  courses:[
   {name:'古月居《ROS2 入门 21 讲》',by:'古月居',platform:'B站 · 21 讲',href:'https://www.bilibili.com/video/BV16B4y1Q7jQ',why:'中文 ROS 2 入门最系统的视频之一：节点、话题、服务、参数、Launch。'},
   {name:'鱼香ROS《动手学 ROS2》',by:'鱼香ROS',platform:'开源在线书（Humble）',href:'https://fishros.com/d2lros2',why:'开源社区持续更新的中文教程：通信、URDF、仿真、Nav2、MoveIt2、MicroROS。'},
   {name:'林沛群《机器人学之运动学》',by:'台湾大学 · 林沛群',platform:'B站搬运 / Coursera',href:'https://www.bilibili.com/video/BV1v4411H7ez',why:'把坐标变换、正/逆运动学、Jacobian 讲清楚；做机械臂必须补。'},
   {name:'李沐《动手学深度学习》',by:'跟李沐学 AI',platform:'开源教材 + B站',href:'https://zh.d2l.ai/',why:'CNN/检测/分割等视觉基础，先挑需要的章节看，配合 B站视频。'},
   {name:'DR_CAN 控制理论',by:'DR_CAN',platform:'B站合集（搜索）',href:'https://search.bilibili.com/all?keyword=DR_CAN%20%E8%87%AA%E5%8A%A8%E6%8E%A7%E5%88%B6%E5%8E%9F%E7%90%86',why:'反馈、PID、状态空间；做到运动控制时按需回看。'}
  ],
  stages:[
   {title:'ROS 2 与 Linux 基础',goal:'能装好 ROS 2，跑通一个发布者/订阅者，并看懂话题数据。',prereq:'会一门编程语言、会用终端；不要求先学机器人学。',
    watch:{name:'古月居《ROS2 入门 21 讲》',where:'B站 · 古月居',href:'https://www.bilibili.com/video/BV16B4y1Q7jQ',range:'按合集顺序：节点 → 话题 → 服务 → 参数 → Launch；先把前几讲跑通',hint:'边看边在自己的电脑/WSL2 里敲；不要只看不装。'},
    backup:{name:'鱼香ROS《动手学 ROS2》· 第 1 章',href:'https://fishros.com/d2lros2',note:'安装卡住或需要文字版步骤时对照。'},
    todo:['在 Ubuntu / WSL2（或 Docker）安装 ROS 2 Humble，跑通 talker 与 listener。','用 ros2 topic echo 记录一段话题数据，画出节点与话题关系。'],
    deliver:'一段 ros2 topic echo 输出 + 节点/话题关系图 + 安装踩坑记录。',
    opt:[['#system/linux-workshop','从环境安装到真实字符设备 · 逐步实训'],['#system/linux','Linux 应用与嵌入式进阶 · 百问网对照'],['#system/ros','ROS 2 系统课程实验册'],['#system/field-course','原创跨技术栈工程实训'],['#stm32/idle','本站 STM32 串口空闲中断（可选）']]},
   {title:'ROS 2 通信与机器人建模',goal:'能用 URDF 描述一个机器人，并在 RViz/Gazebo 里看到它。',prereq:'跑通过节点/话题/服务。',
    watch:{name:'鱼香ROS《动手学 ROS2》· 通信 / URDF / 仿真章节',where:'开源在线书',href:'https://fishros.com/d2lros2',range:'按在线书目录：通信机制 → 机器人建模 URDF → Gazebo 仿真',hint:'先跑通两轮小车 URDF 即可；机械臂 URDF 可留到作品阶段。'},
    backup:{name:'古月居《ROS2 入门 21 讲》· 建模/仿真相关讲',href:'https://www.bilibili.com/video/BV16B4y1Q7jQ',note:'需要视频演示时对照。'},
    todo:['写一个两轮小车（或 2-DOF 机械臂）的 URDF，在 RViz 中显示并通过 joint_state_publisher 转动关节。','可选：在 Gazebo 中加载并让它动起来，记录一次异常（模型抖动/坐标方向错）。'],
    deliver:'URDF 文件 + RViz/Gazebo 截图 + 坐标系说明。',
    opt:[['#system/package','功能包工程练习'],['#system/gazebo','Gazebo 时钟与传感器'],['#system/navcost','Nav2 代价地图'],['#map','本站应用场景（可选）'],['#bench','闭环仿真（可选）']]},
   {title:'运动学与控制',goal:'能手算/代码验证一个简单的正逆运动学，并理解反馈控制。',prereq:'会矩阵乘法与 Python；不要求先修机器人学。',
    watch:{name:'林沛群《机器人学之运动学》',where:'B站搬运 / Coursera',href:'https://www.bilibili.com/video/BV1v4411H7ez',range:'按课程顺序：位置/姿态 → 齐次变换 → 正运动学 → 逆运动学 → 速度/Jacobian；先把 2D/2-DOF 例子弄懂',hint:'每讲只跟一个算例：2-DOF 平面机械臂最好。'},
    backup:{name:'DR_CAN 控制理论 + PythonRobotics',href:'https://atsushisakai.github.io/PythonRobotics/',note:'DR_CAN 看 PID/反馈直觉；PythonRobotics 看可运行代码。'},
    todo:['推导 2-DOF 平面机械臂的正/逆运动学，并用 Python 验证一组角度↔末端坐标。','读一个 PythonRobotics 的路径跟踪例子，改一个参数并记录轨迹变化。'],
    deliver:'一页推导/代码 + 一组角度↔位置对照结果 + 一次参数变化记录。',
    opt:[['#system/robot','机器人学系统实验'],['#toolbox','工程师工具箱（可选）'],['#unit/9-4','主课程：PID 与控制（可选）']]},
   {title:'视觉感知与具身智能',goal:'让相机“看见”目标，并能说清帧率、延迟和误差。',prereq:'会 Python；不要求先学深度学习数学。',
    watch:{name:'李沐《动手学深度学习》· CNN / 检测 / 分割相关章节',where:'开源教材 + B站',href:'https://zh.d2l.ai/',range:'按教材目录挑：卷积 → 现代 CNN → 目标检测/分割；先跑通一个预训练模型，不从头训',hint:'不要从反向传播推导开始；先跑通，再回头理解。'},
    backup:{name:'Hugging Face LeRobot（开源项目）',href:'https://github.com/huggingface/lerobot',note:'想看真实机器人学习/遥操作/数据集时再读；作为开源社区进阶参考。'},
    todo:['用摄像头或一段公开视频做一次颜色跟踪/目标检测，记录帧率与端到端延迟。','把“看到目标 → 发出指令”的链路画出来，标明哪一步最慢、误差来自哪里。'],
    deliver:'检测/跟踪截图或短视频 + 帧率/延迟/误差分析 + 系统链路图。',
    opt:[['#system/ai','感知与具身智能系统实验'],['#map','本站应用场景 · 机械臂（可选）'],['#analog','数模电：采样与 ADC（可选）']]},
   {title:'机械臂视觉抓取作品',goal:'在场景里完成一次从“看到”到“抓到”的闭环验收。',prereq:'跑通过 RViz/Gazebo、会写一个简单控制脚本；不要求先有真实机械臂。',
    watch:{name:'鱼香ROS《动手学 ROS2》· MoveIt2 / 视觉抓取章节',where:'开源在线书',href:'https://fishros.com/d2lros2',range:'MoveIt2 规划 → 机械臂运动 → 视觉抓取/相机标定相关章节；先跑通官方例程再改',hint:'先仿真通过，再考虑实物；不要把仿真结果写成实测。'},
    backup:{name:'MoveIt 2 官方文档',href:'https://moveit.picknik.ai/',note:'API/配置卡住时查官方文档。'},
    todo:['打开「作品中心 → 机械臂 · 视觉抓取」，按阶段 1→7 做场景验收；每次只推进一个阶段。','至少留下一次失败对照（抓偏/遮挡/延迟/标定误差）与复盘。'],
    deliver:'作品卡 + 7 个阶段验收记录 + 一次失败对照复盘（仿真/实测分开写）。',
    opt:[['#capstones/arm-grasp','打开作品：机械臂 · 视觉抓取'],['#studio','五级排错（可选）']]}
  ]},
 {id:'hardware',tone:'amber',num:'04',title:'硬件设计与装配',short:'从原理图、PCB 到 SolidWorks 装配和测试',tag:'想画板 / 做结构',
  who:'喜欢电子或结构，想自己画一块板并完成装配；没有开发板也能先做。',
  need:'会电脑基本操作；不需要编程基础（会一点 C 更好）。',
  outcome:'能读懂基础电路，用嘉立创 EDA 完成原理图、PCB 与打样，能焊接/装配并排查常见硬件故障。',
  hours:'约 45–80 小时；按 EDA / SolidWorks 基础调整。',
  capstone:'light-board',capTitle:'灯键板全栈交付',
  courses:[
   {name:'硬件茶谈《硬件工程师入门教程》',by:'硬件茶谈',platform:'B站合集（搜索）',href:'https://search.bilibili.com/all?keyword=%E7%A1%AC%E4%BB%B6%E8%8C%B6%E8%B0%88%20%E7%A1%AC%E4%BB%B6%E5%B7%A5%E7%A8%8B%E5%B8%88%E5%85%A5%E9%97%A8%E6%95%99%E7%A8%8B',why:'用动画把电阻、电容、二极管、MOS、电源和保护讲清楚；硬件入门首选。'},
   {name:'嘉立创 EDA 官方教程',by:'嘉立创 EDA',platform:'官方文档 / B站',href:'https://docs.lceda.cn/',why:'从建工程、画原理图到 PCB 打样与 Gerber 的官方一手教程。'},
   {name:'太极创客《零基础入门学用 Arduino》',by:'太极创客',platform:'B站 · 四部分',href:'https://www.bilibili.com/video/BV164411J7GE/',why:'选学：完全没接过电路时，跟着接几根线建立直觉。'},
   {name:'立创开源硬件平台',by:'立创开源',platform:'开源社区',href:'https://oshwhub.com/',why:'看真实开源项目的原理图、PCB、BOM 与复刻记录；做灯键板前找参考。'}
  ],
  stages:[
   {title:'电路与器件基础',goal:'能读懂 LED/按键/分压电路，并会算限流电阻与电流。',prereq:'无；不需要编程基础。',
    watch:{name:'硬件茶谈《硬件工程师入门教程》· 电阻 / 电容 / 二极管 / MOS / 电源部分',where:'B站合集（搜索）',href:'https://search.bilibili.com/all?keyword=%E7%A1%AC%E4%BB%B6%E8%8C%B6%E8%B0%88%20%E7%A1%AC%E4%BB%B6%E5%B7%A5%E7%A8%8B%E5%B8%88%E5%85%A5%E9%97%A8%E6%95%99%E7%A8%8B',range:'先看电阻、电容、二极管、三极管/MOS、电源与保护；运放/信号调理可留到需要时',hint:'看一节，就在面包板/Wokwi/CircuitJS 上验证一个电路。'},
    backup:{name:'太极创客《零基础入门学用 Arduino》· 基础知识',href:'https://www.bilibili.com/video/BV164411J7GE/',note:'需要先建立接线与上电直觉时看。'},
    todo:['读一张 LED + 按键电路图，算一次限流电阻与上拉/下拉电阻。','在面包板、Wokwi 或 CircuitJS 上搭出来，记录亮灭/压降；不把仿真写成实测。'],
    deliver:'读图笔记 + 限流/上拉计算 + 一次验证记录（注明仿真或实物）。',
    opt:[['#analog','数模电基础对应讲（可选）'],['#toolbox','工程师工具箱 · LED 限流（可选）']]},
   {title:'读图与嘉立创 EDA',goal:'能在嘉立创 EDA 里画出可检查的原理图并导出 BOM。',prereq:'能读懂基础元件和网络；不要求先画过板。',
    watch:{name:'嘉立创 EDA 官方教程 · 新建工程 / 元件库 / 原理图 / 封装',where:'官方文档 / B站',href:'https://docs.lceda.cn/',range:'建工程 → 放置器件 → 连线与网络标签 → 封装检查 → BOM/网表导出',hint:'直接拿灯键板练手，不要另找玩具电路。'},
    backup:{name:'B站搜索：嘉立创EDA 快速入门',href:'https://search.bilibili.com/all?keyword=%E5%98%89%E7%AB%8B%E5%88%9BEDA%20%E5%BF%AB%E9%80%9F%E5%85%A5%E9%97%A8',note:'官方文档看不动时，跟着视频点一遍。'},
    todo:['在嘉立创 EDA 新建灯键板工程：电源、LED、按键、排针/接口，补齐网络标签。','导出原理图 PDF 与 BOM；请人或对照开源项目检查封装/极性/网络。'],
    deliver:'原理图 PDF + BOM 初版 + 一条“已知问题/待核对项”。',
    opt:[['#make/nets','本站制作实操：读图与网络（可选）'],['#map','应用场景（可选）']]},
   {title:'PCB 布局、布线与打样',goal:'把原理图变成一块可制造的双层板，并导出 Gerber/STEP。',prereq:'原理图通过自查或他人核对。',
    watch:{name:'嘉立创 EDA 官方教程 · PCB 布局 / 布线 / 覆铜 / DRC / Gerber',where:'官方文档 / B站',href:'https://docs.lceda.cn/',range:'封装与布局 → 电源/地线宽 → 信号布线 → 覆铜 → DRC → Gerber / 坐标 / STEP',hint:'先求“能打样”，再求好看；不要一上来就四层板。'},
    backup:{name:'立创开源硬件平台 · 灯键板/键盘类项目',href:'https://oshwhub.com/',note:'找结构相近的开源项目对照布局与封装。'},
    todo:['完成灯键板双层板布局布线、DRC 0 错误，导出 Gerber 与 STEP。','写下电源入口、地回流和接口位置的选择理由。'],
    deliver:'Gerber/STEP + DRC 结果 + 布局说明（电源/地/接口）。',
    opt:[['#make','本站制作实操：嘉立创 EDA 画板（可选）']]},
   {title:'焊接、装配与调试',goal:'把板子装起来，按“先电源后信号”的顺序做上电检查。',prereq:'有 Gerber 或可焊接的板；不要求先会焊接。',
    watch:{name:'硬件茶谈 · 焊接与仪器使用（B站搜索）',where:'B站搜索',href:'https://search.bilibili.com/all?keyword=%E7%A1%AC%E4%BB%B6%E8%8C%B6%E8%B0%88%20%E7%84%8A%E6%8E%A5%20%E7%A4%BA%E6%B3%A2%E5%99%A8',range:'电烙铁/热风枪基础、上锡与补焊、万用表与示波器入门',hint:'先拿废板练焊接；上电前查电源与极性，按照片/清单自检。'},
    backup:{name:'立创开源硬件平台 · 复刻/装配记录',href:'https://oshwhub.com/',note:'看别人怎么做 BOM、焊接与上电检查。'},
    todo:['按 BOM 备料与焊接（无实物则做审图与装配仿真），按“接线错误图鉴”做上电前 60 秒自检。','上电先测电源电压/电流/发热，再测信号；记录一次排查。'],
    deliver:'装配/焊接照片或审图记录 + 上电前自检清单 + 一次故障排查。',
    opt:[['#resources','上电前接线错误图鉴（本站）'],['#studio','五级排错（可选）']]},
   {title:'灯键板作品',goal:'把原理、布局、焊接与测试收成一件能展示的硬件作品。',prereq:'完成任一阶段的板或图；不要求一次做完美。',
    watch:{name:'嘉立创 EDA 官方教程 + 立创开源复刻流程',where:'官方文档 / 开源社区',href:'https://oshwhub.com/',range:'按需回看打样、BOM、焊接、调试；参考开源项目的发布格式',hint:'作品卡里写清“哪里是仿真、哪里是实测”，不要把设计稿写成实测通过。'},
    backup:{name:'硬件茶谈《硬件工程师入门教程》',href:'https://search.bilibili.com/all?keyword=%E7%A1%AC%E4%BB%B6%E8%8C%B6%E8%B0%88%20%E7%A1%AC%E4%BB%B6%E5%B7%A5%E7%A8%8B%E5%B8%88%E5%85%A5%E9%97%A8%E6%95%99%E7%A8%8B',note:'回看电源、保护、调试思路。'},
    todo:['打开「作品中心 → 灯键板全栈交付」，按阶段 1→5 收束；它和固件路线共用同一件作品，侧重原理/PCB/装配。','整理 BOM、原理图、板图、测试记录与一次失败对照，写成作品卡。'],
    deliver:'作品卡 + BOM/原理图/板图 + 测试记录 + 一次失败对照。',
    opt:[['#capstones/light-board','打开作品：灯键板全栈交付'],['#make','本站制作实操（可选）']]}
  ]}
];
function archPlanTone(id){return ({robot:'blue',firmware:'teal',embodied:'violet',hardware:'amber'})[id]||'blue'}
function archPlanById(id){return archPlanTracks.find(t=>t.id===id)||null}
function archPlanEsc(v){return String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function archPlanExt(c,label){
 if(!c||!c.href)return '';
 return '<a class="pathExt" href="'+archPlanEsc(c.href)+'" target="_blank" rel="noopener noreferrer">'+archPlanEsc(label||c.name)+' <span aria-hidden="true">↗</span></a>';
}
function archPlanCourseCard(c){
 return '<a class="pathCourse" href="'+archPlanEsc(c.href)+'" target="_blank" rel="noopener noreferrer"><span class="pathCoursePlatform">'+archPlanEsc(c.platform)+'</span><b>'+archPlanEsc(c.name)+'</b><small>'+archPlanEsc(c.by)+'</small><p>'+archPlanEsc(c.why)+'</p><span class="pathCourseGo">打开主课 ↗</span></a>';
}
function archPlanOverview(){
 const picks=[['我是零基础','#plan/robot','从 C、电路到 STM32 和一辆小车'],['我会一点 C / 玩过 Arduino','#plan/firmware','把外设、RTOS 与灯键板做扎实'],['我会编程 / 做过 AI','#plan/embodied','ROS 2、运动学、视觉与机械臂'],['我喜欢画板 / 做结构','#plan/hardware','原理图、PCB、焊接与装配']];
 const cards=archPlanTracks.map(t=>'<article class="pathCard pathCard--'+t.tone+'"><div class="pathCardTop"><span class="pathCardNum">'+t.num+'</span><span class="pathCardTag">'+archPlanEsc(t.tag)+'</span></div><h3><a href="#plan/'+t.id+'">'+archPlanEsc(t.title)+'</a></h3><p class="pathCardShort">'+archPlanEsc(t.short)+'</p><p class="pathCardWho">'+archPlanEsc(t.who)+'</p><div class="pathCardCourses"><b>主课</b>'+t.courses.slice(0,3).map(c=>'<span>'+archPlanEsc(c.name.replace(/《|》/g,' '))+'</span>').join('')+'</div><div class="pathCardWork"><b>作品</b><a href="#capstones/'+t.capstone+'">'+archPlanEsc(t.capTitle)+' →</a></div><div class="pathCardFoot"><span>'+archPlanEsc(t.hours.replace(/^约 /,''))+'</span><a class="pathBtn pathBtnSmall pathBtnPrimary" href="#plan/'+t.id+'">看阶段与主课 →</a></div></article>').join('');
 return '<section class="pathRoot pathIndex" id="archPlanPage" aria-labelledby="pathTitle">'
  +'<div class="pathHero"><div class="pathHeroMain"><p class="pathCrumb"><a href="#home">电子学社</a><span>/</span>学习路线</p><p class="pathKicker">学习路线 · 主课 + 项目</p><h1 id="pathTitle">选一条路线，<br class="pathBr">跟着好课做出来。</h1>'
  +'<p class="pathLead">系统课，直接跟 <b>B 站公认课程 / 优秀开源教程</b>；本站把每门主课对到阶段上，只告你三件事：<b>先看哪门课 → 再做哪个小任务 → 交什么</b>。不在这里塞零散题目和看不懂的知识点。</p>'
  +'<div class="pathActions"><a class="pathBtn pathBtnPrimary" href="#plan/robot">从零基础路线开始 →</a><a class="pathBtn" href="#capstones">先看三条作品</a><a class="pathBtn" href="#resources">主课与资料清单</a><a class="pathBtn" href="#system/field-course">原创系统工程实训</a><a class="pathBtn" href="#system/universities">国际大学公开课</a></div></div>'
  +'<aside class="pathHeroAside"><div class="pathRule"><span>01</span><div><b>主课只跟一门</b><small>每阶段指定一门主课 + 范围；想换口味再用备选，不要同时开三门。</small></div></div><div class="pathRule"><span>02</span><div><b>每阶段只做三件事</b><small>先看主课 → 做一个小任务 → 交一个能检查的结果。没有隐藏题目。</small></div></div><div class="pathRule"><span>03</span><div><b>本站也有独立课程</b><small>可从本站原创实训系统学习；历史题库仍可按需查漏。</small></div></div></aside></div>'
  +'<section class="pathSec" aria-labelledby="pathPickTitle"><div class="pathSecHead"><div><p class="pathKicker">按基础快速选</p><h2 id="pathPickTitle">你现在最接近哪一种？</h2></div><p class="pathSecNote">不用纠结“选错”：每条路线都可以随时换；先看阶段一，不合适再退回来。</p></div><div class="pathPickGrid">'+picks.map(p=>'<a class="pathPick" href="'+p[1]+'"><b>'+p[0]+' →</b><small>'+p[2]+'</small></a>').join('')+'</div></section>'
  +'<section class="pathSec" aria-labelledby="pathListTitle"><div class="pathSecHead"><div><p class="pathKicker">四条目标路线</p><h2 id="pathListTitle">每条路线，一张主课表</h2></div><p class="pathSecNote">主课都是公开可查的课程/开源教程；链接失效时按课程名重新搜索最新合集即可。</p></div><div class="pathGrid">'+cards+'</div>'
  +'<p class="pathOptNote">本站的预备课、数模电基础、120 节题库与 129 个实验条目仍然保留，但已降为<b>可选补充</b>：只在你卡住、想查某个知识点或想多练时用。<a href="#courses">打开本站补充课程库 →</a> <a href="#labs">实践中心 →</a></p></section>'
  +'</section>';
}
function archPlanDetail(track){
 const other=archPlanTracks.filter(t=>t.id!==track.id);
 const shared=track.id==='firmware'||track.id==='hardware';
 const stageHtml=track.stages.map((s,i)=>{
  const opt=s.opt&&s.opt.length?'<details class="pathOpt"><summary>本站可选补充（不看也行；卡住/想练手再看）</summary><div class="pathOptLinks">'+s.opt.map(l=>'<a href="'+l[0]+'">'+archPlanEsc(l[1])+' →</a>').join('')+'</div></details>':'';
  const backup=s.backup?'<p class="pathBackup"><b>备选</b>'+archPlanExt(s.backup)+'<span>'+archPlanEsc(s.backup.note||'')+'</span></p>':'';
  return '<article class="pathStage"><div class="pathStageRail" aria-hidden="true"><span>0'+(i+1)+'</span></div><div class="pathStageBody"><h3>'+archPlanEsc(s.title)+'</h3><p class="pathStageGoal">'+archPlanEsc(s.goal)+'</p><p class="pathPrereq"><b>开始前</b>'+archPlanEsc(s.prereq)+'</p>'
   +'<div class="pathStep pathStepWatch"><span class="pathStepTag">先看</span><div class="pathStepBody"><p class="pathWatchName">'+archPlanExt(s.watch)+'<small>'+archPlanEsc(s.watch.where)+'</small></p><p class="pathWatchRange">'+archPlanEsc(s.watch.range)+'</p><p class="pathWatchHint"><b>怎么看</b>'+archPlanEsc(s.watch.hint)+'</p>'+backup+'</div></div>'
   +'<div class="pathStep pathStepDo"><span class="pathStepTag">再做</span><div class="pathStepBody"><ul class="pathTodo">'+s.todo.map(x=>'<li>'+archPlanEsc(x)+'</li>').join('')+'</ul></div></div>'
   +'<div class="pathStep pathStepDeliver"><span class="pathStepTag">交付</span><div class="pathStepBody"><p class="pathDeliver">'+archPlanEsc(s.deliver)+'</p></div></div>'
   +opt+'</div></article>';
 }).join('');
 return '<section class="pathRoot pathDetail" id="archPlanPage" aria-labelledby="pathTitle">'
  +'<a class="pathBack" href="#plan">← 全部学习路线</a>'
  +'<header class="pathDetailHero pathHero--'+track.tone+'"><div class="pathDetailHeroMain"><p class="pathKicker">目标路线 '+track.num+' / 04 · 主课 + 项目</p><h1 id="pathTitle">'+archPlanEsc(track.title)+'</h1><p class="pathLead pathLeadShort">'+archPlanEsc(track.short)+'</p><dl class="pathFacts"><div><dt>适合</dt><dd>'+archPlanEsc(track.who)+'</dd></div><div><dt>开始前</dt><dd>'+archPlanEsc(track.need)+'</dd></div><div><dt>学完能</dt><dd>'+archPlanEsc(track.outcome)+'</dd></div><div><dt>投入</dt><dd>'+archPlanEsc(track.hours)+'</dd></div></dl></div>'
  +'<aside class="pathDetailAside"><div class="pathAsideCard"><span class="pathAsideKicker">这条路线的主课</span><ul class="pathAsideCourses">'+track.courses.slice(0,4).map(c=>'<li>'+archPlanExt(c,c.name)+'<small>'+archPlanEsc(c.platform)+'</small></li>').join('')+'</ul><a class="pathBtn pathBtnPrimary pathBtnWide" href="#capstones/'+track.capstone+'">对应作品：'+archPlanEsc(track.capTitle)+' →</a><p class="pathAsideFine">主课为外部资源，可能更新/改名；失效时按课程名搜索最新合集。本站只做路线与验收，不搬运视频。</p></div></aside></header>'
  +'<section class="pathSec" aria-labelledby="pathStagesTitle"><div class="pathSecHead"><div><p class="pathKicker">五个阶段 · 先看 → 再做 → 交付</p><h2 id="pathStagesTitle">跟着做，就不会乱</h2></div><p class="pathSecNote">每个阶段只看一门主课的一个范围；做完“交付”再进下一阶段，不需要先刷完任何题库。</p></div><div class="pathStages">'+stageHtml+'</div></section>'
  +'<section class="pathSec pathHelp" aria-labelledby="pathHelpTitle"><div class="pathSecHead"><div><p class="pathKicker">卡住时</p><h2 id="pathHelpTitle">看不懂，不是你的问题</h2></div></div><div class="pathHelpGrid"><div class="pathHelpCard"><b>先回主课</b><p>回到当前阶段的“先看”，按合集顺序补那一讲；不要直接跳去做后面阶段的题或项目。</p></div><div class="pathHelpCard"><b>还卡就退一阶段</b><p>如果主课里的前置概念没学过（比如指针、寄存器），退回上一阶段或先修那 2–3 讲，再回来。</p></div><div class="pathHelpCard"><b>不要同时开三门课</b><p>一门主课跟到能交付，再考虑换；收藏很多课不会让你更会，做出一个结果才会。</p></div></div><p class="pathHelpNote">本站的题库、预备课、数模电与 129 个实验都还在，但它们是<b>可选补充</b>：只在需要查漏或练手时点开，不会要求你按顺序刷完。</p></section>'
  +'<section class="pathFinish"><div><p class="pathKicker">终点 · 作品收束</p><h2>把整条路线，收成一件能展示的东西。</h2><p>作品不是另起一个项目：它就是你在各阶段做的任务、读数和复盘，最后整理成作品卡。'+(shared?'灯键板由“嵌入式软件 / 固件”和“硬件设计与装配”共用：两条路线侧重不同，进度按同一份记录算。':'')+'</p></div><div class="pathFinishActions"><a class="pathBtn pathBtnPrimary" href="#capstones/'+track.capstone+'">打开对应作品：'+archPlanEsc(track.capTitle)+' →</a><a class="pathBtn" href="#resources">看主课与资料清单</a></div></section>'
  +'<div class="pathOther"><span>还想看别的路线？</span>'+other.map(t=>'<a href="#plan/'+t.id+'">'+archPlanEsc(t.title)+' →</a>').join('')+'</div>'
  +'</section>';
}
function archPlanPage(param){
 const id=String(param==null?'':param).replace(/^\/+|\/+$/g,'');
 const html=!id?archPlanOverview():(archPlanById(id)?archPlanDetail(archPlanById(id)):archPlanOverview());
 try{if(typeof app!=='undefined'&&app)app.innerHTML=html+sysEntry()}catch(e){}
 return html;
}
