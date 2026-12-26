// The primer is independent of the legacy chapter and quiz indexes.
const zGroups=[
 ['看懂第一行代码和第一张图','能让电脑输出一个数，能指出电流从哪里回来。'],
 ['把电路图变成可测的接线','用表笔解释每个节点，找出断点和悬空输入。'],
 ['把电压变成程序里的判断','能手算一段 C 的输出，并用不同输入检查它。'],
 ['从按键到 STM32 控制板','能追踪一根线、一个位和一次按键，独立通过两种故障。']
];
// Each entry has a permanent slug. Numeric and reasoning checks are saved separately.
const zText=`print|第一行 C 程序是怎么跑的？|install|unit/1-6
先让电脑打印一个 1。今天的目标是知道按下运行之后发生了哪几件事。没有开发板也能完成这节课。
把程序当成一张操作单。你用键盘写下的字符叫源代码，保存在以 .c 结尾的纯文本文件里。电脑要先把它翻译成这台机器能够执行的指令，连同所需的现成函数装成一个可执行文件。前一步叫编译，合并所需代码叫链接，最后才轮到运行。
从 main 的左花括号开始往下读。int 表示整数，main 是这段程序的入口，括号表示它是可以执行的一段操作，void 写在这里表示不用交给它参数。花括号包住函数体，分号结束一条语句。开头的 stdio.h 让编译器知道标准输出函数 printf 的用法。
printf 里的双引号包住显示格式。%d 是给十进制整数留的位置，逗号后面的 1 填进去，反斜杠和 n 表示换行。return 0 把成功状态交还操作系统。屏幕只显示一行 1，不会多显示一个 0。今天的 1 只是一条消息，还没有电流流过灯。
在下方保持输入为 1，点一次「下一步」，看高亮行和终端。再走到结束，比较屏幕内容与退出状态。@把输入切换为 7，从头再走一次。先用纸写出猜测，确认终端里没有百分号和字母 d。@想在自己的 Windows 电脑复现时，展开安装指南。把例程另存到同一目录，改一个数，重新编译再运行。
修改后一直看到旧数字，就按文件名、是否保存、编译是否成功、实际运行路径的顺序排查。尝试在自己的副本里删掉一个分号，观察第一条错误，修复并重新编译。
程序执行 printf("%d", 7)，接着 return 0。终端里显示的数字是多少？|7|printf 负责显示，return 交还退出状态。两个数字走的是不同通道。
改了数字，编译报告错误，旧程序还能运行，先做什么？|先修第一条错误，确认重新生成程序|重复双击旧文件|把退出状态改成新数字|原来的可执行文件可能还在。源代码变了，不代表生成的文件也变了。

variable|变量为什么能记住上一次读数？|c|unit/1-6
一块温度计每次都显示最新读数。如果还要算出温度升了多少，程序必须把上次的数保留下来。
先在纸上画两个格子，标上 now 和 old。int now = 20 为一个整数取名并给出初值。读变量时拿到当前值，赋值时先算等号右边，再把结果写进左边的格子。C 的单个等号表示写入。
写 old = now 时，复制的是那一刻的整数。后来改动 now，old 不会跟着变。也因此 now = now + 2 在程序里完全说得通，右边先读到 20，左边最后写入 22。等式思维会让人误以为这句矛盾。
把第一次温度 20 ℃ 保存到 old，第二次升高 3 ℃。两格现在是 20 和 23。再做 now − old 得到 3 ℃。如果先更新再保存，两个格子就都是 23，日志会谎称没有变化。
把输入设为 3，在保存那一行停下，画出两个格子。@点下一步，确认到底是哪一格变了。退一步，检查当时的值。@换一个增量，先写下完整的变量表再核对。用同样的办法解释两次车轮计数的差。
未赋值的普通局部整数不能当作初始值为零来使用。读数缺失时还要单独保存「是否读到」这个状态，否则真实的零度和没有数据会混在一起。
old 先保存 20，now 随后增加 6。此时 old 的值是多少？|20|保存的是当时的值，后续只写了 now。
明明升温，差值却总是 0。哪段顺序最可疑？|用新读数覆盖 old 后才计算差|先保存旧值再采样|打印结果时换行|计算变化量时必须同时拿到两个不同时刻的数。

units|3V3、1k 和 500 ms 怎么读？|res|unit/2-5
初次看图，数字旁的小字母经常比数字更重要。先学会用同一把尺子比较数值，再根据大小判断接线是否合理。
V 是伏特，用来表示两点之间的电压。A 是安培，表示电流。Ω 是欧姆，表示电阻。s 是秒。数字前后还有表示倍率的符号，k 是一千倍，m 是千分之一，µ 是百万分之一。注意大写 M 表示一百万倍。
图纸受空间限制，3V3 常作 3.3 V 电源网名，4k7 表示 4.7 kΩ。读成完整数字后再算。1000 mV 才是 1 V，所以从 V 换到 mV 要乘 1000，反过来除以 1000。程序里的整数不会自动带单位，建议把单位写到变量名里。
电压表给出 1.65 V，程序打印 1650 mV。把两者都写成 mV，差值就是 0。另一张记录写着每 500 ms 翻转一次灯，亮和灭各要一次翻转，所以完整周期是 1000 ms，也就是 1 秒。
在面板切换读数，写下 V、mV 两种记法。@把图上的 10 kΩ 和 470 Ω 都化成 Ω，圈出更大的一只。@拷贝一行日志，把模糊的 time、voltage 换成 time_ms 和 voltage_mV，标出哪里需要换算。
把 mA 直接当 A 代入，会产生一千倍误差。每次验算先写单位，再对数量级做常识检查。3.3 V 供电的被动分压节点出现 1650 V，应先查单位。
图纸把电阻写成 2k2，换成 Ω 应填多少？|2200|2k2 表示 2.2 kΩ。乘一千得到 2200 Ω。
电压表为 3.3 V，日志为 3300 mV，说明什么？|单位不同，两个值一致|电压大了一千倍|需要先换一个传感器|把数据归一到相同单位后，才可以比较误差。

path|只有一根正极线，为什么灯不亮？|res|electronics/supply
先在纸上画电源的两个端点。用笔从正端出发，穿过负载，能否沿导线回到负端？这是检查直流电路的第一件事。
电源维持两端的电势差。选负端为参考点并标成 GND，约定它是 0 V，就可以说另一端是 3.3 V。地在这里是电路的共同参考，不要求接到建筑物的大地。电压是两点之间的差，电流描述电荷持续通过一段路径的快慢。
先用电阻代替灯。开关断开时，供电端仍有电压，完整回路却被切断，稳态电流为零。闭合开关后，传统电流方向沿外部电路从正端经电阻流向负端。连续一条没有分支的路径上，各处稳态电流相同。
将开关放在电阻与地之间。开关断开时，电阻没有电流，电阻两端电压差为 0，开关上端仍可接近 3.3 V。闭合后开关上端变成 0 V。电源没有变，变化的是回路。
在下图先沿线找到回到 GND 的路径，预测开关上端电压。@按「闭合」，看电流和节点同时改变，再断开一次。@画出一张少了回线的图，用笔指出两个本应连在一起的端点。
短接电源正负极会绕过负载，电流可能很大。只在网页中观察异常。实物练习限隔离低压直流，断电改线，不碰市电，不把开发板供电脚直接接地。
理想开关断开后，单回路的稳态电流是多少 mA？|0|回路中断，尽管电源仍有电压，也没有持续电流。
开关断开，电压表在开关两端量到 3.3 V，哪种解释合理？|断点两侧可以有电压差|一定有大电流流过开关|电源已失效|这正是断点定位有用的原因。理想断开处电流为零，但可能承担全部电源电压。

ohm|如何给一条支路算电流？|res|unit/3-1
有了完整回路，下一个问题是电流会不会太大。先从一只普通电阻入手，建立电压、电阻和电流的数量关系。
对近似线性的电阻，电压 U 等于电流 I 乘电阻 R。已知两端电压和阻值时，I = U ÷ R。固定电压，把电阻加倍，电流就减半。注意公式中的电压取自这只电阻的两端。
把 3.3 V 加在 1000 Ω 上。先除得 0.0033 A，再乘一千得到 3.3 mA。还有个不易出错的算法，用伏特除以千欧，数字直接对应毫安。电阻会发热，消耗功率 P = U × I。伏特乘毫安得到毫瓦。
同一只电阻的功率约 3.3 × 3.3 = 10.89 mW。换成 2 kΩ 后电流变成 1.65 mA，功率约 5.45 mW。真实设计还要看电阻额定功率、温度、容差和电源能力。
先选 1 kΩ，按纸上推导核对电流和功率。@改成 2 kΩ，只看同一支路，写出哪个数减半。@再换成 3.3 kΩ，先猜会得到一个怎样的整数，再看表。
欧姆定律应用到电阻这段。LED 正向压降随工作点变化，不能把它当一只固定电阻。下节先用近似压降把两段分开算。
3.3 V 只接 3.3 kΩ 负载，电流多少 mA？|1|3.3 V 除以 3.3 kΩ 得 1 mA。
同电压下把电阻值增大一倍，功率如何变化？|减半|翻倍|保持不变|电压固定，电流减半，所以 U × I 也减半。

led|第一盏红灯为什么要串电阻？|res|stm32/blink
现在才把灯放进回路。先算清哪一段分到多少电压，再决定串多大的电阻。算出来还能用表验证。
LED 是发光二极管。A 代表阳极，K 代表阴极。普通红灯在正向工作时会有压降，记作 Vf。这里固定取 1.9 V 做估算，真实值请在器件手册的正向电压曲线或相应测试电流下查。封装长短脚只能辅助判断，剪过脚后要重新核对。
沿着 3.3 V、R1、D1、GND 的顺序读图。假设灯已正向导通，留给电阻的电压约 3.3 − 1.9 = 1.4 V。希望电流约 1.4 mA，所需电阻就是 1.4 V ÷ 1.4 mA = 1 kΩ。使用 GPIO 前还要确认单脚及整组输出能力。
把 1 kΩ 换成 2 kΩ，近似电流变为 0.7 mA。电流减小不等于肉眼亮度恰好减半。观察灯只提供定性证据，测电阻两端的压差能进一步估算实际电流。
选 1 kΩ，观察灯前电压和电阻压降。@换到 2 kΩ，记录两次电流。只在模拟图上反转二极管，对比读数。@画出元件位置互换但仍然串联的另一种接法，说明限流为什么还有效。
灯灭时别先拆电阻。确认供电、共地、极性、两端是否插在同一个节点。真实器件还有限制反向电压的要求，实物不要故意反接。
红灯按 1.9 V 估算，3.3 V 供电、2 kΩ 串联，电流约多少 mA？|0.7|先减掉正向压降，1.4 V 再除以 2 kΩ。
电阻两端都量到 3.3 V，灯不亮。最值得先检查什么？|断电查灯方向与回线|直接去掉串联电阻|把电源调高碰碰运气|电阻压差接近 0，说明这条支路几乎没有电流。先确认有没有完整的正向通路。

meter|两支表笔放哪儿才量得对？|meter|electronics/scope
你知道电阻应该分到 1.4 V。面对真实电路，怎样读出这个数？先把测量对象说成两个明确的节点。
表显示红笔所接电势减去黑笔所接电势。测直流电压，黑线进 COM，红线进标有 V 的插孔，选直流 V 档。手动量程先选高于预期的合适档位。测电压要跨接在元件两端，原回路保持完整。
先把黑笔固定在板地。红笔从电源端沿线路移动，每到一个焊点都记录对地电压。再把两次测量相减，或把黑笔移到电阻下端直接测压降。换表笔方向只会改变符号，电流方向不会因此改变。
电源侧 P 为 3.3 V，红灯阳极 A 约 1.9 V。红 P 黑 A 得 +1.4 V，红 A 黑 P 得 −1.4 V。通过 1 kΩ 的支路电流约 1.4 mA。这样无需拆开回路接电流表。
先在虚拟表上选黑笔 G，再让红笔依次落在 P 和 A，写下两次读数。@测一次 P 到 A，再反过来测 A 到 P，比较幅值与符号。@实物先在断电且电容已放电的条件下核线。需要测通断时切换通断挡，先短接两表笔确认响应，再分开确认开路。
不能用电流档跨接电源，不能对带电电路测阻或通断。测完通断再供电前，确认插孔、功能档位和引线没有留在错误位置。蜂鸣阈值因仪表而异。
红笔接 1.9 V，黑笔接 3.3 V，表显示多少 V？|-1.4|红笔电势减黑笔电势，负号提醒测量方向反了。
想知道 1 kΩ 电阻中的电流，又不愿拆线，应怎么做？|用直流电压档跨电阻测压差再除以阻值|把电流表并在两端|给带电的电阻测通断|电压测量对该支路影响较小。电流档的内部低阻会改变电路，还可能造成短路。

network|两只电阻怎样才算串联或并联？|res|unit/3-3
元件在图上画成一排，不一定是串联。判断连接关系的可靠方法是给每一段相通的导线取名。
节点是由理想导线直接相连的一组端点。同一节点在直流简化图里具有相同的电势。两只电阻中间只连彼此，没有别的分流路径，电流就必须依次通过它们，这叫串联。若它们各自的两端都接在相同的两个节点上，就是并联。
串联电阻直接相加，原因是流过同一电流时，两段压降要加起来。并联时各支路电压一样，电源要同时提供各支路电流。相同的两只电阻并联后等效阻值减半。阻值不同时可用 R1 × R2 ÷ (R1 + R2)。
两只 1 kΩ 接在 3.3 V 上。串联总阻值 2 kΩ，总电流 1.65 mA。并联时每条支路都是 3.3 mA，总共 6.6 mA。只改连接方法，电源负担变成原来的四倍。
选串联，沿路用手指走一遍，数中间节点分出几条支路。@切到并联，分别算支路和总电流。@在纸上挪动第二只电阻的位置，保留两端网名，检查是否仍属同一种拓扑。
把两只 LED 并联后共用一个限流电阻，可能因为正向特性不同导致电流分配不均。初学练习给每条 LED 支路各配一个电阻。
两个 1 kΩ 并联，等效电阻多少 Ω？|500|同电压下电流加倍，因此等效阻值减半。
两只电阻有一端接同一个点，能断定并联吗？|还要核对另一端也是相同节点|可以，接触一次就算|只要阻值相同就能|两端的连接关系都一致，才能保证两端电压相同。

holes|面包板的孔，哪些在内部相通？|board|electronics/blink
先弄懂面包板背面的金属夹，再插第一根跳线。面包板的价值是不用焊锡也能临时连接元件。
本例把一排五孔 A 至 E 接成一组，F 至 J 接成另一组，中间隔着沟槽。数字从 1 到 4 表示不同排。A1 和 E1 内部相通，A1 和 A2 没有直连，E1 与 F1 之间也没有跨槽导体。实际板子方向可能不同。
电阻要连接两个不同节点。如果把两条腿塞进 A1 和 E1，里面的金属夹已经绕过了电阻。颜色相同的长电源轨也可能在中途断开，换板先断电用通断档建立自己的孔位图。
试搭一条红灯支路。电源正端跳线插 A1，电阻从 B1 跨到 B2，灯的 A 插 C2，K 插 C3，地线插 A3。看不到一根横线，电流仍能通过每排内部的金属夹从左边的孔走到右边。
先点 A1，找出整组相通的孔，再点 F1 比较。@按「搭建灯路」，追踪三个不同节点，再试「电阻同排」找出被旁路的器件。危险接法只在图上演示，网页会禁止供电。@在纸上换三排位置，保留元件端点的分组。实物断电核对每一对应该相通和不应该相通的孔。
电阻两端通过金属夹直接连通时，绝对不要上电。接触不牢也可能让电路时好时坏，断电后轻拉检查，别把大脚器件硬塞进孔。
在本图中，从 B2 出发，同一金属夹上还有几个其他孔？|4|一组共五个孔，去掉 B2 自己还剩四个。
A1 与 F1 的数字相同，为什么不会导通？|沟槽两边是不同金属夹|F 一侧必须先通电|导线只有一个方向|沿孔的金属连接判断。该图同一数字有左右两组节点。

nets|从面包板画到嘉立创 EDA|eda|stm32/schematic
交给同学一张面包板照片，他很难检查每个孔。把连接关系抽出来画成原理图，换一个人、换一块板也能照着复现。
元件符号表达电气功能，位号区分同类元件，数值说明选的规格。R1 是第一只电阻，1 kΩ 才是阻值。D1 是二极管的位号。网名标记哪些端点属于同一个节点。封装另管实物的机械尺寸和焊盘编号。
先把上节的三排孔写成端点表。第一排是电源正端和 R1.1，第二排是 R1.2 和 D1.A，第三排是 D1.K 和 GND。用图纸上的 J1 两针连接器表示电源入口。这里的两针练习板与后面四针扩展板是两个设计，编号不可混用。
将三张网命名为 VCC_3V3、LED_A、GND。把 R1 平移到纸张另一侧，只要每张网的端点仍然完全相同，电气意义就不变。图中两根线擦肩而过也可能毫无连接，最终要核对高亮的整张网。
从资料区打开嘉立创 EDA 专业版。新建本地练习工程，打开原理图，放一个两针连接器、一只电阻和一个普通 LED，改好位号与阻值。@选择导线工具，从引脚端点起笔，逐条连接。按本页高亮图核对三张网，选中网检查连接的端点。@运行电气规则检查，保存一份副本。只在副本断开 D1.K，重新核对，恢复后再检查。暂时不转 PCB、不下单。
只把文字贴在线旁边不会自动创建网络。网标必须落在线上。检查通过也不能担保灯脚方向、封装和实物相符，务必对照数据手册。
本例 J1、R1、D1 各有两个端点，按上述串联图共有几个独立节点？|3|六个端点两两相接，形成三张网。用重复的地符号不会增加新节点。
高亮 LED_A 时看不到 D1.A，先检查哪一项？|导线是否真正吸附引脚端点|图纸背景颜色|器件旋转角度是否够整齐|检查端点和网标。外观整齐不保证网表正确。

divider|为什么接上测量设备，分压就变了？|divider|stm32/adc
电阻能把电压分成两段。给传感器做输入电路时，还要问一句，后面接的东西会不会分走电流？
上臂 R1 接电源，下臂 R2 接地，中点记作 M。先假定从 M 不取电流。电流是 Vin ÷ (R1 + R2)，下臂两端电压就是这个电流乘 R2。因此 M 对地的电压是 Vin × R2 ÷ (R1 + R2)。
如果在 M 和地之间接一个用电支路，它和 R2 占用同两个节点，于是要先算并联等效值。新的下臂阻值更小，中点就会降低。高输入阻抗仪表的好处，是让这个变化足够小。
两只 10 kΩ 接在 3.3 V 上，空载中点 1.65 V。再并一个 10 kΩ，整个下臂变成 5 kΩ，输出只有 3.3 × 5 ÷ 15 = 1.1 V。这里的 10 kΩ 是特意选择的模拟负载，并非普通数字表的默认内阻。
先看空载状态，算上臂分到的电压。@接入 10 kΩ 负载，重算下臂并观察中点。@去掉负载，单独把上臂换成 20 kΩ。比较两个同为 1.1 V 的结果，列出哪一步测量能区分原因。
不能把分压器当作稳定的电源给模块供电。接 ADC 前还要看输入范围、源阻抗和采样时间。真实 ADC 的采样电容也不能简单等同于固定的 10 kΩ。
3.3 V 电源，上臂 10 kΩ，下臂 20 kΩ，空载中点为多少 V？|2.2|下臂占总阻值三分之二，所以中点对地是 2.2 V。
原本空载正确，接模块后电压下降，先做什么对照？|断电移除模块再测空载|直接在代码里加补偿|增大供电超过模块规格|先排除负载影响。相同的偏差可能由错误阻值或并联支路产生。

switch|按下按键，为什么程序反而读到 0？|pull|stm32/irq
一个常开按钮松开时两脚断开，按下时两脚相通。芯片看到的是引脚电压，必须由电路把两种机械状态变成两个可区分的电平。
把一个输入点 KEY_N 通过 10 kΩ 接到 3.3 V，再通过常开开关接地。电阻负责在无人按键时把节点牵向高电平，叫上拉电阻。输入本身取电流很小。松开时节点接近 3.3 V，按下时开关把它拉到接近 0 V。
按下后，电阻上端仍有 3.3 V，下端已接地。通过电阻的电流约 0.33 mA。若把电阻换成一根直连电源的线，按下就会短接电源。若干脆移除上拉且没有别的偏置，松开时节点悬空，电平无法保证。
为避免把按下和高电平混淆，先列两行真值表。松开时 raw 为 1，pressed 为 0。按下时 raw 为 0，pressed 为 1。后缀 _N 常用来提示低有效，具体含义仍以设计说明为准。
在图上按下与松开，比较节点电压和支路电流。@只在模型中移除上拉，先按下再松开，看哪一个状态变得不确定。@画一张开关接电源、电阻接地的下拉图，自己写出新真值表。接入开发板前确认这个脚配置为输入。
不确定电平不能武断写成 0。真实输入还受逻辑门限、干扰和接线影响。四脚轻触开关常有内部直通的脚对，应在断电状态先辨别脚对。
3.3 V 经 10 kΩ 上拉，按钮按下后通过电阻的电流是多少 mA？|0.33|用 3.3 V 除以 10 kΩ。松开时理想输入几乎不取电流。
松开时读数忽高忽低，按下却稳定为 0，优先检查什么？|上拉电阻与电源是否接通|把按键状态固定为 1|提高主频|按下有明确接地路径，松开没有确定的高电平，常见原因就是上拉缺失。

divide|程序怎么算出了 0 V？|c|unit/3-5
分压器接好了，表笔读出 1.65 V。程序要用整数表示这段电压，为什么有时会直接算出零？
整数适合表示计数和毫伏。两个整数做除法，C 的商向零截断，3 ÷ 2 在这种运算中得到 1。给结果换个更大的盒子，已经丢掉的小数也不会回来。表达式里的括号决定先完成哪部分。
以 3300 mV 电源和两只相同的电阻为例。先算比例 1 / 2，整数商是 0，乘回 3300 仍是 0。先算 3300 × 1，再除以 2 就得到 1650。这也解释了为什么嵌入式程序经常采用毫伏等较小单位。
假设输入是 3251 mV，一半应该是 1625.5 mV。整数除法只能留下 1625 mV。对非负数除以 2 想四舍五入，可以先加 1 再除，但加法和乘法的中间值仍要放得下。
从 3300 开始单步执行，找出比例第一次变成 0 的那一行。@切换成奇数输入，在纸上算出截掉的小数。@下载示例后改为 (supply + 1) / 2，重新编译，比较奇数和偶数输入。
先乘后除也有上限。真实项目用 3300 × 4095 时，结果已超过 16 位无符号整数的范围。先选择足够宽的运算类型，再讨论精度，并拒绝除数为零的输入。
在整数计算中，3301 / 2 得到多少？|1650|整数部分保留，余下 1 mV 对应的半毫伏没有进入商。
先计算 1 / 2 再乘 3300，为什么显示 0？|除法在乘法之前已经截断|电源一定没接好|整数无法表示 1650|仅看最终打印值可能误判成硬件故障，逐行查看中间量才能区分。

branch|用 if 把低电平翻译成按下|c|electronics/key
输入是一个数字，任务要求却是「按住点亮，松开熄灭」。写代码前先让电路和程序共用一张真值表。
raw 是从引脚取到的原始值。表达式 raw == 0 在相等时得到 1，否则得到 0。if 会检查括号里的值，非零执行第一组花括号里的语句，零执行 else 后的分支。一次判断只走一条路。
先写 int pressed = (raw == 0)。从这一行往后，只看 pressed 就能知道人有没有按键，暂时不必想电阻接在哪侧。若以后改成高有效按键，先改这一处映射。下面的灯假定输出 1 时亮。
松开时读到 1，比较不成立，pressed 是 0，走 else 分支，led 变成 0。按下时读到 0，比较成立，走点亮分支。把这四列写成 raw、pressed、led、预期现象，可以快速指出问题发生在哪一列。
选按下，从比较处单步到输出，记录被跳过的一行。@换松开，确认上次执行的点亮语句这次没有执行。@在下载副本把条件改成 raw == 1，再分别运行两组输入，解释为什么效果完全反了。
写成 raw = 0 会改写变量，整个赋值表达式的值又恰好为零。打开编译警告，看到条件中有赋值要特别检查。另一个常见错误是只写点亮分支，松手后忘了主动关灯。
低有效按键松开时 raw 为 1，表达式 raw == 0 的结果是多少？|0|比较为假，得到 0。先判断物理状态，再写布尔变量。
按住能亮，松手后也不灭，读到的 raw 已恢复 1。该看哪里？|松手分支有无明确写入关灯状态|把上拉电阻短接|只处理按下中断|原始输入已经变化，接下来检查条件分支和输出更新是否完整。

repeat|for 和时间轴，翻转六次闪几次？|c|stm32/blink
不想重复抄六遍点灯和关灯代码，可以把重复动作和结束条件分别写清楚。先用电脑打印状态，再让芯片改变引脚。
for 括号中有三件事。先做一次初始化 i = 0，每轮开始检查 i < n，每轮结束把 i 加一。只有检查为真才进入循环体。把循环体想成一小段要反复执行的操作单，花括号指明重复范围。
led = 1 - led 会在 0 和 1 之间切换。初始为 0，第一轮得到 1，第二轮回到 0。每轮让模拟时钟前进 500 ms，连续两次翻转构成一个完整周期。这里改变的是时间变量，电脑执行过程没有真的等待半秒。
n 取 4 时，i 依次为 0、1、2、3。输出是 1、0、1、0。每个状态保持 500 ms，覆盖 2000 ms，两段亮和两段灭。若改成 i <= n，i 为 4 时还会多执行一次。
先选 4 轮，每次停在打印位置，抄下 i 和 led。@选择 3 轮，对照最后一次写出的状态，判断会停在亮还是灭。@把下载代码中的 500 改成 200，推算真实定时驱动时的完整周期。稍后再到芯片上验证。
循环次数与实际时间不是同一件事。日志时间列可以模拟时间，靠空循环凑延时却会随主频和优化变化。真实单片机还要考虑其他任务是否会被等待拖住。
每隔 250 ms 翻转一次，完整周期多少 ms？|500|一次亮加一次灭，两个间隔才回到同一相位。
循环从 i = 0 开始，每轮加一，想刚好执行 4 次，用哪个条件？|i < 4|i <= 4|i == 4|边界最后一次通过的是 3。把起点和终点同时写在纸上，再数通过几次。

samples|把四次按键读数存成数组|c|unit/1-2
看最后一次读数只能知道现在，想知道刚才有没有抖动，就要让程序记住一段历史。最简单的做法是把一排同类型格子放在一起。
int raw[4] 声明四个整数格子。名字后面用方括号取其中一个。编号从 0 开始，所以第一项是 raw[0]，最后一项是 raw[3]。访问 raw[4] 已经越过这排格子，程序的行为不再有保证。
先把计数器 count 清零。每次读到 raw[i] 等于 0，就给计数器加一。一个循环负责移动编号，一个条件负责挑出低电平。从第 0 项走到第 3 项时，不需要手写四份判断。
记录为 1、0、0、1。逐项处理后的 count 是 0、1、2、2。这能证明有两个样本处于低电平，不能直接断言按了两次。一直按住也会产生连续的 0。
逐步走到第三个样本，核对当前编号与累计值。@选择另一组记录，找出低电平样本更多的那组。@手画一组同样两个低电平、却被高电平隔开的记录，说明只存计数会丢失哪种信息。
不要为了看看会发生什么而在板上故意越界写内存。用纸检查循环上界和长度。后面读 DMA 缓冲时，每个索引还要配上通道顺序。
一组记录为 1、0、0、0，最后一项的下标是多少？|3|四项记录用 0 至 3 编号，元素的值与下标没有必然关系。
连续采到三个 0，足以证明按了三次吗？|不足，还要看前后跳变与稳定时间|足够，每个 0 就是一次|只有偶数个 0 才算按下|电平是状态，按下是从一种状态切换到另一种状态的事件。

function|把一个判断写成能重复测试的函数|c|unit/1-6
按键、限位开关、门磁都可能低有效。每处都手抄判断，改了规则就容易漏。让一段程序专门回答一个问题会更容易测试。
int pressed(int raw) 先写返回值类型，再写函数名，括号中声明它接受一个整数。调用 pressed(0) 时，函数内部的 raw 取得 0。运行到 return，就把表达式的结果交回调用位置。main 中的输入和函数里的形参是不同的局部对象。
先给函数定一个小约定。输入只能是已经确认有效的 0 或 1。输入 0 返回 1，输入 1 返回 0。函数内部只做翻译，不直接读板子，也不直接让灯发亮。于是没有硬件也能用两行测试把合法输入走遍。
int led = pressed(raw) 可以拆开理解。先得到调用者的 raw，再进入函数，带着返回值回到等号右边，最后写入 led。调用不是跳过去不回来，下一条语句仍在原来的位置。
分别用 0 和 1 运行。观察高亮怎样从 main 进入函数，再返回调用处。@把两个输入和两个期望结果写成测试表。@思考输入为 −1 表示传感器错误时，为什么要先判断有效性，再交给这个函数。
返回值不会自动改变调用者的灯。如果只执行 pressed(raw) 却把结果扔掉，原来的 led 不会变。输入错误也不能被悄悄当成「松开」。
函数返回 raw == 0。调用 pressed(0) 得到几？|1|0 和 0 相等，比较结果为真。
换成高有效按键，怎样最小范围验证改动？|改函数内映射，再跑 0、1 两个用例|把所有变量名改一遍|只测试按下|两条输入都要验证，才能发现常亮或常灭。

bits|8 个开关放进一个数，怎么只动其中一个？|op|unit/4-1
同一个端口里有多根引脚。假如只想打开 PB0，就不希望同时把其他脚关掉。先在一个没有硬件副作用的整数上练习。
二进制每一位只有 0 或 1。最右边从位 0 编号，向左每一位的权重翻倍。低四位 0100 表示 4，0101 表示 5。这里的四位写法用于展示，C 源码里用普通整数与移位表达式。
1u << k 把一个无符号的 1 向左移动 k 位，得到只选中那一位的掩码。按位或 | 能把对应位设为 1，按位与 & 可检查某一位是否已设。用 & 配合取反的掩码 ~mask 可以只清目标位。
初始值 4，低四位为 0100。选位 0，掩码 0001。4 | 1 得 5，其他位没有动。再用 5 & 1 得 1。若检查的是位 2，结果会是 4，所以通常判断是否非零。
先选位 0，走到置位，比较前后每一位。@选择已经为 1 的位 2，预测重复置位是否会翻转。@选择位 3，把十进制结果先写出来，再走到清除语句。
按位或 | 与逻辑或 || 含义不同。移位数必须在类型位宽以内。真实外设可能有只写、写一清除等特殊语义，不能把普通整数的读改写无条件搬到寄存器上。
初始值 4，只把位 3 设为 1，结果用十进制写是多少？|12|位 3 对应 8，原先的 4 保留，组合得到 12。
希望把某一位打开，重复执行也保持打开，应使用什么？|与掩码按位或|每次直接加上掩码|每次翻转选中位|按位或对已经为 1 的位仍写 1。加法可能产生进位影响邻位。

address|指针究竟把数据交给了谁？|c|unit/1-2
如果函数既要报告操作成败，又要把新读数写到调用者的变量里，可以把目标格子的位置告诉它。这个位置就是地址。
int value = 7 创建一个格子，&value 取得它的地址。int *p 表明 p 可以保存一个 int 对象的地址。声明后的表达式 *p 表示沿着这个地址找到对应的格子。地址和格子里的 7 是两件事。
先执行 int copy = value，得到独立副本。再让 p 指向 value，执行 *p = 9。原来的 value 变成了 9，而 copy 仍为 7。函数参数即使按值复制了地址，两个指针也可能指向同一格子。
在输出程序中，printf 只打印格子里的整数。图中 p → value 是便于理解的符号。真实地址由运行环境决定，不需要背一个十六进制数字。以后 HAL 函数里的 &hadc1 就可以先读成「把这份配置与状态所在的位置交给函数」。
在纸上画 value 和 copy 两个格子，再画一根从 p 指向 value 的箭头。@在写入前停下，先标出预计变化的格子，再走一步。@换一个待写值，确认副本仍不变。回看函数课，解释只传 value 与传 &value 的区别。
只有指向仍然有效、类型匹配且可写的对象时，才能这样写。不要解引用空指针，不要拿函数结束后已经失效的局部变量地址继续用。一个指针也不会自动告诉你数组有多长。
value 和 copy 起初都为 7。p 指向 value，写入 *p = 12 后 copy 等于几？|7|copy 在写入前已经取得独立副本。
数组交给函数后，为什么还应传可访问长度？|只知道首元素地址，无法推出可访问边界|每个数组都只有一个元素|指针一定会丢掉首元素|把首地址、有效长度和谁负责保管内存一起讲清，才能检查访问是否合规。

rc|电容为什么让电压慢慢变化？|rc|unit/3-6
在按钮线上并一只电容，松手后输入可能不会立刻回到高电平。想看懂这段过渡，先从一个理想电阻和一个电容开始。
电容在两端电压变化时储存或释放电荷，容量单位是法拉 F。1 µF 是一百万分之一法拉。这里把电阻从电源接到节点，电容从该节点接地。初始电容电压是 0，随后接通理想 3.3 V 电源。
开始时电阻两端几乎有全部 3.3 V，充电电流较大。随着电容电压升高，电阻分到的电压越来越少，充电就逐渐变慢。R × C 叫时间常数，记作 τ，它决定变化有多快。
10 kΩ 乘 1 µF 等于 0.01 秒，即 10 ms。经过一个 τ，理想电容达到最终变化量的约 63.2%，约 2.09 V。经过五个 τ 已经很接近 3.3 V。用 kΩ 乘 µF，数字直接对应 ms。
在图上标出 10 ms 处的电压。@把电阻加倍，保持观察时间 10 ms 不变，看看电压变高还是变低。@再把时间改成 20 ms，检查是否回到约 2.09 V。用纸圈出两条曲线的共同规律。
不能把一个 τ 当成充满，也不能用半电源电压代替所有芯片的输入门限。按钮接入还要分析放电回路、输入边沿和响应时间。本节只做理想仿真。
20 kΩ 与 1 µF 的时间常数是多少 ms？|20|20 000 乘 0.000001 等于 0.02 秒。
相同电源和初始值，R 加倍、C 不变，最终电压和速度如何变化？|最终相同，充电更慢|最终电压翻倍|最终相同，充电更快|理想空载下最终值由电源决定，R 改变接近最终值所需的时间。

bounce|一次按键为什么会数出三次？|debounce|stm32/irq
机械触点刚碰到时可能反复分离又接触。想让一次按下只产生一次事件，就要决定什么样的输入变化才值得相信。
观察低有效输入 1、0、1、0、0、0、1。直接数从 1 到 0 的变化会数出两次。为练习起见，规定连续三个样本都为低才确认按下，确认后只报告一次。这里处理一段短记录，假设开始前已松开。
维护一个连续低电平计数 run。读到 0 就加一，读到 1 就清零。当且仅当 run 刚好等于 3 才发事件。若写成大于等于 3，持续按住的每一拍都会重复发事件。实际长期运行还要防止计数溢出。
假设每隔 5 ms 采样，从 0 ms 开始。上面这串里 15、20、25 ms 的三个低样本首次满足条件，在 25 ms 发事件。三个样本首尾只隔两个采样间隔，物理按下时刻还可能落在两次采样之间。
先用阈值 1，记录输出事件数。@把阈值改成 3，逐拍查看 run 怎样归零、重新增长。@画一组含短暂松开毛刺的长按数据，找出这个简单算法会误报第二次的反例。
本算法只过滤短的按下毛刺。完整按键状态机在确认按下后应等待稳定松开再允许下一次，还要验证最短有效按压时长。直接让中断等待几十毫秒会拖住其他任务。
样本为 1、0、0、0、0、1，阈值是三个连续低，仅达到阈值那拍报告，一共几次？|1|计数依次为 0、1、2、3、4、0，等于 3 的时刻只有一个。
要避免长按时一次短暂高电平造成第二次触发，下一步怎么改？|松开也要求连续稳定，再重新允许按下|每个低样本都算一次|对采样频率不做记录|只有确认新的松开，下一次按下才属于另一次操作。

pin|从芯片圆点找到板上的 PB0|st|stm32/read
你找到了程序里的 PB0，却看见芯片边上只有很多金属脚，排针也没写 18。先把软件名、封装脚号和连接器脚号分清。
本节固定使用 STM32F103C8T6，LQFP48 封装。打开 ST 数据手册，搜索 LQFP48，确认是俯视图。定位 1 脚标记，沿图逆时针数，每边 12 个脚。换封装要重新查，不能把这个脚号抄去别的板。
PB0 指 GPIO 的 B 端口位 0。在这个封装里它对应物理 18 脚，紧挨着的 PB1 是 19 脚。板子把某些芯片脚通过铜线引到排针。连接器自己的编号由画板的人定义，要在对应板次的原理图里找。
本手册四针灯键板约定 J1.1 接 PB0，J1.2 接 3V3，J1.3 接 PB1，J1.4 接地。于是从 D1.A 逆向追踪，经过 R1、J1.1、跳线、主板 PB0 排针，才到芯片的 18 脚。
按「PB0」在俯视图上找 18 脚。@换成 PB1，写出两根线对应的端口位号和扩展板端点。@打开完整配脚图，核对 PB0 的其他复用功能。在嘉立创 EDA 高亮四针板的 KEY_N，查它有没有误接到灯上。
开发板排针第 18 个孔不必然是 PB0。核对板卡版本和俯视方向，不要拿通电的细间距芯片脚试表笔。优先选择已确认的排针或测试点。
从四针灯键板 J1.3 沿线追到 PB1，在指定 LQFP48 上是物理几脚？|19|PB1 是 B 口位 1，在此封装为 19 脚，在练习板上却接到 J1.3。
把同一个工程迁到另一种封装，哪一步最重要？|重新核对封装引脚表与板级图纸|按旧脚号焊线|只比较开发板颜色|逻辑信号名、封装引脚和板级网络是三个层次，不能互相替代。

config|在 CubeMX 画引脚，到 CubeIDE 看变量|mx|stm32/cube
现在才让程序接触硬件。先把输入和输出的角色画清楚，再由工具生成工程。没有板也能做到构建成功，有板时再继续下载和测量。
CubeMX 用来选择芯片、配置引脚和时钟，并生成初始化代码。CubeIDE 用来编写、构建和调试程序。嘉立创 EDA 负责原理图和 PCB。三个窗口中的 PB0 描述同一个信号，含义分别是外设配置、程序访问和铜线连接。
用 MCU Selector 找 STM32F103C8T6，保留 SYS 的 Serial Wire 调试。Pinout 点击 PB0 选 GPIO_Output，初始 Low、推挽、无上下拉、低速。PB1 选 GPIO_Input。四针板外部已有 10 kΩ 上拉，配 No pull。若没有外部上拉而又需要确定空闲高，重新评估内部上拉。
项目工具链选 STM32CubeIDE，生成后导入工程。打开 main.c 找 MX_GPIO_Init 调用。在初始化之后读 PB1、写 PB0。只有打开 GPIOB 时钟并配置输出，输出锁存值才有机会变成实际电压。盯着一条写高语句不能证明引脚能驱动灯。
在下方依次选时钟、模式和锁存值，故意少开一个条件再修复。@跟随下一站安装说明建工程，检查生成的 GPIO 初始化，放进用户代码区，点击 Build，先处理第一条错误。@有板时在写入前后单步，查 IDR 输入位和 ODR 输出位，再测排针对地电压。没有板时把以上证据标成「未实测」。
重新生成可能覆盖用户代码区以外的改动。只在标注的 USER CODE 区放自己的逻辑。PB0 做普通输出的工程与 TIM3 PWM 工程分开练，避免复用配置互相覆盖。
推挽输出且回路正确，PB0 输出低时，理想对地电压多少 V？|0|低电平近似地电势，真实电压还取决于负载。
PB0 的输出锁存位是 1，灯仍不亮，哪项证据最能缩小范围？|确认输出模式并测 PB0 对地电压|只重复执行写高|只确认程序编译成功|配置输入时写入锁存位并不会提供推挽驱动。引脚正常再查外部回路。

final|结课实作，按住点亮，松开熄灭|hal|studio/lamp0
只给你一句要求「按住灯亮」，你能独立说清接线、程序和测试步骤吗？这次先把成功和失败都写下来，再打开答案。
沿用四针板。断电接 PB0 到 1 kΩ，再接红灯 A，K 回 GND。PB1 经 10 kΩ 上拉至 3V3，按键闭合接地。两块板共地，确认无短接。输入按下为 0，输出亮为 1。按住点亮是电平跟随，与每按一次就翻转不同。
先在电脑运行等价逻辑，按松开、按下、按住、松开的顺序输入 1、0、0、1。正确输出依次是 0、1、1、0。每一拍都更新灯的状态。电脑打印值只验证了逻辑，还需要用调试器和表笔验证物理映射。
若输入序列正确而 led 全为 0，先查条件和赋值。若 led 正确而 PB0 没有变化，查引脚模式和复用。若 PB0 已经达到 3.3 V 但灯灭，断电核对极性和回线。记录最早偏离预期的测点，能减少无效改动。
在下方运行四拍，分别模拟逻辑反了和灯回线断开，观察哪个变量最先不对。@有板时按上节配置，把下方 HAL 片段放在初始化之后，先构建再下载，分别记录松开与按住的 PB1、PB0 和灯状态。@关掉参考图，独立重画四针板。到故障台完成 A、B 两个案例，将预测、实测或模拟证据、修改和复测结论存为笔记。
这段代码只用于指示灯。短延时不保证消抖，也不构成电机保护。若要做按一下切换，先回到按键消抖课关于稳定按下和松开的讨论，再引入状态记忆。
输入 1、0、0、1，低有效且按住亮。四次采样里 LED 应亮几拍？|2|中间两次都是低，灯亮两拍。它们可以来自同一次按住。
哪组证据最支持问题在灯的外部回路？|PB1 与 PB0 都按预期变化，灯仍然不亮|程序打开了编辑器|PB1 一直读到高|沿链路检查。实测引脚已经正确变化，接下来检查电阻、LED 方向和回流路径。`;
const zLessons=zText.trim().split(/\n\s*\n/).map((block,i)=>{
 const [head,goal,why,how,example,tasks,trap,num,test]=block.split('\n');
 const [id,title,ref,next]=head.split('|');
 return {id,title,ref,next,goal,why,how,example,tasks:tasks.split('@'),trap,num:num.split('|'),test:test.split('|'),i,g:Math.floor(i/6)};
});
const zPrograms={
 print:[1,7,42], variable:[3,6,-2],divide:[3300,3251,3301],
 branch:[0,1],repeat:[4,3,6],samples:[0,1],function:[0,1],bits:[0,2,3],address:[9,12,0],bounce:[1,3,4],final:[0,1,2]
};
const zHal=`// main.c · USER CODE BEGIN 2
// GPIO 初始化之后。PB1 外接上拉，PB0 高电平点亮
for (;;) {
    GPIO_PinState raw = HAL_GPIO_ReadPin(GPIOB, GPIO_PIN_1);
    GPIO_PinState led = (raw == GPIO_PIN_RESET)
        ? GPIO_PIN_SET : GPIO_PIN_RESET;
    HAL_GPIO_WritePin(GPIOB, GPIO_PIN_0, led);
    HAL_Delay(10);
}`;
// Source and a deterministic per-line trace for each allowed input. No execution of submitted code.
function zTrace(id,n){
 let source=['#include <stdio.h>'],events=[],vars={},out=[],lit=null;
 const line=s=>source.push(s)-1;
 function step(i,why,change={},msg=null,light=lit){
  Object.assign(vars,change);
  if(msg!==null)out.push(String(msg));
  lit=light;
  events.push({i,why,values:{...vars},terminal:out.join('\n'),lit})
 }
 let ext;
 if(id==='function'){
  line('int pressed(int raw) {');
  ext=line('    return raw == 0;');line('}')
 }
 line('int main(void) {');
 const code=s=>line('    '+s);
 function emit(expr,msg,why='把结果送到标准输出。'){
  step(code('printf("%d\\n", '+expr+');'),why,{},msg);
 }
 switch(id){
 case 'print':
  emit(n,n,'把 '+n+' 放到 %d 的位置，再输出一个换行。');break;
 case 'variable':
  step(code('int now = 20;'),'给当前读数一个初始值。',{now:20});
  step(code('int old = now;'),'复制一份，留给后面比较。',{old:20});
  step(code('now = now + ('+n+');'),'先读右边旧的 now，再把新值写回去。',{now:20+n});emit('now - old',n);break;
 case 'divide':
  step(code('int supply = '+n+';'),'单位是 mV。',{supply:n});
  step(code('int ratio = 1 / 2;'),'整数除法让比例提前变成 0。',{ratio:0});
  emit('supply * ratio',0,'这个算法先丢掉了小数。');
  emit('supply / 2',Math.trunc(n/2),'先用完整的毫伏数参与计算，最后才除。');break;
 case 'branch':
  step(code('int raw = '+n+';'),'输入低有效。',{raw:n});
  step(code('int pressed = (raw == 0);'),'比较是否为零。',{pressed:1-n});
  step(code('int led;'),'声明变量，尚未赋值。',{led:'未写入'});
  step(code('if (pressed) {'),n?'为假，走 else。':'为真，走第一个分支。');
  {let yes=code('    led = 1;');code('} else {');let no=code('    led = 0;');code('}');
   step(n?no:yes,'只执行被选中的分支。',{led:1-n},null,!n)}
  emit('led',1-n);break;
 case 'repeat':{
  step(code('int led = 0, ms = 0;'),'灯灭，模拟时钟从 0 开始。',{ms:0,led:0},null,false);
  let head=code('for (int i = 0; i < '+n+'; i++) {'),toggle=code('    led = 1 - led;'),
   show=code('    printf("%d %d\\n", ms, led);'),wait=code('    ms += 500;');code('}');
  for(let i=0;i<n;i++){
   step(head,'检查 '+i+' < '+n+'，可以继续。',{i});
   step(toggle,'将灯翻转一次。',{led:1-i%2},null,i%2===0);
   step(show,'打印模拟时间和灯状态。',{},i*500+' '+(1-i%2));
   step(wait,'时间变量增加 500。实际没有等待。',{ms:(i+1)*500})
  }
  step(head,'条件不再满足，退出循环。',{i:n});break
 }
 case 'samples':case 'bounce':case 'final':{
  const key=id==='final',arr=key?[1,0,0,1]:id==='bounce'?[1,0,1,0,0,0,1]:n?[0,0,0,1]:[1,0,0,1];
  step(code('int raw[] = {'+arr.join(', ')+'};'),'从左往右记录，编号从 0 开始。',{raw:arr.join(' ')});
  if(!key)step(code(id==='bounce'?'int run = 0, count = 0;':'int count = 0;'),'计数器归零。',id==='bounce'?{run:0,count:0}:{count:0});
  let top=code('for (int i = 0; i < '+arr.length+'; i++) {'),k,j;
  if(key){k=code('    int led = (raw[i] == '+(n===1?1:0)+');');j=code('    printf("%d\\n", led);')}
  else if(id==='bounce'){k=code('    run = raw[i] == 0 ? run + 1 : 0;');j=code('    if (run == '+n+') count++;')}
  else k=code('    if (raw[i] == 0) count++;');
  code('}');
  let count=0,run=0;
  arr.forEach((x,i)=>{
   step(top,'下标 '+i+'，这次读到 '+x+'。',{i,'raw[i]':x});
   if(key){
    let led=Number(x===(n===1?1:0));
    step(k,'判断本次输出命令。',{led},null,!!led&&n!==2);
    step(j,n===2?'PB0 有输出命令，外部回路断开，灯仍然熄灭。':'打印输出位，比较灯的状态。',{},led)
   }else if(id==='bounce'){
    run=x?0:run+1;step(k,x?'遇到高电平，连续计数清零。':'低电平连续次数加一。',{run});
    if(run===n)count++;step(j,run===n?'刚好达到阈值，报告一次。':'未到触发时刻。',{count})
   }else{if(!x)count++;step(k,x?'高电平，不累计。':'低电平，计数加一。',{count})}
  });
  step(top,'到达数组末端，退出，不再读取。',{i:arr.length,'raw[i]':'停止读取'});
  if(!key)emit('count',count);break
 }
 case 'function':{
  step(code('int raw = '+n+';'),'这是调用者的输入。',{raw:n});
  let call=code('int led = pressed(raw);');
  step(call,'先计算右边。把参数交给 pressed。');
  step(ext,'形参取值为 '+n+'，将比较结果交回去。',{'返回值':1-n});
  step(call,'回到调用处，把结果写入 led。',{led:1-n},null,!n);emit('led',1-n);break
 }
 case 'bits':{
  const v=4|(1<<n),bin=x=>x+' · '+x.toString(2).padStart(4,'0');
  step(code('unsigned int port = 4u;'),'右侧为低四位的二进制。',{port:bin(4)});
  step(code('unsigned int mask = 1u << '+n+';'),'将 1 移到要选择的位置。',{mask:bin(1<<n)});
  step(code('port = port | mask;'),'保留原来的位，把目标位置一。',{port:bin(v)});
  step(code('printf("%u\\n", port);'),'输出置位结果。',{},v);
  step(code('port = port & ~mask;'),'清掉目标位。若原来就是 1，也会变成 0。',{port:bin(v&~(1<<n))});
  step(code('printf("%u\\n", port);'),'输出清位结果。',{},v&~(1<<n));break
 }
 case 'address':
  step(code('int value = 7;'),'建立原始格子。',{value:7});
  step(code('int copy = value;'),'复制一份数值。',{copy:7});
  step(code('int *p = &value;'),'让 p 记录原始格子的位置。',{p:'→ value'});
  step(code('*p = '+n+';'),'沿着地址改写原始格子。',{value:n});
  step(code('printf("%d %d\\n", value, copy);'),'左边是原值所在的格子，右边是副本。',{},n+' 7');break
 }
 step(code('return 0;'),'运行结束。退出状态为 0，终端没有新增一行。');line('}');
 return {source:source.join('\n')+'\n',events,stdout:out.join('\n')+'\n'}
}
const zLabel={print:'要显示的数',variable:'升温值 / ℃',divide:'电源 / mV',repeat:'循环次数',samples:'输入样本',function:'原始电平',branch:'按键输入',bits:'目标位',address:'写入的值',bounce:'连续阈值',final:'故障注入'};
const zValues={samples:['1 0 0 1','0 0 0 1'],branch:['按下 · 0','松开 · 1'],final:['正常','逻辑反了','灯回线断开']};
function zOptions(id,row){
 return '<div class="zChoices">'+zPrograms[id].map(n=>zBtn(zValues[id]?.[n]??n,'n',n,row.n===n)).join('')+'</div>'
}
function zBtn(name,key,v,on,disable=false){
 return '<button type="button" aria-pressed="'+on+'" '+(disable?'disabled':'')+' onclick="zSet(\''+key+'\','+v+')">'+name+'</button>'
}
function zCode(id,r){
 const {source,events}=zTrace(id,r.n),k=r.k,e=events[k],rows=source.trimEnd().split('\n');
 let lines=rows.map((s,j)=>{
  let a=events.findIndex((ev,i)=>ev.i===j&&i>k);
  if(a<0)a=events.findIndex(ev=>ev.i===j);
  return '<button class="'+(j===e?.i?'zMark':'')+'" '+(a<0?'disabled':'onclick="zSet(\'k\','+a+')"')+'><span>'+String(j+1).padStart(2,'0')+'</span>'+safe(s)+'</button>'
 }).join('');
 const values=Object.entries(e?.values||{}).map(([name,val])=>'<span>'+name+'<b>'+val+'</b></span>').join('');
 return `<div class="zOpt"><b>${zLabel[id]}</b>${zOptions(id,r)}</div>
 <div class="zRun"><div class="zEditor"><div class="zBar">main.c　·　逐行回放<button onclick="zDownload()">下载 .c ↓</button></div>${lines}</div>
 <div class="zState"><div class="zBar">变量观察${e?.lit!=null?'<b class="zBulb '+(e.lit?'zLight':'')+'">● '+(e.lit?'亮':'灭')+'</b>':''}</div><div class="zVars">${values||'暂无变量'}</div>
 <div class="zBar">终端输出</div><pre>${safe(e?.terminal||'等待输出…')}</pre></div></div>
 ${id==='final'?zEndCircuit(e,r.n):''}
 <div class="zSteps">${zBtn('↺ 重置','k',-1,false)}${zBtn('上一步','k',k-1,false,k<0)}<span>${k+1} / ${events.length}</span>${zBtn('下一步','k',k+1,true,k>=events.length-1)}${zBtn('到末尾','k',events.length-1,false)}</div>
 <div class="zRead" role="status">${e?.why||'选一个参数，点下一步。也可以点可执行的代码行，跳到它下一次执行时。'}</div>
 <small>固定例程的教学回放。按参数生成可下载的电脑端 C 程序，灯与回路在网页模拟。灰色行未单独设步或本次没有执行。</small>`
}
function zDownload(){const id=zCurrent.id;smSaveFile('main.c',zTrace(id,zExercise(id).n).source)}

const zModes={
 units:['表上显示的电压','1.65 V','3.3 V','0.5 V'],
 path:['回路开关','断开','闭合'],
 ohm:['支路电阻','1 kΩ','2 kΩ','3.3 kΩ'],
 led:['串联支路','1 kΩ','2 kΩ','模拟反接'],
 network:['两只 1 kΩ','串联','并联'],
 holes:['查看孔位','查通断','搭建灯路','电阻同排'],
 nets:['高亮节点','VCC_3V3','LED_A','GND'],
 divider:['上下臂各 10 kΩ','空载','加 10 kΩ 负载','上臂换 20 kΩ · 空载'],
 switch:['按键状态','松开','按下'],
 rc:['串联电阻','10 kΩ','20 kΩ'],
 pin:['选中逻辑信号','PB0','PB1']
};
const zOther={switch:['输入偏置','有上拉','移除上拉'],meter:['黑笔','P','A','G'],rc:['采样时刻','10 ms','20 ms','50 ms']};
function zSwitch(label,key,active){
 return '<div class="zOpt"><b>'+label[0]+'</b><div class="zChoices">'+label.slice(1).map((v,i)=>zBtn(v,key,i,active===i)).join('')+'</div></div>'
}
const zWire=(d,color='#265664',extra='')=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
const zTag=(x,y,name,color='#204652',size=15)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+color+'" font-size="'+size+'">'+name+'</text>';
const zDot=(x,y,c='#17685c')=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="'+c+'"/>';
const zSVG=(body,label,h=174)=>'<svg class="zDiagram" role="img" aria-label="'+safe(label)+'" viewBox="0 0 400 '+h+'">'+body+'</svg>';
const zR=(x,y,name)=>zWire('M'+x+' '+y+'h54v18h-54Z')+zTag(x+27,y-9,name);
const zGreen='#007865',zOrange='#bf4d21';
function zChipFig(v){
 let s='<rect x="121" y="24" width="152" height="152" rx="6" fill="#203f4c"/>'+zDot(135,38,'#ecf6f2');
 for(let j=0;j<48;j++){
  let p=j%12,e=Math.floor(j/12),x=[110,131+12*p,284,263-12*p][e],y=[34+12*p,187,166-12*p,13][e];
  let fill=j===17+v?zOrange:'#8ba5a8';
  s+='<rect x="'+(x-(e%2?3:10))+'" y="'+(y-(e%2?10:3))+'" width="'+(e%2?6:20)+'" height="'+(e%2?20:6)+'" fill="'+fill+'"/>'
 }
 return zSVG(s+zTag(73,38,'1  脚')+zTag(73,170,'12')+zTag(197,80,'STM32F103','#feffff',18)+zTag(197,105,'LQFP48 · 俯视','#cce8e5')+zTag(197,141,'PB'+v+'  →  '+(18+v),'#ffbf89',18)+zTag(131,216,'13')+zTag(263,216,'24')+zWire('M'+(191+12*v)+' 200v14',zOrange)+zTag(191+12*v,231,18+v,zOrange)+zTag(336,90,'扩展板')+zTag(336,115,v?'J1.3':'J1.1',zGreen,18),v?'PB1 在第 19 脚':'PB0 在第 18 脚',244)
}
function zBread(r){
 let on=r.hole,row=Math.floor(on/10),side=on%10>=5,mode=r.v;
 let cells='<div></div>'+[...'ABCDEFGHIJ'].map((c,i)=>'<b class="'+(i===5?'zGap':'')+'">'+c+'</b>').join('');
 const labels={0:'+',1:'R',11:'R',12:'A',22:'K',20:'−'};
 if(mode===2){delete labels[11];labels[3]='R';delete labels[12];labels[4]='A'}
 for(let j=0;j<40;j++){
  let i=j%10,y=Math.floor(j/10);
  if(!i)cells+='<b>'+(y+1)+'</b>';
  const tag='ABCDEFGHIJ'[i]+(y+1),mark=mode&&labels[j],active=mode?!!mark:y===row&&(i>=5)===side;
  cells+='<button class="'+(i===5?'zGap ':'')+(active?'zHot':'')+'" aria-label="'+tag+(mark?' '+mark:'')+'" onclick="zSet(\'hole\','+j+')">'+(mark||'•')+'</button>'
 }
 const msg=['与 '+('ABCDEFGHIJ'[on%10])+(row+1)+' 相通的是 '+(side?'F 至 J':'A 至 E')+' 的第 '+(row+1)+' 排。','+ 在 A1，电阻 B1 → B2，红灯 C2 → C3，− 在 A3。两只 R 标记是同一只电阻的两脚。','禁止供电。B1 与 D1 在同一金属夹上，电阻被旁路，LED 失去限流。'][mode];
 return '<div class="zBoard">'+cells+'</div><div class="zRead" role="status">'+msg+'</div>'
}
function zCircuit(id,r){
 let v=r.v,b=r.b,s='',result='',ctrl=zModes[id]?zSwitch(zModes[id],'v',v):'';
 if(id==='meter')ctrl=zSwitch(['红笔','P','A','G'],'v',v);
 if(zOther[id])ctrl+=zSwitch(zOther[id],'b',b);
 if(id==='holes')return ctrl+zBread(r);
 if(id==='pin')return ctrl+zChipFig(v)+'<div class="zRead">'+(v?'PB1 → 芯片 19 脚 → J1.3 → KEY_N':'PB0 → 芯片 18 脚 → J1.1 → R1.1')+'</div>';
 if(id==='config'){
  let drives=r.clock&&r.output,lit=drives&&r.high;
  return [['clock','GPIOB 时钟','关闭','使能'],['output','PB0 模式','浮空输入','推挽输出'],['high','写入命令','低','高']].map(([key,...a])=>zSwitch(a,key,r[key])).join('')+
   '<div class="zRead">'+(!r.clock?'时钟关闭，模型不执行配置。':!r.output?'高阻输入，无法主动驱动负载。':lit?'PB0 约 3.3 V，回路完整时红灯亮。':'PB0 约 0 V，灯灭。')+'</div><small>组合条件示意。实际先开时钟，再初始化，再写输出。</small>'
 }
 if(id==='units'){
  const mv=[1650,3300,500][v];
  s=zTag(200,42,'V　× 1000　→　mV')+zWire('M35 93H365','#d0e2df','style="stroke-width:16"')+zWire('M35 93h'+mv/10,zGreen,'style="stroke-width:16"')+zTag(35,125,'0')+zTag(200,125,'1650')+zTag(365,125,'3300');
  result=mv/1000+' V = '+mv+' mV = '+mv*1000+' µV'
 }else if(id==='rc'){
  const tau=[10,20][v],ms=[10,20,50][b],level=x=>3.3*(1-Math.exp(-x/tau)),y=x=>137-30*level(x);
  s=zWire('M45 20V137H366 M45 38H366','#a6babb')+zTag(23,42,'3.3')+zTag(25,141,'0 V');
  let d='M45 137';for(let i=1;i<=60;i++)d+=' L'+(45+i*5.2)+' '+y(i);
  s+=zWire(d,zGreen)+zWire('M'+(45+ms*5.2)+' 137V'+y(ms),zOrange,'stroke-dasharray="4 5"')+zDot(45+ms*5.2,y(ms),zOrange)+zTag(45+ms*5.2,159,ms+' ms')+zTag(216,24,'3.3 V 经 R 给 1 µF 充电');
  result='τ = '+tau+' ms　·　'+ms+' ms 时约 '+level(ms).toFixed(2)+' V'
 }else if(id==='switch'||id==='path'){
  const loose=id==='switch'&&b,closed=v===1;
  s=zTag(49,44,'3V3')+zWire('M30 68H101M155 68H257M307 68H359V109m-14 0h28m-22 7h16m-11 7h6')+zTag(357,145,'GND')+zDot(207,68)+zWire('M207 68v40')+zTag(207,129,id==='path'?'开关上端':'KEY_N')+zDot(257,68)+zDot(307,68)+zWire('M257 68L307 '+(closed?68:35),zOrange);
  s+=loose?zTag(128,50,'已移除',zOrange):zR(101,59,'10 kΩ');
  result=closed?'节点 0 V　·　'+(loose?'上拉支路断开':'电流 0.33 mA'):loose?'输入悬空，电压与读数不确定':'节点 3.3 V　·　理想电流 0 mA'
 }else if(id==='ohm'){
  const k=[1,2,3.3][v];s=zTag(47,54,'3.3 V')+zWire('M44 69H169M223 69H351V110H44V69','#306279')+zR(169,60,k+' kΩ')+zWire('M37 84h14M40 94h8','#f4f8f8','style="stroke-width:7"')+zWire('M30 84h28M37 94h14')+zTag(74,88,'+')+zTag(74,105,'−')+zTag(200,141,'全部电压落在这只电阻上');
  result='I = '+Number((3.3/k).toFixed(3))+' mA　·　P ≈ '+(3.3*3.3/k).toFixed(2)+' mW'
 }else if(id==='network'||id==='divider'){
  const div=id==='divider',parallel=!div&&v,load=div&&v===1;
  s=zTag(35,50,'3V3')+zTag(360,50,'GND');
  if(parallel)s+=zWire('M30 78H90V55H175M229 55H305V78H366M90 78V126H175M229 126H305V78')+zR(175,46,'1 kΩ')+zR(175,117,'1 kΩ')+zDot(90,78)+zDot(305,78);
  else s+=zWire('M30 78H82M136 78H250M304 78H366')+zR(82,69,div?(v===2?'20 kΩ':'10 kΩ'):'1 kΩ')+zR(250,69,div?'10 kΩ':'1 kΩ')+zDot(195,78)+zTag(195,58,'M');
  if(load)s+=zWire('M195 78V135H250M304 135H345V78',zOrange)+zR(250,126,'10 kΩ')+zDot(345,78);
  result=div?['M = 1.65 V　·　空载','M = 1.10 V　·　下臂等效 5 kΩ','M = 1.10 V　·　上臂 20 kΩ'][v]:parallel?'等效 500 Ω　·　总电流 6.6 mA':'等效 2 kΩ　·　总电流 1.65 mA'
 }else{
  const net=id==='nets',meter=id==='meter',back=id==='led'&&v===2,k=id==='led'&&v===1?2:1,volts=[3.3,1.9,0],node=['P','A','G'];
  s=zR(90,69,'R1 · '+k+' kΩ')+zTag(269,43,'D1')+zWire(back?'M285 60L251 78L285 96ZM251 60V96':'M251 60L285 78L251 96ZM285 60V96',back?'#687d82':zOrange)+zTag(256,119,back?'K':'A')+zTag(288,119,back?'A':'K');
  [39,195,352].forEach((x,i)=>{
   const color=net&&v===i?zOrange:'#20596a';
   s+=zWire(['M39 78H90','M144 78H251','M285 78H352'][i],color,net&&v===i?'style="stroke-width:6"':'')+zDot(x,78,color)+zTag(x,31,net?['J1.1','LED_A','J1.2'][i]:node[i],color);
   if(meter&&v===i)s+=zWire('M'+x+' 78l-12 55','#ce473a')+zTag(x-12,153,'红','#bc382a');
   if(meter&&b===i)s+=zWire('M'+x+' 78l12 55','#212637')+zTag(x+12,153,'黑')
  });
  s+=zTag(39,56,'3.3 V')+zTag(354,56,'GND');
  result=net?['VCC_3V3　·　J1.1 ↔ R1.1','LED_A　·　R1.2 ↔ D1.A','GND　·　D1.K ↔ J1.2'][v]:meter?'直流电压　'+(volts[v]-volts[b]).toFixed(2)+' V　·　红 '+node[v]+' 减黑 '+node[b]:back?'理想反向截止　·　约 0 mA，仅模拟':'A 约 1.9 V　·　R1 压降 1.4 V　·　'+1.4/k+' mA'
 }
 return ctrl+zSVG(s,result)+'<div role="status" class="zRead">'+result+'</div>'
}
const zSources={
 install:['MSYS2 · 安装与 GCC','https://www.msys2.org/'],
 c:['Microsoft Learn · C 语言参考','https://learn.microsoft.com/zh-cn/cpp/c-language/c-language-reference?view=msvc-170'],
 op:['Microsoft Learn · C 运算符','https://learn.microsoft.com/zh-cn/cpp/c-language/c-operators?view=msvc-170'],
 res:['SparkFun · 电阻、色环和限流','https://learn.sparkfun.com/tutorials/resistors/'],
 meter:['SparkFun · 万用表','https://learn.sparkfun.com/tutorials/how-to-use-a-multimeter/parts-of-a-multimeter'],
 board:['SparkFun · 面包板内部结构','https://learn.sparkfun.com/tutorials/how-to-use-a-breadboard/all.pdf'],
 eda:['嘉立创 EDA 专业版 · 快速入门','https://prodocs.lceda.cn/cn/quick-start.html'],
 divider:['SparkFun · 分压器','https://learn.sparkfun.com/tutorials/voltage-dividers/introduction'],
 pull:['ST · GPIO 硬件配置指南','https://www.st.com/resource/en/application_note/an4899-guidelines-for-gpio-hardware-settings-and-low-power-consumption-on-stm32-mcus-stmicroelectronics.pdf'],
 rc:['佛罗里达大学 · RC 瞬态实验','https://mil.ufl.edu/3111/labs/lab6_u11_RC_Transient.pdf#page=3'],
 debounce:['Arduino · 按键消抖','https://docs.arduino.cc/built-in-examples/digital/Debounce/'],
 st:['ST · STM32F103x8 数据手册','https://www.st.com/resource/en/datasheet/stm32f103c8.pdf#page=26'],
 mx:['ST · CubeIDE 与 CubeMX 的分工','https://community.st.com/stm32-mpus-software-development-tools-138/stm32cubeide-2-0-0-released-159562'],
 hal:['ST · STM32CubeF1','https://github.com/STMicroelectronics/STM32CubeF1']
};
const zBook=()=>state.zeroBasicsV1??={pages:{}};
const zGet=id=>zBook().pages[id]||{};
function zPage(id){return zBook().pages[id]??={}}
function zExercise(id){return zPage(id).lab??={k:-1,n:zPrograms[id]?.[0]??0,v:0,b:id==='meter'?2:0,hole:0,clock:0,output:0,high:0}}
const zDone=id=>{let a=zGet(id);return !!(a.proof&&a.math?.ok&&a.reason?.ok)};
const zCount=()=>zLessons.filter(t=>zDone(t.id)).length;
const zWeak=id=>!!zGet(id).errors?.some(e=>!zGet(id)[e.type]?.ok);
const zPending=()=>zLessons.find(t=>!zDone(t.id))||zLessons[0];
const zFirst=()=>zLessons.find(t=>t.id===zBook().last&&!zDone(t.id))||zPending();
const zById=id=>zLessons.find(t=>t.id===id);
function zReport(){
 let bad=zLessons.filter(t=>zWeak(t.id));
 return '<div class="kitLinks"><a href="#start">零基础预备课　'+zCount()+' / '+zLessons.length+'</a><a href="#start/review">复习与重测 · '+bad.length+' 课有错题</a></div>'
}
function zWelcome(){
 const t=zFirst();
 return `<section class="zWelcome"><div><small>零基础预备课　·　${zCount()} / ${zLessons.length}</small><h2>没写过程序，也能从这里开始</h2><p>用电脑走一遍 C 程序，在图上量电压，最后用按键控制一盏灯。</p></div><div class="actions"><a class="btn primary" href="#start/${t.id}">${zBook().last?'继续 · '+two(t.i+1):'第一课 · 打印一个数'}</a><a class="btn" href="#start">完整目录</a></div></section>`
}
function zCatalog(){
 const t=zFirst();
 app.innerHTML=`<section class="zRoot zIndex"><a href="#road">← 学习路线</a>
 <div class="zHero"><div><div class="eyebrow">预备课　 /　C 语言与电子电路</div><h1>从一个数字到一盏灯</h1><p>先用浏览器和纸笔，每次只做一课。有板后再补实测。每课通过一个网页操作和两道题，答错的内容会单独列出来。</p><div class="actions"><a class="btn primary" href="#start/${t.id}">${zBook().last?'继续学习':'从第一课开始'}　→</a><a href="#start/review">查看复习清单</a></div></div><div class="zCover"><div><span>输入 PB1</span><b>0　按下</b></div><code>led = (raw == 0);</code><div><span>输出 PB0</span><b>1　<span style="color:#ffac83">●</span> 灯亮</b></div></div></div>
 <div class="zMeta"><b>已过 ${zCount()} / ${zLessons.length}</b><progress value="${zCount()}" max="${zLessons.length}"></progress><span>${zLessons.length*2} 道理解题</span></div>
 <div class="zShelf">${zGroups.map(([name,goal],i)=>`<section><small>第 ${i+1} 阶段</small><h2>${name}</h2><p>${goal}</p>${zLessons.filter(x=>x.g===i).map(zRow).join('')}</section>`).join('')}</div>
 <details><summary>配合视频和开发软件学习</summary><p>前两阶段先练读数、接线和画图。第三阶段能手推程序后，对照江协科技 STM32 入门视频的 2-1、2-2 理解工程文件，再配合 3-1、3-2 练输出，3-3、3-4 练输入。记下对方用的芯片、库和电平，回本课重新查图，不要混用不同工程的函数。</p><div class="kitLinks"><a target="_blank" rel="noopener" href="${mcuSources.jx}">江协科技课程与资料</a><a href="#electronics/setup">安装嘉立创 EDA</a><a href="#stm32/cube">CubeMX 与 CubeIDE</a><a href="#studio">接着做五级项目</a></div></details></section>`
}
function zRow(t){
 return '<a class="zRow '+(zCurrent?.id===t.id?'zHere':'')+'" href="#start/'+t.id+'"><small>'+two(t.i+1)+'</small><span>'+t.title+'</span><b>'+(zDone(t.id)?'✓':zWeak(t.id)?'复习':'')+'</b></a>'
}
function zChecklist(){
 const bad=zLessons.filter(t=>zWeak(t.id)),remaining=zLessons.filter(t=>!zDone(t.id)&&!zWeak(t.id));
 const entries=rows=>rows.map(t=>{
  const a=zGet(t.id);
  return '<article>'+zRow(t)+'<div class="zCheckInfo">'+[!a.proof?'补操作':'',!a.math?.ok?'练计算与预测':'',!a.reason?.ok?'练判断与排错':''].filter(Boolean).join('　·　')+'　<a href="#start/'+t.id+'">回看讲解</a>　<button class="link" onclick="zRetry(\''+t.id+'\')">重测未过项</button></div></article>'
 }).join('');
 app.innerHTML=`<section class="zRoot zIndex"><a href="#start">← 预备课目录</a><h1>先修复最早的缺口</h1><p>已通过 ${zCount()} / ${zLessons.length}。按先修顺序排列。重测保留已通过的项目和历史错答。</p>
 <h2>有错题 · ${bad.length}</h2>${entries(bad)||'<p>当前没有待纠正的答案。</p>'}<h2>还缺操作或答题 · ${remaining.length}</h2>${entries(remaining)||'<p>所有未出错的课程都已通过。</p>'}<div class="actions"><a href="#notes">技术笔记</a><a href="#tests">回到全站复习</a><a href="#studio">进入工程实训</a></div></section>`
}
function zRetry(id){
 const a=zPage(id);
 for(const k of ['math','reason'])if(a[k]?.ok===false)delete a[k];
 save();location.hash='#start/'+id
}
let zCurrent;
function zNav(q=''){
 const query=q.trim().toLowerCase();
 return zGroups.map(([name],i)=>{
 const hits=zLessons.filter(t=>t.g===i&&[t.title,t.goal,t.why,t.how,t.id].join('').toLowerCase().includes(query));
 return hits.length?'<details '+(query||i===zCurrent.g?'open':'')+'><summary>'+ (i+1)+'　'+name+'</summary>'+hits.map(zRow).join('')+'</details>':''
 }).join('')||'<p>没找到，试试「电流」或「按键」。</p>'
}
function zFind(q){$('#zLinks').innerHTML=zNav(q)}
function zJump(k){$('#'+k).scrollIntoView({block:'start'})}
const zGoals={
 print:'输出 7 并走到结束',variable:'把增量换成 6 并走到结束',units:'让读数显示 3300 mV',path:'接通开关，使支路中有电流',ohm:'让 3.3 V 电源提供 1 mA',led:'保持正向，把电流降到约 0.7 mA',meter:'选择表笔，使读数显示 +1.40 V',network:'把两只电阻接成等效 500 Ω',holes:'在「查通断」模式点一个与 F3 相通的其他孔',nets:'高亮电阻和灯之间的那张网',divider:'保持两臂 10 kΩ，让中点降到 1.1 V',switch:'模拟松开后没有上拉的故障',divide:'输入 3251 mV，走到结束',branch:'模拟松开，走到结束',repeat:'执行 3 轮，走到结束',samples:'选择三个低样本的数组，走到结束',function:'把 1 交给函数，走到结束',bits:'保留位 2，置位 3 后再清除它，走到结束',address:'通过指针把 value 改为 12，走到结束',rc:'用 20 kΩ，在一个时间常数后读电压',bounce:'用阈值 3 跑完整段数据',pin:'在图上找到接到 J1.3 的信号',config:'组合出能点亮外接红灯的条件',final:'先完成正常回放，再完成逻辑反了、回线断开两种回放'}
function zProof(id,r){
 if(zPrograms[id]){
  const trace=zTrace(id,r.n);
  if(r.k!==trace.events.length-1)return '';
  if(id==='final'){
   (r.runs??={})[r.n]=true;
   if(![0,1,2].every(n=>r.runs[n]))return '';
   return '三次回放完成。正常与断线命令同为 0 1 1 0，断线灯灭。逻辑反转输出 1 0 0 1。'
  }
  return r.n===zPrograms[id][id==='bits'?2:1]?'参数 '+(zValues[id]?.[r.n]??r.n)+'，终端 '+trace.stdout.trim().split('\n').join(' / '):''
 }
 const {v,b,hole}=r;
 return ({units:v===1&&'3.3 V = 3300 mV',path:v===1&&'闭合后 0.33 mA',ohm:v===2&&'3.3 kΩ，1 mA',led:v===1&&'2 kΩ，约 0.7 mA',meter:v===0&&b===1&&'红 P 黑 A，+1.40 V',network:v===1&&'并联，500 Ω',holes:v===0&&hole>=26&&hole<=29&&'FGHIJ 第三排导通',nets:v===1&&'LED_A 连接 R1.2 和 D1.A',divider:v===1&&'下臂并联负载，1.10 V',switch:v===0&&b===1&&'松开时悬空',rc:v===1&&b===1&&'20 ms 时约 2.09 V',pin:v===1&&'PB1，第 19 脚',config:r.clock&&r.output&&r.high&&'已使能，推挽，输出高'})[id]||''
}
function zSet(key,v){
 const id=zCurrent.id,a=zPage(id),r=zExercise(id);
 if(key==='hole')r.v=0;
 if(key==='n')r.k=-1;
 r[key]=v;
 const proof=zProof(id,r);
 if(proof)a.proof=proof;
 save();zBench();zUpdate()
}
function zBench(){
 const {id}=zCurrent,a=zGet(id),r=zExercise(id);
 $('#zBench').innerHTML='<div class="zObjective"><b>动手目标</b>　'+zGoals[id]+(id==='final'?'　'+Object.keys(r.runs||{}).length+'/3':'')+'</div>'+(zPrograms[id]?zCode(id,r):zCircuit(id,r))+'<div class="zPassed" role="status">'+(a.proof?'✓ 已达成　'+a.proof:'完成目标后自动记录，仅计网页操作。')+'</div>'
}
function zExtras(id){
 if(id==='print')return `<details><summary>在 Windows 上亲手编译第一份 C 程序</summary><p>暂时不装软件也可以先做上方练习。要自己改源代码，打开 <a href="https://www.msys2.org/" target="_blank" rel="noopener">MSYS2 官网</a>，用适合自己的 Windows 安装包，按默认步骤安装，打开 MSYS2 UCRT64 终端。下面针对 x64 Windows。</p>
 <ol><li>在该终端执行第一条安装命令。提示确认时核对包名，再按提示继续。第二条应显示 GCC 版本。</li><li>下载本课代码，确认文件名为 main.c，放在 C 盘的 lab 文件夹中。使用纯文本编辑器，检查没有隐藏的 .txt 后缀。</li><li>继续执行下面的 cd、ls，确认目录能看到 main.c。用 gcc 编译。只有编译成功才会执行最后的程序。</li></ol>
 <pre>pacman -S mingw-w64-ucrt-x86_64-gcc
gcc --version
cd /c/lab
ls
gcc -std=c11 -Wall -Wextra main.c -o main.exe &amp;&amp; ./main.exe</pre>
 <p>试着把 printf 的整数参数改成 9，保存，重新执行最后一行。若找不到 gcc，核对终端是否为 UCRT64。若找不到 main.c，输入 pwd 检查当前目录。已有 GCC 或 Clang 的 Linux、macOS 可在保存目录使用下面的命令。</p><pre>cc -std=c11 -Wall -Wextra main.c -o main &amp;&amp; ./main</pre><p>这是电脑上的练习程序。给 STM32 生成固件需要后面的交叉编译工具链。</p></details>`;
 if(id==='final')return '<details open><summary>从桌面验证换到 CubeIDE</summary><pre>'+safe(zHal)+'</pre><p>问号前是判断，成立选 SET，否则选 RESET。首次调试只接指示灯，断电改线。完成四种输入观察再去排错台。</p></details>';
 if(id==='nets')return '<div class="kitLinks"><a href="https://lceda.cn/page/download" target="_blank" rel="noopener">嘉立创 EDA 官方下载</a><a href="#electronics/setup">逐步安装、建立图页</a></div>';
 if(id==='pin'||id==='config')return '<div class="kitLinks"><a href="#stm32/pins">完整 48 脚练习</a><a href="#inside">观察芯片内部</a><a href="'+mcuSources.jx+'" target="_blank" rel="noopener">对照江协科技第 2、3 章</a></div>';
 return ''
}

function zAttempt(type,val){
 const t=zCurrent,a=zPage(t.id);
 if(type==='math'&&(!String(val).trim()||!Number.isFinite(Number(val)))){$('#zMsg').textContent='请先填入一个数字。';return}
 const unsubmitted=type==='reason'?$('#zNum').value:'';
 const ok=type==='math'?Math.abs(Number(val)-Number(t.num[1]))<1e-7:val===1;
 a[type]={val,ok};
 if(!ok)(a.errors??=[]).push({type,val});
 save();zQuiz();zUpdate();
 if(unsubmitted)$('#zNum').value=unsubmitted
}
function zQuiz(){
 const t=zCurrent,a=zGet(t.id),m=a.math,h=a.reason;
 let options=[1,2,3].map((_,i)=>(i+t.i+1)%3+1);
 $('#zQuiz').innerHTML=`<h3>01　${safe(t.num[0])}</h3><form onsubmit="zAttempt('math',$('#zNum').value);return false"><input id="zNum" type="number" step="any" placeholder="只填数字" aria-label="计算答案" ${m?'value="'+Number(m.val)+'"':''}><button class="btn primary">检查答案</button></form><p id="zMsg" role="status" class="${m?.ok?'zYes':'zNo'}">${m?(m.ok?'答对了。':'再算一次。')+safe(t.num[2]):''}</p>
 <h3>02　${safe(t.test[0])}</h3>${options.map(i=>'<button class="zAnswer '+(h?.val===i?h.ok?'zRight':'zWrong':'')+'" onclick="zAttempt(\'reason\','+i+')">'+safe(t.test[i])+'</button>').join('')}
 <p role="status" class="${h?.ok?'zYes':'zNo'}">${h?(h.ok?'答对了。':'再想一想。')+safe(t.test[4]):''}</p>`
}
function zUpdate(){
 const a=zGet(zCurrent.id),done=zDone(zCurrent.id);
 $('#zProgress').innerHTML='<b>'+(done?'✓ 本课已通过':'本课进度')+'</b>'+['网页操作','计算预测','排错判断'].map((s,i)=>'<span>'+([a.proof,a.math?.ok,a.reason?.ok][i]?'✓ ':'○ ')+s+'</span>').join('');
 const el=$('#zLinks a.zHere b');if(el)el.textContent=done?'✓':zWeak(zCurrent.id)?'复习':'';
 $('#zFoot').innerHTML=done?'三个检查均已通过。换个输入，向同学解释为什么。':(!a.proof?'<button class="link" onclick="zJump(\'zWork\')">回到动手目标</button>':'已记录操作。')+'　'+(!a.math?.ok||!a.reason?.ok?'还有题目待完成。':'两道题已通过。')
}
function zDraft(v){zPage(zCurrent.id).draft=v;save()}
function zEntry(t){
 const a=zGet(t.id);
 return ['## '+two(t.i+1)+' '+t.title,'操作　'+(a.proof||'未完成'),...[['math',t.num],['reason',t.test]].map(([key,row])=>{
 const item=a[key];return row[0]+'　'+(item?(item.ok?'答对':'待重测')+' · '+(key==='math'?item.val:row[item.val])+'　'+(key==='math'?row[2]:row[4]):'未答')
 }),'历史错答　'+((a.errors||[]).map(x=>x.type==='math'?x.val:t.test[x.val]).join(' / ')||'无'),a.draft||''].join('\n')
}
function zNote(){
 const t=zCurrent,a=zGet(t.id);
 if(!a.draft?.trim()&&!a.proof){$('#zSaved').textContent='先写下预测或完成操作。';return}
 swWrite('预备课 · '+t.title,zEntry(t));$('#zSaved').textContent='已另存到技术笔记，练习草稿保留。'
}
function zExport(){
 return ['## 零基础预备课　'+zCount()+' / '+zLessons.length,...zLessons.filter(t=>zGet(t.id).lab).map(zEntry)]
}
function start(id){
 zCurrent=zById(id);
 if(!zCurrent){if(id==='review')zChecklist();else zCatalog();return}
 const t=zCurrent,a=zPage(id),prev=zLessons[t.i-1],next=zLessons[t.i+1],ref=zSources[t.ref];
 zBook().last=id;zExercise(id);save();
 app.innerHTML=`<div class="zRoot zLayout">
 <button class="zMobile" onclick="document.querySelector('.zSide').classList.toggle('zOpen')">☰　预备课目录　·　${two(t.i+1)} / ${zLessons.length}</button>
 <aside class="zSide"><div class="zStrip"><a href="#start">零基础预备课</a><a href="#start/review">复习</a></div>
 <input type="search" aria-label="搜索预备课" placeholder="找课程、术语或器件" oninput="zFind(this.value)"><div id="zLinks">${zNav()}</div></aside>
 <article class="zArticle"><div class="zStrip"><a href="#start">第 ${t.g+1} 阶段　/　${two(t.i+1)}</a><a href="#start/review">练习记录 →</a></div><h1>${safe(t.title)}</h1>
 <p class="zLead">${safe(t.goal)}</p><div id="zProgress"></div>
 <div class="zShortcuts"><button onclick="zJump('zWork')">动手实验 ↓</button><button onclick="zJump('zPractice')">自测 ↓</button><button onclick="$('#zNotes').open=true;zJump('zNotes')">记笔记 ↓</button></div>
 ${archAnalogReviewStrip('start/'+id)}${tbRelated('start/'+id)}
 <p>${safe(t.why)}</p><p>${safe(t.how)}</p>
 <div class="zExample"><b>一起推一遍</b><p>${safe(t.example)}</p></div>
 <section id="zWork"><h2>${zPrograms[id]?'跟着程序走一遍':'在图上试一试'}</h2><ol>${t.tasks.map(s=>'<li>'+safe(s)+'</li>').join('')}</ol><div id="zBench"></div>${zExtras(id)}</section>
 <div id="zTrap"><b>容易卡住的地方</b><p>${safe(t.trap)}</p></div>
 <section id="zPractice"><h2>合上讲解，自己判断</h2><div id="zQuiz"></div><div id="zFoot"></div></section>
 <details id="zNotes"><summary>写实验笔记　${a.draft?'· 有草稿':''}</summary><textarea rows="4" placeholder="先写预测，再记下实际输出、偏差和下一步要查的地方。请注明模拟或实测。" aria-label="我的实验记录" oninput="zDraft(this.value)">${safe(a.draft||'')}</textarea><div class="actions"><button class="btn" onclick="zNote()">另存为技术笔记</button><a href="#notes">查看笔记</a></div><small id="zSaved" role="status">草稿自动存入当前浏览器，包含在学习记录导出中。</small></details>
 <div class="kitLinks"><a target="_blank" rel="noopener noreferrer" href="${ref[1]}">${ref[0]} ↗</a><a href="#${t.next}">对应进阶课 →</a></div>
 <div class="zBottom"><a href="#start${prev?'/'+prev.id:''}">← ${prev?'上一课':'课程目录'}</a><a href="${next?'#start/'+next.id:'#studio'}">${next?'下一课 · '+next.title:'下一站 · 五级工程实训'} →</a></div></article>
 <aside class="zToc"><b>本课导航</b><button onclick="scrollTo(0,0)">讲解与算例</button><button onclick="zJump('zWork')">动手实验</button><button onclick="zJump('zTrap')">常见误区</button><button onclick="zJump('zPractice')">两道自测</button><button onclick="$('#zNotes').open=true;zJump('zNotes')">实验笔记</button><a href="#start">全课目录</a></aside></div>`;
 zBench();zQuiz();zUpdate()
}
function zEndCircuit(event,n){
 const v=event?.values||{},led=v.led,raw=v['raw[i]'],on=event?.lit;
 const chain=zTag(48,27,'PB1 输入')+zTag(48,51,raw==null||raw==='停止读取'?'—':raw?'高 · 1':'低 · 0')+
  zTag(203,27,'PB0 输出')+zTag(203,51,led==null?'—':led?'3.3 V':'0 V')+
  zTag(344,27,'红灯')+zTag(344,51,on==null?'—':on?'亮':'灭',on?zOrange:zGreen)+
  zWire('M20 83H124M178 83H255M278 83H311M335 83H376V96M364 96H388M369 102H383M374 108H378')+
  zR(124,74,'1 kΩ')+zTag(48,106,'PB0')+
  zWire('M255 69L278 83L255 97ZM278 69V97',on?zOrange:'#577885')+
  zWire(n===2?'M311 83L335 65':'M311 83H335',n===2?zOrange:zGreen)+zDot(311,83)+zDot(335,83);
 return zSVG(chain,'模拟灯路，'+(n===2?'回线断开':on?'点亮':'当前未点亮'),118)
}
