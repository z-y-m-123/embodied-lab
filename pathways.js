// Each leaf resolves to a stable lesson URL. Missing lessons are errors, never placeholders.
const pathTopics={
 main:[
 ['C 语言','让程序记住一次读数，解释整数除法的截断。','zprint zvariable zdivide zbranch zrepeat zsamples zfunction zbits zaddress'],
 ['电路基础','画出电流如何返回电源，算出限流电阻上的压降。','zunits zpath zohm zled znetwork zholes zdivider zswitch zrc'],
 ['仪器与测量','放对表笔，能从一张波形图读出高电平时间。','zmeter edivide esupply escope 3-6'],
 ['STM32','认出 PB0 的复用功能，让芯片自动输出波形并测回来。','sread zpin scube spins sblink goutput sirq sclock gtick gpulse spwm scapture gloopback sencoder'],
 ['嘉立创 PCB','从网标追到焊盘，核对尺寸、极性、地线和测试点。','esetup znets edraw sschematic slayout sroute sreview wlayout'],
 ['RTOS 实时系统','将轮速控制和日志拆成任务，测出最晚完成时刻。','grtos 5-1 5-2 5-5 eperiod gmail 5-3 5-7 5-4 elock 5-6 etiming sguard'],
 ['机器人控制','根据轮速修正输出，用旧命令和错误轮径验证故障响应。','1-5 2-5 espeed 9-6 wwheel 9-3 9-4 14-5 11-6 wage 14-8']
 ],
 code:[
 ['从第一行 C 开始','看懂编译、变量、分支和循环，区分电平与程序状态。','zprint zvariable zdivide zbranch zrepeat 1-6','编译与链接错误逐行排查'],
 ['管理一组数据','知道数组边界、指针指向谁和数据何时失效。','zsamples zfunction zbits zaddress 1-2 1-7','环形缓冲区的 C 实现'],
 ['Python 处理日志','对齐时间戳，用队列复现图像积压。','1-1 1-8 13-3','CSV 清洗与折线图'],
 ['把程序变成项目','比较 C++ 对象生命期，定位构建与并发故障。','1-3 1-4 4-6 14-4','Git 分支与单元测试']
 ],
 math:[
 ['量纲与变化率','从刻度算速度，用采样间隔解释误差。','zunits 2-5 2-1 2-4','用差分验证导数'],
 ['向量与坐标','投影到车头方向，把像素偏差换成距离。','2-6 2-2 2-8','用旋转矩阵做两次坐标变换'],
 ['力、力矩与惯量','从加速度反推驱动需求，再验证简化假设。','2-7 3-7 9-8','画受力图与功率平衡'],
 ['噪声与可信度','解释误差怎样影响融合结果。','2-3 10-3 10-6','用重复测量估算方差']
 ],
 circuit:[
 ['电源和回路','闭合一条支路，计算功耗和余量。','zpath zunits zohm zled znetwork 3-1 esupply','电容选型与稳压器发热'],
 ['面包板与仪器','沿同一个网络追线，明确两个探头各测什么。','zholes zmeter eblink escope 3-6 3-8','示波器探头补偿与带宽'],
 ['读传感器','验证分压、输入阻抗和标定误差。','zdivider zrc edivide 3-5 3-3 eadc ecal wvolt','运放缓冲与抗混叠'],
 ['数字电路与按键','对照上拉和开漏，解释抖动与误触发。','zswitch 3-2 ekey zbounce eirq wkey','逻辑门与施密特触发器'],
 ['嘉立创 EDA 原理图','建立工程、核对网标、封装与管脚编号。','esetup znets edraw 3-4 sread sschematic bnets bheader'],
 ['PCB 制作与检查','按板框摆件，沿飞线布线，输出实际尺寸纸样。','epcb slayout sroute sreview wlayout boutline bcopper bhandoff']
 ],
 mcu:[
 ['单片机与启动','沿复位入口追到 main，分清存储器和外设。','suses sselect 4-1 4-5 sbootstack'],
 ['工具链与下载','在 CubeMX 画配置，在 CubeIDE 构建和单步。','scube zconfig sblink sswdebug bport'],
 ['数据手册与引脚','从封装圆点找到 PB0，再判断复用冲突。','sread zpin spins srails'],
 ['GPIO 输入输出','把一行代码、电平和灯的极性对应起来。','4-2 sblink goutput zswitch zfinal wlamp sregbits ssensor'],
 ['显示与状态输出','先用串口检查显示所需的数据。','suart soled'],
 ['外部中断与 NVIC','用按键复现抖动，区分边沿和一次有效操作。','zbounce sirq 4-6 wkey sexti'],
 ['RCC 与时钟树','沿总线定位定时器真正使用的时钟。','sclock gtick spll'],
 ['TIM 定时器','先数脉冲，再输出、捕获和测量速度。','gtick gpulse spwm wpulse scapture gloopback 4-8 sencoder 4-3 scounting sservolimit sbridge squad bduty'],
 ['ADC 采样','计算电压，留独立点检查标定。','sadc ecal 3-3 wvolt simpedance'],
 ['DMA 与缓冲区','标出采样正在写哪一半，CPU 何时可读。','4-4 sdma 4-7 wbuffer shalfdma'],
 ['USART 与协议解析','从回环到帧解析，故意截断消息并重新同步。','suart 6-1 6-8 eframe ers485 sidle spacket bqueue'],
 ['I²C 两线总线','看懂地址、应答和读寄存器的过程。','6-2 si2c ei2c sunblock simu'],
 ['SPI 同步通信','确认时钟采样边沿，先回环后接器件。','sspi espi sspimode snor'],
 ['CAN 与节点互联','先验证控制器，再验证收发器和仲裁。','scan 6-3 ecan 6-4 scanfilter'],
 ['Flash 与掉电数据','先读懂启动地址，再设计参数的保存方式。','4-5 swear sdualcopy'],
 ['RTC、看门狗与故障','区分日历时钟、任务期限和看门狗复位。','srtc sguard 14-5 sstandby'],
 ['FreeRTOS 实时系统','比较协作与抢占，检测控制超期和过时指令。','grtos 5-1 5-2 eperiod 5-5 gmail 5-3 equeue 5-7 5-4 elock 5-6 etiming 5-8 srtosport snotify sotheros'],
 ['PCB 与板级调试','从灯键扩展板检查封装、布线和测试点。','sschematic slayout sroute sreview wlayout sbringup'],
 ['升级与异常恢复','先掌握分包、校验、重连和恢复条件。','6-8 6-7 14-3 shandoff srollback'],
 ['整机联调','串起传感器、控制周期、通信和日志。','sjoint 14-1 espeed wwheel 14-9 slatency'],
 ['Arduino 对照','带着同一个调光任务迁移到另一套工具链。','suno sfade sknob'],
 ['ESP32 对照','分清芯片、开发板与工具链差异。','eboot eonboard eblink ekey eirq epwm eadc edma euart estale']
 ],
 linux:[
 ['进程与设备','从设备节点、权限和日志定位打不开的接口。','7-1 7-2 7-3 wlinux','串口权限和开机服务实作'],
 ['嵌入式 Linux','从引导、设备树、交叉编译到目标板调试。','7-5 7-6 7-7','构建精简根文件系统'],
 ['网络与 ROS 2','先追话题和消息，再检查协议与 QoS。','6-5 enetwork 8-1 8-2 8-3 8-7 wtopic','跨机发现与丢包注入'],
 ['TF、录包与时效','按采样时刻查变换，区分消息过期与回调堵塞。','8-5 8-6 8-9 8-4 8-8 8-10 6-6 6-9','回放时切换仿真时间'],
 ['算力与性能','从相机缓冲到异构部署，拿持续测试结果选板。','7-4 7-8 13-1 13-3 13-4 13-5 13-6 13-8 13-9 eprofile']
 ],
 mechanics:[
 ['SolidWorks 参数化建模','拆读开源装配，用中心基准控制孔距。','bmodel bsketch bholes'],
 ['从轴到轮子','画传动链，区分电机轴和输出轴。','3-7 egear 2-7','轴承、联轴器与传动比选型'],
 ['尺寸与装配','用纸样验证孔位，再检查接口是否被遮挡。','slayout wlayout bmates bfit bdrawing'],
 ['测量和校正','区分回差、轮径错误与摩擦。','sencoder 9-8 9-9 10-8','公差链与反向间隙补偿']
 ],
 control:[
 ['测量与反馈','从脉冲换算轮速，检查反馈符号和单位。','espeed scapture gloopback sencoder 9-6 wwheel'],
 ['驱动与电流','解释 PWM 与电流的差别，检查饱和和限幅。','gpulse spwm edrive 3-8 9-7','电机驱动器使能与故障引脚｜三相电流与 FOC'],
 ['调节与建模','比较控制器跟踪误差、过冲和稳定时间。','9-3 9-4 9-8 9-5','PID 抗积分饱和对照实验'],
 ['实时执行','验证反馈是否及时，避免持续使用过期指令。','grtos gmail 5-6 14-5 11-6']
 ],
 robot:[
 ['整机闭环','定义目标、分工、消息单位和故障边界。','1-5 14-1 6-4 14-5 6-7'],
 ['位姿与运动','从关节、车轮推算位置和方向。','2-2 9-1 9-2 9-6 9-9','机械臂逆解分支与限位'],
 ['感知与标定','用独立点把视觉误差与执行误差分开。','10-1 10-2 10-5 10-8 2-8'],
 ['融合与建图','观察漂移，诊断不可信的回环。','10-3 10-6 10-4 10-7','用同一段录包对比两种定位方法'],
 ['规划与执行','由车宽、时延约束路径，设计失败后的恢复动作。','11-1 11-5 11-2 11-3 11-6 11-8 11-4 11-7'],
 ['验证与交付','从仿真到实机，保留可复现的失败证据。','14-2 14-3 14-4 14-6 14-7 14-8 14-9']
 ],
 ai:[
 ['视觉与数据','从像素到跟踪，按整段任务切分数据集。','1-7 10-1 10-2 12-6','逐帧标注与遮挡评测'],
 ['深度学习','算一次梯度更新，用错例解释模型盲点。','12-1 12-5 12-10','用 PyTorch 跑通训练和验证'],
 ['模仿与强化学习','比较人类示范和奖励信号各自容易失效的条件。','12-2 12-3 12-8','行为克隆的分布偏移实验'],
 ['具身策略','检查语言、图像和动作时间窗如何对应。','12-4 12-7 12-9','比较世界模型的单步与多步误差'],
 ['端侧部署与回放','把模型误差、推理延迟和任务成功率放在一起看。','13-2 13-3 13-5 13-6 13-7 13-8 14-6 14-7 wage']
 ]
};
function pathURL(token){
 const prefix={b:'make',z:'start',e:'electronics',s:'stm32',g:'guide',w:'studio'}[token[0]];
 return prefix?prefix+'/'+token.slice(1):'unit/'+token
}
function pathState(url){
 const [kind,id]=url.split('/');
 if(kind==='make')return mkStatus(id);
 if(kind==='unit')return learning.scores[id]===0?(learning.done[id]?'已完成':'待实操'):learning.scores[id]>0?'待复习':learning.read[id]?'已读':'';
 if(kind==='start')return zDone(id)?'已通过':zWeak(id)?'待复习':'';
 if(kind==='guide')return labStatus(id);
 if(kind==='studio')return swDone(id)===2?'已通过':swDone(id)?'已过一项':'';
 if(kind==='electronics')return state.electronics?.[id]?.passed?'已通过':'';
 if(kind==='stm32'&&Object.hasOwn(fBook,id))return fStatus(id);
 if(kind==='stm32')return state.mcuLab?.[id]?.correct?'已答对':state.mcuLab?.[id]?.correct===false?'待复习':'';
 return ''
}
function pathTree(key,openIndex=0){
 const items=new Map(edItems().map(t=>[t[0],t]));
 return '<div class="ptTree">'+pathTopics[key].map(([title,goal,tokens,future],j)=>{
  const rows=tokens.split(' ').map(pathURL).map(url=>items.get(url));
  return `<details ${j===openIndex?'open':''}><summary><span>${two(j+1)}</span><b>${title}</b><small>${rows.length} 节</small></summary>
  <div class="ptTwig"><p>${goal}</p>${rows.map(([url,name,tag])=>'<a href="#'+url+'"><b>'+safe(name)+'</b><small>'+(pathState(url)||safe(tag))+'</small></a>').join('')}
  ${future?future.split('｜').map(t=>'<div class="ptFuture">'+t+'<small>建设中</small></div>').join(''):''}
  </div></details>`
 }).join('')+'</div>'
}
function pathMain(){
 edPanel('零基础实践主线','用一辆小车串起七个环节。从读懂一个数开始，最后要能解释小车为什么停迟了。任选环节展开，按验收目标决定是否继续。',
 '<div class="edActions"><a class="edBtn filled" href="#start/print">第一行 C 程序</a><a class="edBtn" href="#guide/rtos">体验任务调度</a><a class="edBtn" href="#road">查看导图</a></div>'+pathTree('main'))
}
const labRefs={
 timers:['ST · AN4013 定时器原理 §2.5','https://www.st.com/resource/en/application_note/dm00042534.pdf#page=18'],
 schedule:['FreeRTOS · 单核调度','https://www.freertos.org/Documentation/02-Kernel/02-Kernel-features/01-Tasks-and-co-routines/04-Task-scheduling'],
 delay:['FreeRTOS 内核 · task.h，搜索 xTaskDelayUntil','https://github.com/FreeRTOS/FreeRTOS-Kernel/blob/main/include/task.h'],
 queue:['FreeRTOS 内核 · queue.h，搜索 xQueueOverwrite','https://github.com/FreeRTOS/FreeRTOS-Kernel/blob/main/include/queue.h']
};
// Questions and lab evidence use stable slugs instead of array positions.
const guides={
 tick:{
 title:'时钟怎样变成一次计数？',label:'定时器',before:['stm32/clock','从时钟树找到 TIM3'],next:['guide/pulse','把计数变成 PWM'],
 goal:'让 TIM3 每隔 1 ms 从头数一次。先别接灯，先看清楚它到底在数什么。',
 intro:'把时钟想成连续的拍手声。输入每响 8 拍，你在纸上打一个勾。预分频器 PSC 决定隔几拍打勾，计数器 CNT 记下你数到了哪一格，自动重装寄存器 ARR 指定最后一格。芯片从 0 起数，0 到 7 有 8 格，所以分频数是 PSC + 1。',
 steps:[
 ['找节拍来源','在 CubeMX 的 Clock Configuration 中，沿 HSI、SYSCLK、AHB、APB1 找到 APB1 Timer clocks。此处假定它为 8 MHz，即每微秒 8 拍。注意看定时器那一栏，不能拿 CPU 主频直接代入。'],
 ['算一个勾要多久','PSC 写 7，每 8 拍得到一次计数。8 MHz 除以 8 得到 1 MHz，所以 CNT 每 1 µs 前进一步。把预分频器改大，打勾就会变慢。'],
 ['数完一轮','向上计数时，CNT 从 0 数到 999，再回到 0。1000 格乘 1 µs 就是 1000 µs，也就是 1 ms。这里用内部时钟、边沿对齐，没有额外重复计数。'],
 ['亲手验算','先保持 ARR = 999，把 PSC 改成 15。预测周期再看图。接着只改 ARR，让周期回到 1 ms。两套配置的周期相同，每格的时间却不同。']
 ],
 code:'// 初始化片段，放在 TIM3 的 HAL 初始化调用之前\nhtim3.Init.Prescaler = 7;\nhtim3.Init.CounterMode = TIM_COUNTERMODE_UP;\nhtim3.Init.Period = 999;\n// 初始化完成后，在 main 的 USER CODE BEGIN 2 中启动计数\n// HAL_TIM_Base_Start(&htim3);',
 explain:'优先在 CubeMX 的 Timers / TIM3 里填 Prescaler 和 Counter Period，核对生成的两行数字。单用基本计数时取消最后一行注释并放入 main 指定区域。启动计数不代表管脚已有波形，下一节再启用输出通道。',
 fault:'周期刚好差一倍？先核对 APB1 Timer clocks 和预分频。CNT 不变化时先检查初始化、启动调用和调试暂停冻结设置。不要靠断点间隔估算微秒。',
 check:'在 8 MHz 下，用 PSC = 15 配出 1 ms 周期，把观察位置移到第 16 拍或之后。说出一轮有多少格。',refs:['timers','ref','mx'],
 questions:[
 ['count','ARR = 9，从 0 数完一轮经过几格？',['9','10','11'],1,'0 到 9 两头都算，刚好 10 个数。'],
 ['scale','8 MHz 输入，PSC = 7、ARR = 499，周期多长？',['500 µs','499 µs','4 ms'],0,'先得到 1 MHz，一格 1 µs，共 500 格。']]
 },
 pulse:{
 title:'让示波器上的 PWM 变宽',label:'STM32 · PWM',before:['guide/tick','先学计数与分频'],next:['stm32/capture','把输出接回输入捕获'],
 goal:'把同一个 PB0 引脚从普通输出切到定时器控制。让灯更亮，同时保持波形周期不变。',
 intro:'PWM 就是重复开关。每轮有多少时间处于高电平，叫占空比。假设高电平点亮红灯，快速开关时你看见的是亮度变化。引脚在高、低电平之间切换，25% 占空比并不表示引脚一直输出约 0.83 V。',
 steps:[
 ['先认脚，再读图','查 F103C8 数据手册的 Pin definitions，在 LQFP48 列查到第 18 脚 PB0，复用功能中有 TIM3_CH3。封装脚号和开发板排针序号不同。按板上 PB0 丝印找排针，核对原理图同名网络。'],
 ['断电搭电路','以立创地阔星 STM32F103C8T6、普通红色 LED、1 kΩ 电阻为例。断电后用 PB0 串电阻再接 LED 阳极，阴极接板上 GND。假设高电平 3.3 V，灯压降 2.0 V，导通电流约 1.3 mA。先用普通 GPIO 验证明暗，再换定时器。仅使用开发板低压逻辑侧。'],
 ['画出复用关系','在 CubeMX 打开 .ioc，取消 PB0 原有的 GPIO_Output。Timers / TIM3 选择 Internal Clock，Channel 3 选 PWM Generation CH3，确认 PB0 变成 TIM3_CH3。沿时钟树确认 TIM3 输入为 8 MHz。'],
 ['给比较器画分界线','Prescaler 填 7，Counter Period 填 999，向上计数，PWM mode 1，极性 High，Pulse 填 250。CNT 小于 CCR3 时为高，所以 0 到 249 共 250 格为高，其余 750 格为低。生成工程，在 CubeIDE 里确认 MX_TIM3_Init 已执行。'],
 ['从波形读回数字','断电接好探头，普通接地示波器的地夹只接已确认共地的板端 GND，探头尖端接 PB0。核对探头倍率。上电后用直流耦合、1 V/格、200 µs/格、上升沿约 1.6 V 触发。相邻上升沿应隔 5 格，高电平宽约 1.25 格。没有仪器就先在下图读格数。']
 ],
 code:'// main.c：MX_TIM3_Init() 之后，USER CODE BEGIN 2\nif (HAL_TIM_PWM_Start(&htim3, TIM_CHANNEL_3) != HAL_OK) {\n    Error_Handler();\n}\nHAL_Delay(1000); // 仅供本次裸机对照\n__HAL_TIM_SET_COMPARE(&htim3, TIM_CHANNEL_3, 750);',
 explain:'第一句让通道真正输出。延时期间硬件仍在数数。最后一行只换比较门槛，下一稳定周期高电平宽 750 µs。把 750 改回 250，再看一次。不要把这段阻塞延时照搬到控制任务。',
 fault:'恒低时先看 CNT 在不在变，再查通道是否启动、PB0 是否被重映射。如果 PB0 波形正确但灯不亮，断电核对 LED 极性和面包板是否跨错排。周期正确而明暗相反时，先查有效极性和接法。',
 check:'固定 1 ms 周期，调到 75% 占空比。在 200 µs/格下，指出哪个区间宽 3.75 格。',refs:['ds','timers','board','hal'],
 questions:[
 ['duty','ARR = 999，CCR3 从 250 变 750，其他不变，会怎样？',['频率变为三倍','周期变成 3 ms','高电平宽度变为三倍'],2,'计数到 999 仍重来，变化的是比较点。'],
 ['probe','测得周期 5 格，高电平 1.25 格，应该先判断什么？',['占空比为 25%','高电平是 1.25 V','时钟一定是 8 MHz'],0,'1.25 除以 5 得 25%。横轴表示时间。仅凭输出周期不能倒推出唯一的时钟配置。']]
 },
 rtos:{
 title:'要不要上 RTOS？让小车跑一次调度实验',label:'FreeRTOS · 任务抢占',before:['guide/tick','什么是周期'],next:['guide/mail','怎样把新指令交给任务'],
 goal:'轮速控制每隔 5 ms 要算一次，日志却要占用 CPU 8 ms。你能让它们共用一个处理器，同时保证每次控制在下一次到来前完成吗？',
 intro:'裸机程序可以只用一个循环。只要每件事都能很快让出处理器，定时器配合状态机就可能够用。实时操作系统 RTOS 把工作拆成有各自执行位置和栈的任务。当通信、记录和控制开始互相影响时，它能帮你规定谁先运行。FreeRTOS 是其中一种实现。',
 steps:[
 ['从能看见的冲突开始','一颗单核 MCU 同一时刻只跑一件事。假设日志从 0 ms 开始连续计算 8 ms，第一次控制在 1 ms 到来，需要 2 ms，截止时刻是 6 ms。若主循环必须等日志算完，控制到 8 ms 才能开始，10 ms 完成，晚了 4 ms。'],
 ['理解就绪、运行和阻塞','等待下一次周期的控制任务处于阻塞态，不占 CPU。到点后它变成就绪。单核抢占模式下，调度器选择能运行的最高优先级任务。若控制优先级更高，它在 1 ms 抢占日志，算到 3 ms，随后日志从中断处继续。'],
 ['区分抢占和并行','逐格读时间线。蓝格和橙格不会重叠。日志一共仍需 8 格。再切换到分段裸机，每做完 2 ms 日志就主动检查一次控制请求。观察不装系统能否达标，以及它比立即抢占晚了多少。'],
 ['故意把系统压垮','把每次控制耗时调为 6 ms。即使让它最先运行，5 ms 内也做不完。优先级只能改变先后，不能创造算力。实际工程还要预算中断、临界区、锁等待和切换开销。'],
 ['迁移到 STM32','先用电脑运行本课。已有 FreeRTOS 工程再做实板对照。在 FreeRTOSConfig.h 核查抢占开关、Tick 频率和延时 API。控制任务入口置高于日志的任务优先级。用空闲 GPIO 在计算前后翻转，通过逻辑分析仪量开始间隔和脉宽。要量响应时间，还要同步记录请求边沿。']
 ],
 code:'// 已创建的原生 FreeRTOS 任务入口，假设系统 Tick 为 1 kHz\nvoid wheel_task(void *arg) {\n    TickType_t base = xTaskGetTickCount();\n    const TickType_t step = pdMS_TO_TICKS(5);\n    configASSERT(step > 0);\n    for (;;) {\n        sample_and_control(); // 自己实现，先用模拟数据\n        if (xTaskDelayUntil(&base, step) == pdFALSE) {\n            record_no_wait(); // 自己实现，只累加计数\n        }\n    }\n}',
 explain:'这里是任务骨架，需包含 FreeRTOS.h 和 task.h，并启用 INCLUDE_xTaskDelayUntil。base 记录原定节拍，每轮用原计划加 5 个 Tick。若每次计算 2 ms 后再相对等待 5 ms，理想起点就相隔 7 ms。返回 pdFALSE 表示本次没有阻塞等待，恰好到点也可能如此，不能直接当成超期次数。下面的仿真单独比较完成时刻与截止时刻。',
 fault:'日志若在等 DMA 且任务已阻塞，就不等于连续占用 CPU。先分开记录计算时间与等待时间。再检查控制是否等同一把锁，或长时间关闭了抢占。示例假设同优先级竞争和切换成本都为零，只注入一次日志工作。',
 check:'让日志占用 8 ms，每次控制占用 2 ms。切到抢占模式，验证四个控制任务都按时完成，再解释为什么 6 ms 的控制任务一定超期。',refs:['schedule','delay'],
 questions:[
 ['deadline','控制请求在 1 ms 到达，截止于 6 ms，8 ms 开始，10 ms 完成。晚了多少？',['2 ms','4 ms','7 ms'],1,'完成时刻减截止时刻是 4 ms。7 ms 是开始前的等待。'],
 ['overload','每 5 ms 必须计算 6 ms，调高优先级能解决吗？',['能，最高优先级一定准时','换成队列就能','不能，要减少工作量或重新评估周期'],2,'单核每个周期即使全留给控制也少 1 ms。'],
 ['decision','只有按键和指示灯，非阻塞循环已通过最坏输入测试。怎么选？',['可以保留裸机并记录测量依据','必须上 RTOS','把所有逻辑放进中断'],0,'先看能否满足时限与维护需求。任务增加时再权衡栈、同步和调度成本。']]
 },
 mail:{
 title:'新速度到了，旧指令还要排队吗？',label:'FreeRTOS · 队列与超时',before:['guide/rtos','先看任务如何交替运行'],next:['unit/5-4','优先级反转与死锁'],
 goal:'上位机连续发来速度目标。让下位机优先使用仍然有效的最新值，并在断流后主动让旧目标失效。',
 intro:'队列像一列排队的纸条。先进先出适合逐条处理的事件。对于可互相替代的速度设定，旧值有时会挡住新值。长度为 1 的覆盖队列更像一块白板，接收任务只留下最近一条。白板上的内容也会过期。',
 steps:[
 ['先写清消息的含义','模拟在 0、4、8、12 ms 收到四个设定值。每条都是完整目标速度，单位 mm/s，且来自同一会话。它们不是需要逐项累加的位移，也不是急停事件。'],
 ['比较两种交接方式','控制任务第一次读取在 13 ms。按序取到第 1 条，年龄 13 ms。若用覆盖队列，读到第 4 条，年龄 1 ms。把允许年龄设为 6 ms。只有年龄小于或等于 6 ms 的目标有效。'],
 ['注入一次断流','最后一条仍是 12 ms 收到。把读取时刻移到 18 ms 再移到 19 ms。明明白板上还有数据，为何要拒绝？每次控制都要重新算年龄。'],
 ['接到真实通信链','这里的时间来自接收端同一单调计时器，能发现收不到后续包，却发现不了上游已经积压的旧帧。完整系统还应在写入前验证会话、序号、源时间戳与同步误差。'],
 ['怎么选机制','传结构体用队列。只想唤醒某个任务可以研究任务通知。要保护共享总线再考虑互斥锁，不能用一把锁替代数据传输。中断中只能用允许的 FromISR 接口，并满足端口的中断优先级要求。']
 ],
 code:'// FreeRTOS.h + queue.h，普通任务上下文，演示同一毫秒时钟\ntypedef struct { uint32_t rx_ms; int32_t speed; } Cmd;\nstatic QueueHandle_t latest;\nvoid setup_mail(void) {\n    latest = xQueueCreate(1, sizeof(Cmd));\n    configASSERT(latest != NULL);\n}\nvoid publish(Cmd msg) { xQueueOverwrite(latest, &msg); }\nint32_t target(void) {\n    Cmd v;\n    if (xQueuePeek(latest, &v, 0) != pdPASS) return 0;\n    uint32_t now = clock_ms(); // 自己实现，同接收端时基\n    if ((uint32_t)(now - v.rx_ms) > 6u) return 0;\n    return v.speed;\n}',
 explain:'需包含 stdint.h，并提供 clock_ms()。在启动任务前创建队列并处理创建失败。覆盖操作专用于长度为 1 的队列。Peek 只复制，不移除，最后的 0 表示不等待。示例要求先获得自洽的消息和时钟快照，计时差在一次计数回绕内，实际应在失联后锁存失效，收到通过检查的新消息才恢复。此处返回零仅是仿真规则，真实设备要按风险设计制动、保持或停机。',
 fault:'看到“最新”仍滞后，先核对日志里是采样时刻、到达时刻还是执行时刻。若多个包乱序，到达最晚不代表采样最新。急停和不能丢的事件必须另做可靠处理。',
 check:'用覆盖队列，在 19 ms 读取，允许年龄 6 ms。保留最新消息仍被拒绝的证据。',refs:['queue','schedule'],
 questions:[
 ['age','最后收到目标在 12 ms，18 ms 读取。规定年龄大于 6 ms 才拒绝。结果？',['仍有效','已过期','没有数据'],0,'相减为 6 ms，恰好处于允许的边界。'],
 ['event','哪类消息不能随意让下一条普通目标覆盖？',['连续亮度设定','连续速度设定','需要确认的急停事件'],2,'覆盖会丢失历史。需要独立确认和可靠处理的事件要单独设计。']]
 }
};
const labDefaults={tick:[7,999,1],pulse:[250,1000],rtos:[8,2,0],mail:[13,6,0]};
const labFields={
 tick:[['PSC',0,31,1],['ARR',99,1999,100],['观察第几拍',0,64,1]],
 pulse:[['CCR3',0,1000,25],['每周期格数',500,1500,100]],
 rtos:[['日志占用 / ms',0,14,1],['单次控制 / ms',1,7,1],['调度方式','连续裸机','分段裸机','优先级抢占']],
 mail:[['首次读取 / ms',12,30,1],['允许年龄 / ms',1,15,1],['读取策略','先进先出','覆盖最新']]
};
function labTimer(psc,arr,ccr){
 const us=(psc+1)/8,period=us*(arr+1),high=Math.min(ccr,arr+1)*us;
 return {us,period,high,duty:high/period*100}
}
// One release at 1, 6, 11, 16 ms. FIFO among control jobs, no later releases.
function labTrace(log,cost,mode){
 let left=log,slice=0,bar=[];
 const jobs=[1,6,11,16].map(at=>({at,due:at+5,rest:cost}));
 for(let t=0;t<21||left||jobs.some(j=>j.rest);t++){
  const job=jobs.find(j=>j.rest&&j.at<=t);
  if(left&&(!job||mode===0||(mode===1&&slice))){
   left--;bar.push(-1);slice=1-slice
  }else if(job){
   job.start??=t;bar.push(jobs.indexOf(job)+1);if(!--job.rest)job.end=t+1
  }else bar.push(0)
 }
 return {jobs,bar,late:jobs.filter(j=>j.end>j.due).length}
}
function labMail(now,ttl,overwrite){
 const at=overwrite?12:0,age=now-at;
 return {at,age,valid:age<=ttl,speed:age>ttl?0:overwrite?80:200}
}
const labRound=x=>Number(x.toFixed(3));
function labVisual(id,v){
 if(id==='output')return outputVisual(v);
 if(id==='loopback')return pairVisual(v);
 const [a,b,c]=v;
 if(id==='tick'){
  const {us,period}=labTimer(a,b,0);
  const dots=Array.from({length:64},(_,k)=>'<i class="'+(k<c?'ptLit ':'')+((k+1)%(a+1)===0?'ptCount':'')+'"></i>').join('');
  return ['<div class="ptDots">'+dots+'</div><p>每格一拍，橙色下划线标出计数点。已走 '+c+' 拍，CNT 为 '+Math.floor(c/(a+1))+'。</p>',
   '每格计数用时 '+us+' µs · 一轮 '+(b+1)+' 格 · 周期 '+period+' µs',a===15&&b===499&&c>=16]
 }
 if(id==='pulse'){
  const {period,high,duty}=labTimer(7,b-1,a);
  const points=Array.from({length:601},(_,k)=>{let t=k*5;return (k?'H':'M')+(k+45)+(k?'V':' ')+(t%period<high?23:105)}).join(' ');
  return ['<svg class="ptScope" viewBox="0 0 660 149" role="img" aria-label="三毫秒内的 PWM 波形"><defs><pattern id="ptSquares" x="45" y="5" width="40" height="25" patternUnits="userSpaceOnUse"><path d="M40 0H0V25" stroke="#567398" fill="none"/></pattern></defs><path d="M45 5H645V125H45Z" fill="url(#ptSquares)"/><path d="'+points+'" stroke="#75f3cc" stroke-width="2.5" fill="none"/><g fill="#e2edff" font-size="14"><text x="5" y="28">3.3 V</text><text x="7" y="108">0 V</text><text x="45" y="140">0</text><text x="234" y="140">1 ms</text><text x="434" y="140">2 ms</text><text x="610" y="140">3 ms</text></g></svg><p>理想数字信号 · 每横格 200 µs · ARR = '+(b-1)+'</p>',
   '周期 '+period+' µs · 高电平 '+high+' µs · 占空比 '+labRound(duty)+'%'+(duty===100||duty===0?'（恒定输出，无可测边沿）':''),high===750&&period===1000]
 }
 if(id==='rtos'){
  const {jobs,bar,late}=labTrace(a,b,c);
  return ['<div class="ptScroll"><div class="ptTimeline">'+bar.map((x,k)=>'<span><small>'+k+'</small><b class="'+(x===0?'idle':x<0?'log':'run')+'">'+(x===0?'·':x<0?'记':x)+'</b></span>').join('')+'</div></div><p>每格 1 ms · 橙色为日志，蓝色数字是控制批次，灰点为空闲。只观察四次请求。表中时间单位为 ms。</p><table><thead><tr><th>请求</th><th>到来</th><th>开始</th><th>完成</th><th>截止</th><th>结果</th></tr></thead><tbody>'+jobs.map((j,k)=>'<tr><td>'+(k+1)+'</td><td>'+j.at+'</td><td>'+j.start+'</td><td>'+j.end+'</td><td>'+j.due+'</td><td>'+(j.end>j.due?'晚 '+(j.end-j.due)+' ms':'按时')+'</td></tr>').join('')+'</tbody></table>',
   '超期 '+late+' / 4 · 第一次响应时间 '+(jobs[0].end-1)+' ms · 一共运行日志 '+a+' ms',a===8&&b===2&&c===2&&!late]
 }
 const {at,age,valid,speed}=labMail(a,b,c);
 return ['<div class="ptMail">'+[200,160,120,80].map((s,k)=>'<span class="'+(k*4===at?'chosen':'')+'"><small>'+k*4+' ms</small><b>'+s+'</b>'+(k*4===at?'读取':c?'已覆盖':'留队')+'</span>').join('')+'</div><p>模拟四条完整速度设定值，单位 mm/s。先接收，再读一次。</p>',
  '年龄 '+a+' − '+at+' = '+age+' ms · '+(valid?'接受':'过期拒绝')+' · 输出 '+speed+' mm/s',a===19&&b===6&&c===1&&!valid]
}
let labValues=[];
function labData(id){return (state.guideV1??={})[id]??={results:{}}}
function labStatus(id){
 const s=state.guideV1?.[id];
 if(!s)return '';
 const r=guides[id].questions.map(([k])=>s.results[k]?.ok);
 return r.includes(false)?'待复习':r.every(Boolean)?(s.proof?'已通过':'待实操'):s.proof?'待测验':''
}
function labPanel(id){
 return '<div class="ptPanel"><div class="ptRow"><h2>动手实验</h2><button class="link" onclick="labReset(\''+id+'\')">还原参数</button></div><div class="ptFields">'+labFields[id].map(([title,...options],j)=>{
  const fn="labSet('"+id+"',"+j+",this.value)";
  return typeof options[0]==='string'?'<label>'+title+'<select onchange="'+fn+'">'+options.map((x,k)=>'<option value="'+k+'" '+(labValues[j]===k?'selected':'')+'>'+x+'</option>').join('')+'</select></label>':
   '<label>'+title+' <b id="ptV'+j+'">'+labValues[j]+'</b><input type="range" aria-label="'+title+'" min="'+options[0]+'" max="'+options[1]+'" step="'+options[2]+'" value="'+labValues[j]+'" oninput="'+fn+'"></label>'
 }).join('')+'</div><div id="ptResult"></div></div>'
}
function labReset(id){labValues=[...labDefaults[id]];$('#ptLab').innerHTML=labPanel(id);labPaint(id)}
function labSet(id,j,value){
 labValues[j]=Number(value);
 if($('#ptV'+j))$('#ptV'+j).textContent=value;
 labPaint(id)
}
function labPaint(id){
 const [fig,summary,pass]=labVisual(id,labValues);
 $('#ptResult').innerHTML=fig+'<output>'+summary+'</output><p><b>验收任务　</b>'+guides[id].check+'</p><div class="ptRow"><button class="edBtn filled" '+(pass?'':'disabled')+' onclick="labProve(\''+id+'\')">'+(pass?'保存达标结果':'调整参数后验收')+'</button><span id="ptProof">'+(state.guideV1?.[id]?.proof?'已有实验记录':'')+'</span></div>'
}
function labProve(id){
 const [,summary,pass]=labVisual(id,labValues);if(!pass)return;
 const inputs=labFields[id].map(([title,...opts],k)=>title+' '+(typeof opts[0]==='string'?opts[labValues[k]]:labValues[k]));
 labData(id).proof=inputs.join('，')+'。'+summary;save();$('#ptProof').textContent='实验已达标';labQuiz(id)
}
function labAnswer(id,k,a){
 const [slug,,,answer]=guides[id].questions[k],s=labData(id),old=s.results[slug];
 s.results[slug]={ok:a===answer,history:[...(old?.history||[]),a]};save();labQuiz(id)
}
function labQuiz(id){
 const s=state.guideV1?.[id];
 $('#ptQuiz').innerHTML='<h2>理解测试　<small>'+labStatus(id)+'</small></h2>'+guides[id].questions.map(([slug,q,opts,ans,why],j)=>{
  const r=s?.results[slug];
  return '<fieldset><legend>'+q+'</legend>'+opts.map((o,k)=>'<button aria-pressed="'+(r?.history.at(-1)===k)+'" onclick="labAnswer(\''+id+'\','+j+','+k+')">'+o+'</button>').join('')+(r?'<p>'+(r.ok?'答对了。':'再试一次。')+why+'</p>':'')+'</fieldset>'
 }).join('')+'<p>实验达标并答对全部题目后，标记为已通过。可以随时选学其他章节。</p>'
}
function labRecord(id){
 const s=state.guideV1?.[id],g=guides[id];
 return [g.title+' · '+(labStatus(id)||'学习中'),s?.proof||'实验尚未验收',...(s?.journal?['我的实验记录　'+s.journal]:[]),...g.questions.flatMap(([k,q,opts,ans,why])=>s?.results[k]?[q+'　历次作答 '+s.results[k].history.map(i=>opts[i]).join(' / ')+'。'+why]:[])].join('\n')
}
function labSave(id,btn){
 const body=labRecord(id);
 state.notes.unshift({title:'实践主线 · '+guides[id].title,body,date:new Date().toLocaleDateString()});
 save();btn.textContent='已保存到技术笔记'
}
function labReport(){
 return '<div class="kitLinks">'+Object.keys(guides).map(id=>'<a href="#guide/'+id+'">'+guides[id].label+' · '+(labStatus(id)||'进入练习')+'</a>').join('')+'</div>'
}
function labWire(){
 return '<svg class="ptWire" viewBox="0 0 520 132" role="img" aria-label="板上 PB0 经一千欧电阻到 LED 阳极，阴极返回板上地"><rect x="8" y="7" width="118" height="118" fill="#164971" rx="9"/><g fill="white" font-size="16"><text x="20" y="35">STM32F103</text><text x="53" y="65">PB0</text><text x="53" y="108">GND</text></g><g stroke="currentColor" stroke-width="3" fill="none"><path d="M110 59H209m76 0h80m40 0h60v43H110"/><rect x="209" y="48" width="76" height="22"/><path d="M365 40v38l40-19zM405 38v42" fill="#ff7555"/></g><g fill="#ffb142"><circle cx="110" cy="59" r="5"/><circle cx="110" cy="102" r="5"/></g><g fill="currentColor" font-size="16"><text x="207" y="32">R1 · 1 kΩ</text><text x="352" y="27">红色 LED</text><text x="346" y="82">A</text><text x="411" y="82">K</text><text x="140" y="46">测点</text></g></svg>'
}
function guide(id){
 if(!Object.hasOwn(guides,id))return pathMain();
 const g=guides[id],source=g.refs.map(k=>labRefs[k]||[mcuLabels[k],mcuSources[k]]);
 labValues=[...labDefaults[id]];
 app.innerHTML=`<article class="ptGuide"><div class="ptRow"><a href="#path">零基础实践主线</a><a href="#${g.before[0]}">前置 · ${g.before[1]}</a></div>
 <h1>${g.title}</h1><p class="ptGoal">${g.goal}</p><p>${g.intro}</p>
 ${smPicture(smGuidePicture[id])}${cnPerLesson(smGuidePicture[id])}${pinWidget(pinGuideScenes[id])}
 ${g.steps.map(([t,p],j)=>'<h2>'+t+'</h2><p>'+p+'</p>'+(id==='pulse'&&j===1?labWire()+'<a href="#stm32/blink">查看接线和单步调试</a>':'')+(benchCode[id]&&j===3?benchWiring(id):'')+(j===2?'<section id="ptLab">'+labPanel(id)+'</section>':'')).join('')}
 ${benchExtra(id)||`<h2>对照代码</h2><pre><code>${safe(g.code)}</code></pre><p>${g.explain}</p>`}
 <div class="ptGoal"><b>结果对不上，先查哪里？</b><p>${g.fault}</p></div>
 ${benchJournal(id)}<section id="ptQuiz"></section><div class="ptRow"><button class="edBtn" onclick="labSave('${id}',this)">保存实验与答题笔记</button><a href="#notes">我的笔记</a></div>
 ${cnOriginal(smGuidePicture[id],source)}
 <div class="ptRow"><a href="#courses/mcu">嵌入式知识树</a><a class="edBtn filled" href="#${g.next[0]}">下一节 · ${g.next[1]}</a></div></article>`;
 if(id==='rtos')app.insertAdjacentHTML('beforeend',stepRelated('guide/rtos'));
 labPaint(id);labQuiz(id);if(benchCode[id])benchTab(id,0)
}
