// 实践中心：实验索引 / 验收契约 / 外部仿真工具 / 证据等级图例。
// 只读渲染：进度全部来自既有 state 与 helper；不调用 save()，不写 state，不新增存储键。
// 由 index.html 的 labs() 调用 archPracticeExtra()，返回 HTML 字符串。

let archPracticeActive='featured';

const archPracticeFilters=[
 {key:'featured',label:'精选'},
 {key:'guide',label:'动手实验'},
 {key:'field',label:'基础实训'},
 {key:'sim',label:'互动仿真'},
 {key:'studio',label:'工程排错'},
 {key:'kit',label:'电子实操'},
 {key:'stm32',label:'STM32 实验'},
 {key:'make',label:'制作实操'},
 {key:'scene',label:'应用场景'}
];

// 精选只引用既有稳定 ID/路由；其余条目按领域展开。
const archPracticeFeaturedKeys=['guide:tick','field:0','sim:bench','studio:lamp','kit:divide','stm32:rails','make:nets','scene:rover'];

const archPracticeSimDefs=[
 {id:'bench',title:'闭环仿真 · 1 米停车',href:'#bench',domain:'位置控制 · 采样 · 断连',obs:'先猜增加推理延迟后小车停得更早还是更远，再拖动时间轴对照基线、超调与目标位置。',
  done:'对照“恢复基线 / 降低采样率 / 推理变慢 / 通信中断”，图上能读出最大超调、进入容差带时刻、超时归零时长、最大观测年龄与收到样本数；基线应停在 1 m 附近并进入 ±2 cm 容差带；断连时指令归零、车速逐渐衰减。',
  fail:'只盯终点不看超调与调节时间；把“进入容差带”当成瞬时到位（定义是最后一次越界后到 3.5 s 末都在 ±2 cm 内）；混淆采样变慢与延迟变大；忘记模型忽略了轮滑、碰撞和噪声。'},
 {id:'trace',title:'单线程逐帧实验',href:'#trace',domain:'排队 · 延迟 · 超龄拒绝',obs:'对比按序处理与只留最新帧，逐帧查看控制节拍用了哪一帧、为什么过期。',
  done:'“按序处理 / 只留最新帧”两条轨迹与 3 秒末位置、采用/超龄/丢包/替换/待处理帧数同时出现；逐帧区能读出排队、推理、传输、对齐节拍各占多少 ms，以及该控制节拍用了哪一帧或被拒绝的原因。',
  fail:'把“处理慢”和“观测过期”混为一谈；只改有效期不看帧龄；忽略通信中断丢包或被替换的旧帧；把仅 3 秒的仿真统计当成长期保证。'},
 {id:'lab',title:'帧积压与双连杆',href:'#lab',domain:'吞吐量 · 位置 · 逆解',obs:'先预测单线程队列积压，再改变采样与推理耗时；同时用双连杆检查位置与逆解。',
  done:'积压面板：30 Hz、单帧 50 ms 时，按平均速率 10 秒约积压 100 帧；调大/调小帧率或单帧耗时，可看到绿色已处理 / 橙色未处理与延迟变化。双连杆：连杆 120 + 80 mm，可达范围 40–200 mm；把 X 调至 20、40、200 mm（Y=0）分别看到不可达、边界重合、最远边界，同一位置可切换两种肘部构型。',
  fail:'把帧率当成实际处理吞吐；忽略首尾帧时刻差异（面板按平均速率估算）；把可达边界 40 mm / 200 mm 记反；忘记这里忽略了关节限位与碰撞。'},
 {id:'drive',title:'差速底盘',href:'#drive',domain:'轮速 · 角速度 · 轨迹',obs:'先猜左右轮速不等时车往哪转，再改轮速观察角速度、转弯半径与轨迹。',
  done:'选“直行 30/30”“左转 20/40”“右转 40/20”“原地旋转 -10/10”“单轮静止 0/20”等预设，画布给出 4 秒轨迹与终点；读数区显示车速、角速度、累计转角与终点坐标。单侧静止时轨迹绕左轮接地点转弯，不是绕车体中心原地旋转。',
  fail:'把单侧静止当成原地旋转（等速反向才是绕车体中心）；轮距 0.4 m 与 rad、m/s 单位混用；只看方向不算 4 秒后的终点与累计转角；把理想模型当成实车轨迹。'}
];

const archPracticeKindNotes={
 guide:'网页交互实验：先预测、再改参数核对，保存达标记录并完成理解测试。进度来自既有实验记录，不另记一套。',
 field:'基础实训：给出数值，再换条件复算；两次都正确才通过。属于纸面/本机计算，不等于实物测量。',
 sim:'互动仿真：网页模型里的闭环、排队、逆解与轨迹。先预测，再改一个参数观察；仿真结果不是实车实测。',
 studio:'工程排错：每个案例有 A/B 两个变式；选测点、读现象、用证据隔离故障。进度按已做的变式计 0–2。',
 kit:'电子实操：先预测再读图、仿真、接线。预测与实物实测分开记录；只有选了“实物测量”才记 E3。',
 stm32:'STM32 实验：先理解与自测，再按条件做电脑或板级练习；共 55 项（含基础课），按组展开。',
 make:'制作实操：嘉立创 EDA、SolidWorks 与波特律动对照；软件操作记录算 E2 电脑记录，实物另记 E3。',
 scene:'应用场景：五条场景的 7 阶段验收。这里“已标记”是自评记录，不是平台认证；仿真不等于实车。'
};

const archPracticeAltLinks={
 wokwi:[['#stm32','STM32 课程'],['#guide/output','GPIO 交互实验'],['#guide/loopback','PWM 回测']],
 circuitjs:[['#electronics/divide','分压仿真与预测'],['#start/ohm','欧姆定律'],['#guide/tick','定时器计数']],
 tinkercad:[['#electronics/blink','外接 LED 面包板'],['#electronics/key','按键默认电平'],['#electronics','电子实操目录']]
};

// “怎么用实践中心”四步引导（纯静态文案，不新增路由）。
const archPracticeHowtoSteps=[
 {no:'01',title:'选一个入口',text:'从“精选”或上面的领域按钮开始。每个领域先看最需要继续的一组；点开卡片上的“做完应看到 · 常见失败”，先读目标、观察点和边界，再决定做哪一个。'},
 {no:'02',title:'先写下预测',text:'在草稿或笔记里写一句“我预计会看到……”：一个数值、方向、波形或现象。先预测，再运行或改参数；没有预测，很容易把“碰巧对了”当成理解。'},
 {no:'03',title:'动手并分开记录',text:'注明环境：网页模拟 / 本机运行 / 外站仿真 / 实物实测；记下条件、读数、失败和“下一次只改哪一项”。仿真、外站与实物分别记录，不用仿真补写实测。'},
 {no:'04',title:'对照验收与证据',text:'能跑命令的看下方“验收契约”的命令、期望输出与限制（E1）；网页模型与外站仿真按 E2 记；只有自己板卡/仪器的读数才是 E3，且只对当时条件负责。'}
];

// 五条验收示例：命令/期望/限制一律从 archContracts 读取；以下只补充“通过 / 失败 / 不能推出”的对照说明。
const archPracticeExampleDefs=[
 {id:'flow',
  heading:'分组 OK、末行导出 OK、退出码 0',
  prereq:'Node 20+、python3、cc（C 编译器）；在仓库根目录运行。命令会临时编译并运行 C 示例，缺工具链时会在中途报错。',
  pass:'终端逐组输出 `OK: ...`，不出现 `AssertionError`；末尾能看到架构壳层与 Markdown 导出两行，退出码 0。只看到前面几组 OK 不算通过。',
  passSample:[
   'OK: event-by-event comparison, session switching, foundation practice, preserved draft and notes',
   '...',
   'OK: architecture shell, plan, capstones, practice, portfolio, feedback, search and read-only invariants',
   'OK: markdown export keeps old sections and appends the portfolio summary'
  ],
  fail:'任一断言失败会打印 `AssertionError` 与堆栈，退出码非 0；若本机没有 `cc`，会在编译 `examples/rtos_trace.c` 处报 `Error: spawnSync cc ENOENT`，流程停在中途；缺 `python3` 也会中途报错。工具链缺失不算契约通过。',
  cannot:'验证的是站点逻辑、路由、数据、导出与“只读不变量”；不验证真实硬件、外站站点是否可访问，也不代替人工视觉/无障碍验收。',
  note:'需要本机有 C 编译器、python3 与 Node；以最后退出码和末尾两行 OK 为准，不要只截取几行。'
 },
 {id:'arm',
  heading:'14 行回代误差 + 末行 `10 points passed`',
  prereq:'Python 3（仅标准库）；在仓库根目录运行。',
  pass:'先打印 7 个可达点 × 两种肘部构型的回代误差（每行 `(x, y) sign error mm`），最后一行是 `10 points passed`；退出码 0。',
  passSample:['(40, 0) 1 0.0 mm','(40, 0) -1 0.0 mm','...','(60, -80) -1 0.0 mm','10 points passed'],
  fail:'若某个可达点的回代误差达到 0.1 mm 或更大，`assert error < 0.1` 会抛 `AssertionError` 并中止；若 (0,0)、(20,0)、(220,0) 这些可达范围外的点被返回了角度而不是 `None`，`assert ik(*p) is None` 同样失败。两种情况都看不到最后的 `10 points passed`，退出码非 0。',
  cannot:'只是理想平面双连杆（120 mm + 80 mm）的正逆解与可达圆环检查；不含关节限位、碰撞、连杆柔性、减速器回差和实物误差，不能推出真机可达或抓取成功。',
  note:'Windows 若没有 `python3` 别名，可用 `py labs/arm.py` 或 `python labs/arm.py` 运行同一脚本；记录时写清实际使用的命令与 Python 版本。'
 },
 {id:'f103replay',
  heading:'4 条 `输入 => 解码` + 末行 `计数差 / rpm / g`',
  prereq:'Python 3；不需要串口或开发板；在仓库根目录运行。',
  pass:'打印 4 条 `输入 => 结果`：半包拼成 `[50]`、整包得 `[5]`、超时后重同步为 `[]`、错位后恢复 `[0, 5]`；最后一行 `计数差 / rpm / g (4, 60, -1.0)`；退出码 0。',
  passSample:["[(0, 'AA 32'), (3, '98')] => [50]","[(0, 'AA 32 00 AA 05 AF')] => [5]","[(0, 'AA 32'), (30, '98')] => []","[(0, 'AA 00 AA AA 05 AF')] => [0, 5]",'计数差 / rpm / g (4, 60, -1.0)'],
  fail:'任一解码结果与期望不符，`assert actual == expected` 抛 `AssertionError`；回绕/换算错了，`assert values == (4, 60, -1.0)` 或 `assert measure(2, 65534, 0x40, 0) == (-4, -60, 1.0)` 失败；退出码非 0。部分 Windows 终端可能把中文行显示成乱码，但数值 `(4, 60, -1.0)` 与退出码仍可核对。',
  cannot:'只是主机离线回放：把固定字节流喂给解析器并做有符号 16 位换算；没有打开串口，不测真实波特率、中断时序、丢包或线路噪声，不代表目标板实测。',
  note:'源文件为 UTF-8；控制台编码不同只影响中文显示，不影响断言与数值。'
 },
 {id:'ledqueue',
  heading:'编译无警告 + 7 行 `PB0 / pending / overflow_events`',
  prereq:'类 Unix 环境（Linux / macOS / WSL）且有 `cc`；命令写到 `/tmp/led_queue`。Windows 原生终端若没有 cc 或 /tmp，属于环境不满足，不算通过。',
  pass:'`-Wall -Wextra -Werror` 下编译无警告，随后打印 7 行状态（见下），覆盖半包、错行、满队列与恢复；退出码 0。',
  passSample:['PB0=0  pending=1  overflow_events=0','PB0=0  pending=-1  overflow_events=0','PB0=1  pending=-1  overflow_events=0','PB0=0  pending=-1  overflow_events=0','PB0=0  pending=-1  overflow_events=1','PB0=1  pending=-1  overflow_events=1','PB0=0  pending=-1  overflow_events=2'],
  fail:'有编译警告/错误时 `-Werror` 直接失败，`&&` 后的程序不会运行；断言不成立时 `assert` 终止进程（通常 `AssertionError` / abort，退出码非 0），后面的行不会打印。只看到前几行就停下，同样不算通过。',
  cannot:'只是单线程主机 C 模型，顺序调用 receive/drain；真实串口中断、DMA 或并发访问需要另行保证同步与实测；不等于板级实测。',
  note:'`/tmp` 与 `cc` 按类 Unix 约定；在 Windows 上请用 WSL/Linux 按原命令运行，或明确标注为等效本地命令的另一次运行，不要写成本契约原样通过。'
 },
 {id:'mcu',
  heading:'导出 17 个示例 / 48 个引脚 + 末行 `OK:`',
  prereq:'Node（先运行 `examples/export_mcu.cjs`）、支持 C++17 的 `g++`、`gcc`；在仓库根目录运行。',
  pass:'先输出 `Exported 17 examples and 48 pins to <临时目录>/kit`（路径随系统），最后一行 `OK: pin CSV, host Arduino stubs, counter wrap, command timeout and ADC bounds`；退出码 0。',
  passSample:['Exported 17 examples and 48 pins to <临时目录>/kit','OK: pin CSV, host Arduino stubs, counter wrap, command timeout and ADC bounds'],
  fail:'若 `g++` 不存在或版本不支持 C++17，脚本会在 `g++ -std=c++17` 处报 `FileNotFoundError` 或编译错误，看不到 OK 行；缺 `gcc`、`node` 同样会中途失败；断言失败则抛 `AssertionError`。这些都要先修工具链，不能算通过。',
  cannot:'只验证导出的引脚 CSV 与三份 Arduino 草图在主机桩下的逻辑，以及计数回绕、命令超时和 ADC 边界；不是 Arduino 实机编译/烧录，不验证目标板时序、外设或模拟精度。',
  note:'mcu_host 需支持 C++17 的 g++；脚本内另有 C11 计数边界检查，需要 gcc；先确认 `node`、`g++`、`gcc` 都在 PATH。'
 }
];

// 六个外站练习任务：步骤、观察点、常见失败、对应站内课；外站仿真只记 E2，不计入本站实测。
const archPracticeToolTasks=[
 {tool:'wokwi',toolName:'Wokwi',no:'A',title:'PB0 翻转 LED：先预测亮灭，再对波形',
  steps:[
   '新建 STM32F103C8 项目，按 Wokwi 当前提供的框架/模板创建工程（以页面实际选项为准）。',
   '接线：PB0 → 1 kΩ → 红色 LED（阳极朝 PB0）→ GND；核对 LED 方向与共地。',
   '固件把 PB0 配成推挽输出，每 500 ms 翻转一次；先写下预测：PB0 高电平时灯亮还是灭？',
   '运行，用逻辑分析仪看 PB0（或串口打印），再改成每 200 ms 翻转，比较周期变化。'
  ],
  see:'LED 约 1 Hz 闪烁（500 ms 亮 / 500 ms 灭）；逻辑分析仪上 PB0 在 0 V 与 3.3 V 间翻转，周期约 1 s；改 200 ms 后周期约 0.4 s。若灯常亮或常灭，先查 LED 方向、接线与 PB0 是否真在翻转。',
  fail:'把 PB0 当成板载 LED 默认脚（本站以 PB0 外接红灯为例）；LED 极性或共地接错；只看灯亮不测电平；忘记 Wokwi 的启动/时钟/器件模型与手上板子可能不同。',
  links:[['#stm32/blink','STM32：第一次下载与单步调试'],['#guide/output','动手实验：GPIO 推挽与开漏']]},
 {tool:'wokwi',toolName:'Wokwi',no:'B',title:'按键输入 + 串口打印：松开 1、按下 0',
  steps:[
   '把按键一端接 PB1、另一端接 GND；PB1 用 10 kΩ 上拉到 3.3 V，或按所选框架启用内部上拉。',
   '固件每 100 ms 读取 PB1 的原始电平，并通过串口监视器打印；先预测松开与按下各打印什么。',
   '运行后交替按住/松开，记录串口变化；若出现连续跳变，加入 20–50 ms 去抖再对比日志。'
  ],
  see:'松开时打印 1（高电平），按下时打印 0（低电平）；去抖后连续跳变应减少。若一直为 0 或一直为 1，先查上拉/下拉、按键接线与所选引脚名。',
  fail:'把“按下=1”当默认（上拉时按下是 0）；忘接上拉/下拉导致输入悬空；把串口打印当作逻辑分析仪波形；只看一次读数就下结论。',
  links:[['#stm32/irq','STM32：按键、中断与消抖'],['#electronics/key','电子实操：让一个按键有确定的默认值']]},
 {tool:'circuitjs',toolName:'CircuitJS',no:'A',title:'3.3 V 分压：先算 1.65 V，再看中点探针',
  steps:[
   '在 CircuitJS 示例菜单找分压/电阻电路，或自己放 3.3 V 直流源与两个 10 kΩ 串联电阻到地。',
   '在中点放电压探针；先按分压公式算：3.3 × 10 ÷ (10 + 10) = 1.65 V。',
   '运行后读中点电压与支路电流；把上方 10 kΩ 改成 20 kΩ，先预测再读一次。'
  ],
  see:'中点约 1.65 V；上臂改 20 kΩ 后中点约 1.10 V，电流约 0.11 mA；改变电源或下臂电阻，探针读数随分压比变化。若读数为 0，先查参考地、探针位置与回路是否闭合。',
  fail:'探针没接在中点或漏放地；把并联当串联；把 10 kΩ 与 1 kΩ 看错；忘记 CircuitJS 是模型元件，不能代表真实电阻容差与表笔误差。',
  links:[['#electronics/divide','电子实操：先仿真，再测出 1.65 V'],['#start/ohm','零基础：欧姆定律']]},
 {tool:'circuitjs',toolName:'CircuitJS',no:'B',title:'LED 限流：3.3 V 经 1 kΩ 点亮红灯',
  steps:[
   '放 3.3 V 直流源、1 kΩ 电阻、红色 LED 与地，串成闭合回路；LED 阳极朝电源一侧。',
   '先估算：红灯压降约 1.9 V 时，电流 ≈ (3.3 − 1.9) ÷ 1 kΩ ≈ 1.4 mA。',
   '运行看电流/亮度；把 1 kΩ 换成 2 kΩ，先预测再读；再反接 LED，看是否还导通。'
  ],
  see:'LED 正向导通、电流约 1 mA 级别；换成 2 kΩ 后电流下降、亮度变暗；反接或回路断开时几乎不导通。读数随 LED 模型与压降变化，不要硬背小数。',
  fail:'LED 反接仍以为会亮；忘接限流电阻直接接电源（元件可能被烧或模型报错）；把亮度当电流的精确读数；把 3.3 V/红色 LED 的结论套到 5 V 或其它颜色 LED。',
  links:[['#electronics/draw','电子实操：画第一张能检查的电路图'],['#electronics/supply','电子实操：用电阻压降读电流和功耗']]},
 {tool:'tinkercad',toolName:'Tinkercad',no:'A',title:'虚拟面包板：LED + 电阻 + 按键读数',
  steps:[
   '新建 Circuits 项目，放 Arduino UNO、面包板、红色 LED、220 Ω 与 1 kΩ 电阻、常开按键和万用表。',
   '接线：UNO 的 5 V → 220 Ω → LED → GND；按键一端接 D2、另一端接 GND，D2 经 10 kΩ 上拉到 5 V。',
   '先预测：松开/按下时 D2 各多少 V；再把 220 Ω 换成 1 kΩ 时 LED 电流与亮度怎么变。运行后量 D2、电阻两端与 LED 电流，再换电阻核对。'
  ],
  see:'松开时 D2 约 5 V，按下时约 0 V；LED 电流在 220 Ω 时明显大于 1 kΩ，亮度随之变化。读数随元件模型变化，重点看方向与数量级。',
  fail:'把 UNO 的 5 V 接法直接搬去 F103 / ESP32-S3 的 3.3 V 引脚（会超压）；上拉/下拉接反；LED 无串联电阻；把虚拟面包板读数当成真实板卡实测。',
  links:[['#electronics/blink','电子实操：把外接 LED 插到面包板'],['#electronics/key','电子实操：让一个按键有确定的默认值']]},
 {tool:'tinkercad',toolName:'Tinkercad',no:'B',title:'Arduino 按键点灯：INPUT_PULLUP + 去抖',
  steps:[
   '在 Tinkercad Circuits 用 Arduino UNO：LED 经 220 Ω 接 D13 到 GND；按键一端接 D2、另一端接 GND，D2 设为 INPUT_PULLUP。',
   '代码：setup() 设 D13 输出、D2 为 INPUT_PULLUP 并 Serial.begin(9600)；loop() 读 D2 打印原始值，按下（LOW）点亮 D13，松开熄灭。',
   '运行并切换按键；若灯随按下闪烁不定，加入 20–50 ms 去抖再对比；把“按下点亮”改成“按一下切换”作为加分练习。'
  ],
  see:'串口监视器：松开为 1、按下为 0；LED 随按键稳定切换；去抖后抖动导致的多次翻转减少。',
  fail:'把 INPUT_PULLUP 下的 LOW 当“没按下”；忘接 LED 限流电阻；去抖只写 delay 不重新读数；把 Tinkercad 的 5 V UNO 行为直接当作本站 3.3 V 板卡结果。',
  links:[['#stm32/uno','STM32 与 Arduino：Arduino UNO R3 初次上传'],['#electronics/key','电子实操：让一个按键有确定的默认值']]}
];

// 场景卡的“做完应看到 / 常见失败”：来自 tracks 的 goal/focus/steps，不改变完成规则。
const archPracticeSceneDetails={
 rover:{
  done:'7 个阶段都留下标记，并能交出：差速轨迹与轮速反馈记录、底盘看门狗日志、定位误差对照、绕障到达统计、多站点/取消/歧义分支回放、移动目标跟随误差与失败复盘。',
  fail:'只点“我已完成验收”不附日志/读数；把仿真标记当成实车实测；跳过失败对照；把“到达”与“停准”混为一谈。'},
 vision:{
  done:'镜头能持续对准目标，遮挡消失后找回同一个对象；留下误差方向、过冲/稳定时间、帧的时间戳、身份切换与失败片段、延迟与丢帧统计。',
  fail:'只看画面“感觉跟上了”不记误差；丢目标后沿用旧位置当恢复；忽略图像时间戳与实际控制时刻的差；把仿真结果写成真实云台指标。'},
 leg:{
  done:'四足在仿真中能稳定站立与迈步；留下足端轨迹、关节跟踪误差、接触/打滑对照与失稳片段。',
  fail:'只看关节到位不看支撑足是否打滑；忽略接触与地面变化；把单次站稳当成全步态稳定。'},
 air:{
  done:'飞行器在仿真中保持高度；能分别说明传感器偏差、计算延迟与外界扰动对高度的影响，并留下一次失稳/恢复对照。',
  fail:'把姿态“看起来稳”当高度控制合格；混淆传感器偏差与延迟；忘记多速率控制与仿真边界。'},
 arm:{
  done:'完成正逆运动学、单关节闭环、上下位机通信、六轴仿真、视觉定位抓取、语言技能与模仿学习部署 7 个阶段的交付，并写明失败条件、安全边界与未验证项。',
  fail:'只做“看过/跑过”不交每阶段产物；把抓取成功一次当泛化；忽略真实机械臂的安全风险与未验证项。'}
};

// 仅在 architecture.js 未加载时兜底，正常渲染以 archEvidenceLevels 为准。
const archPracticeEvidenceFallback=[
 {id:'E0',name:'学习自测',short:'读完 / 答对 / 能复述',desc:'课程题、笔记、复习记录。表示“理解了”，不等于动手完成。'},
 {id:'E1',name:'可执行契约',short:'本机命令 / 自动测试',desc:'按给定命令在本机跑通测试或回放，能复现期望输出。'},
 {id:'E2',name:'仿真与回放',short:'网页模型 / 回放 / 外站仿真',desc:'仿真、回放或原理演示；不是实物实测，不能替代硬件验收。'},
 {id:'E3',name:'受控实测',short:'板卡 / 仪器 / 实测记录',desc:'对具体板卡、版本和条件留下读数或波形；不外推到其它硬件。'}
];

const archPracticeToolsFallback=[
 {id:'wokwi',name:'Wokwi',url:'https://wokwi.com/',tag:'外站 · 浏览器仿真',for:'STM32F103C8 / ESP32 / Arduino / RP2040',note:'本页只提供入口与练习建议；Wokwi 的运行结果属于外站仿真，不是本站实测记录。',use:['STM32 与 Arduino 课：先按接线清单连线，再运行示例','需要保存或分享项目时按 Wokwi 自身要求注册或登录']},
 {id:'circuitjs',name:'CircuitJS / Falstad',url:'https://falstad.com/circuit/',tag:'外站 · 电路仿真',for:'欧姆定律、RC、分压、开关与示波器波形',note:'浏览器中的动态电路仿真；不替代实物测量。',use:['先算分压，再在示例电路里改电阻观察','把读数记入实验笔记，并注明“CircuitJS 仿真”']},
 {id:'tinkercad',name:'Tinkercad Circuits',url:'https://www.tinkercad.com/circuits',tag:'外站 · 虚拟面包板',for:'面包板、Arduino、Micro:bit 电路入门',note:'拖放器件、连线和代码仿真；保存/上课可能需要 Autodesk 账号。外站结果不计入本站实测记录。',use:['面包板接线与按键/限流 LED 练习','先预测现象，再运行电路核对']}
];

/* ---------- 基础工具 ---------- */

function archPracticeTry(fn,fallback){
 try{const v=fn();return v===undefined||v===null?fallback:v}catch(e){return fallback}
}

function archPracticeEsc(v){
 return String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

function archPracticeClean(v){return String(v==null?'':v).replace(/\s+/g,' ').trim()}

// 只接受字符串/数字，避免把对象值渲染成 [object Object] 或把 undefined 写进页面。
function archPracticeText(v){return typeof v==='string'?v:(typeof v==='number'&&Number.isFinite(v)?String(v):'')}

// 先转义再输出；成对的反引号转成行内 code（验收示例里的命令/输出片段）。
function archPracticeRich(v){
 return archPracticeEsc(archPracticeClean(archPracticeText(v))).replace(/`([^`]+)`/g,'<code>$1</code>');
}

function archPracticeShort(v,n){
 const s=archPracticeClean(v),max=Number(n)||80;
 return s.length>max?s.slice(0,max-1)+'…':s;
}

function archPracticeState(){
 return archPracticeTry(()=>typeof state!=='undefined'&&state&&typeof state==='object'?state:{},{});
}

function archPracticeEvidenceLevels(){
 return archPracticeTry(()=>typeof archEvidenceLevels!=='undefined'&&Array.isArray(archEvidenceLevels)&&archEvidenceLevels.length?archEvidenceLevels:null,null)||archPracticeEvidenceFallback;
}

function archPracticeEvidenceLevel(id){
 const list=archPracticeEvidenceLevels();
 return list.find(x=>x&&x.id===id)||null;
}

function archPracticeBadge(id){
 const e=archPracticeEvidenceLevel(id),name=e&&e.name?e.name:({E0:'学习自测',E1:'可执行契约',E2:'仿真与回放',E3:'受控实测'}[id]||'证据');
 const tip=archPracticeEsc(id)+' · '+archPracticeEsc(name)+'：'+archPracticeEsc((e&&e.short)||'')+' '+archPracticeEsc((e&&e.desc)||'');
 return '<span class="archPractice-ev archPractice-ev-'+archPracticeEsc(id)+'" title="'+tip+'">'+archPracticeEsc(id)+' · '+archPracticeEsc(name)+'</span>';
}

function archPracticeTone(tone){
 return tone==='good'?' is-good':tone==='warn'?' is-warn':tone==='info'?' is-info':' is-todo';
}

/* ---------- 只读状态 helper（全部兼容未加载/未初始化） ---------- */

function archPracticeLabStatus(id){
 return archPracticeTry(()=>typeof labStatus==='function'?String(labStatus(id)||''):'','');
}

function archPracticeFDone(id){
 return archPracticeTry(()=>{
  if(typeof fDone==='function')return !!fDone(id);
  const st=archPracticeState();
  return !!(st.f103V1&&st.f103V1[id]&&st.f103V1[id].report)||!!(st.mcuLab&&st.mcuLab[id]&&st.mcuLab[id].correct);
 },false);
}

function archPracticeFStatus(id){
 return archPracticeTry(()=>typeof fStatus==='function'?String(fStatus(id)||''):'','');
}

// swDone() 在 state.workshopV1 不存在时会顺手创建它；渲染只读，所以仅在已有记录时调用。
function archPracticeSwDone(id){
 return archPracticeTry(()=>{
  const st=archPracticeState();
  if(st.workshopV1&&typeof swDone==='function'){const n=Number(swDone(id));return Number.isFinite(n)?n:0}
  const cases=st.workshopV1&&st.workshopV1.cases?st.workshopV1.cases:{};
  const row=typeof swCases!=='undefined'&&swCases?swCases[id]:null;
  if(row&&Array.isArray(row.variants))return [0,1].filter(v=>cases[id+'-'+row.variants[v][0]]&&cases[id+'-'+row.variants[v][0]].ever).length;
  return 0;
 },0);
}

function archPracticeTrackDone(key,i){
 return archPracticeTry(()=>{
  if(typeof archTrackStageDone==='function')return !!archTrackStageDone(key,i);
  const st=archPracticeState(),x=key==='arm'?st:st.tracks&&st.tracks[key];
  return !!(x&&x.done&&x.done[i]);
 },false);
}

function archPracticeKitRows(){return archPracticeTry(()=>Array.isArray(kitRows)?kitRows:[],[])}

function archPracticeKitGroupMeta(){
 const rows=archPracticeKitRows();
 let groups=archPracticeTry(()=>typeof groupsLab!=='undefined'&&Array.isArray(groupsLab)?groupsLab.map(([a,b,title])=>({a,b,title:String(title||'')})):[],[]);
 groups=groups.filter(g=>g&&Number.isFinite(g.a)&&Number.isFinite(g.b)&&g.a<rows.length);
 if(!groups.length)groups=[{a:0,b:rows.length,title:'电子实操'}];
 return groups;
}

function archPracticeFIds(){
 return archPracticeTry(()=>{
  if(typeof fOrder!=='undefined'&&Array.isArray(fOrder)&&fOrder.length)return fOrder.slice();
  if(typeof fLessons!=='undefined'&&Array.isArray(fLessons))return fLessons.map(x=>x.id);
  return [];
 },[]);
}

function archPracticeFBlocks(){
 return archPracticeTry(()=>typeof fBlocks!=='undefined'&&Array.isArray(fBlocks)?fBlocks:[],[]);
}

function archPracticeMkLessons(){return archPracticeTry(()=>Array.isArray(mkLessons)?mkLessons:[],[])}

/* ---------- 八类卡片（只引用旧数据/旧路由） ---------- */

function archPracticeGuideCards(){
 const ids=archPracticeTry(()=>typeof guides!=='undefined'&&guides?Object.keys(guides):[],[]);
 return ids.map(id=>{
  const g=archPracticeTry(()=>typeof guides!=='undefined'&&guides?guides[id]:null,null);
  if(!g)return null;
  const st=archPracticeLabStatus(id);
  return {
   key:'guide:'+id,kind:'guide',kindLabel:'动手实验',
   title:String(g.title||g.label||id),href:'#guide/'+id,
   domain:String(g.label||'网页实验'),env:'网页交互',level:'E2',
   obs:archPracticeShort(g.goal||g.intro||'先预测参数变化，再在网页模型里核对。',88),
   done:archPracticeClean(archPracticeText(g.check)||'保存达标结果并完成理解测试；在笔记里写下参数、现象与结论。'),
   fail:archPracticeClean(archPracticeText(g.fault)||'只改参数不先预测；不保存达标记录；把网页模型当成实物。'),
   status:'状态 · '+(st||'未开始'),
   statusTone:st==='已通过'?'good':st==='待复习'?'warn':st?'info':'todo'
  };
 }).filter(Boolean);
}

function archPracticeFieldCards(){
 const rows=archPracticeTry(()=>Array.isArray(fieldTasks)?fieldTasks:[],[]);
 const evidence=archPracticeTry(()=>{const st=archPracticeState();return st.course&&st.course.evidence?st.course.evidence:{}},{});
 return rows.map((t,i)=>{
  const e=evidence&&evidence[t[1]]?evidence[t[1]]:{};
  const st=e.passed?'已通过':e.first?'待复算':(e.attempts?'继续练习':'未开始');
  const unit=archPracticeText(t[5]),firstAns=archPracticeText(t[6])||'?';
  return {
   key:'field:'+i,kind:'field',kindLabel:'基础实训',
   title:String(t[0]||('基础实训 '+(i+1))),href:'#practice/'+i,
   domain:String(t[2]||'基础实训'),env:'本机 / 纸面计算',level:'E0',
   obs:'先预测：'+archPracticeShort(t[4]||t[3]||'给出数值，再换一组条件复算。',86),
   done:'两次都答对才通过：首次 '+firstAns+' '+unit+'，变式 '+(archPracticeText(t[9])||'?')+' '+unit+'；页面显示“复算通过”。答对后应能复述：'+(archPracticeClean(archPracticeText(t[7]))||'先换算，再代入条件。'),
   fail:'只答对首次或只答对变式都不算通过；先核对单位'+(unit?'（'+unit+'）':'')+'与条件，别把第一次的答案直接套到变式上。',
   status:'状态 · '+st,
   statusTone:e.passed?'good':e.first?'info':'todo'
  };
 });
}

function archPracticeSimCards(){
 return archPracticeSimDefs.map(s=>({
  key:'sim:'+s.id,kind:'sim',kindLabel:'互动仿真',
   title:s.title,href:s.href,domain:s.domain,env:'网页仿真',level:'E2',
   obs:s.obs,done:archPracticeClean(archPracticeText(s.done)),fail:archPracticeClean(archPracticeText(s.fail)),
   status:'可反复试 · 不记分',statusTone:'info'
 }));
}

function archPracticeStudioCards(){
 const ids=archPracticeTry(()=>{
  if(typeof swIds!=='undefined'&&Array.isArray(swIds)&&swIds.length)return swIds.slice();
  if(typeof swCases!=='undefined'&&swCases)return Object.keys(swCases);
  return [];
 },[]);
 return ids.map(id=>{
  const c=archPracticeTry(()=>typeof swCases!=='undefined'&&swCases?swCases[id]:null,null);
  if(!c)return null;
  const n=archPracticeSwDone(id);
  const repairs=archPracticeTry(()=>Array.isArray(c.variants)?c.variants.map(v=>archPracticeClean(archPracticeText(v&&v[1]))).filter(Boolean):[],[]);
  return {
   key:'studio:'+id,kind:'studio',kindLabel:'工程排错',
   title:String(c.title||id),href:'#studio/'+id+'0',
   domain:'模拟故障 · 测点与读数',env:'网页排错（模拟故障）',level:'E2',
   obs:archPracticeShort(c.goal||c.method||'先选测点、用读数证明判断，再修复并复测。',88),
   done:'两处修复都完成并复测：'+(repairs.length?repairs.join('；'):'按案例修复两处故障')+'。修复后同一组测点读数回到预期，两个变式都做过再算 2 / 2。',
   fail:'“'+(archPracticeClean(archPracticeText(c.distractor))||'继续调参')+'”不是修复；只改软件不核对物理节点；不复测或只凭某个测点下结论；把 A/B 两个变式当成同一题。',
   status:'已做 '+n+' / 2 个变式',statusTone:n>=2?'good':n===1?'info':'todo',_done:n
  };
 }).filter(Boolean);
}

function archPracticeKitCards(){
 const rows=archPracticeKitRows();
 const groups=archPracticeKitGroupMeta();
 const progress=archPracticeTry(()=>{const st=archPracticeState();return st.electronics&&typeof st.electronics==='object'?st.electronics:{}},{});
 return rows.map((r,i)=>{
  const id=String(r[0]||('kit-'+i)),p=progress&&progress[id]?progress[id]:{};
  const passed=!!p.passed,measured=!!p.measured;
  const group=groups.find(g=>i>=g.a&&i<g.b);
  const ans=archPracticeText(r[11])||'?',unit=archPracticeText(r[12]),why=archPracticeClean(archPracticeText(r[13]));
  return {
   key:'kit:'+id,kind:'kit',kindLabel:'电子实操',
   title:String(r[1]||id),href:'#electronics/'+id,
   domain:group&&group.title?group.title:'电子实操',
   env:measured?'电脑 + 实物':'电脑 + 实物（可选）',
   level:measured?'E3':'E0',
   obs:archPracticeShort(r[5]||r[6]||'先预测，再读图、仿真或接线核对。',88),
   done:archPracticeClean(archPracticeText(r[9])||'按“怎样证明做对了”留下读数、截图或波形。'),
   fail:'先核对预测：'+(archPracticeClean(archPracticeText(r[10]))||'预测题')+' 参考答案 '+ans+' '+unit+(why?'。'+why.replace(/[。；;，,]+$/,'')+'。':'。')+'常见失败：只记答案不看图或现象；跳过“怎样证明做对了”的记录；把预测/仿真写成实物实测；涉及接线/测量时，测点、量程或共地不对就下结论。',
   status:'预测 '+(passed?'✓ 已答对':'未答对')+' · 实测 '+(measured?'✓ 已记录':'未记录'),
   statusTone:measured?'good':passed?'info':'todo',
   _passed:passed,_measured:measured
  };
 });
}

function archPracticeSTM32Cards(){
 const ids=archPracticeFIds();
 const st=archPracticeState();
 const book=archPracticeTry(()=>typeof fBook!=='undefined'&&fBook?fBook:{},{});
 const old=archPracticeTry(()=>typeof fOld!=='undefined'&&fOld?fOld:{},{});
 return ids.map(id=>{
  let title=archPracticeTry(()=>typeof fName==='function'?String(fName(id)||''):'','');
  if(!title)title=(book[id]&&book[id].title)||(old[id]&&old[id][1])||id;
  const goal=(book[id]&&book[id].goal)||(old[id]&&old[id][3])||'按课程顺序理解原理，完成自测与验收记录。';
  const done=archPracticeFDone(id);
  const raw=st.f103V1&&st.f103V1[id]?st.f103V1[id]:null;
  const src=raw&&raw.source?String(raw.source):'';
  let level='E0';
  if(done&&src==='硬件实测')level='E3';
  else if(done&&src==='电脑运行')level='E2';
  let status='未开始';
  if(done)status=raw&&raw.report?'已通过 · 有记录':'已答对';
  else{
   const fs=archPracticeFStatus(id);
   if(fs)status=fs;
  }
  const check=archPracticeClean(archPracticeText(book[id]&&book[id].check)),fault=archPracticeClean(archPracticeText(book[id]&&book[id].fault));
  const oldId=old[id]||[];
  let doneHint='完成本课验收任务，并在笔记里留下条件、读数与结论。';
  let failHint='只背答案不理解；跳过读图、配脚或测量步骤；把网页练习写成板级实测。';
  if(check)doneHint=check;
  else if(archPracticeText(oldId[6]))doneHint=archPracticeClean(archPracticeText(oldId[6]));
  if(fault)failHint=fault;
  else if(archPracticeText(oldId[7]))failHint='先核对自测：“'+archPracticeClean(archPracticeText(oldId[7]))+'”参考答案 '+archPracticeText(oldId[8])+'。'+(archPracticeClean(archPracticeText(oldId[9]))?archPracticeClean(archPracticeText(oldId[9]))+'。':'')+'常见失败是只记答案、跳过读图/配脚，或把网页练习写成板级实测。';
  return {
   key:'stm32:'+id,kind:'stm32',kindLabel:'STM32 实验',
   title:String(title),href:'#stm32/'+id,
   domain:'STM32F103 · 固件与联调',env:'网页学习 / 板卡（可选）',level,
   obs:archPracticeShort(goal,88),
   done:doneHint,fail:failHint,
   status,statusTone:done?'good':(status==='待复练'||status==='待答题'?'warn':'todo'),
   _done:done
  };
 });
}

function archPracticeMakeCards(){
 const rows=archPracticeMkLessons();
 const st=archPracticeState();
 const mk=st.makeV1&&typeof st.makeV1==='object'?st.makeV1:{};
 return rows.map(t=>{
  const x=mk[t.id]||{},ok=!!x.ok,report=!!x.report;
  return {
   key:'make:'+t.id,kind:'make',kindLabel:'制作实操',
   title:String(t.title||t.id),href:'#make/'+t.id,
   domain:archPracticeTry(()=>typeof mkTracks!=='undefined'&&mkTracks&&mkTracks[t.area]?String(mkTracks[t.area]):'','')||'制作实操',
   env:'本机软件 / 实物可选',level:report?'E2':'E0',
   obs:archPracticeShort(t.goal||'按步骤在软件里操作，留下可复核的记录。',88),
   done:archPracticeClean(archPracticeText(t.proof)||'按步骤在软件里操作，并留下可复核的记录。'),
   fail:archPracticeClean(archPracticeText(t.fail)||'只跟着点按钮不看现象；不留截图/尺寸/记录；把软件或离线审图记录当成实物实测。'),
   status:(ok?'自测 ✓ 已答对':'自测 未答对')+(report?' · 有实操记录':' · 暂无实操记录'),
   statusTone:ok||report?'good':'todo',_ok:ok,_report:report,_area:t.area
  };
 });
}

function archPracticeSceneCards(){
 const t=archPracticeTry(()=>typeof tracks!=='undefined'&&tracks?tracks:{},{});
 return Object.keys(t).map(key=>{
  const tr=t[key]||{};
  let n=0;
  for(let i=0;i<7;i++){if(archPracticeTrackDone(key,i))n++}
  const d=archPracticeSceneDetails[key]||{};
  return {
   key:'scene:'+key,kind:'scene',kindLabel:'应用场景',
   title:String(tr.title||key),href:'#map',
   domain:'场景验收 · 7 阶段',env:'网页场景 · 自评',level:'E2',
   obs:archPracticeShort(tr.focus||tr.goal||'按 7 个阶段逐项验收，并留下一次失败对照。',88),
   done:archPracticeClean(archPracticeText(d.done)||'完成 7 个阶段的验收标记，并留下每阶段交付物、一次失败对照与复盘。'),
   fail:archPracticeClean(archPracticeText(d.fail)||'只标记完成不附证据；把仿真/自评当成实物实测；跳过失败对照。'),
   status:'已标记 '+n+' / 7 阶段',statusTone:n>=7?'good':n>0?'info':'todo',_done:n
  };
 });
}

function archPracticeAllCards(){
 return [].concat(
  archPracticeGuideCards(),archPracticeFieldCards(),archPracticeSimCards(),archPracticeStudioCards(),
  archPracticeKitCards(),archPracticeSTM32Cards(),archPracticeMakeCards(),archPracticeSceneCards()
 );
}

function archPracticeCounts(cards){
 const all=cards||archPracticeAllCards(),c={};
 for(const f of archPracticeFilters)c[f.key]=0;
 for(const x of all){
  if(Object.prototype.hasOwnProperty.call(c,x.kind))c[x.kind]++;
  if(archPracticeFeaturedKeys.indexOf(x.key)>=0)c.featured++;
 }
 return c;
}

/* ---------- 索引渲染与筛选 ---------- */

function archPracticeEmpty(label){
 return '<p class="archPractice-empty">暂时没有加载到“'+archPracticeEsc(label||'实验')+'”的数据。请刷新页面或回到 <a href="#home">首页</a> 重试。</p>';
}

function archPracticeMoreHTML(c){
 const done=archPracticeText(c&&c.done),fail=archPracticeText(c&&c.fail);
 if(!done&&!fail)return '';
 return '<details class="archPractice-more"><summary class="archPractice-moreSummary">做完应看到 · 常见失败</summary><div class="archPractice-moreBody">'
  +(done?'<p class="archPractice-moreLine"><b>做完应看到</b>'+archPracticeRich(done)+'</p>':'')
  +(fail?'<p class="archPractice-moreLine"><b>常见失败</b>'+archPracticeRich(fail)+'</p>':'')
  +'</div></details>';
}

function archPracticeCardHTML(c){
 const href=archPracticeEsc(c.href||'#labs'),title=archPracticeEsc(c.title||'');
 const tags='<span class="archPractice-tag">'+archPracticeEsc(c.kindLabel||'实验')+'</span>'+(c.domain?'<span class="archPractice-tag archPractice-tagSoft">'+archPracticeEsc(c.domain)+'</span>':'');
 return '<article class="archPractice-card" data-archPractice-kind="'+archPracticeEsc(c.kind||'')+'">'
  +'<div class="archPractice-cardTop">'+tags+archPracticeBadge(c.level||'E0')+'</div>'
  +'<h3 class="archPractice-cardTitle"><a href="'+href+'">'+title+'</a></h3>'
  +'<p class="archPractice-obs"><span class="archPractice-obsLabel">观察点 / 产出</span>'+archPracticeEsc(c.obs||'先预测，再验证，并记录观察到的现象。')+'</p>'
  +archPracticeMoreHTML(c)
  +'<div class="archPractice-cardMeta"><span class="archPractice-env">环境 · '+archPracticeEsc(c.env||'网页')+'</span><span class="archPractice-state'+archPracticeTone(c.statusTone)+'">'+archPracticeEsc(c.status||'未开始')+'</span></div>'
  +'<a class="archPractice-open" href="'+href+'" aria-label="进入：'+title+'">进入实验 <span aria-hidden="true">→</span></a>'
  +'</article>';
}

function archPracticeGroupHTML(no,title,sub,cards,open){
 return '<details class="archPractice-group"'+(open?' open':'')+'>'
  +'<summary class="archPractice-groupSummary"><span class="archPractice-groupNum">'+archPracticeEsc(no)+'</span><b>'+archPracticeEsc(title)+'</b><small>'+archPracticeEsc(sub)+'</small></summary>'
  +'<div class="archPractice-grid">'+cards.map(archPracticeCardHTML).join('')+'</div></details>';
}

function archPracticeKitGroups(){
 const cards=archPracticeKitCards();
 if(!cards.length)return archPracticeEmpty('电子实操');
 const groups=archPracticeKitGroupMeta();
 let openIdx=groups.findIndex(g=>cards.slice(g.a,g.b).some(c=>!c._passed));
 if(openIdx<0)openIdx=0;
 return groups.map((g,gi)=>{
  const list=cards.slice(g.a,g.b);
  if(!list.length)return '';
  const passed=list.filter(c=>c._passed).length,measured=list.filter(c=>c._measured).length;
  const sub=list.length+' 项 · 预测 '+passed+'/'+list.length+(measured?' · 实测 '+measured+' 项':'');
  return archPracticeGroupHTML(String(gi+1).padStart(2,'0'),g.title||'电子实操',sub,list,gi===openIdx);
 }).join('')||archPracticeEmpty('电子实操');
}

function archPracticeSTM32Groups(){
 const cards=archPracticeSTM32Cards();
 if(!cards.length)return archPracticeEmpty('STM32 实验');
 const blocks=archPracticeFBlocks();
 if(!blocks.length)return '<div class="archPractice-grid">'+cards.map(archPracticeCardHTML).join('')+'</div>';
 const map={};
 for(const c of cards)map[c.key.replace(/^stm32:/,'')]=c;
 let openIdx=blocks.findIndex(b=>(b.ids||[]).some(id=>map[id]&&!map[id]._done));
 if(openIdx<0)openIdx=0;
 return blocks.map((b,gi)=>{
  const list=(b.ids||[]).map(id=>map[id]).filter(Boolean);
  if(!list.length)return '';
  const done=list.filter(c=>c._done).length;
  return archPracticeGroupHTML(String(gi+1).padStart(2,'0'),b.title||'STM32 实验',list.length+' 项 · 已答对/有记录 '+done+'/'+list.length,list,gi===openIdx);
 }).join('')||archPracticeEmpty('STM32 实验');
}

function archPracticeMakeGroups(){
 const cards=archPracticeMakeCards();
 if(!cards.length)return archPracticeEmpty('制作实操');
 const areas=archPracticeTry(()=>typeof mkTracks!=='undefined'&&mkTracks?Object.keys(mkTracks):[],[]);
 if(!areas.length)return '<div class="archPractice-grid">'+cards.map(archPracticeCardHTML).join('')+'</div>';
 let openIdx=areas.findIndex(a=>cards.some(c=>c._area===a&&!c._ok));
 if(openIdx<0)openIdx=0;
 return areas.map((a,gi)=>{
  const list=cards.filter(c=>c._area===a);
  if(!list.length)return '';
  const ok=list.filter(c=>c._ok).length,rep=list.filter(c=>c._report).length;
  const title=archPracticeTry(()=>String(mkTracks[a]||a),String(a));
  return archPracticeGroupHTML(String(gi+1).padStart(2,'0'),title,'自测 '+ok+'/'+list.length+(rep?' · 有记录 '+rep+' 项':''),list,gi===openIdx);
 }).join('')||archPracticeEmpty('制作实操');
}

function archPracticeToolbar(counts){
 return '<div class="archPractice-toolbar" role="group" aria-label="按领域筛选实践项目">'+archPracticeFilters.map(f=>{
  const on=archPracticeActive===f.key;
  return '<button type="button" class="archPractice-filterBtn'+(on?' is-on':'')+'" data-archPractice-filter="'+archPracticeEsc(f.key)+'" aria-pressed="'+(on?'true':'false')+'" onclick="archPracticeFilter(\''+archPracticeEsc(f.key)+'\')"><span>'+archPracticeEsc(f.label)+'</span><small>'+archPracticeEsc(counts[f.key]||0)+'</small></button>';
 }).join('')+'</div>';
}

function archPracticeIndexInner(){
 const all=archPracticeAllCards(),counts=archPracticeCounts(all),active=archPracticeActive;
 const filter=archPracticeFilters.find(f=>f.key===active)||archPracticeFilters[0];
 const note=archPracticeKindNotes[active]||'';
 let body='',summary='';
 if(active==='featured'){
  const cards=archPracticeFeaturedKeys.map(k=>all.find(c=>c.key===k)).filter(Boolean);
  summary='当前展示 <b>精选 '+cards.length+' 项</b>：网页交互、纸面计算、网页仿真、工程排错、电子、STM32、制作与场景各选一个入口；其余 '+Math.max(0,all.length-cards.length)+' 项按领域展开。';
  body=cards.length?'<div class="archPractice-grid archPractice-gridFeatured">'+cards.map(archPracticeCardHTML).join('')+'</div>':'';
  if(all.length&&cards.length)body+='<p class="archPractice-hint">想找特定的练习？用上面的领域按钮展开：电子实操 '+counts.kit+' 项、STM32 实验 '+counts.stm32+' 项、制作实操 '+counts.make+' 项、工程排错 '+counts.studio+' 项…… 每张卡只给观察点，步骤、读数和验收留在原实验页。</p>';
 }else if(active==='kit'){
  summary='当前：<b>电子实操</b> · '+counts.kit+' 项，分 '+archPracticeKitGroupMeta().length+' 组；预测（passed）与实物实测（measured）分开显示。';
  body=archPracticeKitGroups();
 }else if(active==='stm32'){
  summary='当前：<b>STM32 实验</b> · '+counts.stm32+' 项，按课程块分组；每组默认展开最需要继续的一组。';
  body=archPracticeSTM32Groups();
 }else if(active==='make'){
  summary='当前：<b>制作实操</b> · '+counts.make+' 项，按软件分组；自测与实操记录分开显示。';
  body=archPracticeMakeGroups();
 }else{
  const cards=all.filter(c=>c.kind===active);
  summary='当前：<b>'+archPracticeEsc(filter.label)+'</b> · '+counts[active]+' 项。';
  body=cards.length?'<div class="archPractice-grid">'+cards.map(archPracticeCardHTML).join('')+'</div>':archPracticeEmpty(filter.label);
 }
 return archPracticeToolbar(counts)
  +'<p class="archPractice-result" role="status" aria-live="polite">'+summary+'</p>'
  +(note?'<p class="archPractice-kindNote">'+archPracticeEsc(note)+'</p>':'')
  +body;
}

function archPracticeFilter(key){
 archPracticeActive=archPracticeFilters.some(f=>f.key===key)?key:'featured';
 const html=archPracticeIndexInner();
 try{
  const d=typeof document!=='undefined'?document:null;
  const el=d&&typeof d.querySelector==='function'?d.querySelector('#archPracticeIndexBody'):null;
  if(el){
   el.innerHTML=html;
   const btn=d.querySelector('#archPracticeIndexBody [data-archPractice-filter="'+archPracticeActive+'"]');
   if(btn&&typeof btn.focus==='function'){try{btn.focus({preventScroll:true})}catch(e){}}
  }
 }catch(e){}
 return html;
}

function archPracticeJump(id){
 try{
  const d=typeof document!=='undefined'?document:null;
  const el=d&&typeof d.querySelector==='function'?d.querySelector('#'+id):null;
  if(el&&typeof el.scrollIntoView==='function')el.scrollIntoView({behavior:'smooth',block:'start'});
 }catch(e){}
 return false;
}

/* ---------- 复制验收命令（失败静默） ---------- */

function archPracticeCopy(id,btn){
 try{
  const list=archPracticeTry(()=>typeof archContracts!=='undefined'&&Array.isArray(archContracts)?archContracts:[],[]);
  const c=list.find(x=>x&&x.id===id);
  const text=c&&typeof c.command==='string'?c.command:'';
  if(!text)return false;
  return archPracticeClipboard(text,btn);
 }catch(e){return false}
}

function archPracticeClipboard(text,btn){
 const mark=()=>{
  try{
   if(btn&&typeof btn==='object'){
    if(!btn.getAttribute||!btn.getAttribute('data-archPractice-label')){if(typeof btn.setAttribute==='function')btn.setAttribute('data-archPractice-label',String(btn.textContent||'复制命令'))}
    btn.textContent='已复制';
    if(typeof setTimeout==='function')setTimeout(()=>{try{btn.textContent=btn.getAttribute?btn.getAttribute('data-archPractice-label')||'复制命令':'复制命令'}catch(e){}},1600);
   }
  }catch(e){}
 };
 try{
  if(typeof navigator!=='undefined'&&navigator.clipboard&&typeof navigator.clipboard.writeText==='function'){
   try{
    const p=navigator.clipboard.writeText(text);
    if(p&&typeof p.then==='function'){p.then(()=>mark()).catch(()=>{});return true}
    mark();return true;
   }catch(e){}
  }
  if(typeof document!=='undefined'&&typeof document.createElement==='function'){
   const ta=document.createElement('textarea');
   ta.value=text;ta.setAttribute('readonly','');
   ta.style.position='fixed';ta.style.left='-9999px';ta.style.top='0';
   if(document.body&&typeof document.body.appendChild==='function')document.body.appendChild(ta);
   if(typeof ta.select==='function')ta.select();
   let ok=false;
   try{ok=typeof document.execCommand==='function'&&document.execCommand('copy')}catch(e){ok=false}
   if(typeof ta.remove==='function')ta.remove();
   if(ok){mark();return true}
  }
 }catch(e){}
 return false;
}

/* ---------- 验收契约 ---------- */

function archPracticeContractsHTML(){
 const list=archPracticeTry(()=>typeof archContracts!=='undefined'&&Array.isArray(archContracts)?archContracts:[],[]);
 if(!list.length)return '<p class="archPractice-empty">验收契约数据未加载（architecture.js）。加载后可查看每条命令、期望输出与限制。</p>';
 return '<div class="archPractice-contracts">'+list.map(c=>{
  const id=String(c.id||'').replace(/[^a-zA-Z0-9_-]/g,'');
  const isMcu=c.id==='mcu'||/mcu_host|C\+\+17/.test(String(c.command||'')+' '+String(c.limits||''));
  return '<article class="archPractice-contract" id="archPracticeContract-'+archPracticeEsc(id)+'">'
   +'<div class="archPractice-contractHead"><div class="archPractice-cardTop"><span class="archPractice-tag">验收契约</span><span class="archPractice-ev archPractice-ev-E1">E1 · 可执行契约</span></div><a class="archPractice-contractGo" href="'+archPracticeEsc(c.href||'#labs')+'">去对应实验 →</a></div>'
   +'<h3>'+archPracticeEsc(c.title||id)+'</h3>'
   +'<p class="archPractice-contractFile"><span>文件</span><code>'+archPracticeEsc(c.files||'—')+'</code></p>'
   +'<div class="archPractice-cmdWrap"><pre class="archPractice-cmd" tabindex="0" aria-label="验收命令"><code>'+archPracticeEsc(c.command||'')+'</code></pre><button type="button" class="archPractice-copy" data-archPractice-copy="'+archPracticeEsc(id)+'" onclick="archPracticeCopy(\''+archPracticeEsc(id)+'\',this)">复制命令</button></div>'
   +'<dl class="archPractice-spec">'
   +'<div><dt>期望输出</dt><dd>'+archPracticeEsc(c.expected||'—')+'</dd></div>'
   +'<div><dt>覆盖范围</dt><dd>'+archPracticeEsc(c.covers||'—')+'</dd></div>'
   +'<div><dt>限制 · 不能推出</dt><dd>'+archPracticeEsc(c.limits||'—')+'</dd></div>'
   +'</dl>'
   +(isMcu?'<p class="archPractice-contractReq"><b>环境要求</b>：mcu_host 需支持 C++17 的 g++；若本机 g++ 较旧，请先切换到支持 C++17 的工具链再运行。</p>':'')
   +'</article>';
 }).join('')+'</div>';
}

/* ---------- 外部仿真工具 ---------- */

function archPracticeTools(){
 return archPracticeTry(()=>typeof archTools!=='undefined'&&Array.isArray(archTools)&&archTools.length?archTools:null,null)||archPracticeToolsFallback;
}

function archPracticeToolsHTML(){
 const list=archPracticeTools();
 return '<div class="archPractice-tools">'+list.map(t=>{
  const id=String(t.id||'');
  const alts=archPracticeAltLinks[id]||[['#labs','实践中心'],['#stm32','STM32 课程']];
  const uses=Array.isArray(t.use)?t.use:[];
  return '<article class="archPractice-tool">'
   +'<div class="archPractice-toolHead"><h3><a href="'+archPracticeEsc(t.url||'#')+'" target="_blank" rel="noopener noreferrer">'+archPracticeEsc(t.name||id)+' <span aria-hidden="true">↗</span></a></h3><span class="archPractice-ev archPractice-ev-E2">外站 · E2</span></div>'
   +'<p class="archPractice-toolTag">'+archPracticeEsc(t.tag||'外站仿真')+'</p>'
   +'<dl class="archPractice-spec"><div><dt>适用内容</dt><dd>'+archPracticeEsc(t.for||'—')+'</dd></div></dl>'
   +(uses.length?'<div class="archPractice-toolUse"><b>怎么用</b><ul>'+uses.map(x=>'<li>'+archPracticeEsc(x)+'</li>').join('')+'</ul></div>':'')
   +'<p class="archPractice-toolNote">'+archPracticeEsc(t.note||'外站仿真，结果不计入本站实测。')+'</p>'
   +'<p class="archPractice-toolBoundary"><b>边界</b>：外站仿真，结果不计入本站实测（不是 E3）；通常需要网络，部分功能或保存可能需要账号；用不了时走本站替代：'+alts.map(([h,l])=>'<a href="'+archPracticeEsc(h)+'">'+archPracticeEsc(l)+'</a>').join('、')+'。</p>'
   +'</article>';
 }).join('')+'</div>';
}

/* ---------- 证据等级图例 ---------- */

function archPracticeLegendHTML(){
 const levels=archPracticeEvidenceLevels();
 return '<div class="archPractice-legend">'+levels.map(l=>{
  const id=String(l.id||'');
  return '<article class="archPractice-legendItem">'
   +'<div class="archPractice-legendHead"><span class="archPractice-ev archPractice-ev-'+archPracticeEsc(id)+'">'+archPracticeEsc(id)+'</span><b>'+archPracticeEsc(l.name||'')+'</b></div>'
   +'<p class="archPractice-legendShort">'+archPracticeEsc(l.short||'')+'</p>'
   +'<p class="archPractice-legendDesc">'+archPracticeEsc(l.desc||'')+'</p>'
   +'</article>';
 }).join('')+'</div>'
  +'<ul class="archPractice-legendNotes">'
  +'<li><b>E0</b> 学习自测只说明“理解了”；<b>E1</b> 只说明“在本机按命令可复现”；<b>E2</b> 是仿真、回放、外站仿真或离线审图/软件实操记录，不能替代硬件验收；<b>E3</b> 只对具体板卡、版本、条件与日期负责，不外推到其它硬件。</li>'
  +'<li>场景里的“我已完成验收”是自评记录，不是平台认证；外站仿真（Wokwi / CircuitJS / Tinkercad）统一按 E2 记，不计入本站实测。</li>'
  +'<li>同一个实验可以并列留下多种记录：E0 预测、E2 网页或外站仿真、E1 本机命令回放、E3 板卡实测。请分开写清条件与来源，不用高等级覆盖低等级，也不把仿真写成实测。</li>'
  +'</ul>';
}

/* ---------- 怎么用实践中心 ---------- */

function archPracticeHowtoHTML(){
 const steps=archPracticeHowtoSteps||[];
 return '<section class="archPractice-sec archPractice-howto" id="archPracticeHowto" aria-labelledby="archPracticeHowtoTitle">'
  +'<div class="archPractice-secHead"><div><div class="archPractice-eyebrow">怎么用实践中心</div><h2 id="archPracticeHowtoTitle">四步：先选入口，再预测，再验证，最后对照证据</h2></div>'
  +'<p class="archPractice-secNote">不用按顺序刷完所有实验；每次只做一个，并留下“预测—现象—解释”一条能回看的记录。</p></div>'
  +'<ol class="archPractice-howtoList">'+steps.map(s=>'<li class="archPractice-howtoItem"><span class="archPractice-howtoNo" aria-hidden="true">'+archPracticeEsc(s.no)+'</span><div><b>'+archPracticeEsc(s.title)+'</b><p>'+archPracticeEsc(s.text)+'</p></div></li>').join('')+'</ol>'
  +'<p class="archPractice-howtoFoot"><b>卡住了？</b>把页面路由、题号 / 课名、期望 vs 实际、环境与已排除项带去 <a href="#feedback">反馈 / 纠错</a>；先搜索对应课程与已有记录，别只发“看不懂”。</p>'
  +'</section>';
}

/* ---------- 验收示例：命令取自 archContracts，判定对照现有测试/示例 ---------- */

function archPracticeExamplesHTML(){
 const list=archPracticeTry(()=>typeof archContracts!=='undefined'&&Array.isArray(archContracts)?archContracts:[],[]);
 const defs=(archPracticeExampleDefs||[]).filter(d=>list.some(c=>c&&c.id===d.id));
 if(!list.length||!defs.length)return '<p class="archPractice-empty">验收示例依赖 architecture.js 的 archContracts；当前未加载或没有匹配的契约。</p>';
 return '<div class="archPractice-examples">'+defs.map(d=>{
  const c=list.find(x=>x&&x.id===d.id)||{};
  const id=String(c.id||d.id).replace(/[^a-zA-Z0-9_-]/g,'');
  const sample=Array.isArray(d.passSample)&&d.passSample.length?'<div class="archPractice-exampleSample"><span>通过时输出节选</span><pre class="archPractice-sample" tabindex="0" aria-label="通过时的输出节选"><code>'+archPracticeEsc(d.passSample.join('\n'))+'</code></pre></div>':'';
  return '<article class="archPractice-example" id="archPracticeExample-'+archPracticeEsc(id)+'">'
   +'<div class="archPractice-exampleHead"><div class="archPractice-cardTop"><span class="archPractice-tag">验收示例</span><span class="archPractice-tag archPractice-tagSoft">契约 '+archPracticeEsc(id)+'</span><span class="archPractice-ev archPractice-ev-E1">E1 · 可执行契约</span></div><a class="archPractice-contractGo" href="'+archPracticeEsc(c.href||'#labs')+'">去对应实验 →</a></div>'
   +'<h3>'+archPracticeEsc(c.title||id)+'</h3>'
   +'<p class="archPractice-exampleHeading">'+archPracticeRich(d.heading||'')+'</p>'
   +'<p class="archPractice-examplePre"><b>前置</b>'+archPracticeRich(d.prereq||'')+'</p>'
   +'<div class="archPractice-cmdWrap"><pre class="archPractice-cmd" tabindex="0" aria-label="验收命令（与 archContracts 一致）"><code>'+archPracticeEsc(c.command||'')+'</code></pre><button type="button" class="archPractice-copy" onclick="archPracticeCopy(\''+archPracticeEsc(id)+'\',this)">复制命令</button></div>'
   +sample
   +'<dl class="archPractice-exampleRows">'
    +'<div class="archPractice-exampleRow archPractice-exampleRowPass"><dt>通过</dt><dd>'+archPracticeRich(d.pass||'')+'</dd></div>'
    +'<div class="archPractice-exampleRow archPractice-exampleRowFail"><dt>失败</dt><dd>'+archPracticeRich(d.fail||'')+'</dd></div>'
    +'<div class="archPractice-exampleRow"><dt>不能推出</dt><dd>'+archPracticeRich(d.cannot||'')+'<span class="archPractice-exampleLimit">archContracts 限制：'+archPracticeEsc(c.limits||'—')+'</span></dd></div>'
   +'</dl>'
   +(d.note?'<p class="archPractice-exampleNote"><b>说明</b>'+archPracticeRich(d.note)+'</p>':'')
   +'</article>';
 }).join('')+'</div>';
}

/* ---------- 外站练习任务 ---------- */

function archPracticeToolTasksHTML(){
 const tasks=archPracticeToolTasks||[];
 if(!tasks.length)return '';
 const tools=archPracticeTools();
 return '<div class="archPractice-taskGrid">'+tasks.map(t=>{
  const tool=archPracticeTry(()=>tools.find(x=>x&&x.id===t.tool),null)||{};
  const alts=archPracticeAltLinks[t.tool]||[['#labs','实践中心']];
  const links=Array.isArray(t.links)?t.links:[];
  return '<article class="archPractice-task" data-archPractice-tool="'+archPracticeEsc(t.tool||'')+'">'
   +'<div class="archPractice-taskTop"><span class="archPractice-tag">'+archPracticeEsc(tool.name||t.toolName||t.tool||'外站')+'</span><span class="archPractice-tag archPractice-tagSoft">任务 '+archPracticeEsc(t.no||'')+'</span><span class="archPractice-ev archPractice-ev-E2">外站 · 非实测</span></div>'
   +'<h4>'+archPracticeEsc(t.title||'')+'</h4>'
   +'<div class="archPractice-taskSteps"><b>步骤</b><ol>'+(t.steps||[]).map(s=>'<li>'+archPracticeRich(s)+'</li>').join('')+'</ol></div>'
   +'<p class="archPractice-taskLine"><b>观察点</b>'+archPracticeRich(t.see||'')+'</p>'
   +'<p class="archPractice-taskLine"><b>常见失败</b>'+archPracticeRich(t.fail||'')+'</p>'
   +'<p class="archPractice-taskLine archPractice-taskLink"><b>对应站内</b>'+links.map(([h,l])=>'<a href="'+archPracticeEsc(h)+'">'+archPracticeEsc(l)+'</a>').join('；')+'</p>'
   +'<p class="archPractice-taskLine archPractice-taskBoundary"><b>边界与替代</b>外站仿真，不计入本站实测（E2）；通常需网络，部分功能或保存需账号；站点也可能变更。不可用时先走上面站内课与替代：'+alts.map(([h,l])=>'<a href="'+archPracticeEsc(h)+'">'+archPracticeEsc(l)+'</a>').join('、')+'；把外站步骤改写为纸面预测 + 本站记录，不写成 E3。</p>'
   +'</article>';
 }).join('')+'</div>';
}

/* ---------- 入口：返回 HTML 字符串，由 labs() 放在原互动实验之前 ---------- */

function archPracticeExtra(){
 const counts=archPracticeCounts();
 const statItems=[['guide','动手实验'],['field','基础实训'],['sim','互动仿真'],['studio','工程排错'],['kit','电子实操'],['stm32','STM32 实验'],['make','制作实操'],['scene','应用场景']]
  .map(([k,l])=>'<span><b>'+archPracticeEsc(counts[k]||0)+'</b>'+archPracticeEsc(l)+'</span>').join('');
 const total=['guide','field','sim','studio','kit','stm32','make','scene'].reduce((n,k)=>n+(counts[k]||0),0);
 return '<div class="archPractice-root">'
  +'<header class="archPractice-hero">'
   +'<div class="archPractice-heroMain">'
    +'<div class="archPractice-eyebrow">实践中心 · 实验 / 场景 / 排错</div>'
    +'<h1>实践中心：先预测，再验证</h1>'
    +'<p class="archPractice-lead">从一个网页实验、一道纸面计算，或一次工程排错开始。先写下你的预测，再动手验证；结果按环境分开记录：<b>网页模拟、本机运行、外站仿真、实物实测</b>分开记录，仿真不冒充实测，外站结果不计入本站实测。</p>'
    +'<div class="archPractice-actions">'
      +'<button type="button" class="archPractice-btn archPractice-btnPrimary" onclick="archPracticeJump(\'archPracticeIndex\')">浏览实验索引</button>'
      +'<button type="button" class="archPractice-btn" onclick="archPracticeJump(\'archPracticeHowto\')">怎么用</button>'
      +'<a class="archPractice-btn" href="#capstones">作品中心</a>'
      +'<a class="archPractice-btn" href="#toolbox">工程计算器</a>'
      +'<a class="archPractice-btn" href="#map">应用场景</a>'
      +'<a class="archPractice-btn" href="#feedback">反馈 / 纠错</a>'
    +'</div>'
    +'<div class="archPractice-stats" aria-label="索引规模"><span><b>'+archPracticeEsc(total)+'</b>个可筛选条目</span>'+statItems+'</div>'
   +'</div>'
   +'<aside class="archPractice-heroAside" aria-label="四类环境分开记录">'
    +'<b>四类环境，分开记录</b>'
    +'<ul class="archPractice-envList">'
     +'<li class="archPractice-envItem"><span class="archPractice-dot archPractice-dotSim" aria-hidden="true"></span><div><b>网页模拟</b><small>本站网页模型：先预测，再改参数验证。不是实物。</small></div></li>'
     +'<li class="archPractice-envItem"><span class="archPractice-dot archPractice-dotLocal" aria-hidden="true"></span><div><b>本机运行</b><small>在自己的电脑按命令跑测试或回放；写清命令、版本与退出码。</small></div></li>'
     +'<li class="archPractice-envItem"><span class="archPractice-dot archPractice-dotExt" aria-hidden="true"></span><div><b>外站仿真</b><small>Wokwi / CircuitJS / Tinkercad：不是本站功能，结果不计入本站实测。</small></div></li>'
     +'<li class="archPractice-envItem"><span class="archPractice-dot archPractice-dotHw" aria-hidden="true"></span><div><b>实物实测</b><small>对具体板卡、仪器和条件留读数或波形；其它板未验证。</small></div></li>'
    +'</ul>'
    +'<p class="archPractice-asideNote">环境说明“在哪里做的”，证据等级说明“留下了什么记录”；两者都写进实验笔记。</p>'
   +'</aside>'
  +'</header>'
  +'<nav class="archPractice-toc" aria-label="实践中心本页目录"><span class="archPractice-tocLabel">本页目录</span>'+[
    ['archPracticeHowto','怎么用'],['archPracticeIndex','实验索引'],['archPracticeContracts','验收契约'],['archPracticeExamples','验收示例'],['archPracticeTools','外部仿真'],['archPracticeTasks','外站任务'],['archPracticeLegend','证据等级'],['archPracticeOld','互动实验']
  ].map(([id,label])=>'<button type="button" class="archPractice-tocLink" onclick="archPracticeJump(\''+id+'\')">'+label+'</button>').join('')+'<a class="archPractice-tocLink" href="#learn">学习地图 ↗</a><a class="archPractice-tocLink archPractice-tocLink--out" href="#analog">先补数模电基础 ↗</a></nav>'
  +archPracticeHowtoHTML()
  +'<section class="archPractice-sec" id="archPracticeIndex" aria-labelledby="archPracticeIndexTitle">'
   +'<div class="archPractice-secHead"><div><div class="archPractice-eyebrow">实验索引 / 案例墙</div><h2 id="archPracticeIndexTitle">找一个现在就能做的实验</h2></div>'
   +'<p class="archPractice-secNote">按领域筛选；默认展示精选，其余按领域展开或分组折叠。点开卡片上的“做完应看到 · 常见失败”，先看目标和边界再开始；进度只读本机已有记录，不另记一套。</p></div>'
   +'<div id="archPracticeIndexBody" class="archPractice-indexBody">'+archPracticeIndexInner()+'</div>'
  +'</section>'
  +'<section class="archPractice-sec" id="archPracticeContracts" aria-labelledby="archPracticeContractsTitle">'
   +'<div class="archPractice-secHead"><div><div class="archPractice-eyebrow">验收契约 · 本机可复现</div><h2 id="archPracticeContractsTitle">做到什么算过：命令、期望输出与限制</h2></div>'
   +'<p class="archPractice-secNote">在仓库根目录的终端运行；命令可复制，期望输出与限制一并给出。先看每条契约的命令与限制，再用下方 5 个验收示例对照“通过 / 失败 / 不能推出”。</p></div>'
   +'<div class="archPractice-callout archPractice-calloutWarn"><b>本机可复现契约 ≠ 实物实测。</b>命令通过只说明对应模型、数据或回放在本机跑通（E1），不能写成板卡、仪器、整车或机械臂已通过；实物另留 E3 读数与条件。</div>'
   +archPracticeContractsHTML()
   +'<div class="archPractice-examplesWrap" id="archPracticeExamples">'
    +'<div class="archPractice-subHead"><div class="archPractice-eyebrow">验收示例 · 对照着看</div><h3>通过长什么样、失败长什么样、不能推出什么</h3><p>下面 5 条示例的命令直接取自 archContracts（原样），通过/失败判定与仓库现有测试、示例源文件一致；只挑常跑的契约作对照，其余契约同样按“命令 → 期望输出 → 限制”检查。</p></div>'
    +'<p class="archPractice-callout archPractice-calloutWarn"><b>先确认工具链与目录，再判断是否契约失败。</b>终端编码、shell、<code>/tmp</code> 路径或缺少编译器都可能让命令“跑不起来”，这不等于测试失败，也不等于通过；不要用其它命令的输出冒充契约输出。Windows 若没有 <code>python3</code> 别名，可用 <code>py</code> / <code>python</code> 运行同一脚本，并在记录里写清实际命令。</p>'
    +archPracticeExamplesHTML()
   +'</div>'
  +'</section>'
  +'<section class="archPractice-sec" id="archPracticeTools" aria-labelledby="archPracticeToolsTitle">'
   +'<div class="archPractice-secHead"><div><div class="archPractice-eyebrow">外部仿真工具 · 外站入口</div><h2 id="archPracticeToolsTitle">没有板，也能先在浏览器里试</h2></div>'
   +'<p class="archPractice-secNote">以下均为外站，在新窗口打开，不是本站功能；运行结果属于外部仿真（E2），不计入本站实测。每个工具都配有具体的外站练习任务（步骤、观察点、站内对应与替代），见工具卡下方。</p></div>'
   +'<div class="archPractice-callout"><b>外站边界：</b>外站仿真不是本站实测；通常需要网络，部分功能或保存可能需要账号；站点可能变更或不可用，用不了时走本站替代路径（各工具卡下方列出）。</div>'
   +'<p class="archPractice-tasksJump"><button type="button" class="archPractice-textBtn" onclick="archPracticeJump(\'archPracticeTasks\')">直接看外站练习任务（'+archPracticeToolTasks.length+' 个）↓</button></p>'
   +archPracticeToolsHTML()
   +'<div class="archPractice-taskWrap" id="archPracticeTasks">'
    +'<div class="archPractice-subHead"><div class="archPractice-eyebrow">外站练习任务 · 先预测再运行</div><h3>'+archPracticeToolTasks.length+' 个可以在外站动手的小任务</h3><p>每个任务都给出步骤、观察点、常见失败、对应站内课程与不可用时的替代路径。外站仿真只算 E2，不计入本站实测；不可用时把步骤改写为纸面预测 + 本站实验记录，不要把外站结果写成 E3。</p></div>'
    +archPracticeToolTasksHTML()
   +'</div>'
  +'</section>'
  +'<section class="archPractice-sec" id="archPracticeLegend" aria-labelledby="archPracticeLegendTitle">'
   +'<div class="archPractice-secHead"><div><div class="archPractice-eyebrow">证据等级图例</div><h2 id="archPracticeLegendTitle">E0–E3：分清“学过”“跑通”“仿真”与“实测”</h2></div>'
   +'<p class="archPractice-secNote">等级描述的是留下的记录类型，不是能力高低排名；同一实验可以有多层证据，分别记录。</p></div>'
   +archPracticeLegendHTML()
  +'</section>'
   +'<div class="archPractice-next" id="archPracticeOld"><h2>互动实验与随堂实验</h2><p>下面保留原有的互动实验入口与各章随堂实验。先预测，再验证；记录时写清是网页仿真、外站仿真还是实物实测。</p></div>'
 +'</div>';
}
