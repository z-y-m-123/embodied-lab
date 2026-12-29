// Reading the handbook never writes progress. IDs link to existing lessons.
const bookFields=[
 ['code','编程与数学',0,'用传感器读数练习存储、换算和查错。','变量与单位 → 数组和指针 → 数据结构 → 工程调试','start/print','打印第一行 C 代码','code math','array bits sample memory'],
 ['board','电路与硬件',2,'学会测量电路、设计 PCB，再给电路板配一块底板。','回路 → 电压和电流 → 测量 → 原理图与 PCB → SOLIDWORKS 建模与装配','start/path','接通一盏灯的回路','circuit mechanics','led divider rc pcb'],
 ['chip','嵌入式系统',3,'从引脚到调度，理解 STM32 如何工作。','GPIO → 定时器与采样 → 总线 → 实时调度','start/pin','识别引脚和电平','mcu','pwm adc uart rtos'],
 ['host','Linux 与 ROS 2',4,'跟踪一帧消息，从设备读数到节点间通信。','命令行 → 进程与设备 → 话题 → 时间与回放','system/linux-setup','准备 Linux 练习环境','linux','linux queue qos tf'],
 ['motion','机器人与控制',7,'把目标位置变成电机动作，再用反馈修正。','坐标与运动学 → 反馈控制 → 定位 → 规划','system/frames','辨认机器人坐标系','control robot','encoder pid odom plan'],
 ['vision','感知与具身智能',8,'用独立数据评估模型，再检查动作是否及时。','图像与标注 → 训练 → 评估 → 部署与验证','system/camera','认识相机成像','ai','iou recall infer action']
].map(([id,name,icon,desc,order,start,first,areas,topics])=>({id,name,icon,desc,order,start,first,areas:areas.split(' '),topics:topics.split(' ')}));
// Each entry carries a worked example, one-variable model, prediction, explanation and further reading.
const bookTopics={};
function bookT(id,title,short,keys,why,rule,label,min,max,step,value,solve,ask,answer,links){
 const field=bookFields.find(f=>f.topics.includes(id));
 bookTopics[id]={id,title,short,keys,why,rule,label,min,max,step,value,solve,ask,answer,field,links:links.split(' ')};
}
bookT('array','数组与下标','数组','数组越界 C语言 索引 指针 index',
 '传感器把一串样本放在连续格子里。下标表示从第一格出发要移动多少格，所以第一个元素的下标是 0。',
 '假设 4 个样本各占 2 字节，首地址是 1000。第 i 个下标对应偏移 2 × i 字节。数组只占地址 1000 到 1007。','下标 i',0,5,1,2,i=>i<4?'第 '+(i+1)+' 个样本，起始地址 '+(1000+2*i):'下标越界，不能读取',
 '循环条件 i ≤ 4 会发生什么？','从 0 开始会尝试读 5 次。i = 4 已越界，即使一次运行看起来正常，也不能依赖该结果。改用 i < 4。','start/samples start/address system/pointer system/ring');
bookT('bits','位运算与寄存器','位运算','掩码 位操作 GPIO 二进制 bitmask',
 '一个字节能保存八个开关。掩码只选出关心的位，避免设置一个引脚时改掉其他位。最低位编号为 0。',
 '用 1 左移 n 位生成掩码，再按位或。假设原值为 00001001，这里模拟普通读写变量。','位号 n',0,7,1,2,n=>'00001001 | '+(1<<n).toString(2).padStart(8,'0')+' = '+(9|1<<n).toString(2).padStart(8,'0'),
 '同一位连续置位两次会翻转吗？','按位或重复置位结果不变。异或才会翻转。真实外设还要核对手册中的只写、读清零和写 1 清零语义。','start/bits system/bitmask stm32/regbits');
bookT('sample','采样频率与周期','频率换算','频率 赫兹 周期 单位 Hz ms 采样率',
 '频率回答一秒采几次，周期回答两次之间等多久。排查卡顿时，先把采样、推理和控制都换成毫秒。','每秒有 1000 ms，周期 T = 1000 / f。假设匀速移动 0.5 m/s，每毫秒走 0.5 mm。','采样频率 Hz',10,200,10,50,f=>(1000/f).toFixed(2)+' ms 一次，相邻样本间走了 '+(500/f).toFixed(2)+' mm',
 '把采样频率翻倍，单次推理也会快一倍吗？','推理耗时由工作量与设备决定。采样加快会增加输入负荷，观察队列和数据年龄才能判断是否跟得上。','start/units guide/tick system/field-poll');
bookT('memory','内存与缓冲区','内存','堆 栈 malloc C++ 动态内存 RAII 字节 内存不足',
 '相机交出的帧需要在内存中等待读取。缓冲区越多，允许暂存的帧越多，也可能把延迟藏起来。','640 × 480 单通道灰度图，每像素 1 字节，不计对齐和其他开销。每帧正好 300 KiB。','缓存帧数',1,16,1,4,n=>300*n+' KiB，若换成 RGB 三通道则为 '+900*n+' KiB',
 '只存每帧的指针，图像就不会被覆盖了吗？','指针只记地址。生产者复用同一块内存时，多条指针可能指向同一张新图。需要明确所有权、复制或借用期限。','system/stack system/malloc system/raii system/race');
bookT('led','LED 与限流电阻','LED 限流','灯不亮 二极管 电阻 欧姆定律 正负极',
 'LED 导通后电流对电压变化很敏感，串联电阻可限制电流。读图时从电源沿电阻、LED 正极到负极，再回到地。',
 '用理想 3.3 V 电源和约 2.0 V 的红色 LED 估算。电阻分得 1.3 V，电流约为 1.3 / R 安。实际压降随器件和电流变化。','电阻 Ω',220,2200,10,330,r=>'估算电流 '+(1300/r).toFixed(2)+' mA',
 '灯不亮，能先把电阻短接试试吗？','保留限流。断电核对极性和连通关系，按器件规格确认供电。通电后测电阻两端电压，结合阻值估算电流。','start/ohm start/led start/meter analog/a5');
bookT('divider','分压与负载效应','电阻分压','分压 电压 负载 输入阻抗 万用表',
 '两只电阻串联会分配总电压。接入测量电路后，它的输入阻抗与下臂并联，读数可能低于空载估算。','上臂和下臂各 10 kΩ，输入 3.3 V，空载中点 1.65 V。负载 L 单位为 kΩ，下臂等效值为 10L / (10 + L)。','负载 kΩ',5,200,5,10,l=>'带载输出 '+(3.3*l/(10+2*l)).toFixed(3)+' V，空载 1.650 V',
 '要让负载影响变小，应增大还是减小输入阻抗？','增大。并联支路取走的电流越少，中点电压越接近空载值。ADC 的动态采样过程还要检查采样时间。','start/divider electronics/divide analog/a2 stm32/impedance');
bookT('rc','RC 充电与时间常数','RC 电路','电容 滤波 低通 去耦 充放电',
 '电容两端的电压不会在有限电流下突变。电阻越大或电容越大，充电越慢。','初始电压为 0，3.3 V 阶跃经 10 kΩ 给 1 µF 充电。时间常数 RC 为 10 ms，电压为 3.3 × (1 − exp(−t / RC))。','经过时间 ms',0,60,1,10,t=>(3.3*(1-Math.exp(-t/10))).toFixed(3)+' V，达到终值的 '+(100*(1-Math.exp(-t/10))).toFixed(1)+'%',
 '一个时间常数后是否已充满？','只达到约 63.2%。五个时间常数后约为 99.3%。实际负载和元件容差会改变结果。','start/rc analog/a3 analog/a4 electronics/scope');
bookT('pcb','PCB 封装与孔距','PCB 设计','嘉立创 EDA 画板 原理图 封装 排针 SolidWorks 机械',
 '原理图描述哪些脚相连，封装决定这些脚落在板上的位置。两者都正确，器件才有机会顺利装配。','一排等距排针，间距 2.54 mm。从第一个孔中心到最后一个孔中心，间隔数比孔数少 1。','单排孔数',2,20,1,8,n=>(n-1)+' 个间隔，首末孔中心距 '+((n-1)*2.54).toFixed(2)+' mm',
 '中心距正确就可以直接打板了吗？','还要核对焊盘编号、孔径和公差、方向、外壳干涉及板边空间。先等比例打印对照实物，再做设计规则检查。','electronics/setup make/header make/holes make/fit stm32/review');
bookT('pwm','PWM 脉宽调制','PWM','占空比 脉宽调制 定时器 呼吸灯 波形 PWM双通道回测 PWM没输出 PWM没有波形 TIM3 CCR',
 '数字引脚在高低电平之间切换。一个周期里高电平所占的比例叫占空比。用示波器看连续两个上升沿，再量中间高电平的宽度。',
 '假设高电平有效，周期固定 1 ms。高电平时长 = 周期 × 占空比。理想电平为 0 和 3.3 V。','占空比 %',0,100,5,25,d=>'高 '+d*10+' µs，低 '+(100-d)*10+' µs，平均 '+(3.3*d/100).toFixed(3)+' V',
 '占空比改到 100%，为什么看不到上升沿？','输出保持高电平，重复边沿消失。先调回 50%，确认示波器触发和引脚复用，再用输入捕获核对周期。','guide/pulse stm32/pwm guide/loopback stm32/capture make/duty');
bookT('adc','ADC 模数转换','ADC','电压采集 模数转换 ADC读数不准 标定 DMA 参考电压',
 'ADC 把连续电压变成整数码。看见读数漂移时，先分清输入信号、参考电压与采样时间各自的影响。','用 12 位、参考电压 3.3 V 的端点换算近似值。电压 ≈ 码值 × 3.3 / 4095，实际量化步长约为 3.3 / 4096 V。','原始码值',0,4095,1,2048,n=>'估算输入 '+(n*3.3/4095).toFixed(4)+' V',
 '读数一直是 4095，可以知道输入超出了多少吗？','满量程码无法区分接近上限与饱和。先确认输入符合芯片限制，再独立测输入和参考，检查通道及采样时间。','analog/a11 stm32/adc stm32/impedance stm32/halfdma');
bookT('uart','UART 串口与吞吐','UART','串口乱码 波特率 串口丢包 UART USART 字节帧',
 '串口把字节变成随时间变化的电平。8N1 每字节还要加一个起始位和一个停止位，线上的成本是 10 位。','波特率 115200，连续发送且无额外空隙。传输时间 = 字节数 × 10 / 115200 秒。','每帧字节数',1,200,1,64,n=>(n*10000/115200).toFixed(2)+' ms / 帧，理论上限 '+Math.floor(11520/n)+' 个完整帧 / 秒',
 '每 5 ms 发一次 64 字节，能长期跟上吗？','需要 12800 字节/秒，超过 11520 字节/秒。扩大缓存只能推迟溢出，需减少载荷、降低频率或评估更高波特率。','analog/d9 stm32/uart stm32/idle system/linux-uart');
bookT('rtos','RTOS 与任务截止时间','FreeRTOS','实时操作系统 freertos 任务调度 优先级 超时 中断 卡顿',
 '实时任务关注结果能否按期产生。等待共享资源和更高优先级任务抢占都会消耗本周期预算。','一个 5 ms 截止期内，任务自身占 2 ms，另有 1 ms 抢占。假设本次只有一次阻塞，暂不计额外调度开销。','阻塞时长 ms',0,5,0.5,1,b=>'本次响应 '+(3+b)+' ms，'+(b>2?'超期 '+(b-2):'余量 '+(2-b))+' ms',
 '本次没超时，能证明所有周期都能完成吗？','仍需分析最坏执行时间、抢占次数与最长阻塞，并做负载测试。持续记录抖动和最大值，平均值会掩盖偶发超期。','guide/rtos stm32/rtosport stm32/notify electronics/lock system/deadline');
bookT('linux','Linux 读取与短读','设备读取','Linux read 短读 串口 设备文件 字符设备 驱动 粘包 拆包',
 '从字节流读取时，应用申请的长度与实际读到的长度可能不同。一次读取未必刚好收到一帧，先保存已有字节，再判断是否够解析。',
 '假设已经对齐帧头，每帧固定 12 字节。完整帧数取整除，剩余字节留到下次。','已缓冲字节数',0,48,1,17,n=>Math.floor(n/12)+' 个完整帧，余 '+n%12+' 字节',
 '读到 17 字节，解析完第一帧就清空缓冲区会怎样？','后面 5 字节可能属于下一帧，丢掉会造成错位。还要区分读错误、流结束与超时，核对帧头和校验。','system/linux-syscall system/linux-stream system/linux-driver-rw system/field-packet');
bookT('queue','积压与数据年龄','帧积压','积压延时 图像卡顿 画面延迟 越来越慢 FPS 队列 YOLO 推理慢 FIFO',
 '推理进程仍在不断输出，也可能一直在处理过去的画面。用采样时间和当前时间相减，才能知道控制器看到的画面有多旧。','相机固定 30 帧/秒，单线程串行推理。忽略启动与离散边界，10 秒净积压约为 10 × max(0, 30 − 1000 / 耗时)。','推理耗时 ms',10,100,5,50,t=>'服务能力 '+(1000/t).toFixed(1)+' 帧/秒，10 秒后约积压 '+Math.round(10*Math.max(0,30-1000/t))+' 帧',
 '只保留最新帧能保证图像一定够新吗？','能限制等待区长度，但正在执行的推理仍要花时间。再检查传输、执行器等待和控制截止期，录包与实时控制可以使用不同策略。','system/queue system/field-poll system/executor system/bag');
bookT('qos','ROS 2 的 QoS 与历史深度','QoS','ROS2收不到消息 ROS2收不到图像 QoS 话题不通 订阅者 DDS 消息丢失 发布订阅',
 '节点同名话题并不保证能交换数据。先对照消息类型、发布端提供的服务质量和订阅端请求的条件，再看回调能否及时运行。','假设发布频率 20 Hz，无丢包，KEEP_LAST 历史已满且样本连续。最老与最新样本之间相隔深度减一段时间。','历史深度',1,20,1,5,n=>'样本覆盖 '+(n-1)*50+' ms，不含传输和调度等待',
 '发布端 best effort，订阅端要求 reliable，增大深度有用吗？','可靠性要求不兼容。先运行 ros2 topic info -v 查看两端配置，按实际需求调整。深度控制历史保留数量，无法修复兼容性。','system/pubsub system/qos system/dds system/field-ros');
bookT('tf','TF 与坐标变换','TF 坐标','tf2 ROS2 坐标系 变换 标定 偏移 外参',
 '同一个点，从相机原点和底盘原点量出的数值通常不同。变换需要明确起点、终点、轴向和测量时刻。','假设相机和底盘坐标轴平行，相机中心在底盘原点前方 0.12 m。沿相同前向轴，底盘坐标等于相机读数加 0.12 m。','相机前向距离 cm',0,200,5,50,n=>'底盘前向坐标 '+(n+12)+' cm',
 '偏差始终为 12 cm，先调控制增益合适吗？','先用位置已知的静止目标核对变换方向。反向应减去 12 cm。实际相机光学坐标轴可能不同，还要检查旋转和时间戳。','system/frames system/tf system/se3 system/bag');
bookT('encoder','编码器与轮速','编码器','计数 转速 编码器不准 RPM 测速 脉冲',
 '编码器记录轴的变化。把一段时间内的计数增量除以每圈有效计数，再除以时间，才能得到平均转速。','假定轮端每圈 1000 个有效计数，采样窗口 100 ms。转速 = 增量 / 1000 × 600，单位 rpm。','计数增量',-200,200,5,100,n=>'平均轮速 '+(n*0.6).toFixed(1)+' rpm',
 '读数恰好大了四倍，先查什么？','检查手册给的是每转脉冲数还是四倍频后的计数，确认计数轴和减速比。慢转一圈实测增量，反转检查符号。','stm32/encoder stm32/quad electronics/speed system/diffdrive');
bookT('pid','反馈误差与 PID','PID 控制','PID 控制器 到位 震荡 振荡 稳态误差 比例增益',
 '反馈控制把目标减去实测值得到误差。比例项随当前误差变化，积分项积累历史误差，微分项看变化趋势。先单独观察比例项。',
 '目标 60°，比例系数 2 %/°，输出限制在 ±100%。这里只算一次命令，不推断真实电机的运动。','实测角度 °',0,120,1,55,n=>'误差 '+(60-n)+'°，限幅后命令 '+Math.min(100,Math.max(-100,2*(60-n)))+'%',
 '已收到命令，反馈仍在 55°，允许误差 1°，能算到位吗？','还差 5°。检查反馈是否新鲜，再要求误差与速度持续满足阈值。失联或超时应进入对应故障处理。','system/pid system/trajectory system/field-control');
bookT('odom','差速运动与里程计','里程计','差速小车 左右轮 底盘 odometry 走偏 打滑 SLAM',
 '左右轮前进距离的平均值估计车体中心沿轨迹的路程，差值决定转向。轮径不准会让走直线的指令逐渐变成弧线。',
 '左轮前进 1 m，轮距 0.4 m。假设纯滚动，逆时针为正，航向变化 = (右轮距离 − 左轮距离) / 轮距，单位为弧度。','右轮距离 cm',90,110,1,102,n=>'航向变化 '+((n-100)/40*180/Math.PI).toFixed(2)+'°',
 '两侧编码器读数相同，能断言车沿直线走了吗？','车轮打滑或实际半径不同都会破坏假设。用独立地面标记对照直线终点，再用原地旋转检查轮距。','system/diffdrive system/odometry system/field-odom system/fusion');
bookT('plan','栅格规划与通行间隙','路径规划','路径规划 导航 Nav2 A* 障碍物 碰撞 膨胀层',
 '栅格图中的中心点能通过，不代表整台机器人有足够空间。规划前要把机身外形和定位误差算进去。',
 '直通道宽 80 cm，机器人沿中线直行，两侧各留 5 cm 余量。每侧剩余间隙 = (80 − 车宽) / 2 − 5。','车宽 cm',30,90,2,60,n=>'每侧剩余 '+((80-n)/2-5)+' cm，'+(n<70?'有额外余量':n===70?'刚好达到要求':'余量不足'),
 '直行满足间隙，是否也能原地转弯？','矩形车体转弯时角点会扫过更大的区域。需结合实际轮廓、姿态、地图分辨率与控制误差检查整段轨迹。','system/grid system/astar system/navcost system/moveit');
bookT('iou','检测框与 IoU','IoU','YOLO 目标检测 交并比 图像定位 bbox',
 '两个检测框只要重叠就能说定位准确吗？IoU 用交集面积除以并集面积，既考虑重叠多少，也考虑框占了多大范围。',
 '两个 100 × 100 像素框上下对齐，一个框向右平移 d 像素。d 不超过 100 时，交并比为 (100 − d) / (100 + d)。','水平偏移 px',0,100,5,20,d=>'IoU = '+((100-d)/(100+d)).toFixed(3),
 '横向重叠一半，IoU 是 0.5 吗？','交集宽 50，并集宽 150，高度相同，所以 IoU 约为 0.333。即使框完全重合，也还要核对类别与深度。','system/camera system/iou system/map');
bookT('recall','漏检、召回率与阈值','召回率','漏检 误检 混淆矩阵 精确率 召回率 recall 模型评估',
 '召回率关心真实目标中找回了多少，精确率关心所有报警里有多少是真的。两者分母不同。','独立测试集中有 50 个真实目标，固定 5 个误报。找到的目标数 TP = 50 − 漏检数。这里只看计数关系。','漏检数',0,50,1,10,n=>'召回率 '+(100-2*n)+'%，精确率 '+(100*(50-n)/(55-n)).toFixed(1)+'%',
 '降低阈值一定会让两项同时提高吗？','降低阈值可能减少漏检，也可能增加误报。在验证集选阈值，再在独立测试集上报告结果，并单独检查弱光场景。','system/metrics system/split system/field-learn');
bookT('infer','端侧部署与时延预算','算力选型','算力选型 选板 RK3588 Jetson TOPS 量化 NPU 推理延迟',
 '算力指标不能直接换算成整机响应时间。把采集、排队、推理、后处理和通信分别计时，追踪最慢的样本。','假设各环节串行，截止期 100 ms，除推理外的环节共用 42 ms。以下是单帧预算，未计热降频和额外排队。','推理时间 ms',5,100,1,50,n=>'总计 '+(42+n)+' ms，'+(n>58?'超出 '+(n-58):'余量 '+(58-n))+' ms',
 '一块板的平均推理只需 30 ms，就能通过验收吗？','还要在相同模型、精度、分辨率与持续负载下比较端到端分布、最大值、超时次数和功耗。加速器不支持的算子可能回退到 CPU。','system/quant system/deployment system/perf system/field-regression');
bookT('action','动作时效与失联保护','动作时效','具身智能 VLA 强化学习 模仿学习 过期指令 失联 断连 超时 安全停车',
 '动作来自某一刻的观察。推理结束时场景可能已经变化，所以控制层需要知道原始采样时间和命令是否仍有效。','假定使用同一时基，示例允许数据年龄不超过 120 ms。物体以 0.5 m/s 匀速运动，仅估算延迟期间的位移。','数据年龄 ms',0,300,5,100,n=>'目标已移动 '+(n/2)+' mm，'+(n>120?'拒绝过期指令':'通过时效检查'),
 '命令被拒绝后，机器人会立刻静止吗？','拒绝旧目标和机械制动是两件事。还要定义失联策略、制动限制和恢复条件，分别验证控制命令与实际停车距离。','system/imitation system/vla system/field-guard system/field-regression');

const bookField=id=>bookFields.find(f=>f.id===id);
const bookChapters=['code','code','board','chip','chip','chip','host','host','motion','motion','motion','vision','vision','vision'];
function bookClassify(url){
 const [base,k]=url.split('/');
 if(base==='entry')return bookTopics[k].field.id;
 if(base==='system')return ({program:'code',linux:'host',ros:'host',robot:'motion',ai:'vision'})[sysById[k]?.group];
 if(base==='unit')return bookChapters[Number(k.split('-')[0])-1];
 if(base==='start')return 'print variable units divide branch repeat samples function bits address'.split(' ').includes(k)?'code':(['pin','config','bounce','final'].includes(k)?'chip':'board');
 if(base==='analog'||base==='make')return 'board';
 if(base==='electronics'){
  if('setup draw divide supply scope pcb'.split(' ').includes(k))return 'board';
  if(['speed','gear','drive'].includes(k))return 'motion';
  if(['network','profile'].includes(k))return 'host';
 }
 if(base==='studio')return ({lamp:'board',volt:'board',layout:'board',wheel:'motion',linux:'host',topic:'host',age:'vision'})[k]||'chip';
 if(base==='stm32'&&['schematic','layout','route','review'].includes(k))return 'board';
 return 'chip';
}
function bookIndex(){
 const rows=[],seen=new Set();
 function add(t,kind){
  if(seen.has(t[0]))return;
  seen.add(t[0]);rows.push({url:t[0],title:t[1],tag:t[2],keys:t[3]||'',kind,area:bookClassify(t[0])})
 }
 for(const t of Object.values(bookTopics))add(['entry/'+t.id,t.title,t.field.name,t.keys+' '+t.short],'速查');
 for(const r of edItems())add(r,({guide:'实操',start:'基础',unit:'章节',electronics:'实操',stm32:'实操',studio:'排错',make:'实操'})[r[0].split('/')[0]]);
 for(const r of archAnalogSearchItems())if(r[0].includes('/'))add(r,'基础');
 for(const r of sysSearchItems())if(Object.hasOwn(sysById,r[0].split('/')[1]))add(r,'实验');
 return rows;
}
const bookNorm=s=>String(s).normalize('NFKC').toLowerCase().replace(/[\s·_－-]+/g,'');
// Recognize common learner questions without sending them to a service.
const bookIntents=[
 [/^(怎么学|如何学)?(solidworks|soliworks)(入门|基础|教程|怎么学)?$/,mkLessons.filter(t=>t.area==='mechanics').map(t=>'make/'+t.id)],
 [/小车.*(走偏|跑偏|不走直线)|左右轮.*不一致/,['entry/odom','studio/wheel','system/field-odom']],
 [/(图像|画面|相机|视频).*(慢|延迟|卡|积压)|推理.*(卡顿|积压)/,['entry/queue','system/field-poll','studio/age']],
 [/(串口|uart).*(乱码|丢包|丢帧)/,['entry/uart','stm32/uart','system/linux-uart']],
 [/(ros2?|话题).*(收不到|没消息|没有消息|不通)/,['entry/qos','studio/topic','system/qos']],
 [/(adc|模拟量).*(采集|采样|读数|不准|跳动)/,['entry/adc','stm32/adc','stm32/impedance']],
 [/pwm.*(没有|没|波形|不出|回测|测量)/,['entry/pwm','guide/loopback','stm32/pwm']],
 [/^(怎么学|如何学|学习|入门)?c语言(入门|怎么学|基础)?$/,['start/print','start/variable','start/function']],
 [/^(怎么学|如何学)?stm32(入门|怎么学|基础)$/,['stm32/uses','stm32/select','stm32/cube']],
 [/^(pa|pb|pc|pd)\d{1,2}$/,['pinout']]
];
function bookRank(r,q,intent=[]){
 const pos=intent.indexOf(r.url);
 if(pos>=0)return 20-pos;
 const clean=bookNorm(q),name=bookNorm(r.title),words=bookNorm(r.keys);
 if(!clean)return 1;
 if(name===clean)return 10;
 if(name.startsWith(clean))return 9;
 if(name.includes(clean))return 8;
 if(words.includes(clean))return 7;
 const all=[name,words,bookNorm(r.tag),bookNorm(r.url),bookNorm(bookField(r.area)?.name||'')];
 if(all.some(x=>x.includes(clean)))return 5;
 return q.toLowerCase().trim().split(/\s+/).every(w=>all.some(x=>x.includes(bookNorm(w))))?3:0;
}
function bookFind(rows,q,area='',kind=''){
 const intent=bookIntents.find(([pattern])=>pattern.test(bookNorm(q)))?.[1]||[];
 return rows.filter(r=>(!area||r.area===area)&&(!kind||r.kind===kind))
  .map(r=>[r,bookRank(r,q,intent)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]||(q?Number(b[0].kind==='速查')-Number(a[0].kind==='速查'):0)).map(x=>x[0]);
}
function bookMechanicalLink(f){
 return f.id==='board'?'<a href="#make/model" title="从拆读开源装配开始学习机械设计">SOLIDWORKS</a>':'';
}
function bookLinks(f){
 return f.topics.map(k=>'<a href="#entry/'+k+'">'+bookTopics[k].short+'</a>').join('');
}
function bookSearchBar(){
 return '<form class="bkSearch" role="search" onsubmit="event.preventDefault();bookGo(this.elements.q.value)">'+edIcon('search')+'<input type="search" name="q" autocomplete="off" aria-label="搜索知识点、实验或故障" placeholder="搜知识点、实验或故障，例如 PWM" maxlength="100"><button>搜索</button></form>';
}
function bookGo(q){
 const hash=q.trim()?'#find/'+encodeURIComponent(q.trim()):'#courses';
 if(location.hash===hash)render();else location.hash=hash;
}
function bookResume(progress){
 const id=progress.last;
 // 8-1 is the original empty-state fallback, not evidence of a visit.
 if(id==='8-1'&&!progress.read?.[id]&&!progress.done?.[id]&&progress.scores?.[id]==null)return null;
 return list.find(t=>t.id===id)||null;
}
function bookHome(){
 const last=bookResume(learning);
 return `<div class="bk bkHome">
 <section class="bkBanner"><div class="bkShell"><div class="bkCopy">
 <h1>电子与机器人<span>知识库</span></h1>
 <p>从代码到机器人，查原理、做实验、找故障。</p>
 ${bookSearchBar()}
 <div class="bkShort"><a href="#start/print">零基础第一课 →</a><a href="#plan">学习顺序</a>${last?'<a href="#unit/'+last.id+'">继续阅读</a>':'<a href="#pinout">STM32 引脚图</a>'}</div>
 </div><div class="bkArt">${edBoard()}${edBot()}</div></div></section>
 <div class="bkShell"><div class="bkHeading"><h2>按领域查阅</h2><a href="#courses">全部条目 →</a></div>
 <div class="bkGrid">${bookFields.map(f=>`<section class="bkTile"><a class="bkMain" href="#book/${f.id}">${edGlyph(f.icon)}<h3>${f.name}</h3><span>↗</span></a><p>${f.desc}</p><div class="bkTopics">${bookLinks(f)}${bookMechanicalLink(f)}</div></section>`).join('')}</div>
 <div class="bkHeading"><h2>动手实践</h2><a href="#labs">全部实验 →</a></div>
 <div class="bkTasks">${[['guide/loopback','测一段 PWM 波形','示波器与输入捕获'],['system/field-course','让巡检车在墙前停下','从数据采集到闭环验收'],['system/field-poll','排查画面越跑越慢','Linux 队列与数据时效']].map(([u,n,d])=>'<a href="#'+u+'"><b>'+n+' →</b><span>'+d+'</span></a>').join('')}</div>
 <div class="bkFoot"><a href="#analog">数模电基础</a><a href="#toolbox">工程师工具箱</a><a href="#system/universities">大学公开课</a><a href="#tests">测验与复习</a><a href="#notes">技术笔记</a></div>
 </div></div>`;
}
function bookOverview(){
 return '<section class="bk bkPage"><a href="#home">← 电子学社</a><h1>学习顺序</h1><p>先找到想学的领域，跳过已经会的部分。能独立改一个参数、解释结果，再复现一次故障，就可以往下走。</p>'+
 '<div class="bkGuide">'+bookFields.map(f=>'<div>'+edGlyph(f.icon)+'<div><a href="#book/'+f.id+'"><b>'+f.name+'</b></a><p>'+f.order+'</p></div><a href="#'+f.start+'">'+f.first+' →</a></div>').join('')+'</div>'+
 '<details class="bkFold"><summary>更多学习方式与旧版路线</summary><div class="bkFoot">'+archPlanTracks.map(t=>'<a href="#plan/'+t.id+'">'+safe(t.title)+'</a>').join('')+'<a href="#road">拖拽路线图</a><a href="#path">零基础实践</a></div></details><div class="bkFoot"><a href="#courses">查全部知识点</a><a href="#capstones">做一个项目</a><a href="#resources">学习资料</a></div></section>'
}
function bookArchive(){
 return '<details class="bkFold"><summary>按原章节查阅 · 技术栈总目录</summary><div class="options">'+['全部',...levels].map((n,i)=>'<button onclick="catalog('+(i-1)+')">'+n+'</button>').join('')+'</div><div id="catalog"></div></details>'+
 '<details class="bkFold"><summary>学科知识树与专项课程</summary><div class="bkFoot">'+edAreas.map(a=>'<a href="#courses/'+a[0]+'">'+a[1]+'</a>').join('')+'</div>'+edSpecialGrid()+'</details>'
}
let bookView;
function bookCatalog(area='',q='',kind='',limit=28){
 if(!['速查','基础','章节','实操','实验','排错'].includes(kind))kind='';
 const f=bookField(area);
 bookView={area:f?.id||'',q,kind,limit:Math.min(1000,Math.max(28,Math.trunc(limit)||28)),rows:bookIndex()};
 app.innerHTML=`<section class="bk bkPage"><a href="#home">电子学社</a>${f?' / <a href="#courses">知识库</a>':''}
 <h1>${f?f.name:'知识库'}</h1>
 ${f?`<p>${f.order}</p><div class="bkShort"><a href="#${f.start}">${f.first} →</a>${bookMechanicalLink(f)}${f.areas.map(k=>'<a href="#courses/'+k+'">'+edAreas.find(a=>a[0]===k)[1]+'知识树</a>').join('')}</div>`:''}
 <div class="bkTools"><label>${edIcon('search')}<input aria-label="查找条目" id="bkQuery" type="search" maxlength="100" value="${sysEsc(q)}" placeholder="查找条目或输入故障现象" oninput="bookUpdate('q',this.value)"></label>
 <select aria-label="领域" onchange="bookUpdate('area',this.value)"><option value="">全部领域</option>${bookFields.map(g=>'<option value="'+g.id+'" '+(g===f?'selected':'')+'>'+g.name+'</option>').join('')}</select>
 <select aria-label="类型" onchange="bookUpdate('kind',this.value)"><option value="">全部类型</option>${['速查','基础','章节','实操','实验','排错'].map(k=>'<option '+(kind===k?'selected':'')+'>'+k+'</option>').join('')}</select></div>
 <div id="bkResults">${bookResults()}</div>
 ${bookArchive()}</section>`;
 catalog(-1);
}
function bookResults(){
 const {area,q,kind,limit,rows}=bookView;
 const all=bookFind(rows,q,area,kind);
 const extra=!area&&!kind&&q.trim()?bookFind(bookExtras(),q).filter((r,i,a)=>a.findIndex(x=>x.url===r.url)===i).slice(0,5):[];
 const extras=extra.length?'<div class="bkFoot">'+extra.map(r=>'<a href="#'+r.url+'">'+safe(r.title)+'</a>').join('')+'</div>':'';
 if(!all.length&&extra.length)return '<p>相关工具和资料</p>'+extras;
 const intro=extras+'<p class="bkCount" role="status">'+all.length+' 个条目'+(q?' · '+safe(q):'')+'</p>';
 if(!all.length)return intro+'<p>换一个短词试试，例如“串口”或“延迟”。</p><div class="bkShort"><a href="#courses" onclick="if(location.hash===this.hash)bookCatalog()">清除筛选</a><button onclick="edOpen(\'find\');$(\'#edQuery\').value=bookView.q;$(\'#edHits\').innerHTML=edResults(bookView.q)">查全站工具与资料</button></div>';
 return intro+'<div class="bkList">'+all.slice(0,limit).map(r=>'<a href="#'+r.url+'"><span>'+r.kind+'</span><b>'+safe(r.title)+'</b><small>'+safe(bookField(r.area).name)+'</small></a>').join('')+'</div>'+
 (all.length>limit?'<button class="bkMore" onclick="bookUpdate(\'limit\','+(limit+40)+')">再显示 '+Math.min(40,all.length-limit)+' 项</button>':'');
}
function bookUpdate(key,v){
 bookView[key]=v;
 if(key!=='limit')bookView.limit=28;
 if(key==='area'){bookCatalog(v,bookView.q,bookView.kind);bookPermalink();return}
 $('#bkResults').innerHTML=bookResults();
 bookPermalink();
}
function bookQuery(param){
 let q='';
 try{q=decodeURIComponent(param||'').slice(0,100)}catch{}
 bookCatalog('',q);
}


const bookSources={
 pwm:['ST · STM32 通用定时器应用笔记（英文）','https://www.st.com/resource/en/application_note/an4776-generalpurpose-timer-cookbook-for-stm32-microcontrollers-stmicroelectronics.pdf'],
 linux:['Linux · read(2) 手册（英文）','https://man7.org/linux/man-pages/man2/read.2.html'],
 qos:['ROS 2 Humble · QoS 兼容性（英文）','https://github.com/ros2/ros2_documentation/blob/humble/source/Concepts/Intermediate/About-Quality-of-Service-Settings.rst'],
 tf:['ROS 2 Humble · tf2（英文）','https://docs.ros.org/en/humble/Concepts/Intermediate/About-Tf2.html'],
 recall:['Google · 精确率与召回率（中文）','https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=zh-cn']
};
function bookPlot(t,v){
 const shapes={
  queue:()=>{
   const pending=Math.max(0,30-1000/v)*10;
   const processed=300-pending;
   return '<g fill="currentColor" stroke="none" font-size="13"><text x="12" y="19">10 秒到达 300 帧</text><rect x="12" y="31" width="'+processed+'" height="23" rx="2"/><rect x="'+(12+processed)+'" y="31" width="'+pending+'" height="23" rx="2" fill="#ef9338"/><text x="12" y="80">已处理 ≈ '+Math.round(processed)+' 帧</text><text x="185" y="80">待处理 ≈ '+Math.round(pending)+' 帧</text></g>'
  },
  pwm:()=>'<path d="M10 80H330M10 18H330" stroke-dasharray="4 5" opacity=".25"/><path d="'+(v===0||v===100?'M10 '+(v?18:80)+'H330':'M10 80'+('v-62h'+1.6*v+'v62h'+1.6*(100-v)).repeat(2))+'" stroke-width="3"/>',
  iou:()=>'<rect x="70" y="5" width="90" height="90" fill="currentColor" fill-opacity=".12"/><rect x="'+(70+v*.9)+'" y="5" width="90" height="90" stroke="#ee8a24" fill="#ee8a24" fill-opacity=".24"/>',
  rc:()=>'<path d="M10 10V90H330" opacity=".35"/><path d="M10 90'+Array.from({length:60},(_,i)=>' L'+(10+(i+1)*5.25)+' '+(12+78*Math.exp(-(i+1)/10))).join('')+'" stroke-width="2.5"/><circle fill="currentColor" cx="'+(10+v*5.25)+'" cy="'+(12+78*Math.exp(-v/10))+'" r="5"/>',
  pcb:()=>Array.from({length:v},(_,i)=>'<circle cx="'+(170+(i-(v-1)/2)*16)+'" cy="50" r="5" stroke-width="3"/>').join(''),
  array:()=>Array.from({length:6},(_,i)=>'<rect x="'+(10+i*54)+'" y="27" width="48" height="46" rx="4" '+(i>3?'stroke-dasharray="4 4" ':'')+'fill="currentColor" fill-opacity="'+(v===i ? .25 : 0)+'"/><text x="'+(34+i*54)+'" text-anchor="middle" y="56" stroke="none" fill="currentColor">'+i+'</text>').join(''),
  bits:()=>Array.from({length:8},(_,i)=>'<rect x="'+(10+i*40)+'" y="27" width="36" height="46" rx="4" fill="currentColor" fill-opacity="'+(v===7-i ? .25 : 0)+'"/><text x="'+(28+i*40)+'" y="56" text-anchor="middle" stroke="none" fill="currentColor">'+((9|1<<v)>>(7-i)&1)+'</text>').join('')
 };
 return (Object.hasOwn(shapes,t.id)?'<svg viewBox="0 0 340 100" fill="none" stroke="currentColor" aria-hidden="true">'+shapes[t.id]()+'</svg>':'')+'<strong>'+safe(t.solve(v))+'</strong>';
}
function bookSlide(id,v){
 const t=bookTopics[id];
 if(!Number.isFinite(v)||v<t.min||v>t.max)return;
 $('#bkVal').textContent=v;
 $('#bkReadout').innerHTML=bookPlot(t,v);
}
function bookEntry(id){
 if(!Object.hasOwn(bookTopics,id))return bookCatalog();
 const t=bookTopics[id],f=t.field,rows=bookIndex(),source=bookSources[t.id];
 app.innerHTML=`<article class="bk bkPage bkArticle">
 <div class="bkCrumb"><a href="#courses">知识库</a> / <a href="#book/${f.id}">${f.name}</a></div>
 <h1>${t.title}</h1><p>${safe(t.why)}</p>
 <section class="bkExample"><h2>动手算一算</h2><p>${safe(t.rule)}</p>
 <label for="bkRange">${t.label}<output id="bkVal">${t.value}</output></label>
 <input type="range" id="bkRange" min="${t.min}" max="${t.max}" step="${t.step}" value="${t.value}" oninput="bookSlide('${id}',this.valueAsNumber)">
 <div class="bkEnds"><span>${t.min}</span><button onclick="$('#bkRange').value=${t.value};bookSlide('${id}',${t.value})">恢复示例</button><span>${t.max}</span></div>
 <div id="bkReadout" aria-live="polite">${bookPlot(t,t.value)}</div></section>
 <h2>检查理解</h2><p>${safe(t.ask)}</p><details class="bkFold"><summary>查看解析</summary><p>${safe(t.answer)}</p></details>
 <h2>深入学习与实操</h2>${edList(t.links.map(url=>{const r=rows.find(x=>x.url===url);return [url,r.title,r.tag]}))}
 <div class="bkFoot">${source?'<a target="_blank" rel="noopener noreferrer" href="'+source[1]+'">'+source[0]+' ↗</a>':''}<a href="#system/sources">中文资料与原文</a><a href="#notes">技术笔记</a></div>
 <h2>同领域速查</h2><div class="bkTopics">${f.topics.filter(k=>k!==id).map(k=>'<a href="#entry/'+k+'">'+bookTopics[k].short+'</a>').join('')}</div></article>`;
}
function bookPractice(){
 return '<section class="bk bkPage bkPractice"><a href="#home">← 电子学社</a><h1>实践中心</h1><p>选择一个实验，先预测，再改参数，最后用读数检验判断。</p><div class="bkTasks">'+
 [['system','系统课程实验册','编程、Linux、ROS 2、控制与 AI'],['stepper','代码单步调试台','看 GPIO、中断、DMA 和任务切换'],['toolbox','工程师工具箱','从分压、脉宽到轮速的工程计算'],['stm32','STM32 实验','配脚、外设和板级联调'],['system/field-course','巡检机器人','从通信协议到停车验收'],['studio','故障排查','对比正常与故障现象']].map(([u,n,d])=>'<a href="#'+u+'"><b>'+n+' →</b><span>'+d+'</span></a>').join('')+'</div><div class="bkFoot"><a href="#bench">闭环仿真</a><a href="#trace">逐帧实验</a><a href="#drive">差速底盘</a><a href="#tests">测验与复习</a><a href="#capstones">项目作品</a></div></section>'
}


function bookRestore(param){
 const filters=new URLSearchParams(param||'');
 bookCatalog(filters.get('area')||'',(filters.get('q')||'').slice(0,100),filters.get('kind')||'',Number(filters.get('limit')));
}
function bookPermalink(){
 const {area,q,kind,limit}=bookView;
 const params=new URLSearchParams({area,q,kind,limit});
 history.replaceState(null,'','#lookup/'+params.toString());
}


