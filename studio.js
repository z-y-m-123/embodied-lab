// Stable project, incident and failure ids. None of these modify existing quiz results.
const swLevels=[
 ['灯键扩展板','拿到图纸，能独立预测电平','从嘉立创 EDA 新建原理图开始。对着封装定位 PB0 和 PB1，在 CubeMX 分别配成输出、输入。用红笔描电流，用蓝笔描按键信号。','交一张标有 A、K、阻值和 J1 脚号的图，再录下按下与松开两种状态。换到 ESP32-S3 后重新查空闲电平。','electronics/setup stm32/read stm32/cube stm32/schematic stm32/blink stm32/joint electronics/key','lamp key'],
 ['双路采样器','区分信号、换算与搬运错误','先依次验证两组分压，再在独立工程里把 PA5、PA6 配成 ADC1 两个常规转换，Scan 开启，Rank 1 为 IN5，Rank 2 为 IN6。断开 SPI，确认两脚空闲。','交四列记录，分别写通道、表测电压、原始码、换算电压。交换两路的电压，用 DMA 缓冲确认通道顺序。','electronics/divide stm32/adc stm32/dma unit/4-7','volt buffer'],
 ['轮速反馈台','拿波形和反馈核实动作','先做低压 LED 输出和跳线回读，再在模拟轮上验证反馈比例。手转编码器时关闭电机动力。选驱动和限流之前不接动力负载。','交一张有时间刻度的 PWM 图、一圈计数表和一次方向反转日志。仿真中给定 60 rpm，实测 55 时算出下一拍误差，解释为何不能报到位。','stm32/pwm stm32/capture stm32/encoder unit/9-3 bench','pulse wheel'],
 ['自制机器人接口板','把原理图、实物接口和驱动对上','在灯键板上增加一个独立的 3V3、GND、SCL、SDA 接口。核对上拉和复用，在嘉立创 EDA 里从网名反查焊盘。另用 Linux 主机案例验证同一个传感器接口，两个主机分开使用。','交原理图、封装尺寸核对、布线截图、DRC 结果和首次读数。说明设备树里的总线与地址如何对应接线。没有板时提交离线审图和模拟记录即可。','stm32/layout stm32/route stm32/review stm32/i2c unit/7-6','layout linux'],
 ['视觉停车联调','从图像时间戳追到控制输出','在逐帧实验比较 FIFO 与只取最新帧。再检查 ROS 2 端点和下位机指令年龄。只用回放数据，把过期、失联与到位分开记录。','交包含采集、推理结束、接收、反馈四个时刻的轨迹，复现一次超时和一次恢复。在云台、四足和飞行仿真中分别说明暂停策略的边界。','trace unit/8-7 unit/13-5 stm32/guard unit/14-9','topic age']
];
// probes list expected observations. Each replay changes only one cause.
// failure = [id, repair, changed observations, required probes, rationale, transfer question, answer, explanation]
const swCases=Object.fromEntries(Object.entries({
lamp:[
 'PB0 写高，为什么灯不亮？','按下点亮命令后，灯仍然熄灭。找出断在哪一段。','PB0 是电压源端。电流必须从 PB0 经过 1 kΩ 和红灯回到地。先在 CubeIDE 的 SFR 视图读 GPIOB，再用直流电压挡量电阻两端。黑笔只接板地。这里以红灯正向压降约 1.9 V 估算。','inside stm32/blink stm32/read',
 [['调试器 · GPIOB','CRL 低四位 0x2，ODR0 = 1'],['电压表 · PB0','3.3 V'],['电压表 · R1 后端','1.9 V'],['断电核图 · 焊盘','R1.2 接 D1.A，D1.K 接地']],
 [['write','将命令写到 PB0，保留其他位',{0:'CRL 低四位 0x2，ODR0 = 0，ODR1 = 1',1:'0 V',2:'0 V'},[0,1],'端口在推挽输出状态，实际被置位的是隔壁的第 1 位。灯前测到低电平，先查写入掩码。','换成 PB3，仅将位 3 置一的掩码用十进制写是多少？',8,'位号从零开始，1 左移三位等于 8。这里只练掩码，真改脚还要查调试复用。'],
 ['open','断电后修复 D1.K 到地的断点',{2:'约 3.3 V',3:'R1.2 接 D1.A，D1.K 到地开路'},[1,2,3],'电阻两端近似等电位，说明几乎没有电流。只看 ODR 无法发现断开的地线。','恢复后把电阻改成 2 kΩ，仍按 1.9 V 压降估算，电流多少 mA？',0.7,'(3.3 − 1.9) ÷ 2 = 0.7 mA。真实压降会随电流变化。']],
 '反复增大软件延时'],
key:[
 '按键松开却一直报按下','把 PB1 的按钮逻辑迁到 ESP32-S3。外接 10 kΩ 上拉，常开键接地，按下应输出 pressed=1。','上拉让开关断开时也有确定电平。先在板上选已引出且空闲的普通输入脚，关闭内部拉阻。用同一根表笔依次量松开和按下，再把 gpio_get_level 的原始值与布尔变量并排打印。','electronics/key stm32/irq stm32/joint',
 [['表笔 · 松开 / 按下','3.3 V / 0 V'],['输入 · 两次读数','1 / 0'],['日志 · pressed','0 / 1'],['断电看开关两脚','松开断路，按下导通']],
 [['invert','用 pressed = (raw == 0) 解码',{2:'1 / 0'},[1,2],'原始输入在变，软件对有效电平的解释反了。消抖不会改变逻辑极性。','换成下拉、按下接 3V3 的电路，按下时 raw 应为几？',1,'下拉保证空闲低，按下接高。先看图再决定是否取反。'],
 ['short','断电移除跨接开关的焊桥',{0:'0 V / 0 V',1:'0 / 0',2:'1 / 1',3:'松开、按下都导通，焊锡跨接两焊盘'},[0,3],'开路状态也接地，上拉电流始终流向地。输入不变化时先查物理节点。','3.3 V 经 10 kΩ 接地，按住时上拉支路电流多少 mA？',0.33,'3.3 ÷ 10 = 0.33 mA。上拉限制电流。']],
 '延长消抖到 200 ms'],
volt:[
 '相同分压，读数怎么变了？','目标是用相等的上下电阻把 3.3 V 分成两半，上位机显示值偏离 1.65 V。','ADC 是把电压换成编号的尺子。这里按 0 到 4095 的理想线性映射四舍五入。表先量模拟节点，再看原始整数，最后看换算系数。','stm32/adc unit/3-5',
 [['万用表 · 参考与 PA5','3.30 V / 1.65 V'],['调试器 · raw','2048'],['串口 · 换算','2048 × 3.3 / 4095 ≈ 1.65 V'],['断电看 BOM 与色环','上、下均 10 kΩ']],
 [['ref','换算系数改用实测 3.30 V',{2:'2048 × 5.0 / 4095 ≈ 2.50 V'},[0,2],'模拟电压和原始码吻合，最后一步却沿用了另一块板的 5 V 系数。','实测参考变为 3.0 V，原始码 1365，对应多少 V？',1,'1365 是满量程的三分之一。'],
 ['r','将误装的上臂恢复为 10 kΩ',{0:'3.30 V / 1.10 V',1:'1365',2:'1365 × 3.3 / 4095 = 1.10 V',3:'上 20 kΩ，下 10 kΩ'},[0,3],'中点本身就偏低，下臂占总电阻的三分之一。先查阻值，校准系数不能修正接错的电路。','保持上臂 10 kΩ，下臂换成 20 kΩ，中点多少 V？',2.2,'3.3 × 20 / 30 = 2.2 V。']],
 '增大串口发送频率'],
buffer:[
 '双通道只有一路在动','PA5 接 1.10 V，PA6 接 2.20 V，连续扫描两轮。内存里的第一对数不符合预期。','ADC 按 Rank 顺序转换，DMA 按请求依次搬入 SRAM。暂停触发并等传输结束后查看四个 uint16_t，实验前已清零。单次观察用 Normal 模式，长度 4，两边 Half Word，外设地址固定。','stm32/dma unit/4-7',
 [['电压表 · PA5 / PA6','1.10 V / 2.20 V'],['CubeMX · Rank 1 / 2','IN5 / IN6'],['DMA · MINC / 剩余','开 / 0'],['内存 · 4 个半字','1365, 2730, 1365, 2730']],
 [['rank','恢复 Rank 1 为 IN5、Rank 2 为 IN6',{1:'IN6 / IN5',3:'2730, 1365, 2730, 1365'},[1,3],'每对数的顺序都颠倒，搬运没有丢样本。采样顺序和消费端约定不一致。','三路扫描十轮，每个样本 2 字节，至少留多少字节？',60,'3 × 10 × 2 = 60。DMA 的传输次数则是 30。'],
 ['inc','启用内存地址递增 MINC',{2:'关 / 0',3:'2730, 0, 0, 0'},[2,3],'完成计数只说明搬完四次。四次写到同一个地址，就只剩最后一次读数。','8 个半字的循环缓冲，每轮采两路，半满时完成几轮？',2,'半满有四个样本，两个样本构成一轮。处理时间还要短于覆写间隔。']],
 '把两个原始值求平均']

,pulse:[
 '波形不对，先量周期还是高电平？','要求 PB0 输出 1 kHz、25% 的高有效 PWM。捕获结果不符合规格。','TIM3 输入为 8 MHz，向上计数，模式 1。计数频率等于输入频率除以 PSC+1。到 ARR 后从零开始，计数小于 CCR3 时输出高。地夹只接板地。','stm32/clock stm32/pwm stm32/capture',
 [['时钟树 · TIM3','8 MHz'],['SFR · PSC / ARR / CCR3','7 / 999 / 250'],['示波器 · PB0','周期 1000 µs，高 250 µs'],['输入捕获 · PA1','相邻上升沿差 1000 µs']],
 [['div','修正预分频 PSC 为 7',{1:'15 / 999 / 250',2:'周期 2000 µs，高 500 µs',3:'相邻上升沿差 2000 µs'},[1,2],'周期和高电平都翻倍，占空比仍是 25%。仅凭亮度很难判断，时基变慢才是根因。','修复后仅将 ARR 改成 499，输出频率多少 Hz？',2000,'1 MHz ÷ 500 = 2000 Hz，此时高电平占一半。'],
 ['compare','恢复比较值 CCR3 为 250',{1:'7 / 999 / 125',2:'周期 1000 µs，高 125 µs'},[1,2],'上升沿间距没变，高电平缩短了一半。只量频率会漏掉这个问题。','保持 ARR 为 999，目标占空比 65%，CCR3 写多少？',650,'1000 格中前 650 格为高电平。']],
 '将 UART 改为 115200'],
wheel:[
 '轮子在转，速度反馈却不对','仿真轮正向匀速一圈用 1 s。控制器显示值偏离 +60 rpm。','先用轮上标记核对方向和整圈计数，再看固定时间窗的增量。按 rpm = 增量 ÷ 每圈计数 ÷ 秒数 × 60 还原。反馈方向未确定前，保持控制输出禁用。','stm32/encoder unit/9-6 unit/9-3',
 [['手转 · 正向一圈','+400 计数'],['日志 · 100 ms 增量','+40'],['配置 · 每圈计数','400'],['控制器 · 速度','+60 rpm']],
 [['sign','断电核对并恢复 A、B 相序',{0:'−400 计数，A/B 插反',1:'−40',3:'−60 rpm'},[0,1],'正转计数下降。若盲目加增益，控制器可能越纠正越偏。恢复相序后再手转反向复核。','修复后反向 50 ms 减少 10 个计数，带符号速度多少 rpm？',-30,'−10 ÷ 400 ÷ 0.05 × 60 = −30。'],
 ['scale','填入实测每圈 400 计数',{2:'100',3:'+240 rpm'},[0,2],'把编码器线数直接当每圈计数，丢掉了解码倍率。直接数输出轴一圈还能包含减速比。','输出轴每圈 800 个计数，100 ms 增加 40，多少 rpm？',30,'40 ÷ 800 ÷ 0.1 × 60 = 30。']],
 '调大比例增益'],
layout:[
 '规则检查通过，为何装不上？','嘉立创 EDA 的 DRC 没报错，但灯键板与样件不匹配。只做离线审图。','原理图的符号编号通过封装映射到焊盘。DRC 检查给定规则，无法替你核对实物型号。先高亮网，再按 100% 比例打印，核对引脚中心与极性。','stm32/schematic stm32/layout stm32/route stm32/review',
 [['图纸 · 端点','J1.1 → R1 → D1.A，D1.K → GND'],['样件 · 卡尺和规格书','四针间距 2.54 mm，灯的 1 脚为 K'],['PCB · 首尾中心距','7.62 mm'],['PCB · 焊盘高亮','D1.1 在 GND，D1.2 在 LED_A']],
 [['pitch','替换 J1 为匹配的 2.54 mm 封装并更新 PCB',{2:'6.00 mm'},[1,2],'四根针只有三个间隔，6 mm 对应 2 mm 脚距。更新后重查孔径、走线和 DRC。','同系列六针排针，首尾中心距多少 mm？',12.7,'五个间隔乘 2.54。'],
 ['foot','更正 D1 符号与封装的脚号映射',{3:'D1.1 在 LED_A，D1.2 在 GND'},[1,3],'实物 1 脚为阴极，焊盘却接到了阳极网络。仅旋转丝印不会改变铜线。','把本设计的 D1.K 经地网追到 J1，应是第几脚？',4,'J1.1 是 PB0，2 是电源，3 是 PB1，4 才是公共地。']],
 '隐藏飞线并重新导出'],
linux:[
 '同一温度模块，换主机后读不到','STM32 已单独读通 TMP102。移到 Linux 单主机测试台后，指定的温度驱动未成功探测。','先按板图核对总线实例，再核对地址。设备树描述设备，驱动按匹配信息尝试访问。这里假定电源、上拉、复用和驱动均已验证，逻辑分析仪显示七位地址。','stm32/i2c unit/7-5 unit/7-6',
 [['板图 · 实接','SCL/SDA 接控制器 1，ADD0 接地'],['运行中的设备树','控制器 1，reg = <0x48>'],['分析仪 · 控制器 1','0x48 ACK'],['驱动跟踪 · 探测结果','控制器 1，0x48，成功']],
 [['bus','将设备子节点移到实接的控制器 1',{1:'控制器 2，reg = <0x48>',2:'无起始条件',3:'控制器 2，0x48，无应答'},[0,1,2],'记录的是另一条线上的请求。即使七位地址正确，目标总线上也不会出现时钟。','七位地址 0x48，写方向的首字节按十进制是多少？',144,'0x48 左移一位再加写位 0。设备树 reg 仍然用七位地址。'],
 ['addr','按 ADD0 跳线改回七位地址 0x48',{1:'控制器 1，reg = <0x49>',2:'0x49 NACK',3:'控制器 1，0x49，无应答'},[0,2],'有起始条件和时钟，地址却与实物不匹配。先查跳线和地址表示，不能仅凭 NACK 断定断线。','地址为 0x48 时，读方向的地址字节十进制是多少？',145,'左移一位后最低位写 1，得到 0x91。']],
 '反复重启应用进程'],
topic:[
 'ROS 2 能看到节点，收不到图像','相机本地回放 10 帧，目标节点接收计数为零。测试环境无网络丢包，消息类型与域已确认。','先用 ros2 node info 查看两端解析后的完整名称。再用 ros2 topic info /cam/image -v 对照发布者提供的可靠性和订阅者要求，最后在目标回调计数。','unit/8-3 unit/8-7 unit/8-9',
 [['发布端 · 名称 / 策略','/cam/image · best effort'],['订阅端 · 名称 / 策略','/cam/image · best effort'],['图信息 · 同名订阅端数量','1'],['回放 · 已发 / 已收','10 / 10']],
 [['qos','允许该预览订阅以 best effort 接收',{1:'/cam/image · reliable',3:'10 / 0'},[0,1,2],'发布端只提供尽力交付，不能满足可靠订阅。只有允许丢帧的预览任务才适合这样改。','若改成 reliable 发布、best effort 订阅，仅论可靠性是否兼容？兼容填 1，否则填 0。',1,'发布提供的保证满足订阅要求。兼容不保证所有帧都会被处理。'],
 ['name','把订阅重映射到 /cam/image',{1:'/camera/image · best effort',2:'0',3:'10 / 0'},[0,1],'相似名称仍是两条话题。没有同名订阅者时调大历史深度也无济于事。','修复后 10 秒发 300 帧，只处理 200 帧。假设无丢弃、无在途，队列净增多少？',100,'净增为发出数减掉完成数。实际系统还可能丢弃或覆盖。']],
 '把队列深度增加到 100'],
age:[
 'YOLO 检测正确，小车仍拒绝前进','模型识别正确，但教学控制器拒绝命令。采集到接收超过 100 ms 就拒绝。假设共用单调时钟，定位慢在哪段。','记录帧的采集时间，不能在转发时刷新。依次相减得到排队、推理和发送到接收的耗时。模拟里过期保持禁止，收到新鲜数据还需重新授权。','trace bench unit/13-8 unit/14-5 stm32/guard',
 [['相机 · 采集','1000 ms'],['推理 · 开始 / 完成','1010 / 1060 ms'],['链路 · 发送 / 接收','1060 / 1070 ms'],['控制器 · 帧龄','70 ms，时效合格']],
 [['queue','保留最新待处理帧，丢弃被替代的旧帧',{1:'1150 / 1200 ms',2:'1200 / 1210 ms',3:'210 ms，拒绝'},[0,1,2],'等待推理耗了 150 ms。复测改用无长队的固定回放，要求观察帧龄分布，不能只看检测准确率。','30 帧每秒，每帧推理 50 ms，单线程不丢帧，10 秒约积压几帧？',100,'每秒最多完成 20 帧，每秒多出约 10 帧。只取最新能减等待，不能提高推理吞吐。'],
 ['link','恢复通信，清掉旧包后重新发新帧',{2:'1060 / 1220 ms',3:'220 ms，拒绝'},[1,2,3],'推理按时完成，传输却用了 160 ms。重新连接后不补发旧动作，先核对序号、时效和授权。','采集 920 ms，收到 1021 ms。帧龄比 100 ms 门限超出几 ms？',1,'101 − 100 = 1。不要用接收时间替换采集时间。']],
 '转发时覆盖采集时间戳']
 }).map(([id,[title,goal,method,links,points,variants,distractor]])=>
 [id,{title,goal,method,links,points,variants,distractor}]));
const swIds=Object.keys(swCases);
const swLinks={'inside':'芯片内部实验','bench':'闭环仿真','trace':'逐帧实验'};
function swLink(path){
 const [type,id]=path.split('/');
 const label=swLinks[path]||(type==='unit'?getLesson(id)?.row[0]:(type==='stm32'?smRows:kitRows).find(r=>r[0]===id)?.[1]);
 if(!label)throw Error('Unknown workshop link '+path);
 return '<a href="#'+path+'">'+safe(label)+'</a>';
}
const swNav=paths=>'<div class="kitLinks">'+paths.split(' ').map(swLink).join('')+'</div>';
function swStore(){return state.workshopV1??={cases:{},sheets:{},boards:{}}}
const swKey=(id,v)=>id+'-'+swCases[id].variants[v][0];
const swRead=(id,v)=>swStore().cases[swKey(id,v)]||{};
const swDone=id=>[0,1].filter(v=>swRead(id,v).ever).length;
const swCount=()=>swIds.reduce((n,id)=>n+swDone(id),0);
function swNext(){
 const id=swIds.find(id=>swDone(id)<2);
 return id?id+Number(!!swRead(id,0).ever):swIds[0]+'0'
}
function swReview(){
 let again=swIds.flatMap(id=>[0,1].filter(v=>{let a=swRead(id,v);return !a.pass&&(a.errors||a.help)}).map(v=>'<a href="#studio/'+id+v+'">'+swCases[id].title+' · '+'AB'[v]+'</a>'));
 return '<div class="kitLinks"><a href="#studio">工程排错 · '+swCount()+' / '+2*swIds.length+'</a>'+(again.length?'建议复测 '+again.join(''):'')+'</div>'
}
function swBanner(){
 return `<section class="swBanner"><div><small>工程实训　/　模拟故障已通过 ${swCount()} · 共 ${swIds.length*2} 项</small><h2>程序跑了，灯为什么没亮？</h2><p>沿着一块灯键板查到整车。先选测点，再用读数证明你的判断。</p></div><div class="actions"><a class="btn" href="#studio">五级排错</a><a class="btn" href="#inside">拆解 PB0</a><a class="btn primary" href="#studio/${swNext()}">${swCount()?'继续排错':'试一次排错'}</a></div></section>`
}
const swBuild=[
 ['断电。先在图上找到 J1.1 的 PWM 和 J1.4 的 GND，沿着 R1 的两脚追到 D1 的 A、K。再查 J1.2 的 3V3 怎样通过 10 kΩ 接到 J1.3 的 KEY_N。','板上按键 PA0 和外接 PB1 的有效电平不同。外接板用 PB1 输入、无内部拉阻，先在调试器看 IDR 位 1。按下读 0，松开读 1。','用外接按钮控制亮灭。若要求按下强制关灯，先确认 PB0 的电平也跟着变，再排查 LED 装反或断路。'],
 ['断电搭两组分压，按 3V3、上臂、中点、下臂、GND 顺序。第一组 20 kΩ、10 kΩ，第二组 10 kΩ、20 kΩ。先不接 IO，量到约 1.1 V、2.2 V 后再断电分别接 PA5、PA6。','在 ADC1 里设两个转换、右对齐、连续扫描、软件触发，每路 239.5 周期。沿用 ADC 课的时钟与校准。在 DMA 页选 DMA1 Channel 1、Normal、半字、内存递增，启用中断。','照 DMA 课启动方式使用清零的四元素 uint16_t 数组，传输长度改为 4。DMA 完成后在主循环停采样，观察 1365、2730 交替出现。交换两路时先断电，按实际参考电压估算容差。'],
 ['先把 PWM 课的 PSC、ARR、CCR3 写到纸上。把示波器设为每格 200 µs，预计一周期横跨五格。再用捕获课验证周期。','仿真轮用 400 计数每圈。正向 100 ms 多了 40 个计数就是 60 rpm。反过来少 40 个时必须读到负值，不能先取绝对值。','用 60 rpm 和 55 rpm 比较，误差为 5 rpm。若容差仅 2 rpm，禁止报告到位。再换用窄时间窗，解释单个计数带来的速度跳动。'],
 ['独立接口板的 J2 从 1 到 4 分别定义为 3V3、GND、SCL、SDA。按实物校核间距，标清 1 脚，确认 I²C 上拉只接 3V3。用 PB6、PB7 时释放编码器资源。','在原理图用网标连接 J2.3、J2.4，检查隐藏的同名网。更新到 PCB 后从焊盘反查网络，先留出连接器插拔空间，再布线和铺地。','保存检查前后的差异，并在纸样上试插。再进 Linux 回放，对照实际控制器和设备树的 reg，解释为何原理图正确也可能没有应答。'],
 ['先写预算。30 帧每秒约每 33.3 ms 到一帧，单次推理 50 ms 时先在逐帧实验比较不同缓存。标出第一个被替换的帧。','在 ROS 2 中检查话题名、可靠性和回调计数。在有检测结果的情况下，把采集和下位机接收时间相减。跨设备前先解决时钟偏差。','在回放里分别算 99、100、101 ms 三个边界。这里约定大于 100 ms 拒绝。模拟断链后检查旧指令不会重放，新指令也需要独立授权。']
];
const swRefs={
 key:['ESP-IDF · GPIO 输入','https://docs.espressif.com/projects/esp-idf/zh_CN/stable/esp32s3/api-reference/peripherals/gpio.html'],
 topic:['ROS 2 Jazzy · QoS 兼容表','https://github.com/ros2/ros2_documentation/blob/jazzy/source/Concepts/Intermediate/About-Quality-of-Service-Settings.rst'],
 linux:['Linux 内核 · 实例化 I²C 设备','https://docs.kernel.org/i2c/instantiating-devices.html'],
 layout:['嘉立创 EDA · 封装',mcuSources.foot],pulse:['ST · 定时器 AN4776',mcuSources.timer],
 lamp:['ST · 引脚表',mcuSources.ds],age:['ROS 2 · 时间语义','https://design.ros2.org/articles/clock_and_time.html']
};
function swHome(){
 app.innerHTML=`<section class="kit sw"><div class="kitTop"><a href="#labs">← 实践中心</a><a href="#tests">测验与复习</a></div>
 <h1>从一盏灯到视觉停车</h1><p>零基础先拆开看一次 PB0。能用 AI 跑通工程的同学，可以先选一台故障机，自己决定在哪儿测。已有开发经验，试着不看提示通过同一现象的两种故障。</p>
 <div class="actions"><a class="btn primary" href="#inside">第一站 · 点亮 PB0</a><a class="btn" href="#studio/${swNext()}">继续排错</a><a class="btn" href="#notes">查看实验笔记</a></div>${swReview()}
 <p>无需购买器材。读数为固定教学回放，每台只放一个故障。仿真通过与个人作品分开记录，网页不判定硬件合格。</p>
 ${swLevels.map(([name,goal,plan,proof,links,ids],i)=>{
 const pair=ids.split(' '),n=pair.reduce((s,id)=>s+swDone(id),0),report=swStore().boards[pair[0]]||'';
 return `<section class="kitPiece swLevel"><div class="flex split"><strong>第 ${i+1} 级　·　${goal}</strong><small>排错 ${n} / 4</small></div><h2>${name}</h2><p>${plan}</p>${swNav(links)}
 <details><summary>跟着做 · 三步搭建与验收</summary><ol>${swBuild[i].map(step=>'<li>'+step+'</li>').join('')}</ol></details>
 <div class="swPairs">${pair.map(id=>`<a href="#studio/${id}"><b>${swCases[id].title}</b><span>模拟台　${swDone(id)} / 2　→</span></a>`).join('')}</div>
 <details${i===0?' open':''}><summary>提交什么作品？${report?'　· 已有记录':''}</summary><p>${proof}</p>${swEntry('boards',pair[0],name,report)}</details></section>`}).join('')}</section>`
}
function swEntry(group,id,name,value){
 const key=group+id;
 return `<label for="${key}">记录预测、证据、失败和下一次改动</label><textarea rows="3" id="${key}" oninput="swDraft('${group}','${id}',this.value)" placeholder="例如，预期 3.3 V，PB0 实测正常，R1 两端近似同电位。我会先断电查回路。">${safe(value)}</textarea><div class="actions"><button class="btn" onclick="swNote('${group}','${id}')">另存为技术笔记</button><small role="status" id="msg${key}">自动保存在本机 · ${safe(name)}</small></div>`
}
function swDraft(g,k,v){swStore()[g][k]=v;save()}
function swWrite(title,body){
 state.notes.unshift({title,body,date:new Date().toLocaleDateString()});
 if(Number.isInteger(state.draft?.edit))state.draft.edit++;
 save()
}
function swNote(g,k){
 const body=swStore()[g][k]?.trim(),el=$('#msg'+g+k);
 if(!body){el.textContent='先写一项具体观察。';return}
 const title=g==='boards'?swLevels.find(r=>r[5].split(' ')[0]===k)[0]:swSheetTitle(k);
 swWrite('实训 · '+title,body);el.textContent='已添加到技术笔记，原草稿保留。'
}
let swCurrent;
function studio(key=''){
 let id=key.replace(/[01]$/,'');
 if(!swIds.includes(id)){swHome();return}
 const v=/[01]$/.test(key)?Number(key.slice(-1)):0;
 const c=swCases[id],a=swStore().cases[swKey(id,v)]??={seen:[],after:[],errors:0};
 swCurrent={id,v,c,a,f:c.variants[v]};
 const level=swLevels.findIndex(r=>r[5].split(' ').includes(id));
 const ref=swRefs[id]||['ST · RM0008',mcuSources.ref];
 app.innerHTML=`<section class="kit sw"><div class="kitTop"><a href="#studio">← 第 ${level+1} 级 · ${swLevels[level][0]}</a><div class="actions">${[0,1].map(k=>`<a href="#studio/${id}${k}" class="btn ${v===k?'primary':''}">设备 ${'AB'[k]}${swRead(id,k).ever?' ✓':''}</a>`).join('')}</div></div>
 <h1>${c.title}</h1><p>${c.goal}</p><details><summary>测量方法与前置课</summary><p>${c.method}</p>${swNav(c.links)}<a href="${ref[1]}" target="_blank" rel="noopener">${ref[0]} ↗</a></details>
 <div id="swPanel"></div></section>`;swDraw()
}
function swScope(label){
 const [,t,h]=label.match(/周期 (\d+) µs，高 (\d+)/);
 let wave='M0 86';
 for(let x=0;x<320;x+=t*.16)wave+=' V22 h'+(h*.16)+' V86 h'+((t-h)*.16);
 return `<svg viewBox="0 0 320 122" role="img" aria-label="${label}"><path d="${Array.from({length:11},(_,i)=>'M'+i*32+' 0v94').join('')}M0 22h320M0 54h320M0 86h320" stroke="#396270"/><path d="${wave}" fill="none" stroke="#66e9c3" stroke-width="3"/><text x="5" y="115" fill="white" font-size="13">200 µs / 格　·　0 至 3.3 V</text></svg>`
}
function swDraw(msg=''){
 const {id,v,c,a,f}=swCurrent,seen=a.fixed?a.after:a.seen;
 const targets=f[3],left=targets.filter(i=>!seen.includes(i));
 const meter=(i,after)=>after?c.points[i][1]:f[2][i]??c.points[i][1];
 const buttons=c.points.map(([name],i)=>`<button class="swPoint" aria-pressed="${seen.includes(i)}" onclick="swProbe(${i})"><b>${seen.includes(i)?'✓':i+1}</b> ${name}</button>`).join('');
 const log=[...new Set([...a.seen,...a.after])].map(i=>`<div><b>${c.points[i][0]}</b><br>${a.seen.includes(i)?meter(i,false):'修复前未测'}${a.after.includes(i)?'<br><strong>复测　'+meter(i,true)+'</strong>':''}</div>`).join('');
 const choices=a.order??=[0,1,2];
 if(!a.shuffled){
  for(let k=choices.length-1;k>0;k--){let j=Math.floor(Math.random()*(k+1));[choices[j],choices[k]]=[choices[k],choices[j]]}
  a.shuffled=true
 }
 const active=seen.at(-1),value=active==null?'等待选点':meter(active,a.fixed);
 const verified=a.fixed&&!left.length;
 $('#swPanel').innerHTML=`<div class="kitDesk"><section><div class="flex split"><strong>${a.fixed?'03　原位复测':'01　选择测点'}</strong><small>模拟回放 · 单一故障</small></div>
 <div class="swScreen" aria-live="polite"><small>${active==null?'先预测会读到什么':c.points[active][0]}</small><div>${value}</div>${id==='pulse'&&active===2?swScope(value):''}</div><div class="swPoints">${buttons}</div>
 <div class="swLog">${log||'<p>读数将保留在这里。断电项目使用独立的断电快照。</p>'}</div></section>
 <section><h3>${a.pass?'已通过 · '+(a.help||a.errors?'经复练':'本轮未使用提示且无错答'):verified?'04　换个条件再算':a.fixed?'验证你的修改':'02　只改一处'}</h3>
 ${a.fixed?`<p>已执行「${f[1]}」。${f[4]}</p>${!verified?'<p>再测一次 '+left.map(i=>c.points[i][0]).join('、')+'，对照前后读数。</p>':`<p>${f[5]}</p>
 ${a.pass?'<div class="kitAccept"><b>正确 · '+f[6]+'</b><p>'+f[7]+'</p></div>':'<form onsubmit="swAnswer();return false"><input aria-label="迁移题答案" type="number" step="any" id="swNum" placeholder="填数字"><button class="btn primary">检查答案</button></form>'}`}`:
 '<p>先找出哪两处读数互相印证。有的情况还需第三项证据。</p>'+choices.map(i=>'<button class="swFix" onclick="swFix('+i+')">'+(i===2?c.distractor:c.variants[i][1])+'</button>').join('')}
 <p role="status" class="swMsg">${msg}</p>
 ${!a.fixed?'<button class="link" onclick="swHint()">给我测点提示</button>':''}
 ${a.help&&!a.fixed?'<p>先对照 '+targets.map(i=>c.points[i][0]).join('、')+'。'+c.method+'</p>':''}
 ${a.pass?`<div class="actions"><button class="btn" onclick="swSaveReport()" ${a.noted?'disabled':''}>${a.noted?'已存入技术笔记':'保存排错报告'}</button><a href="#studio/${!swRead(id,1-v).pass?id+(1-v):swNext()}" class="btn primary">${!swRead(id,1-v).pass?'换另一台设备':'下一项练习'}</a></div>`:''}
 <p><small>本轮错误 ${a.errors} 次 · ${a.help?'用过提示':'未用提示'} · 本机自动保存</small></p>
 <button class="link" onclick="swRestart()">重新练习（保留通过记录）</button>${swNav(c.links)}</section></div>`
}
function swProbe(i){
 const {a}=swCurrent,key=a.fixed?'after':'seen';a[key]=a[key].filter(n=>n!==i).concat(i);save();swDraw()
}
function swHint(){swCurrent.a.help=true;save();swDraw()}
function swFix(n){
 const {a,v,f,c}=swCurrent;if(a.fixed)return;
 if(!f[3].every(i=>a.seen.includes(i))){swDraw('证据还不够。再比较相邻环节，排除另一种原因。');return}
 if(n!==v){a.errors++;save();swDraw('这个改动解释不了全部读数。'+c.method);return}
 a.fixed=true;save();swDraw('修改已应用。回到测点，核实同一条件下的结果。')
}
function swAnswer(){
 const {a,f}=swCurrent,raw=$('#swNum').value.trim();
 if(!a.fixed||!f[3].every(i=>a.after.includes(i))||a.pass)return;
 if(!raw||!Number.isFinite(Number(raw))){swDraw('请输入数字。');return}
 if(Math.abs(Number(raw)-f[6])>1e-6){a.errors++;save();swDraw('再检查一次。'+f[7]);return}
 a.pass=true;a.ever=true;save();swDraw()
}
function swRestart(){
 const {a,id,v}=swCurrent;
 swStore().cases[swKey(id,v)]={ever:!!a.ever,seen:[],after:[],errors:0};save();studio(id+v)
}
function swReport(id,v,a){
 const c=swCases[id],f=c.variants[v];
 return [c.goal,...a.seen.map(i=>c.points[i][0]+'　'+(f[2][i]??c.points[i][1])+(a.after.includes(i)?' → '+c.points[i][1]:'')),a.fixed?'改动　'+f[1]+'。'+f[4]:'尚未修复',a.pass?'迁移　'+f[5]+' '+f[6]+'。'+f[7]:'尚未完成迁移','本轮错误 '+a.errors+' 次，'+(a.help?'使用提示':'未使用提示')].join('\n')
}
function swSaveReport(){
 const {id,v,c,a}=swCurrent;if(!a.pass||a.noted)return;
 a.noted=true;swWrite('模拟排错 · '+c.title+' '+ 'AB'[v],swReport(id,v,a));swDraw()
}

// Instruction-level teaching model. GPIO clock is only enabled, never gated while running.
const swParts=[
 ['Flash','程序存在哪儿？','选择从主 Flash 启动时，复位向量指向启动代码。打开 CubeIDE 的 Disassembly，看复位入口和 main 的地址。断电保留的是程序，不能指望上次的变量也保留。','unit/4-5'],
 ['CPU','代码怎样到达端口？','CPU 执行存储指令，把一个数写到特定地址。这个地址落在外设区域，写入会触发硬件动作。单步跨过写入语句，比较前后 ODR，别拿只写命令寄存器当状态。','unit/4-1'],
 ['SRAM','数据放在哪里？','栈和普通可写全局变量通常位于 SRAM。看链接生成的 .map 文件，查 .data 和 .bss。把数组从 32 个半字扩大到 64 个，RAM 多用 64 字节。','unit/1-7'],
 ['总线与时钟','为什么先开 RCC？','CPU 经总线桥访问 APB2 上的 GPIOB。RCC 的 IOPBEN 位允许端口时钟工作。先使能，再配置。这里简化为不开时钟不执行写操作。','stm32/clock'],
 ['GPIOB','为什么写了 1 还要配模式？','CRL 低四位决定 PB0 的输出方式。浮空输入不会主动驱动灯。推挽模式通过输出级拉高或拉低。2 MHz 是输出速度档，闪烁周期由程序或定时器决定。','stm32/pins'],
 ['DMA','搬数据一定需要 CPU 吗？','点一盏灯用不到 DMA。换到采样工程，ADC 转换完成时可以请求 DMA 从数据寄存器搬一个半字到 SRAM。观察剩余次数和数组内容，两者要一起看。','stm32/dma'],
 ['中断','谁来响应按键？','输入变化可经 EXTI 触发中断请求。NVIC 依据使能和优先级决定是否进入服务程序。先在中断里记一次事件，再让主循环消抖和更新灯。','stm32/irq']
];
const swLayers=[
 ['直接写寄存器','F103 的 CMSIS 头文件提供寄存器名称。只在独立实验里改 PB0 的四个位，保留同端口其他引脚。先把输出锁存值设低，再打开输出级。',`RCC->APB2ENR |= RCC_APB2ENR_IOPBEN;
(void)RCC->APB2ENR;
GPIOB->BSRR = 1U << 16;
GPIOB->CRL = (GPIOB->CRL & ~0xFU) | 0x2U;
GPIOB->BSRR = 1U;       // 置位 PB0
// GPIOB->BSRR = 1U << 16;  // 复位 PB0`],
 ['标准库','读江协科技的 F1 标准库示例时，找时钟、端口初始化、置位这三处。仅用于已配置好的 F10x 标准库工程。',`RCC_APB2PeriphClockCmd(RCC_APB2Periph_GPIOB, ENABLE);
GPIO_ResetBits(GPIOB, GPIO_Pin_0);
GPIO_InitTypeDef p;
p.GPIO_Pin = GPIO_Pin_0;
p.GPIO_Mode = GPIO_Mode_Out_PP;
p.GPIO_Speed = GPIO_Speed_2MHz;
GPIO_Init(GPIOB, &p);
GPIO_SetBits(GPIOB, GPIO_Pin_0);`],
 ['Cube HAL','在 CubeMX 的 Pinout 点 PB0 → GPIO_Output，选推挽、低速、无上下拉、初始低。生成工程，在 CubeIDE 打开 MX_GPIO_Init，确认前面两步已经生成。只把末行放入 main.c 的 USER CODE BEGIN 2。',`// 生成的初始化逻辑摘录
__HAL_RCC_GPIOB_CLK_ENABLE();
HAL_GPIO_WritePin(GPIOB, GPIO_PIN_0, GPIO_PIN_RESET);
GPIO_InitTypeDef p = {0};
p.Pin = GPIO_PIN_0;
p.Mode = GPIO_MODE_OUTPUT_PP;
p.Speed = GPIO_SPEED_FREQ_LOW;
HAL_GPIO_Init(GPIOB, &p);
// 初始化之后
HAL_GPIO_WritePin(GPIOB, GPIO_PIN_0, GPIO_PIN_SET);`],
 ['应用逻辑','把“报警是否成立”和“灯怎样亮”分开。在 HAL 工程的 USER CODE BEGIN 0 放函数，在 GPIO 初始化后调用。换成低有效灯时只调整电平映射。',`static void alarm_led(int alarm) {
    HAL_GPIO_WritePin(GPIOB, GPIO_PIN_0,
        alarm ? GPIO_PIN_SET : GPIO_PIN_RESET);
}
// 在 main 中依次单步测试
// alarm_led(1);
// alarm_led(0);`]
];
let swChip;
function inside(){
 swChip={clock:false,out:false,high:false,connected:true,part:0,layer:2};
 app.innerHTML=`<section class="kit sw"><div class="kitTop"><a href="#studio">← 五级排错</a><a href="#stm32/cube">安装与生成工程 →</a></div>
 <h1>一行代码，怎样点亮一盏灯？</h1>
 <p>立创地阔星 · STM32F103C8T6 · LQFP48 第 18 脚。这里用 PB0 接外置红灯。先在网页试，再照图断电接线。保持单一低压供电，只接 3.3 V 逻辑。</p>
 <div class="kitDesk"><section><h3>① 先开时钟，再配输出，最后写高</h3><p>试一次跳过第二步。再把输出配好，断开回路，观察两个不同的灭灯原因。</p><div id="swGpio"></div></section>
 <section><h3>② 点选芯片内部模块</h3><div class="swParts">${swParts.map((p,i)=>'<button onclick="swPart('+i+')" id="swPart'+i+'">'+p[0]+'</button>').join('')}</div><div id="swDetail"></div></section></div>
 <section class="kitPiece"><h2>③ 同一个动作，四种读法</h2><p>下面各段独立对照。只选自己工程对应的一种，不混装不同库。</p><div class="swPoints">${swLayers.map((p,i)=>'<button id="swLayer'+i+'" onclick="swLayer('+i+')">'+p[0]+'</button>').join('')}</div><div id="swCode"></div>
 <details><summary>手册怎么翻，断点停在哪？</summary><p>在数据手册搜索 LQFP48 核对 18 脚，在 RM0008 搜 IOPBEN、GPIOx_CRL、GPIOx_BSRR。CRL 的低四位 0010 表示 CNF=00、MODE=10。BSRR 的低半写 1 置位，高半写 1 复位。用 ODR 查锁存，用表查引脚。</p><p>构建 Debug，进入调试，停在写高语句前，打开 SFRs，核对 RCC、GPIOB，按 Step Over 后读 ODR 位 0，再量 PB0 对地。若打算长期闪烁，继续点灯课。万用表测快速 PWM 时只能给出有限信息，改用示波器。</p>
 <div class="kitLinks">${['ds','ref','hal','jx'].map(k=>'<a target="_blank" rel="noopener" href="'+mcuSources[k]+'">'+mcuLabels[k]+'</a>').join('')}<a href="https://www.st.com/en/embedded-software/stsw-stm32054.html" target="_blank" rel="noopener">ST 标准库</a></div></details></section>
 <div class="actions"><a class="btn primary" href="#studio/lamp">闭卷排错 · 灯不亮</a><a href="#stm32/blink">在实板上试</a><a href="#stm32/schematic">画出整张图</a></div></section>`;
 swGpio('reset');swPart(0);swLayer(2)
}
function swPart(i){
 swParts.forEach((_,k)=>$('#swPart'+k).setAttribute('aria-pressed',String(k===i)));
 const [name,q,why,url]=swParts[i];$('#swDetail').innerHTML='<h3>'+name+' · '+q+'</h3><p>'+why+'</p>'+swLink(url)
}
function swLayer(i){
 swLayers.forEach((_,k)=>$('#swLayer'+k).setAttribute('aria-pressed',String(k===i)));
 const [,explain,code]=swLayers[i];$('#swCode').innerHTML='<p>'+explain+'</p><pre><code>'+safe(code)+'</code></pre>'
}
function swGpio(op){
 const b=swChip;
 let msg='';
 if(op==='reset')Object.assign(b,{clock:false,out:false,high:false,connected:true});
 else if(op==='wire')b.connected=!b.connected;
 else if(op==='clock')b.clock=true;
 else if(!b.clock)msg='先使能 GPIOB 时钟，本次写入未执行。';
 else if(op==='mode')b.out=!b.out;
 else b.high=op==='set';
 const lit=b.out&&b.high&&b.connected;
 $('#swGpio').innerHTML=`<svg viewBox="0 0 352 110" class="swDiagram" role="img" aria-label="PB0 串接一千欧电阻和红灯后接地，当前灯${lit?'亮':'灭'}">
 <g stroke="#146256" stroke-width="2.5" fill="none"><path d="M18 58H82M144 58H206M236 58H282M307 58H332V74M317 74h30m-25 6h20m-15 6h10"/><rect x="82" y="50" width="62" height="16"/><path d="M206 42l30 16-30 16ZM236 41v34" fill="${lit?'#ed5640':'#d1dddf'}"/><path d="M282 58L307 ${b.connected?58:36}"/></g>
 <g font-size="14" fill="#174654"><text x="7" y="42">PB0</text><text x="84" y="40">1 kΩ</text><text x="188" y="94">A　 K</text><text x="304" y="105">GND</text><text x="180" y="23">红灯 · ${lit?'亮':'灭'}</text></g></svg>
 <div class="swPoints">${[['clock','开时钟'],['mode',b.out?'改回浮空输入':'配置推挽输出'],['set','写高 · SET'],['low','写低 · RESET'],['wire',b.connected?'断开地线':'恢复地线'],['reset','重置实验']].map(([k,label])=>'<button onclick="swGpio(\''+k+'\')">'+label+'</button>').join('')}</div>
 <div class="swScreen" aria-live="polite"><small>IOPBEN ${+b.clock}　 CRL[3:0] 0x${b.out?2:4}　 ODR0 ${+b.high}</small>
 <div>PB0　${!b.out?'高阻':b.high?'3.3 V':'0 V'}　·　${lit?'约 1.4 mA':'约 0 mA'}</div>
 <small>${msg||(!b.out?'浮空输入不能主动驱动灯。':!b.high?'电阻两端没有足够压差。':!b.connected?'锁存位和引脚都正常，电流却没有回路。':'回路闭合。按红灯压降 1.9 V 粗估支路电流。')}</small></div>`
}

const swPractice=[
 ['让空输入、最后一项和超长输入分别跑一遍，找出第一次偏离预期的变量。','把一次处理改成连续十帧。哪些状态应清零，哪些要保留？','age'],
 ['把毫秒当秒带入一次，再按量纲还原，标出第一个差了千倍的量。','换一个采样周期，检查同一段物理运动得到的估计是否仍合理。','wheel'],
 ['断电读网名与极性，分别标注参考地、输入和负载。只在纸上删掉一条回路，预测哪处读数仍正常。','在嘉立创 EDA 重画接口，换一个封装，核对第 1 脚和实物尺寸。','layout'],
 ['把一个初始化步骤在纸上划掉，依次预测寄存器、引脚和日志。先检查最早出错的那一层。','从 F103 换到 ESP32-S3，重新找管脚限制、外设时钟与初始化接口。','lamp'],
 ['给低优先级任务多加 5 ms 工作，画三次释放和完成时刻，标出第一次超期。','把显示任务换成通信任务。什么可以丢，什么必须排队？','buffer'],
 ['在录制数据中删一帧，记录接收端下次能正确解析的序号。','从板内通信迁到两块板，列出新增的电气和时间假设。','linux'],
 ['先区分设备未枚举、驱动未绑定、应用无权限。记录支持你判断的第一条系统信息。','换一块 Linux 板，确认要替换的设备树、接口号与构建目标。','linux'],
 ['比较发布者和订阅者的名称、类型、QoS，再检查回调时间与帧时间。','把实时输入换成录包，说明怎样处理回放时钟和坐标变换。','topic'],
 ['在仿真中让反馈变号，停止控制输出，检查单位、关节与正方向。','用轮子、云台各写一次误差定义，区分直线距离和角度。','wheel'],
 ['固定目标不动，比较原始观测与变换后的结果；换未参与标定的点再验。','把固定相机换到移动底盘，说明需要补哪一时刻的位姿。','age'],
 ['只在仿真中加一道窄门，分别检查几何可通行、制动距离和恢复条件。','把小车换成足式平台，列出足端可落点和机身净空约束。','wheel'],
 ['把同一段示范的相邻帧按轨迹重新划分，比较换环境后的失败类型。','把同一个策略放到新光照或新物体下，提前写清何时交还控制。','age'],
 ['在相同输入上分开计时预处理、推理和后处理，对照冷启动与持续运行。','迁到另一块板前，先列接口、内存、最慢帧和连续运行温度的验收边界。','age'],
 ['用刚好超时、刚好未超时和重连旧包做回放，逐条核对是否允许动作。','把轮式停车迁到飞行仿真，说明为什么断推力不能直接照搬。','age']
];
function swSheetTitle(k){
 const i=k.indexOf('-'),type=k.slice(0,i),id=k.slice(i+1);
 return type==='unit'?getLesson(id).row[0]:(type==='stm32'?smRows:kitRows).find(r=>r[0]===id)[1]
}
function swSheet(type,id){
 const main=type==='unit',chip=type==='stm32',key=type+'-'+id;
 const row=main?getLesson(id).row:(chip?smRows:kitRows).find(r=>r[0]===id);
 const t=getLesson(main?id:row[2].split(' ')[0]),r=t.row;
 let [fault,transfer,target]=swPractice[t.i];
 const group={lamp:'read cube blink pins onboard boot',key:'irq key',volt:'adc divide cal',buffer:'dma',pulse:'pwm capture clock fade knob',wheel:'encoder gear drive speed',layout:'schematic route layout review setup draw pcb',linux:'i2c',age:'guard stale queue profile'};
 if(!main)target=Object.keys(group).find(g=>group[g].split(' ').includes(id))||target;
 const prompts=[
 ['认识',main?chapters[t.i][1]:row[chip?3:5]],
 ['理解',r[1]],['观察',main?r[2]:chip?row[4]:wiring[row[3]][0]+'。'+row[6]],
 ['实操',main?r[3]:chip?row[5]:row[7]+' '+row[8]],
 ['排错',main?r[12]+' '+fault:row[chip?6:9]+' 如果没有达到预期，先记录一个正常点，再与第一个异常点对比。'],
 ['迁移',transfer]
 ];
 return `<details class="swSheet"><summary>六步练习 · 预测、排错、迁移${swStore().sheets[key]?'　✓ 有记录':''}</summary><ol>${prompts.map(([label,p])=>'<li><b>'+label+'</b>　'+safe(p)+'</li>').join('')}</ol>
 <div class="kitLinks">${main?'':swLink('unit/'+t.id)}<a href="#studio/${target}">排错示范 · ${swCases[target].title}</a><a href="#studio">五级排错</a></div>
 ${swEntry('sheets',key,swSheetTitle(key),swStore().sheets[key]||'')}</details>`
}
function swExport(){
 const s=swStore(),lines=['## 工程排错 · 模拟记录'];
 swIds.forEach(id=>[0,1].forEach(v=>{
 const a=swRead(id,v);if(a.seen)lines.push('### '+swCases[id].title+' '+ 'AB'[v]+(a.ever?' · 曾通过':''),swReport(id,v,a))
 }));
 for(const [k,v] of Object.entries(s.sheets))if(v)lines.push('### '+swSheetTitle(k)+' · '+k,v);
 swLevels.forEach(([name,,,,,ids])=>{const v=s.boards[ids.split(' ')[0]];if(v)lines.push('### '+name,v)});
 return lines
}
