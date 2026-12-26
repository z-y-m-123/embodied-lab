const kitRows=[
 [
  "setup",
  "安装嘉立创 EDA，找到第一张图",
  "3-4",
  "project",
  "eda project pack board",
  "电脑即可。先建一个空工程，学会区分原理图、仿真图和实物板。",
  "从「嘉立创 EDA」官方下载页选专业版和你的系统，运行安装程序。第一次启动先看是否有专业版的工程首页。旧版没有仿真入口时，先用本站练习并按官方教程核对版本。",
  "在开始页新建工程 JointLab，展开默认板子，双击原理图的第一张图页。原理图描述哪些脚相通，PCB 描述铜线和焊盘实际在哪。普通原理图中的器件不一定能仿真。",
  "从立创资料下载中心找到对应板次的原理图。按板上丝印确认是立创 ESP32S3R8N8，找 USB 转串口、3V3、GND、GPIO48 和 LED。先记下 PDF 页码与灯的方向。",
  "关掉工程重新打开，找到图页；找不到先检查是否建成了独立文件。不要上传、共享或下单。",
  "只有原理图和 PCB 两个页面，已创建的专用仿真图有几张？",
  "0",
  "张",
  "需要在工程树中新建仿真，普通图页不能直接当仿真图。"
 ],
 [
  "draw",
  "画第一张能检查的电路图",
  "3-4",
  "led",
  "wire part drc foot bom",
  "在嘉立创 EDA 画外接红灯。先从信号脚一路读到地，弄清符号、位号和网络的区别。",
  "在原理图底部元件库分别找 1×2 连接器 J1、电阻 R1 和红色 LED D1。连接器代表两根线，1 脚接 IO18，2 脚接 GND。电阻值填 1k。",
  "选「放置 → 导线」，点 J1.1 的引脚端点，依次接 R1、D1 的 A 极；从 K 极接回 J1.2。给三段导线分别命名 IO18、LED_A、GND。普通画线工具只有图形，没有导电关系。",
  "逐网选中检查端点。打开设计规则检查，处理悬空端点。复制一页只在副本删掉 R1 到 A 的线，再查一次。即使规则未报错也要人工核对三组端点。",
  "核对电阻阻值、LED 的 A/K 与封装焊盘号，再导出 BOM。直插实物要核对脚距，贴片 0603 不能直接插面包板。",
  "R1 和 D1 串联且首尾接 J1 两脚，共有几个独立网络？",
  "3",
  "个",
  "IO18、两器件中点、GND。把中点也叫 GND 会旁路 LED。"
 ],
 [
  "divide",
  "先仿真，再测出 1.65 V",
  "3-1 3-3 3-5 2-5",
  "divider",
  "sim probe meter",
  "两只 10 kΩ 串联，电流相同。下方电阻分到的电压等于总电压乘以下方阻值占比。",
  "右键工程树新建仿真，选 Simulide。常用库切到仿真，放直流源、两只电阻和地。设 3.3 V，负端接地，正端经 R1、R2 到地，在中点放电压探针并启动。",
  "停仿真，换 R1 为 20 kΩ。先算 3.3 × 10 ÷ 30，再读数。漂浮或无读数，检查参考地、连接点和器件是否来自仿真库。",
  "实物先不接 IO1。断电量两只电阻，切回直流电压档再通电。黑笔插 COM 接地，红笔插 VΩ 先量 3V3 再量中点。",
  "记录两组阻值与电源实测，按实测电源重新计算。偏差较大先查插孔是否在同一导通排。",
  "上方 20 kΩ、下方 10 kΩ，电源 3.3 V，中点多少 mV？",
  "1100",
  "mV",
  "中点量到的是下方电阻两端电压，分到三分之一。"
 ],
 [
  "supply",
  "用电阻压降读电流和功耗",
  "3-1 3-8 13-4",
  "shunt",
  "meter pdf",
  "先估供电，再给红灯支路加 100 Ω 采样电阻。电阻把看不见的电流变成能测的电压。",
  "在原理图中将 D1 的 K 脚经 100 Ω 接地。上端用 3V3，保留 1 kΩ 限流。假设红灯压降 1.9 V，支路电流约 1.27 mA。",
  "断电照图搭好。万用表电压档并在采样电阻两端，黑笔接地。上电读毫伏，数值除以 100 得毫安。不要用电流档跨接电源。",
  "断电将 1 kΩ 换成 2.2 kΩ，预测亮度与采样电压再复测。运行 power.py 核对理想值，留意 LED 压降随电流变化。",
  "记录两次测值，算采样电阻的 I²R。供电预算还要加开发板和其他负载，USB 功耗不能由灯电流推出。",
  "100 Ω 上测得 120 mV，电流是多少 mA？",
  "1.2",
  "mA",
  "0.12 V 除以 100 Ω 等于 0.0012 A；采样电阻本身也分压。",
  "power.py"
 ],
 [
  "scope",
  "用示波器读电平、周期和尖峰",
  "3-4 3-6 2-4",
  "scope",
  "pulse probe tek",
  "先把探头、地和触发调对。逻辑分析仪读 0 和 1，示波器还能看幅度、边沿和供电跌落。",
  "在嘉立创 EDA 新建 NGspice 仿真，放脉冲电压源与 10 kΩ 到地，源负端接地。低 0、高 3.3 V，延迟 0，上升与下降各 1 µs，高平台 250 µs，周期 1 ms，瞬态看 3 ms，最大步长建议 1 µs。",
  "放电压探针运行，读相邻上升沿的时间差。找不到 PULSE 先检查仿真引擎。用下方理想波形对照，实际边沿有斜率。",
  "有示波器先按仪器手册用自带校准端补偿探头。完成后面的 PWM 课再测 IO18。地夹只接板上 GND，探头与通道都置 ×10，直流耦合，1 V/格、200 µs/格，CH1 上升沿触发约 1.6 V。",
  "复测 3V3 时将探头移到 3V3，改下降沿触发，阈值略低于正常轨电压。截取负载变化前后最小值；没有跌落就记录未观察到，别人为短路造故障。",
  "相邻上升沿相隔 5 格，每格 200 µs，频率多少 Hz？",
  "1000",
  "Hz",
  "周期 1000 µs 即 0.001 秒。若屏幕只有一条线，先核对时间档和触发源。"
 ],
 [
  "pcb",
  "从原理图走到 PCB 和实物",
  "3-4 7-2",
  "led",
  "foot bom drc open pack",
  "拿画好的 LED 图练习核对封装，不需要制板。立创开源硬件平台可用来学别人怎样划分供电、下载和 IO。",
  "先读一个开源板的简介、协议和模块名。对照立创板资料找不同的模组、USB 接口、灯脚。示例开源板是经典 ESP32，不能照搬它的脚号。",
  "在封装管理器检查 J1 的排距、R1 的孔距、D1 的极性，按实物规格调整。把原理图变更转入 PCB，核对元件数量和飞线端点。",
  "将连接器放在边缘，D1 朝可见方向，按飞线布完三条网。运行 PCB 规则检查，追踪一处未连或间距报告，修正后再跑。只在副本试错。",
  "保存正反面截图、BOM 和核对表。规则检查不能证明极性正确，也不保证连接器在机壳上插得进。",
  "一排 4 个孔，中心距 2.54 mm，首末孔中心相距多少 mm？",
  "7.62",
  "mm",
  "四孔只有三个间隔。实物需另留连接器外壳和插拔空间。"
 ],
 [
  "boot",
  "装好工具链，单独验证下载链路",
  "4-1 4-5 7-3 7-5 7-7",
  "usb",
  "cn idf start boot pack",
  "先让芯片报出第一行日志。编辑器写代码，编译器生成芯片指令，下载工具写入 Flash，串口负责观察。",
  "Windows 10/11 从乐鑫国内站选择 ESP-IDF 5.4.x 离线包，安装到纯英文无空格路径。打开 ESP-IDF 命令提示符，执行下方命令先编译原始 hello_world。无板在这里停下，确认生成 bin。",
  "接数据线，设备管理器比较插拔前后的端口。若出现两个，按板卡资料选 USB 转串口对应的 COM，保留原生 USB 口。找不到先查数据线，再核对板上桥接芯片和官方驱动。",
  "关闭占用端口的软件，烧录原例。按 Ctrl+] 退出监视，再用本页 C 文件替换副本里的源文件，重新编译烧录。按复位键观察 ROM、引导程序和 LAB boot 的顺序。",
  "保存两次启动的复位原因、第一行用户日志及计数 0 到 9。只看到旧程序先检查目标芯片、工程路径和端口。",
  "十行输出从编号 0 到 9，每行间隔约 500 ms，首末之间约多少 ms？",
  "4500",
  "ms",
  "九段间隔。串口打印与调度会引入小误差。",
  "boot.c"
 ],
 [
  "onboard",
  "板载 LED 为什么写 0 才亮",
  "4-1 4-2 3-2",
  "onboard",
  "led gpio trm",
  "先不接外设。查板卡原理图看灯的正极接哪一侧，再决定高低电平的含义。",
  "按立创点灯教程核对 GPIO48 和串联限流电阻。若是可寻址 RGB 灯或其他板型，停下核对型号，不套用这个例子。",
  "烧录后看 IO48 日志。输出低时形成从 3V3 经过灯和限流电阻到引脚的通路，输出高时两头电位接近。",
  "把暂停时间由 1000 改成 250 ms 再烧录。对比计时视频中的亮灭次数，说明程序行和实际引脚的关系。",
  "要能区分电源指示灯与可控灯。20 次翻转后程序主动熄灯，复位可重跑。",
  "高低各持续 250 ms，一秒完成几次亮灭？",
  "2",
  "次",
  "一对高低才是一个周期。低有效描述引脚电位与功能之间的关系。",
  "onboard.c"
 ],
 [
  "blink",
  "把外接 LED 插到面包板",
  "3-2 4-2",
  "led",
  "led gpio wire",
  "从低有效板载灯迁移到高有效外接灯。先画电流路径，再按三个节点接。",
  "断电，拿表的通断档确认面包板 A 到 E 同号孔相通、跨槽和不同排不通。找红灯 A 长脚、K 短脚或平边，剪过脚要核对手册。",
  "按图让三排分别承担 IO18、LED_A、GND。断电检查没有 3V3 与地短接；先刷好程序再断电接线，避免上个实验的固件驱动新电路。",
  "上电看串口 1 时是否亮；测 IO18 相对地的电压，再量 R1 两端。用压降除以 1 kΩ 估算电流。",
  "若电压随日志变、灯不亮，查 D1 极性和断路；若电压一直不变，查引脚号、测点与程序。",
  "IO18 高电平 3.3 V，红灯压降约 2 V，串 1 kΩ，电流约多少 mA？",
  "1.3",
  "mA",
  "电阻承担余下 1.3 V。GPIO 只驱动小信号负载。",
  "blink.c"
 ],
 [
  "key",
  "让一个按键有确定的默认值",
  "3-2 4-2",
  "key",
  "gpio pdf",
  "开关断开时输入可能漂浮。上拉用较弱的电流把它固定在高电平，按下才拉低。",
  "先用通断档找按下才导通的两脚。按键跨槽插入，选错同一侧常通脚会一直读到 0。",
  "烧录代码，断电接好 IO17 和 GND。内部上拉已开启，外面不用另接电源。观察 20 秒内的默认值、按下和松开。",
  "对比 level 与 pressed 两列，按住 1 秒再放开。快按可能落在两个采样点之间，下一节改用中断记录。",
  "保存三种状态的记录；没按就为低时先断电移除开关，复测输入。",
  "程序每 200 ms 读一次，稳态每秒读几次？",
  "5",
  "次",
  "1000 除以 200 得 5。比采样间隔短的脉冲可能完全漏掉。",
  "key.c"
 ],
 [
  "irq",
  "用中断抓一次按键抖动",
  "4-2 4-6 4-8 5-3",
  "key",
  "gpio rtos clock",
  "中断先记时间，任务再打印。两个相邻下降沿可能来自同一次机械接触。",
  "沿用按键接法。看 gpio_config 的下降沿和 on_edge 的队列发送，把串口打印留在普通任务中。",
  "分别短按和慢按各五次，记录原始时间戳、相邻差值、accept 标志。没有抖动也保留原始记录。",
  "把 50000 µs 改成 10000 µs 观察误触发。此处记录的是软件进入处理函数的时刻，若要精确测脉宽改用硬件捕获。",
  "能说明 50 ms 窗口既能挡抖动，也可能吞掉真正的快按。队列满时仍可能漏数。",
  "第一次在 100 ms 接受，随后 112、149、151 ms 又来下降沿，含第一次共接受几次？",
  "2",
  "次",
  "以最近一次被接受的时间为基准，只有 100 和 151 通过。",
  "irq.c"
 ],
 [
  "pwm",
  "把亮度变成可测的脉宽",
  "4-3 9-4",
  "led",
  "labp ledc trm tek",
  "PWM 就是反复接通和关断。输出高低两个电平，调亮度靠改变接通时间占比。外接灯高有效，板载灯低有效。",
  "先做外接 LED 课。用嘉立创 NGspice 脉冲源作 IO18，照示波器课配置。测的是电阻前的输出脚；灯两端有自身压降。",
  "烧录 pwm.c。先配置 LEDC 定时器，再把通道接到 IO18。频率 1000 Hz，每周期分 1024 份，duty=256，预测高电平为 250 µs。",
  "地夹接 GND，探尖接 IO18，×10、直流、1 V/格、200 µs/格、上升沿约 1.6 V 触发。用游标从上升沿量到下降沿，再量到下个上升沿。",
  "仅把 duty 改成 768。周期仍约 1 ms，高电平应变为约 750 µs。看不到边沿先放慢时基。万用表均值不能证明频率。",
  "调到 2 kHz、duty=256，高电平多少 µs？",
  "125",
  "µs",
  "周期 500 µs 乘 25%。不能直接沿用其他定时器的寄存器公式。",
  "pwm.c"
 ],
 [
  "adc",
  "让分压器变成传感器",
  "3-3 3-5 4-4 10-3",
  "divider",
  "adc_oneshot pdf",
  "模拟量是连续电压，ADC 把它分成数字刻度。先用表确认电压，再谈程序读数。",
  "先完成分压课。确认中点约 1.65 V 后断电，接 GPIO1，即 ADC1 通道 0。",
  "烧录读取程序，保留十个原始码，比较最大最小值。12 位只能说明码数，量程还与衰减、芯片及校准有关。",
  "断电把上电阻改成 20 kΩ，量到约 1.1 V 后再读码。若不变，检查选的是通道 0 还是引脚号 1。",
  "两个输入电压的原始码应同向变化。全零先查地和测点，接近满刻度先查量程。",
  "无符号 12 位最大码是多少？",
  "4095",
  "码",
  "从 0 开始共 4096 个值，最后一个是 4095。",
  "adc.c"
 ],
 [
  "cal",
  "留一个点检验标定",
  "3-3 10-1 10-5",
  "divider",
  "adc_oneshot pdf",
  "两个已知电压用来把码换成毫伏，第三点专门用来检验这次转换。",
  "固定下电阻 10 kΩ，上电阻依次用 30、20、10 kΩ。每次断电换线，用表量实际中点，用上一课读十个码取均值。",
  "将三组数写进 cal.py 的 a、b、c。用 a、c 连直线，b 不参与拟合。",
  "观察 b 的预测值减表读数。交换测量顺序再做一次，检查漂移。示例 1125 mV 对 1100 mV。",
  "记下残差符号、量程和重复性。误差过大查接触、供电、衰减，不要用验证点反复调参。",
  "预测 1125，实测 1100，预测减实测多少 mV？",
  "25",
  "mV",
  "正数表示高估。两端吻合不能证明中间也准。",
  "cal.py"
 ],
 [
  "dma",
  "连续采样怎样交接缓冲",
  "4-4 4-7 1-7",
  "divider",
  "adc_continuous trm",
  "DMA 在后台搬运采样。驱动的内部池和程序轮流读取的两块数组，各有自己的复用时机。",
  "沿用分压接线，选择连续读取。看代码中单通道、20 kHz 和每帧 256 字节的配置。",
  "先读日志中的实际字节数和样本数。每隔八块打印一次，测打印间隔，别把八块当作一块。",
  "在每次 read 成功后加 pause_ms(100) 做过载对照，检查时间跨度与理论采样数。没有报错也可能已经丢样。",
  "记录正常与过载两组日志。解释为何异步处理仍持有旧缓冲时不能让采集覆盖它。",
  "每个转换结果占 4 字节，256 字节满块在 20 kHz 下要多少 ms？",
  "3.2",
  "ms",
  "64 个样本除以每秒 20000 个。以驱动实际返回长度为准。",
  "dma.c"
 ],
 [
  "speed",
  "用假编码器验收计数链",
  "3-7 4-3 4-8 9-6",
  "speed",
  "pcnt ledc",
  "先用已知频率代替电机编码器。输入可控，才容易区分接线错与机械打滑。",
  "拆除前一实验的其他接线。IO18 经 1 kΩ 接 IO17，源端输出 100 Hz，目标端只数上升沿。",
  "烧录后记录每秒累计值，算相邻差。第一段启动时间有偏差，比较后面多段。",
  "只把频率翻倍，比较计数增量。测频率用边沿数除以时间；测单个周期则需输入捕获。",
  "多数一秒窗口增量接近 100，改动后接近 200。恒为零先看 IO18 是否有波形再查跳线。",
  "每转 20 个上升沿，一秒 100 个，转速多少 rpm？",
  "300",
  "rpm",
  "每秒五转再乘 60。单通道不能判断方向。",
  "speed.c"
 ],
 [
  "gear",
  "从脉冲推算轮子走多远",
  "3-7 4-8 9-6 9-9",
  "speed",
  "pcnt",
  "电机轴转五圈，减速器输出轴才转一圈。核对编码器装在哪一侧和程序按几倍计数。",
  "运行 wheel.py，标记输入轴、输出轴与轮胎。把上一课的实测脉冲数填进列表。",
  "把减速比由 5 改成 10，保持脉冲不变，比较行程。再演算 16 位计数器从 65530 到 14 的回绕。",
  "有断电的安全手轮时，给轴和外壳做标记，正反向慢转，记录反向空行程。不要硬拧不可逆减速器。",
  "列出每轮脉冲、轮周、估计距离。计数正常仍有偏差时查回差、轮径和打滑。",
  "计数器模数 65536，从 65530 到 14，已知不到一圈，增加几个计数？",
  "20",
  "个",
  "先走 6 到零，再走 14。超过一圈就不能只用两个端点。",
  "wheel.py"
 ],
 [
  "drive",
  "先验证驱动逻辑，再谈电机",
  "9-3 9-4 9-7 9-8 14-3",
  "drive",
  "drv8833 mcpwm",
  "用 DRV8833 模块做空载逻辑实验。GPIO 只给指令，电机电源提供能量，驱动电路负责续流和功率开关。",
  "在嘉立创画 AIN1、AIN2、nSLEEP、VM 和公共地，查真值表。先用两个逻辑探针代替驱动，IO18 有 PWM、IO17 为低。",
  "上板先不接模块，只测两个 IO。运行三秒后两路应都为低。再用下方对照表核对模块，只有确认 3.3 V 兼容与板载去耦后才可空载接入。",
  "模块两输出均留空。断电连接并核对，按模块说明使用额定范围内限流电源。逻辑分析仪只接输入，禁止把示波器地夹搭到桥输出。",
  "保存三秒前后的输入截图。两低代表滑行，不能证明电机已停。带载需另核堵转电流、散热、限位与独立急停。",
  "1 kHz 持续理想 3 秒有几个周期？",
  "3000",
  "个",
  "实际任务唤醒会有偏差。复位会重新输出，所以试验始终不接电机。",
  "drive.c"
 ],
 [
  "period",
  "测任务周期为什么会漂",
  "5-1 5-2 5-5 7-4",
  "usb",
  "rtos clock",
  "任务一轮做 30 ms 的事，再休眠 100 ms，下一轮就晚了。绝对唤醒按同一条时间线排班。",
  "只接 USB，运行默认程序。串口三列是序号、累计微秒和相对理想时刻的误差。",
  "把 ABSOLUTE 改成 1，重新烧录，用同一张表画两条误差曲线。",
  "把等待加到 130 ms。观察超过周期时绝对唤醒也补不回工作量。核对启动实验打印的 tick 频率。",
  "每组记最大误差与最后一次误差，说明为什么不能只看平均值。",
  "理想情况下每轮多等 30 ms，十个间隔多了多少 ms？",
  "300",
  "ms",
  "相对延时会累积，绝对调度仍有单次抖动。",
  "period.c"
 ],
 [
  "timing",
  "手排一次抢占和阻塞",
  "5-1 5-2 5-6 5-8",
  "host",
  "rtos",
  "先在单核纸面模型比较先进先出与抢占。高优先级只有在就绪且可抢占时才有机会运行。",
  "画 10 个一毫秒格。B 从 0 开始要 8 格，A 在 2 到达要 2 格，截止时刻是 6。",
  "分别让 A 等待和立即打断 B。运行 timing.py，对照两个字符串，格子末端才是完成时间。",
  "改 A 的执行时间或释放时刻时也相应延长模拟窗口。回看上节，在任务里加入同样的阻塞看误差。",
  "区分等待时间、运行时间、完成时刻。单条时间线不能直接证明多核最坏响应时间。",
  "能立即抢占时 A 在第几 ms 完成？",
  "4",
  "ms",
  "第 2 ms 开始，运行两个时间格；不能抢占时要到 10 ms。",
  "timing.py"
 ],
 [
  "queue",
  "让生产者快于消费者",
  "5-3 5-7 5-8 8-3",
  "usb",
  "rtos",
  "消息排队会变旧。状态快照可以覆盖，必须逐条执行的事件则不能悄悄丢弃。",
  "运行队列示例。生产者每 50 ms 送一次编号，消费者每 120 ms 读一次。先记录 full 和 waiting。",
  "将 LATEST 设为 1，重新烧录，检查读取编号是否跳变。覆盖仅用于长度为一的队列。",
  "对比两份日志中的最后编号与滞后，关联逐帧实验。长队列能吸收短峰值，不能消除持续过载。",
  "举出能覆盖的位置观测和不能覆盖的故障事件各一个，保存日志。",
  "每 50 ms 产一条，稳态一秒几条？",
  "20",
  "条",
  "消费者每秒约读 8.33 条，积压迟早填满。",
  "queue.c"
 ],
 [
  "lock",
  "锁拿不到时留下证据",
  "5-4 5-6",
  "usb",
  "rtos",
  "互斥锁保护共享资源。任务在持锁时等待，其他任务就算优先级高也可能被挡住。",
  "运行示例，让日志任务持锁约 150 ms。主任务约 30 ms 后尝试，最多等 40 ms。",
  "比较第一次 timeout 与后面 owned 的时刻。将 150 ms 的等待挪到释放锁之后，重新测试。",
  "若第一次结果不同，打印两任务拿锁时间查调度顺序。再画两个任务按相反顺序持有两把锁的等待环，不在设备上制造死锁。",
  "记录占锁时间和等待上限。优先级继承缓解反转，无法解除循环等待。",
  "按理想时间线，第一次等待最晚在哪个 ms 结束？",
  "70",
  "ms",
  "30 加 40，超时不意味着拥有锁，不能在失败分支释放。",
  "lock.c"
 ],
 [
  "uart",
  "先自己发给自己",
  "6-1 6-4 7-2",
  "uart",
  "uart board",
  "UART 用起始位和停止位划定一个字节。调试口留给日志，另一个串口的 TX 接回 RX。",
  "断电用 1 kΩ 串接 IO16 和 IO15，确认没有使用 USB 调试脚。",
  "上电看 55、A5 和序号。逻辑分析仪共地，探 IO16，设置 9600、8N1，采样至少 1 MHz。",
  "断电拆跳线再跑一次。接收超时应与之前三字节一致回读形成对照。若乱码先查波特率和共地。",
  "同时给出一个字节占的位数和十组六位十六进制记录。",
  "9600 波特、8N1 连续传输，理论最多每秒多少字节？",
  "960",
  "B/s",
  "起始 1、数据 8、停止 1，共 10 位。",
  "uart.c"
 ],
 [
  "rs485",
  "两块板的差分通信",
  "6-1 6-8",
  "rs485",
  "thvd1450 uart",
  "TTL 是本地逻辑，RS-485 经过收发器变成差分信号。先完成 UART 回环，再接两块板。",
  "使用两块 3.3 V THVD1450 模块，核对 DE 和低有效接收使能。按表接两端，各自供电，不互连两板的电源正极。",
  "短线两端各 120 Ω，已有端接不要重复。断电确认 A 对 A、B 对 B、参考地相连。",
  "先刷接收端 sender=0，再刷发送端 sender=1。抓接收端的 RO，确认 55 A5 和递增序号。半双工同一时间仅一端发送。",
  "无数据先看发端 DI 和 DE，再看收端 RO。模块 A/B 标法有差异，按真值表核对。",
  "仅两只 120 Ω 端接并联多少 Ω？",
  "60",
  "Ω",
  "同值并联减半。仅表示理想断电等效值，不能证明通信正确。",
  "rs485.c"
 ],
 [
  "i2c",
  "用 I²C 读到真实温度",
  "3-2 6-2 10-3",
  "i2c",
  "tmp102 i2c",
  "开漏器件只主动拉低，总线空闲时靠上拉返回高电平。用 TMP102 的地址应答确认接线，再读寄存器。",
  "确认是 3.3 V TMP102，ADD0 接地，两根总线各有一只上拉到 3V3。先量空闲电压。",
  "烧录程序。先看 7 位地址 0x48 是否应答，再看温度寄存器 0 的两个字节。",
  "用手靠近传感器观察趋势。示例默认 12 位模式，取高 12 位，负数需符号扩展。若地址不应答先断电核对地址脚和上拉。",
  "给出一组字节和换算结果。地址应答只能说明器件响应，不能证明测温准确。",
  "收到 19 00 十六进制，默认模式多少摄氏度？",
  "25",
  "℃",
  "0x190 是 400，乘 0.0625 得 25。",
  "i2c.c"
 ],
 [
  "spi",
  "看懂时钟与数据边沿",
  "6-2 4-6",
  "spi",
  "spi_master trm",
  "SPI 由主机发时钟。先用一根回环线排除从设备配置问题，再学习片选和采样边沿。",
  "断电将 MOSI 经 1 kΩ 接 MISO，片选和时钟仅接逻辑分析仪。",
  "烧录后抓 CS 为低的一段，模式 0 空闲低，按上升沿读出 10100101。采样用 2 MHz 或更高。",
  "把发送值换成 0x96，比较接收是否随之改变。回环不能验证外设要求的时钟相位和寄存器地址。",
  "一字节期间数到 8 个时钟并收回同一个值。全 1 时先查回线和脚号。",
  "100 kHz 下连续 8 个时钟多少 µs？",
  "80",
  "µs",
  "每周期 10 µs，不含额外片选间隙。",
  "spi.c"
 ],
 [
  "can",
  "用收发器读回 CAN 帧",
  "6-3 14-3",
  "can",
  "twai sn65hvd230",
  "控制器负责编帧，收发器把逻辑电平变成 CANH 和 CANL。实验只用独立台架。",
  "核对 SN65HVD230 模块的供电、收发与 Rs。短双绞线两端各一处 120 Ω，远端本实验只有端接。",
  "烧录无 ACK 自接收例程，控制器经收发器监听总线。用逻辑分析仪看 RXD，选择经典 CAN、125 kbit/s。",
  "比较串口的 ID 123 和数据 5A（十六进制）。若超时查收发方向、Rs 与端接。不得接车辆或运行中的设备。",
  "写明自收通过还缺第二节点的正常 ACK 测试。比较同时发送的两个标准数据帧 ID，低值优先。",
  "标准数据帧 ID 十进制 100 和 120 同时仲裁，谁先发？",
  "100",
  "ID",
  "首个不同位上，显性 0 优先。本单节点实验无法实测多节点仲裁。",
  "can.c"
 ],
 [
  "frame",
  "把断开的字节拼成帧",
  "6-4 6-8 4-6 1-2",
  "host",
  "uart",
  "串口一次读取可能得到半帧或多帧。用字节缓冲和状态判断寻找完整消息。",
  "在纸上写四个格子，依次是 A5、序号、数据和前三者异或。先按前两格和后两格分两次交给解析器。",
  "运行 frame.py，读到噪声时丢一个字节重找帧头，长度不足时等下一批。",
  "破坏中间一帧，再把下一帧连着喂入。记录被接受的序号。异或只是教学检错，不能检出所有错误。",
  "两条好帧都保留，坏帧不触发动作。用上一课 UART 数据时先统一帧格式。",
  "前半次 2 字节，后一次 6 字节，全部为对齐的好数据，可解析几帧？",
  "2",
  "帧",
  "总计八字节，不能把一次 read 当成一帧。",
  "frame.py"
 ],
 [
  "stale",
  "拒绝旧会话和超龄指令",
  "6-4 6-6 6-7 6-9 8-10 14-5",
  "host",
  "clock",
  "收到消息与允许动作分开判断。先确认会话和顺序，再以同一时钟比较采集时刻与执行时刻。",
  "运行 stale.py，把五条记录按会话、序号、采集时刻、控制时刻抄成表。",
  "逐条标记旧会话、回绕、超龄与重复。只在接受后更新序号。把第 3 条的 101 改成 100，先预测后续哪些结果会变。",
  "同时更新断言后复跑。在逐帧实验插入断连，看没有新消息时为什么还要周期检查。真实异机时钟先校准偏移并估误差。",
  "给出 99、100、101 ms 三条边界证据。例程只检验接收门槛，现场还需独立看门狗与重连使能。",
  "8 位序号从 254 到 1，沿正向跨几步？",
  "3",
  "步",
  "依次经过 255、0、1。仅在可保证前进量小于半圈时用此规则。",
  "stale.py"
 ],
 [
  "network",
  "在电脑上定位一次丢包",
  "6-5 7-1 8-3",
  "host",
  "network",
  "用本机回环先验证应用的序号检查。网络层交付、消息是否最新、执行是否到位是不同的判断。",
  "运行 network.py。收端向系统要一个空闲端口，发端只向 127.0.0.1 发送。",
  "发送 1、2、4，比较收到的编号。这个缺口是人为跳号，不代表链路真的丢了包。",
  "把 2 改成 1 再跑，比较缺口；补一个重复计数。切到 ROS 2 章节，思考只保留最新状态时会有哪些相似现象。",
  "同时列出发送和接收日志。只有发送侧确实交付过编号，才继续定位网络。",
  "只看到 1、2、4，最先缺的序号是多少？",
  "3",
  "号",
  "序号只能证明观测不连续，原因要回溯两端记录。",
  "network.py"
 ],
 [
  "profile",
  "把实测日志变成选板证据",
  "5-2 7-4 13-1 13-3 13-5 13-8 13-9 14-1 14-4",
  "host",
  "clock rtos",
  "上板先定接口和截止时间，再测持续性能。首轮用合成负载练分析方法，别把教材数字当芯片跑分。",
  "运行 profile.py，画 5000 µs 截止线。比较平均耗时、P95 和超时总数。",
  "回到周期任务，记录实际开始与结束的微秒时间，不要把整个周期当执行时长。将差值列表替换示例数据。",
  "在相同条件下分别打开串口日志和采样任务，重复测量；额外记录供电、温度、工作时长、复位次数。",
  "提交一张两组对照表，标出未测项。若每轮必须在 5 ms 内结束，偶发超期也必须解释。",
  "94 次 3900 µs、6 次 7000 µs，最近秩 P95 多少 µs？",
  "7000",
  "µs",
  "排序后第 95 个已在慢组，平均值仍低于截止线。",
  "profile.py"
 ]
];
const kitFiles={
 "boot.c": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n#include \"freertos/FreeRTOS.h\"\n#include \"freertos/task.h\"\n#include \"esp_err.h\"\n#include \"esp_timer.h\"\n#include \"driver/gpio.h\"\n#define CHECK(f) ESP_ERROR_CHECK(f)\n#define pause_ms(ms) vTaskDelay(pdMS_TO_TICKS(ms))\n#include \"esp_system.h\"\nvoid app_main(void) {\n    printf(\"LAB boot: reset=%d, tick=%d Hz\\n\",\n           (int)esp_reset_reason(), (int)configTICK_RATE_HZ);\n    for (int i=0; i<10; i++) {\n        printf(\"hello %d at %lld us\\n\", i, (long long)esp_timer_get_time());\n        pause_ms(500);\n    }\n}\n",
 "blink.c": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n#include \"freertos/FreeRTOS.h\"\n#include \"freertos/task.h\"\n#include \"esp_err.h\"\n#include \"esp_timer.h\"\n#include \"driver/gpio.h\"\n#define CHECK(f) ESP_ERROR_CHECK(f)\n#define pause_ms(ms) vTaskDelay(pdMS_TO_TICKS(ms))\nvoid app_main(void) {\n    CHECK(gpio_reset_pin(GPIO_NUM_18));\n    CHECK(gpio_set_direction(GPIO_NUM_18, GPIO_MODE_OUTPUT));\n    for (int i=0; i<20; ++i) {\n        CHECK(gpio_set_level(GPIO_NUM_18, i%2));\n        printf(\"IO18 = %d\\n\", i%2);\n        pause_ms(1000);\n    }\n    CHECK(gpio_set_level(GPIO_NUM_18, 0));\n}\n",
 "key.c": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n#include \"freertos/FreeRTOS.h\"\n#include \"freertos/task.h\"\n#include \"esp_err.h\"\n#include \"esp_timer.h\"\n#include \"driver/gpio.h\"\n#define CHECK(f) ESP_ERROR_CHECK(f)\n#define pause_ms(ms) vTaskDelay(pdMS_TO_TICKS(ms))\nvoid app_main(void) {\n    gpio_config_t in={.pin_bit_mask=1ULL<<17, .mode=GPIO_MODE_INPUT,\n                      .pull_up_en=GPIO_PULLUP_ENABLE};\n    CHECK(gpio_config(&in));\n    for (int i=0; i<100; i++) {\n        int level=gpio_get_level(GPIO_NUM_17);\n        printf(\"IO17=%d pressed=%d\\n\",level,!level);\n        pause_ms(200);\n    }\n}\n",
 "adc.c": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n#include \"freertos/FreeRTOS.h\"\n#include \"freertos/task.h\"\n#include \"esp_err.h\"\n#include \"esp_timer.h\"\n#include \"driver/gpio.h\"\n#define CHECK(f) ESP_ERROR_CHECK(f)\n#define pause_ms(ms) vTaskDelay(pdMS_TO_TICKS(ms))\n#include \"esp_adc/adc_oneshot.h\"\nvoid app_main(void) {\n    adc_oneshot_unit_handle_t adc;\n    adc_oneshot_unit_init_cfg_t unit={.unit_id=ADC_UNIT_1};\n    adc_oneshot_chan_cfg_t cfg={.atten=ADC_ATTEN_DB_12, .bitwidth=ADC_BITWIDTH_12};\n    CHECK(adc_oneshot_new_unit(&unit,&adc));\n    CHECK(adc_oneshot_config_channel(adc,ADC_CHANNEL_0,&cfg)); // IO1\n    for (int i=0; i<100; i++){\n        int raw;\n        CHECK(adc_oneshot_read(adc,ADC_CHANNEL_0,&raw));\n        printf(\"%d,%d\\n\",i,raw);\n        pause_ms(200);\n    }\n    CHECK(adc_oneshot_del_unit(adc));\n}\n",
 "pwm.c": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n#include \"freertos/FreeRTOS.h\"\n#include \"freertos/task.h\"\n#include \"esp_err.h\"\n#include \"esp_timer.h\"\n#include \"driver/gpio.h\"\n#define CHECK(f) ESP_ERROR_CHECK(f)\n#define pause_ms(ms) vTaskDelay(pdMS_TO_TICKS(ms))\n#include \"driver/ledc.h\"\nvoid app_main(void) {\n    // 先设周期。10 位分辨率让一个周期有 1024 份。\n    ledc_timer_config_t timer={\n        .speed_mode=LEDC_LOW_SPEED_MODE, .timer_num=LEDC_TIMER_0,\n        .duty_resolution=LEDC_TIMER_10_BIT, .freq_hz=1000,\n        .clk_cfg=LEDC_AUTO_CLK\n    };\n    CHECK(ledc_timer_config(&timer));\n    // 再把通道 0 的输出接到 IO18，默认 256/1024。\n    ledc_channel_config_t ch={\n        .gpio_num=18, .speed_mode=timer.speed_mode, .channel=LEDC_CHANNEL_0,\n        .timer_sel=timer.timer_num, .duty=256, .hpoint=0\n    };\n    CHECK(ledc_channel_config(&ch));\n    printf(\"%lu Hz, duty=%lu/1024\\n\",\n           (unsigned long)ledc_get_freq(timer.speed_mode,timer.timer_num),\n           (unsigned long)ch.duty);\n    // app_main 返回后，外设仍持续输出，直至重新配置或断电。\n}\n",
 "irq.c": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n#include \"freertos/FreeRTOS.h\"\n#include \"freertos/task.h\"\n#include \"esp_err.h\"\n#include \"esp_timer.h\"\n#include \"driver/gpio.h\"\n#define CHECK(f) ESP_ERROR_CHECK(f)\n#define pause_ms(ms) vTaskDelay(pdMS_TO_TICKS(ms))\n#include \"freertos/queue.h\"\nstatic QueueHandle_t edges;\nstatic void on_edge(void *arg) {\n    int64_t us=esp_timer_get_time();\n    BaseType_t wake=pdFALSE;\n    // 队列满会丢边沿，这段程序不适合精密计数。\n    xQueueSendFromISR(edges,&us,&wake);\n    if(wake) portYIELD_FROM_ISR();\n}\nvoid app_main(void) {\n    edges=xQueueCreate(32,sizeof(int64_t));\n    configASSERT(edges);\n    gpio_config_t in={.pin_bit_mask=1ULL<<17,.mode=GPIO_MODE_INPUT,\n        .pull_up_en=GPIO_PULLUP_ENABLE,.intr_type=GPIO_INTR_NEGEDGE};\n    CHECK(gpio_config(&in));\n    CHECK(gpio_install_isr_service(0));\n    CHECK(gpio_isr_handler_add(GPIO_NUM_17,on_edge,NULL));\n    int64_t now,last=-50000;\n    for (;;) {\n        if(xQueueReceive(edges,&now,portMAX_DELAY)) {\n            int accept=(now-last>=50000);\n            printf(\"%lld us, accept=%d\\n\",(long long)now,accept);\n            if(accept) last=now;\n        }\n    }\n}\n",
 "dma.c": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n#include \"freertos/FreeRTOS.h\"\n#include \"freertos/task.h\"\n#include \"esp_err.h\"\n#include \"esp_timer.h\"\n#include \"driver/gpio.h\"\n#define CHECK(f) ESP_ERROR_CHECK(f)\n#define pause_ms(ms) vTaskDelay(pdMS_TO_TICKS(ms))\n#include \"esp_adc/adc_continuous.h\"\n#include \"soc/soc_caps.h\"\nvoid app_main(void) {\n    adc_continuous_handle_t h;\n    adc_continuous_handle_cfg_t init={.max_store_buf_size=4096,.conv_frame_size=256};\n    CHECK(adc_continuous_new_handle(&init,&h));\n    adc_digi_pattern_config_t p={.atten=ADC_ATTEN_DB_12,.channel=0,\n        .unit=ADC_UNIT_1,.bit_width=12};\n    adc_continuous_config_t cfg={.sample_freq_hz=20000,.conv_mode=ADC_CONV_SINGLE_UNIT_1,\n        .format=ADC_DIGI_OUTPUT_FORMAT_TYPE2,.pattern_num=1,.adc_pattern=&p};\n    CHECK(adc_continuous_config(h,&cfg));\n    static uint8_t block[2][256] __attribute__((aligned(4)));\n    CHECK(adc_continuous_start(h));\n    for(int i=0;i<64;i++){\n        uint32_t n=0;\n        CHECK(adc_continuous_read(h,block[i%2],256,&n,500));\n        if(i%8==0) printf(\"frame %d: %lu B, %lu samples, %lld us\\n\",i,\n            (unsigned long)n,(unsigned long)(n/SOC_ADC_DIGI_RESULT_BYTES),\n            (long long)esp_timer_get_time());\n        // 处理完再复用。驱动内的 DMA 池与这里两个用户缓冲区不同。\n    }\n    CHECK(adc_continuous_stop(h));\n    CHECK(adc_continuous_deinit(h));\n}\n",
 "period.c": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n#include \"freertos/FreeRTOS.h\"\n#include \"freertos/task.h\"\n#include \"esp_err.h\"\n#include \"esp_timer.h\"\n#include \"driver/gpio.h\"\n#define CHECK(f) ESP_ERROR_CHECK(f)\n#define pause_ms(ms) vTaskDelay(pdMS_TO_TICKS(ms))\n#define ABSOLUTE 0\nvoid app_main(void) {\n    TickType_t release=xTaskGetTickCount();\n    int64_t start=esp_timer_get_time();\n    for(int i=0;i<20;i++) {\n        int64_t now=esp_timer_get_time();\n        printf(\"%d, elapsed=%lld us, error=%lld us\\n\",i,\n               (long long)(now-start),(long long)(now-start-i*100000LL));\n        pause_ms(30); // 模拟等待外设，不占用 CPU\n        if(ABSOLUTE) xTaskDelayUntil(&release,pdMS_TO_TICKS(100));\n        else pause_ms(100);\n    }\n}\n",
 "queue.c": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n#include \"freertos/FreeRTOS.h\"\n#include \"freertos/task.h\"\n#include \"esp_err.h\"\n#include \"esp_timer.h\"\n#include \"driver/gpio.h\"\n#define CHECK(f) ESP_ERROR_CHECK(f)\n#define pause_ms(ms) vTaskDelay(pdMS_TO_TICKS(ms))\n#include \"freertos/queue.h\"\n#define LATEST 0\nstatic QueueHandle_t q;\nstatic void producer(void *arg) {\n    for(int i=0;i<30;i++){\n        if(LATEST) xQueueOverwrite(q,&i);\n        else if(!xQueueSend(q,&i,0)) printf(\"full: %d\\n\",i);\n        pause_ms(50);\n    }\n    vTaskDelete(NULL);\n}\nvoid app_main(void) {\n    q=xQueueCreate(LATEST?1:4,sizeof(int));\n    configASSERT(q);\n    BaseType_t ok=xTaskCreate(producer,\"sensor\",3072,NULL,4,NULL);\n    configASSERT(ok==pdPASS);\n    int n;\n    while(xQueueReceive(q,&n,pdMS_TO_TICKS(300))){\n        printf(\"read %d, waiting %u\\n\",n,(unsigned)uxQueueMessagesWaiting(q));\n        pause_ms(120);\n    }\n    vQueueDelete(q);\n}\n",
 "uart.c": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n#include \"freertos/FreeRTOS.h\"\n#include \"freertos/task.h\"\n#include \"esp_err.h\"\n#include \"esp_timer.h\"\n#include \"driver/gpio.h\"\n#define CHECK(f) ESP_ERROR_CHECK(f)\n#define pause_ms(ms) vTaskDelay(pdMS_TO_TICKS(ms))\n#include \"driver/uart.h\"\nvoid app_main(void) {\n    const uart_port_t u=UART_NUM_2;\n    uart_config_t cfg={.baud_rate=9600,.data_bits=UART_DATA_8_BITS,\n        .parity=UART_PARITY_DISABLE,.stop_bits=UART_STOP_BITS_1,\n        .flow_ctrl=UART_HW_FLOWCTRL_DISABLE,.source_clk=UART_SCLK_DEFAULT};\n    CHECK(uart_driver_install(u,512,0,0,NULL,0));\n    CHECK(uart_param_config(u,&cfg));\n    CHECK(uart_set_pin(u,16,15,UART_PIN_NO_CHANGE,UART_PIN_NO_CHANGE));\n    for(int i=0;i<10;i++){\n        uint8_t tx[]={0x55,0xA5,i},rx[3]={0};\n        int sent=uart_write_bytes(u,tx,3);\n        int n=uart_read_bytes(u,rx,3,pdMS_TO_TICKS(100));\n        printf(\"tx=%d rx=%d: %02x %02x %02x\\n\",sent,n,rx[0],rx[1],rx[2]);\n        pause_ms(300);\n    }\n    CHECK(uart_driver_delete(u));\n}\n",
 "i2c.c": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n#include \"freertos/FreeRTOS.h\"\n#include \"freertos/task.h\"\n#include \"esp_err.h\"\n#include \"esp_timer.h\"\n#include \"driver/gpio.h\"\n#define CHECK(f) ESP_ERROR_CHECK(f)\n#define pause_ms(ms) vTaskDelay(pdMS_TO_TICKS(ms))\n#include \"driver/i2c_master.h\"\nvoid app_main(void) {\n    i2c_master_bus_handle_t bus;\n    i2c_master_bus_config_t cfg={.i2c_port=0,.sda_io_num=8,.scl_io_num=9,\n        .clk_source=I2C_CLK_SRC_DEFAULT,.glitch_ignore_cnt=7};\n    CHECK(i2c_new_master_bus(&cfg,&bus));\n    // 先只检查应答，地址使用 7 位形式。\n    esp_err_t ret=i2c_master_probe(bus,0x48,100);\n    printf(\"probe: %s\\n\",esp_err_to_name(ret));\n    if(ret==ESP_OK){\n        i2c_master_dev_handle_t dev;\n        i2c_device_config_t d={.dev_addr_length=I2C_ADDR_BIT_LEN_7,\n            .device_address=0x48,.scl_speed_hz=100000};\n        CHECK(i2c_master_bus_add_device(bus,&d,&dev));\n        uint8_t reg=0,b[2];\n        for(int i=0;i<15;i++){\n            CHECK(i2c_master_transmit_receive(dev,&reg,1,b,2,100));\n            int raw=((int)b[0]<<4)|(b[1]>>4);\n            if(raw>=2048)raw-=4096; // 默认 12 位二补码\n            printf(\"%02x %02x, %.2f C\\n\",b[0],b[1],raw*0.0625);\n            pause_ms(500);\n        }\n        CHECK(i2c_master_bus_rm_device(dev));\n    }\n    CHECK(i2c_del_master_bus(bus));\n}\n",
 "spi.c": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n#include \"freertos/FreeRTOS.h\"\n#include \"freertos/task.h\"\n#include \"esp_err.h\"\n#include \"esp_timer.h\"\n#include \"driver/gpio.h\"\n#define CHECK(f) ESP_ERROR_CHECK(f)\n#define pause_ms(ms) vTaskDelay(pdMS_TO_TICKS(ms))\n#include \"driver/spi_master.h\"\nvoid app_main(void) {\n    spi_bus_config_t bus={.mosi_io_num=11,.miso_io_num=13,.sclk_io_num=12,\n        .quadwp_io_num=-1,.quadhd_io_num=-1};\n    CHECK(spi_bus_initialize(SPI2_HOST,&bus,SPI_DMA_DISABLED));\n    spi_device_interface_config_t dev={.clock_speed_hz=100000,.mode=0,\n        .spics_io_num=10,.queue_size=1};\n    spi_device_handle_t h;\n    CHECK(spi_bus_add_device(SPI2_HOST,&dev,&h));\n    for(int i=0;i<10;i++){\n        spi_transaction_t t={.length=8,.flags=SPI_TRANS_USE_TXDATA|SPI_TRANS_USE_RXDATA};\n        t.tx_data[0]=0xa5;\n        CHECK(spi_device_polling_transmit(h,&t));\n        printf(\"read 0x%02x\\n\",t.rx_data[0]);\n        pause_ms(200);\n    }\n    CHECK(spi_bus_remove_device(h));\n    CHECK(spi_bus_free(SPI2_HOST));\n}\n",
 "can.c": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n#include \"freertos/FreeRTOS.h\"\n#include \"freertos/task.h\"\n#include \"esp_err.h\"\n#include \"esp_timer.h\"\n#include \"driver/gpio.h\"\n#define CHECK(f) ESP_ERROR_CHECK(f)\n#define pause_ms(ms) vTaskDelay(pdMS_TO_TICKS(ms))\n#include \"driver/twai.h\"\nvoid app_main(void) {\n    // 只用于独立台架自收发。无 ACK 不证明另一节点已收到。\n    twai_general_config_t g=TWAI_GENERAL_CONFIG_DEFAULT(GPIO_NUM_8,GPIO_NUM_9,TWAI_MODE_NO_ACK);\n    twai_timing_config_t t=TWAI_TIMING_CONFIG_125KBITS();\n    twai_filter_config_t f=TWAI_FILTER_CONFIG_ACCEPT_ALL();\n    CHECK(twai_driver_install(&g,&t,&f));\n    CHECK(twai_start());\n    twai_message_t tx={.identifier=0x123,.data_length_code=1,.data={0x5a}};\n    tx.self=1;\n    CHECK(twai_transmit(&tx,pdMS_TO_TICKS(100)));\n    twai_message_t rx;\n    esp_err_t e=twai_receive(&rx,pdMS_TO_TICKS(500));\n    printf(\"self: %s\\n\",esp_err_to_name(e));\n    if(e==ESP_OK) printf(\"id=%lx data=%x\\n\",(unsigned long)rx.identifier,rx.data[0]);\n    CHECK(twai_stop());\n    CHECK(twai_driver_uninstall());\n}\n",
 "speed.c": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n#include \"freertos/FreeRTOS.h\"\n#include \"freertos/task.h\"\n#include \"esp_err.h\"\n#include \"esp_timer.h\"\n#include \"driver/gpio.h\"\n#define CHECK(f) ESP_ERROR_CHECK(f)\n#define pause_ms(ms) vTaskDelay(pdMS_TO_TICKS(ms))\n#include \"driver/ledc.h\"\nstatic void start_pwm(void) {\n    // 先设周期。10 位分辨率让一个周期有 1024 份。\n    ledc_timer_config_t timer={\n        .speed_mode=LEDC_LOW_SPEED_MODE, .timer_num=LEDC_TIMER_0,\n        .duty_resolution=LEDC_TIMER_10_BIT, .freq_hz=100,\n        .clk_cfg=LEDC_AUTO_CLK\n    };\n    CHECK(ledc_timer_config(&timer));\n    // 再把通道 0 的输出接到 IO18，默认 256/1024。\n    ledc_channel_config_t ch={\n        .gpio_num=18, .speed_mode=timer.speed_mode, .channel=LEDC_CHANNEL_0,\n        .timer_sel=timer.timer_num, .duty=256, .hpoint=0\n    };\n    CHECK(ledc_channel_config(&ch));\n    printf(\"%lu Hz, duty=%lu/1024\\n\",\n           (unsigned long)ledc_get_freq(timer.speed_mode,timer.timer_num),\n           (unsigned long)ch.duty);\n\n}\n#include \"driver/pulse_cnt.h\"\nvoid app_main(void) {\n    start_pwm();\n    pcnt_unit_handle_t unit;\n    pcnt_unit_config_t cfg={.high_limit=30000,.low_limit=-30000};\n    CHECK(pcnt_new_unit(&cfg,&unit));\n    pcnt_channel_handle_t ch;\n    pcnt_chan_config_t io={.edge_gpio_num=17,.level_gpio_num=-1};\n    CHECK(pcnt_new_channel(unit,&io,&ch));\n    CHECK(pcnt_channel_set_edge_action(ch,PCNT_CHANNEL_EDGE_ACTION_INCREASE,\n                                    PCNT_CHANNEL_EDGE_ACTION_HOLD));\n    CHECK(pcnt_unit_enable(unit));\n    CHECK(pcnt_unit_clear_count(unit));\n    CHECK(pcnt_unit_start(unit));\n    int n;\n    for(int i=0;i<10;i++){\n        pause_ms(1000);\n        CHECK(pcnt_unit_get_count(unit,&n));\n        printf(\"rising edges=%d\\n\",n);\n    }\n    CHECK(pcnt_unit_stop(unit));\n    CHECK(ledc_stop(LEDC_LOW_SPEED_MODE, LEDC_CHANNEL_0,0));\n}\n",
 "rs485.c": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n#include \"freertos/FreeRTOS.h\"\n#include \"freertos/task.h\"\n#include \"esp_err.h\"\n#include \"esp_timer.h\"\n#include \"driver/gpio.h\"\n#define CHECK(f) ESP_ERROR_CHECK(f)\n#define pause_ms(ms) vTaskDelay(pdMS_TO_TICKS(ms))\n#include \"driver/uart.h\"\nvoid app_main(void) {\n    const uart_port_t u=UART_NUM_2;\n    uart_config_t cfg={.baud_rate=9600,.data_bits=UART_DATA_8_BITS,\n        .parity=UART_PARITY_DISABLE,.stop_bits=UART_STOP_BITS_1,\n        .flow_ctrl=UART_HW_FLOWCTRL_DISABLE,.source_clk=UART_SCLK_DEFAULT};\n    CHECK(uart_driver_install(u,512,0,0,NULL,0));\n    CHECK(uart_param_config(u,&cfg));\n    CHECK(uart_set_pin(u,16,15,UART_PIN_NO_CHANGE,UART_PIN_NO_CHANGE));\n    CHECK(uart_set_pin(u,16,15,18,UART_PIN_NO_CHANGE));\n    CHECK(uart_set_mode(u,UART_MODE_RS485_HALF_DUPLEX));\n    const int sender=1; // 第二块板改为 0\n    for(int i=0;i<20;i++){\n        uint8_t tx[]={0x55,0xA5,i},rx[3]={0};\n        int sent=sender?uart_write_bytes(u,tx,3):0;\n        int n=sender?0:uart_read_bytes(u,rx,3,pdMS_TO_TICKS(2000));\n        printf(\"tx=%d rx=%d: %02x %02x %02x\\n\",sent,n,rx[0],rx[1],rx[2]);\n        if(sender) pause_ms(500);\n    }\n    CHECK(uart_driver_delete(u));\n}\n",
 "lock.c": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n#include \"freertos/FreeRTOS.h\"\n#include \"freertos/task.h\"\n#include \"esp_err.h\"\n#include \"esp_timer.h\"\n#include \"driver/gpio.h\"\n#define CHECK(f) ESP_ERROR_CHECK(f)\n#define pause_ms(ms) vTaskDelay(pdMS_TO_TICKS(ms))\n#include \"freertos/semphr.h\"\nstatic SemaphoreHandle_t lock;\nstatic void logger(void *arg) {\n    if(xSemaphoreTake(lock,portMAX_DELAY)){\n        pause_ms(150); // 故意模拟在锁内等待\n        xSemaphoreGive(lock);\n    }\n    vTaskDelete(NULL);\n}\nvoid app_main(void) {\n    lock=xSemaphoreCreateMutex();\n    configASSERT(lock);\n    BaseType_t ok=xTaskCreatePinnedToCore(logger,\"log\",3072,NULL,4,NULL,0);\n    configASSERT(ok==pdPASS);\n    pause_ms(30);\n    for(int i=0;i<3;i++){\n        int got=xSemaphoreTake(lock,pdMS_TO_TICKS(40));\n        if(got) xSemaphoreGive(lock);\n        printf(\"%d: %s\\n\",i,got?\"owned\":\"timeout\");\n        pause_ms(100);\n    }\n}\n",
 "drive.c": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n#include \"freertos/FreeRTOS.h\"\n#include \"freertos/task.h\"\n#include \"esp_err.h\"\n#include \"esp_timer.h\"\n#include \"driver/gpio.h\"\n#define CHECK(f) ESP_ERROR_CHECK(f)\n#define pause_ms(ms) vTaskDelay(pdMS_TO_TICKS(ms))\n#include \"driver/ledc.h\"\nvoid app_main(void) {\n    CHECK(gpio_reset_pin(GPIO_NUM_17));\n    CHECK(gpio_set_direction(GPIO_NUM_17,GPIO_MODE_OUTPUT));\n    CHECK(gpio_set_level(GPIO_NUM_17,0)); // AIN2 固定低\n    // 先设周期。10 位分辨率让一个周期有 1024 份。\n    ledc_timer_config_t timer={\n        .speed_mode=LEDC_LOW_SPEED_MODE, .timer_num=LEDC_TIMER_0,\n        .duty_resolution=LEDC_TIMER_10_BIT, .freq_hz=1000,\n        .clk_cfg=LEDC_AUTO_CLK\n    };\n    CHECK(ledc_timer_config(&timer));\n    // 再把通道 0 的输出接到 IO18，默认 256/1024。\n    ledc_channel_config_t ch={\n        .gpio_num=18, .speed_mode=timer.speed_mode, .channel=LEDC_CHANNEL_0,\n        .timer_sel=timer.timer_num, .duty=256, .hpoint=0\n    };\n    CHECK(ledc_channel_config(&ch));\n    printf(\"%lu Hz, duty=%lu/1024\\n\",\n           (unsigned long)ledc_get_freq(timer.speed_mode,timer.timer_num),\n           (unsigned long)ch.duty);\n    pause_ms(3000);\n    CHECK(ledc_stop(timer.speed_mode,ch.channel,0)); // 两输入均低，滑行\n}\n",
 "frame.py": "# 仅需 Python 3。教学帧 A5 | seq | data | xor，固定 4 字节。\ndef encode(seq, data):\n    return bytes([165,seq,data,165 ^ seq ^ data])\n\ndef read(chunks):\n    buf=bytearray()\n    for chunk in chunks:\n        buf.extend(chunk)\n        while len(buf)>=4:\n            h,s,x,c=buf[:4]\n            if h!=165 or h^s^x!=c:\n                del buf[0]\n                continue\n            yield s,x\n            del buf[:4]\n\na,b=encode(255,42),encode(0,43)\nbad=bytearray(a)\nbad[2]^=1\nfound=list(read([b'?',a[:2],a[2:]+bad+b]))\nprint(found)\nassert found==[(255,42),(0,43)]\n",
 "stale.py": "# 同一时基，时间单位 ms。断开后需要新会话与显式重新使能。\nsession, last, ttl = 2, 254, 100\ndef accept(s,seq,born,now):\n    global last\n    gap=(seq-last)%256\n    if s!=session or not 0<gap<128 or not 0<=now-born<=ttl:\n        return False\n    last=seq\n    return True\ncases=[(1,255,95,100),(2,255,0,100),(2,0,0,101),\n       (2,0,30,105),(2,0,40,110)]\nout=[accept(*case) for case in cases]\nprint(out)\nassert out==[False,True,False,True,False]\n",
 "timing.py": "# 一颗核，1 ms 步长，A 优先于 B。每个任务释放一次。\nfor preempt in (False,True):\n    left={'A':2,'B':8}\n    log=[]\n    for ms in range(10):\n        k='A' if ms>=2 and left['A'] and (preempt or not left['B']) else 'B'\n        left[k]-=1\n        log.append(k)\n    finish=max(i+1 for i,k in enumerate(log) if k=='A')\n    print(''.join(log),finish,'ms', 'miss' if finish>6 else 'ok')\n",
 "wheel.py": "# 一圈 20 脉冲，减速比 5:1，输出轴一圈对应 100 脉冲。\nfrom math import pi\nratio, edges, r = 5, 20, 0.03\nfor pulse in [100,200,0]:\n    rev = pulse/(ratio*edges)\n    print(pulse,'edges',rev,'rev',round(rev*2*pi*r,4),'m')\nstart,stop=65530,14\nprint('delta',(stop-start)%65536)\n",
 "power.py": "# 单位 V、Ω、A、W。低边电阻用于测量，不串表测电流。\nfor R in (1000,2200):\n    i=(3.3-1.9)/(R+100)\n    print(R,round(1000*i,3),'mA',round(i*100*1000,2),'mV')\nprint('battery A',round(5*0.6/(3.7*0.85),3))\n",
 "network.py": "# 在本机演示 UDP 序号丢失，不访问外网。\nimport socket\nwith socket.socket(socket.AF_INET,socket.SOCK_DGRAM) as rx, socket.socket(socket.AF_INET,socket.SOCK_DGRAM) as tx:\n    rx.bind(('127.0.0.1',0))\n    rx.settimeout(1)\n    for seq in (1,2,4):\n        tx.sendto(bytes([seq]),rx.getsockname())\n    ids=[rx.recv(1)[0] for _ in range(3)]\n    print(ids,'missing',sorted(set(range(1,5))-set(ids)))\n",
 "profile.py": "# 模拟离线日志，换成自己的串口数据。升序最近秩法。\nfrom math import ceil\nfor samples in ([4000]*100,[3900]*94+[7000]*6):\n    print('mean',sum(samples)/len(samples),'p95',sorted(samples)[ceil(.95*len(samples))-1],\n          'late',sum(x>5000 for x in samples))\n",
 "cal.py": "# 配对记录 (万用表 mV, ADC 原始码)。用两端拟合，中间点独立检查。\na,b,c=(825,1100),(1100,1500),(1650,2200)\ndef mv(raw):\n    return a[0]+(raw-a[1])*(c[0]-a[0])/(c[1]-a[1])\nprint(mv(b[1]),'mV', 'error',mv(b[1])-b[0],'mV')\n",
 "onboard.c": "#include <stdio.h>\n#include <stdint.h>\n#include <inttypes.h>\n#include \"freertos/FreeRTOS.h\"\n#include \"freertos/task.h\"\n#include \"esp_err.h\"\n#include \"esp_timer.h\"\n#include \"driver/gpio.h\"\n#define CHECK(f) ESP_ERROR_CHECK(f)\n#define pause_ms(ms) vTaskDelay(pdMS_TO_TICKS(ms))\nvoid app_main(void) {\n    CHECK(gpio_reset_pin(GPIO_NUM_48));\n    CHECK(gpio_set_direction(GPIO_NUM_48, GPIO_MODE_OUTPUT));\n    for (int i=0; i<20; ++i) {\n        CHECK(gpio_set_level(GPIO_NUM_48, i%2));\n        printf(\"IO48 = %d\\n\", i%2);\n        pause_ms(1000);\n    }\n    CHECK(gpio_set_level(GPIO_NUM_48, 1));\n}\n"
};
const kitRefs={
 "cn": "https://dl.espressif.cn/dl/esp-idf/",
 "idf": "https://docs.espressif.com/projects/esp-idf/zh_CN/v5.4.2/esp32s3/get-started/windows-setup.html",
 "start": "https://docs.espressif.com/projects/esp-idf/zh_CN/v5.4.2/esp32s3/get-started/windows-start-project.html",
 "board": "https://wiki.lckfb.com/zh-hans/esp32s3r8n8/",
 "pack": "https://wiki.lckfb.com/zh-hans/esp32s3r8n8/download-center.html",
 "led": "https://wiki.lckfb.com/zh-hans/esp32s3r8n8/esp-idf-beginner/led.html",
 "labp": "https://wiki.lckfb.com/zh-hans/esp32s3r8n8/esp-idf-beginner/pwm.html",
 "project": "https://prodocs.lceda.cn/cn/project/file-new-project/",
 "eda": "https://lceda.cn/page/download",
 "wire": "https://prodocs.lceda.cn/cn/schematic/place-wire/",
 "sim": "https://prodocs.lceda.cn/cn/simulation/quick-start/",
 "pulse": "https://prodocs.lceda.cn/cn/simulation/signal-source/",
 "probe": "https://prodocs.lceda.cn/cn/simulation/place-probe/",
 "bom": "https://prodocs.lceda.cn/cn/schematic/export-bill-of-materials-bom/",
 "drc": "https://prodocs.lceda.cn/cn/schematic/design-check-drc/",
 "part": "https://prodocs.lceda.cn/cn/schematic/side-panel-bottom-library/",
 "foot": "https://prodocs.lceda.cn/cn/schematic/tools-footprint-manager/",
 "trm": "https://www.espressif.com/sites/default/files/documentation/esp32-s3_technical_reference_manual_cn.pdf",
 "pdf": "https://documentation.espressif.com/esp32-s3_datasheet_cn.pdf",
 "tek": "https://www.tek.com.cn/-/media/china-marketing-images/campaign/basic/probe-abc_cn.pdf",
 "meter": "https://www.fluke.com.cn/%E5%AD%A6%E4%B9%A0/%E6%8A%80%E6%9C%AF%E5%8D%9A%E5%AE%A2/%E6%95%B0%E5%AD%97%E4%B8%87%E7%94%A8%E8%A1%A8/how-to-measure-ac-voltage-with-a-digital-multimeter",
 "rtos": "https://docs.espressif.com/projects/esp-idf/zh_CN/v5.4.2/esp32s3/api-reference/system/freertos_idf.html",
 "boot": "https://docs.espressif.com/projects/esp-idf/zh_CN/v5.4.2/esp32s3/api-guides/startup.html",
 "clock": "https://docs.espressif.com/projects/esp-idf/zh_CN/v5.4.2/esp32s3/api-reference/system/esp_timer.html",
 "network": "https://docs.espressif.com/projects/esp-idf/zh_CN/v5.4.2/esp32s3/api-guides/lwip.html",
 "py": "https://www.python.org/downloads/windows/",
 "open": "https://oshwhub.com/HiZF/esp32-devkitc",
 "gpio": "https://docs.espressif.com/projects/esp-idf/zh_CN/v5.4.2/esp32s3/api-reference/peripherals/gpio.html",
 "ledc": "https://docs.espressif.com/projects/esp-idf/zh_CN/v5.4.2/esp32s3/api-reference/peripherals/ledc.html",
 "adc_oneshot": "https://docs.espressif.com/projects/esp-idf/zh_CN/v5.4.2/esp32s3/api-reference/peripherals/adc_oneshot.html",
 "adc_continuous": "https://docs.espressif.com/projects/esp-idf/zh_CN/v5.4.2/esp32s3/api-reference/peripherals/adc_continuous.html",
 "pcnt": "https://docs.espressif.com/projects/esp-idf/zh_CN/v5.4.2/esp32s3/api-reference/peripherals/pcnt.html",
 "uart": "https://docs.espressif.com/projects/esp-idf/zh_CN/v5.4.2/esp32s3/api-reference/peripherals/uart.html",
 "spi_master": "https://docs.espressif.com/projects/esp-idf/zh_CN/v5.4.2/esp32s3/api-reference/peripherals/spi_master.html",
 "i2c": "https://docs.espressif.com/projects/esp-idf/zh_CN/v5.4.2/esp32s3/api-reference/peripherals/i2c.html",
 "twai": "https://docs.espressif.com/projects/esp-idf/zh_CN/v5.4.2/esp32s3/api-reference/peripherals/twai.html",
 "mcpwm": "https://docs.espressif.com/projects/esp-idf/zh_CN/v5.4.2/esp32s3/api-reference/peripherals/mcpwm.html",
 "tmp102": "https://www.ti.com/lit/ds/symlink/tmp102.pdf",
 "sn65hvd230": "https://www.ti.com/lit/ds/symlink/sn65hvd230.pdf",
 "thvd1450": "https://www.ti.com/lit/ds/symlink/thvd1450.pdf",
 "drv8833": "https://www.ti.com/lit/ds/symlink/drv8833.pdf"
};
const wiring={
 "project": [
  "先认清开发板",
  "立创 ESP32S3R8N8 · 无需购买|资料包 → 开发板原理图|打开资料，按 GPIO48 或 LED 找灯，再沿电阻追到 3V3。",
  "编辑器|普通原理图 → 对照实物|仿真图另建，工程文件保存在自己控制的位置。"
 ],
 "usb": [
  "只接 USB 数据线",
  "电脑 USB|开发板下载接口|先拔除其他模块。识别串口后再打开监视器，保留调试口。"
 ],
 "host": [
  "离线复现",
  "电脑|Python 3 标准库|脚本中的输入是示例。先跑原数据，再用你自己记录的日志替换。"
 ],
 "onboard": [
  "板载低有效灯",
  "3V3|板载 LED 正极 A|板内已有连线，不另接电源。",
  "LED 负极 K|板载电阻 → IO48|低电平时有电流流入 IO48。"
 ],
 "led": [
  "外接红灯 · 两根跳线",
  "IO18|面包板 A5|A5 到 E5 是一个节点。表笔或示波器探尖测此处。",
  "电阻 1 kΩ|B5 ↔ B10|电阻两腿不能插在同一导通排。",
  "红灯 A / K|C10 / C15|长脚接第 10 排，短脚接第 15 排。",
  "GND|A15|负极回到地，黑表笔或探头地夹接这里。"
 ],
 "divider": [
  "两只 10 kΩ 电阻",
  "3V3|A5 → R1 上端 B5|上电阻的下端插在 B10。",
  "R2 上端 C10|R2 下端 C15|B10 与 C10 是分压中点，留出 D10 测量。",
  "GND|A15|万用表黑笔接这里。",
  "仅 ADC 课接 IO1|E10|先用万用表量 D10，确认约 1.65 V 后断电接入。"
 ],
 "shunt": [
  "用电压档间接测电流",
  "3V3|1 kΩ → 红灯 A|限流电阻不得省略。",
  "红灯 K|100 Ω → GND|红表笔接 K，黑表笔接地，测 100 Ω 的压降。"
 ],
 "scope": [
  "先仿真，再实测",
  "仿真电源正端|探针与负载 10 kΩ 上端|负载下端与源负端都接仿真地。",
  "实测 IO18|CH1 探尖|先完成 PWM 实验，仿真电源不能接到实物输出。",
  "板上 GND|探头地夹|仅测这块低压实验板，不碰市电、浮动桥臂或未知参考地。"
 ],
 "key": [
  "常开按键",
  "IO17|开关一端|启用输入上拉，程序里不得改为高电平输出。",
  "GND|按下才相通的另一端|断电量导通，别把开关同侧已相通的脚当成两个端点。"
 ],
 "speed": [
  "脉冲计数回环",
  "IO18 输出|1 kΩ → IO17 输入|逻辑分析仪 D0 接 IO18，地线接 GND。"
 ],
 "drive": [
  "DRV8833 空载验证",
  "IO18、IO17|AIN1、AIN2|输入分别加 10 kΩ 下拉，模块有下拉时先核对。",
  "GND|逻辑地和电源负端|模块 VM 使用独立限流 3.3 V 电源，仅适用明确支持该电压的模块，不向开发板反送电。",
  "nSLEEP|按模块手册拉至 3.3 V|其余输入保持低，两组电机输出均悬空。此处只测输入信号。"
 ],
 "uart": [
  "串口 2 回环",
  "IO16 TX|1 kΩ → IO15 RX|逻辑分析仪 D0 接 IO16，GND 共地。不能接 RS-232 电平。"
 ],
 "rs485": [
  "双节点 · 两端相同",
  "IO16、IO15|DI、RO|每块板只接本侧 3.3 V 模块，VCC 接本侧 3V3，GND 接本侧地。",
  "IO18 RTS|DE 与 /RE 相连|由 UART 半双工驱动切换方向。",
  "模块一 A、B、GND|模块二 A、B、GND|只用桌面同地短线，A、B 间两端各 120 Ω。"
 ],
 "i2c": [
  "TMP102 传感器模块",
  "3V3、GND|V+、GND|ADD0 接地。不要用 5 V 上拉。",
  "IO8|SDA|用 4.7 kΩ 上拉到 3V3，若模块已有上拉先核对。",
  "IO9|SCL|同样上拉。探头分别测两条线，地线接板地。"
 ],
 "spi": [
  "SPI 单板回环",
  "IO11 MOSI|1 kΩ → IO13 MISO|D0、D1 分别探两端。",
  "IO12 SCLK、IO10 CS|分析仪 D2、D3|分析仪 GND 接板地，暂不接从设备。"
 ],
 "can": [
  "3.3 V CAN 收发器",
  "3V3、GND|VCC、GND|SN65HVD230 的 Rs 按手册拉低进入高速模式。",
  "IO8、IO9|D/TXD、R/RXD|共地测逻辑侧，不把 CANH 或 CANL 接 GPIO。",
  "CANH 与 CANL|双绞线两端各跨 120 Ω|检查模块是否已带端接电阻，勿重复并联。"
 ]
};
const groupsLab=[[0,6,'画图与测量'],[6,12,'启动与数字信号'],[12,18,'采样与电机'],[18,22,'实时任务'],[22,27,'总线与接线'],[27,31,'协议与验收']];
const kitLabels='乐鑫国内离线包|工具链安装|新建工程|立创开发板教程|立创板卡资料下载|立创点灯原理|立创 PWM 教程|创建工程|嘉立创 EDA 下载|绘制导线|电路仿真入门|设置信号源|放置探针|导出 BOM|图纸规则检查|器件库|封装管理器|芯片技术参考手册|芯片数据手册|泰克探头指南|万用表测量|FreeRTOS|启动过程|高精度计时|lwIP|Python 下载|立创开源板示例'.split('|');
function kitLinks(keys){return keys.split(' ').map(k=>'<a target="_blank" rel="noopener noreferrer" href="'+kitRefs[k]+'">'+(kitLabels[Object.keys(kitRefs).indexOf(k)]||k.toUpperCase()+' 手册')+' ↗</a>').join(' ')}
function kitLinkFor(id){
 const matches=kitRows.filter(r=>r[2].split(' ').includes(id));
 return matches.length?'<aside class="kitAside"><b>电子实操 · '+matches.length+' 个相关实验</b><div class="kitLinks"><a href="#electronics">从安装开始</a>'+matches.map(r=>'<a href="#electronics/'+r[0]+'">'+r[1]+' →</a>').join('')+'</div></aside>':''
}
function kitBanner(){return '<section class="kitEntry"><div><div class="eyebrow">电子实操　/　嘉立创 EDA 专业版</div><h2>从一张电路图，到第一条实测波形</h2><p>没买板先学画图、仿真和读数。有板再接线、烧录、测量，找出偏差的原因。</p></div><div class="actions"><a class="btn primary" href="#electronics/setup">安装与第一课</a><a class="btn" href="#electronics">实验目录 · '+kitRows.length+'</a></div></section>'}
function kitProgress(){return state.electronics??={}}
function kitIndex(){
 let p=kitProgress(),count=kitRows.filter(r=>p[r[0]]?.passed).length;
 return `<section class="kit"><div class="kitTop"><div class="eyebrow">电子学社　/　电子实操</div><a href="#road">学习路线</a></div>
 <h1>从原理图到实物</h1><div class="kitLinks"><a href="#start">先修 C 与电路</a><a href="#start/meter">两支表笔怎么放</a><a href="#start/holes">练习面包板插孔</a></div><p>先知道电流走哪条路，再让程序控制它。每个实验都保留预测、操作、读数和一次故障对照。边学边记，蓝绿色标记代表算对了，实测单独记录。</p>
 <section class="kitStart"><div><b>第一站 · 无需开发板</b><h2>在嘉立创 EDA 里搭一个分压器</h2><p>先装软件，认识一张图，再用两只电阻把 3.3 V 分成 1.65 V。改动其中一只，亲自读出变化。</p><div class="actions"><a class="btn primary" href="#electronics/setup">从安装开始</a><a class="btn" href="#electronics/divide">直接试分压</a></div></div>${kitCircuit('divider')}</section>
 <div class="kitLinks">${kitLinks('eda board pack cn')}<a href="#electronics/boot">配置烧录环境</a></div>
 <details><summary>准备哪些东西？先用手头的，不必一次买齐</summary><p>阶段一用电脑、嘉立创 EDA 专业版和站内模拟仪表。阶段二只需要立创 ESP32S3R8N8、USB 数据线。之后按实验添加面包板、跳线、红色直插 LED、常开按键和 1 kΩ、10 kΩ、20 kΩ、100 Ω 电阻。</p><p>量电压用万用表。观察边沿用示波器，解码协议用支持 3.3 V 的逻辑分析仪。总线模块按图选配。没有仪器时保留预测和仿真记录，实测留空。</p></details>
 <details><summary>电子课和机器人课，怎样判断学会了？</summary><p>电子课先对照引脚和电气限制，在指定测点证明信号正确。例如指令 25%，测出 1 ms 周期、250 µs 高电平，再查驱动和负载。</p><p>机器人课先给目标、场景、约束与失败条件。比如要求 60°，实测 55°，容差 ±1°，必须拒绝进入下一步。仿真通过后，仍要分层验证实际传感、执行与保护。<a href="#bench">去试反馈控制</a></p></details>
 <h2>实验目录</h2><p>预测通过 ${count} / ${kitRows.length}　·　另存实测记录 ${kitRows.filter(r=>p[r[0]]?.measured).length} 项</p><div class="kitGrid">${groupsLab.map(([a,b,title],i)=>'<section><h3>0'+(i+1)+'　'+title+'</h3>'+kitRows.slice(a,b).map((r,k)=>'<a href="#electronics/'+r[0]+'"><small>'+two(a+k+1)+'</small><span>'+r[1]+'</span><em>'+(p[r[0]]?.passed?'✓':'→')+'</em></a>').join('')+'</section>').join('')}</div></section>`
}
function kitCircuit(kind){
 let div=kind==='divider',sh=kind==='shunt',ob=kind==='onboard';
 if(!['led','divider','onboard','shunt'].includes(kind))return '';
 let end=ob?'IO48':'GND',begin=div||ob||sh?'3V3':'IO18';
 return `<svg class="kitSvg" viewBox="0 0 340 184" role="img" aria-label="${wiring[kind][0]}电流路径示意图"><g stroke="#007970" stroke-width="2.5" fill="none"><path d="M33 46H90 M150 46H260V83 M260 118V148H33"/><path d="M90 46l5 -8 10 16 10 -16 10 16 10 -16 10 16 5 -8"/><circle cx="33" cy="46" r="4" fill="#fff"/><circle cx="33" cy="148" r="4" fill="#fff"/>${div?'<rect x="250" y="83" width="20" height="35" fill="white"/><path d="M260 68H312"/><circle cx="260" cy="68" r="4" fill="#007970"/>':'<path fill="#ffcf78" d="M245 84H275L260 112Z"/><path d="M244 112H276M260 112V118M277 96l13 -13m-7 1 7 -1 -1 7m-6 17 13 -13 -7 1m7 -1 -1 7"/>'}${sh?'<rect x="95" y="140" width="50" height="16" fill="#fff"/>':''}</g>
 <g fill="#153f43" font-size="15"><text x="15" y="29">${begin}</text><text x="82" y="25">${div?'R1 · 10 kΩ':ob?'板载限流电阻':'R1 · 1 kΩ'}</text><text x="15" y="172">${end}</text><text x="68" y="103">${div?'R2 · 10 kΩ':ob?'板载灯 · 低电平亮':'D1 · 红色 LED'}</text>${div?'<text x="272" y="60">测点</text>':'<text x="225" y="85">A</text><text x="225" y="122">K</text>'}${sh?'<text x="83" y="177">100 Ω</text>':''}</g></svg>`
}
function bread(){
 return `<svg class="kitSvg" viewBox="0 0 340 200" role="img" aria-label="面包板局部俯视示意，A5 接 IO18，电阻跨 B5 和 B10，灯跨 C10 和 C15，A15 接地"><rect x="98" y="6" width="175" height="184" rx="10" fill="white" stroke="#bfd6d5"/>${[0,1,2,3,4].map((x)=>'<text x="'+(119+x*30)+'" y="26">'+'ABCDE'[x]+'</text>').join('')}${[5,10,15].map((n,i)=>'<rect x="111" y="'+(38+i*57)+'" width="145" height="16" fill="#ddf3ee"/><text x="281" y="'+(51+i*57)+'">'+n+'</text>'+[0,1,2,3,4].map(x=>'<circle cx="'+(124+x*30)+'" cy="'+(46+i*57)+'" r="4" fill="#526774"/>').join('')).join('')}<g fill="none" stroke-width="3"><path stroke="#007970" d="M24 46H124 M154 46V103"/><path stroke="#304655" d="M24 160H124 M184 103V160"/></g><rect x="146" y="57" width="16" height="34" rx="5" fill="#ffe0a9" stroke="#945516"/><circle cx="184" cy="132" r="12" fill="#d85547"/><g font-size="14" fill="#073638"><text x="22" y="36">IO18</text><text x="22" y="151">GND</text><text x="110" y="79">1k</text><text x="198" y="120">A ＋</text><text x="198" y="154">K −</text></g></svg>`
}
function kitScope(id){
 if(['divide','adc','cal','dma','supply','blink','draw'].includes(id)){
 const drop=['supply','blink','draw'].includes(id);
 return '<div class="meterkit"><b>模拟万用表 · '+(drop?'红灯压降假设为 1.9 V':'供电 3.3 V，下方 10 kΩ')+'</b><label>调节'+(drop?'限流电阻':'上方电阻')+' <input type="range" aria-label="电阻" id="kitR" min="1" max="30" step="1" value="'+(drop?1:10)+'" oninput="showMeter()"></label><output id="kitVolt"></output><p>只改一个参数，先猜读数变大还是变小。这里忽略表内阻、器件离散性与噪声。</p></div>';
 }
 if(!['pwm','speed','drive','scope','onboard','irq','uart','spi','period'].includes(id))return '';
 return `<div class="meterkit"><b>练习读波形 · 理想方波</b><p>这是练习时基与占空比的信号源，不读取 USB，也不模拟完整协议。先找两次上升沿，再读中间的高电平宽度。</p>
 <div class="kitControls"><label>频率<select id="kitHz" onchange="showMeter()"><option>500</option><option selected>1000</option><option>2000</option></select> Hz</label><label>时间 / 格<select id="kitScale" onchange="showMeter()"><option>50</option><option selected>200</option><option>500</option></select> µs</label></div>
 <label>高电平占比 <input type="range" aria-label="高电平占比" id="kitDuty" min="5" max="95" value="25" step="5" oninput="showMeter()"></label><div id="kitPlot"></div><output id="kitVolt"></output><p>波形显示 10 格，左侧从一个上升沿开始。若屏幕装不下一个周期，增大每格时间。</p></div>`
}
function showMeter(){
 let out=$('#kitVolt');
 if(['divide','adc','cal','dma','supply','blink','draw'].includes(kitCurrent)){
 let r=Number($('#kitR').value);
 out.textContent=r+' kΩ　'+(['blink','draw','supply'].includes(kitCurrent)?'电流约 '+(1.4/(r+(kitCurrent==='supply'?0.1:0))).toFixed(3)+' mA':'中点 '+(33/(10+r)).toFixed(3)+' V');return
 }
 if(!['pwm','speed','drive','scope','onboard','irq','uart','spi','period'].includes(kitCurrent))return;
 let t=1e6/Number($('#kitHz').value),d=Number($('#kitDuty').value),us=Number($('#kitScale').value),w=t*30/us,hi=w*d/100;
 if(!Number.isFinite(w)||w<=0)return;
 let path='';for(let x=0;x<300;x+=w)path+='M'+x+' 102V26h'+hi+'V102H'+(x+w);
 $('#kitPlot').innerHTML=`<svg viewBox="0 0 360 142" role="img" aria-label="模拟方波"><defs><pattern id="smallGrid" width="30" height="19" patternUnits="userSpaceOnUse"><path d="M0 19V0H30" fill="none" stroke="#48727b"/></pattern></defs><g transform="translate(45 7)"><rect width="300" height="114" fill="url(#smallGrid)"/><svg width="300" height="115" overflow="hidden"><path d="${path}" stroke="#70efd1" fill="none" stroke-width="2.6"/></svg></g><g fill="white" font-size="14"><text x="3" y="38">3.3 V</text><text x="12" y="114">0 V</text><text x="43" y="137">0</text><text x="340" y="137" text-anchor="end">${10*us} µs</text></g></svg>`;
 out.textContent=d+'%　周期 '+t+' µs　高电平 '+(t*d/100)+' µs　理想均值 '+(3.3*d/100).toFixed(3)+' V'
}
const kitInstall=String.raw`idf.py --version
mkdir C:\esp
cd /d C:\esp
xcopy /e /i "%IDF_PATH%\examples\get-started\hello_world" joint_lab
cd joint_lab
idf.py set-target esp32s3
idf.py build
idf.py -p COM5 flash monitor`;
function kitCode(r){
 if(!r[14])return '';
 let c=r[14].endsWith('.c');
 return `<section class="kitPiece"><h2>${c?'烧录到开发板':'在电脑上复算'}</h2>${c?`<p>示例针对立创 ESP32S3R8N8、ESP-IDF 5.4.x。请核对板次，先移除扩展板。每次只运行一份程序。示例尚未在实体板上验证。</p>
 <details ${r[0]==='boot'?'open':''}><summary>首次安装与命令行操作</summary><p>${kitLinks('cn idf start')}</p><p>在 ESP-IDF CMD 执行前六行。用新的空目录，不要覆盖自己的工程。最后一行仅有板时运行，COM5 换成实际串口。</p><pre>${kitInstall}</pre><p>若提示缺少驱动头文件，将副本 main/CMakeLists.txt 内容改成 <code>idf_component_register(SRCS &quot;hello_world_main.c&quot; INCLUDE_DIRS &quot;.&quot;)</code> 后重新构建。看到 hello world 后按 Ctrl+] 退出。具体命令面向 Windows CMD。首次安装问题先回 <a href="#electronics/boot">下载链路实验</a> 逐项核对。</p></details>
 <p>下载下方 C 文件，替换副本 <code>joint_lab/main/hello_world_main.c</code> 的全部内容，保留该文件名。在工程根目录重新执行最后两行。换接线前拔掉 USB 和其他供电，检查后重新上电。</p>`:`<p>${kitLinks('py')}。安装 Python 3 后，打开下载目录，在终端运行 <code>python ${r[14]}</code>。Windows 也可用 <code>py ${r[14]}</code>。只依赖标准库。</p>`}
 <details><summary>逐行看完整代码 · ${r[14]}</summary><pre><code>${safe(kitFiles[r[14]])}</code></pre></details><button class="btn" onclick="kitFile()">下载 ${r[14]}</button></section>`
}
function kitFile(){let name=kitRows.find(r=>r[0]===kitCurrent)[14],a=document.createElement('a');a.href=URL.createObjectURL(new Blob([kitFiles[name]],{type:'text/plain;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
let kitCurrent='';
function checkKitPrediction(){
 let r=kitRows.find(r=>r[0]===kitCurrent),v=$('#kitNumber').value.trim(),msg=$('#kitAnswerMsg');
 if(!v||!Number.isFinite(Number(v))){msg.textContent='请先填入一个数值';return}
 let p=kitProgress()[r[0]]??={},ok=Math.abs(Number(v)-Number(r[11]))<0.00001;
 p.passed=!!p.passed||ok;p.attempts=(p.attempts||0)+1;p.last=v;save();
 msg.textContent=(ok?'预测正确。':'再核对单位。参考值 '+r[11]+' '+r[12]+'。')+r[13]+' 预测与实测分开记录。'
}
function kitRecord(){
 let r=kitRows.find(r=>r[0]===kitCurrent),mode=$('#kitMode').value,body=$('#kitResult').value.trim(),msg=$('#kitSaved');
 if(!body){msg.textContent='请先记录测点、数值或具体现象。';return}
 let p=kitProgress()[r[0]]??={};if(mode==='实物测量')p.measured=true;
 if(Number.isInteger(state.draft?.edit))state.draft.edit++;
 state.notes.unshift({title:r[1]+' · '+mode,date:new Date().toLocaleDateString(),body:['嘉立创电子实验 / '+r[0],r[14]||'电路图与仪器',r[10],p.last!=null?'我的预测 '+p.last+' '+r[12]:'尚未作答',body,'验收对照　'+r[9]].join('\n')});
 save();msg.textContent='已加入技术笔记。可继续编辑或导出 Markdown。';$('#kitResult').value=''
}
function electronics(id){
 const i=kitRows.findIndex(r=>r[0]===id);if(i<0){app.innerHTML=kitIndex();return}
 let r=kitRows[i],w=wiring[r[3]],p=kitProgress()[r[0]]||{},next=kitRows[i+1],prev=kitRows[i-1];kitCurrent=r[0];
 app.innerHTML=`<section class="kit"><div class="kitTop"><a href="#electronics">← 电子实验目录</a><span>${groupsLab.find(g=>i>=g[0]&&i<g[1])[2]}　${two(i+1)} / ${kitRows.length}</span></div>
 <h1>${r[1]}</h1><p>${r[5]}</p>${archAnalogReviewStrip('electronics/'+id)}${tbRelated('electronics/'+id)}${['setup','draw','pcb'].includes(id)?mkIndex('circuit'):''}${swSheet('electronics',id)}<div class="kitLinks">${kitLinks(r[4])}</div>
 ${id==='pwm'?'<div class="kitLinks"><a href="#electronics/blink">先接外部 LED</a><a href="#electronics/scope">练习示波器</a><a href="#electronics/boot">配置 ESP-IDF</a></div>':''}
 <div class="kitDesk"><article><h2>按顺序做</h2><ol>${r.slice(6,9).map(x=>'<li>'+x+'</li>').join('')}</ol>
 <div class="kitAccept"><b>怎样证明做对了</b><p>${r[9]}</p></div></article>
 <aside><h3>${w[0]}</h3>${kitCircuit(r[3])}${r[3]==='led'?bread():''}
 ${w.slice(1).map(row=>{let [a,b,c]=row.split('|');return '<div class="termPair"><strong>'+a+' → '+b+'</strong><p>'+c+'</p></div>'}).join('')}
 ${!['project','host'].includes(r[3])?'<details open><summary>上电前检查</summary><p>仅用指定立创板的 3.3 V 逻辑，核对原理图与板上 IO 丝印，不能按排针序号猜。断电改线，先确认电源与地没有短路。只用 USB 给开发板供电。禁止接市电、5 V 信号或直接驱动电机。发现发热、异味、反复复位立即断电。</p></details>':''}</aside></div>
 ${kitScope(id)}${kitCode(r)}
 <section class="kitPiece"><div class="eyebrow">独立预测　/　${p.passed?'已答对，可复练':'先计算再看解析'}</div><h2>${r[10]}</h2>
 <form class="actions" onsubmit="event.preventDefault();checkKitPrediction()"><input type="number" step="any" required id="kitNumber" aria-label="预测数值"><span>${r[12]}</span><button class="btn primary">核对预测</button></form><p role="status" id="kitAnswerMsg"></p>
 <details><summary>记录证据，保存到技术笔记</summary><select id="kitMode" aria-label="记录来源"><option>纸面推算</option><option>软件仿真</option><option>实物测量</option></select><textarea rows="4" id="kitResult" aria-label="测量结果" placeholder="用了哪张图、哪块板？测点和读数是什么？改变一个条件后有什么变化？"></textarea><div class="actions"><button class="btn" onclick="kitRecord()">保存实验记录</button><a href="#notes">技术笔记</a></div><p id="kitSaved" role="status"></p></details></section>
 <h3>对应原理与随堂测验</h3><div class="kitLinks">${r[2].split(' ').map(k=>jump(k)).join(' ')}</div><div class="kitTop">${prev?'<a href="#electronics/'+prev[0]+'">← 上一实验</a>':'<a href="#electronics">实验目录</a>'}${next?'<a class="btn primary" href="#electronics/'+next[0]+'">下一步 · '+next[1]+'</a>':'<a href="#test/trace">进入联调测验 →</a>'}</div></section>`;
 showMeter()
}
