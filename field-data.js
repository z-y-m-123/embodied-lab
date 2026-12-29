// University references are links, not imported lecture materials.
Object.assign(sysRefs,{
 ucs50:['Harvard CS50x · 2025 Sections','https://cs50.harvard.edu/x/2025/sections/','大学课程 · 英文 · YouTube 合集','先看 C、数组、内存、数据结构；本站练自己的二进制协议'],
 umissing:['MIT Missing Semester · 2026','https://missing.csail.mit.edu/2026/','大学课程 · 英文 · YouTube 录播入口','Shell、调试、性能、Git 与工程质量'],
 uxv6:['MIT 6.1810 · Operating System Engineering 2025','https://pdos.csail.mit.edu/6.S081/2025/overview.html','大学课程 · 英文','xv6 RISC-V 实验；不是 Linux 驱动 API 教程'],
 ucircuits:['MIT 6.002 · Circuits and Electronics','https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/video_galleries/video-lectures/','MIT OCW · 英文公开视频','电路与电子学的经典课，器件参数另查当前手册'],
 ucornell:['Cornell ECE 4760/5730 · Microcontrollers','https://ece4760.github.io/','大学课程 · 英文 · 录播入口','RP2040 等实物实验；不是 STM32 HAL 指令教程'],
 ucam:['Cambridge · Mobile Robot Systems','https://www.cl.cam.ac.uk/teaching/2627/MRS/','大学课程 · 英文 · 公开预录视频','自主系统、控制、定位、规划、多机器人'],
 ucamvideo:['Cambridge Mobile Robot Systems · 预录视频','https://www.youtube.com/playlist?list=PLaTKfS3-bDpDyOwrxLcQRGxY9XJw33ANo','课程页链接的 YouTube 合集','以课程页标注为准；地区网络访问可能受限'],
 ueth:['ETH Zürich · Programming for Robotics (ROS) 2','https://www.youtube.com/watch?v=jYqDnuxTwK8','大学实验室公开录播 · 英文 · 2017','ROS 1（不是 ROS 2）；仅借鉴节点、接口、仿真组织方式，安装按 ROS 2 官方文档'],
 uuef:['University of Eastern Finland · Robotics & ROS 2 Essentials','https://github.com/henki-robotics/robotics_essentials_ros2','大学合作课程 · 英文开源项目','2024 ROS 2/Gazebo 实验；安装版本按该仓库'],
 umobile:['Northwestern · Modern Robotics 第13章','https://modernrobotics.northwestern.edu/chapters/chapter13/','作者官网 · 英文 · YouTube Playlist','轮式移动机器人建模、控制、里程计'],
 uunder:['MIT · Underactuated Robotics','https://underactuated.mit.edu/','大学课程 · 英文 · 视频链接','动力学、最优控制、走跑飞行；需要数学与控制基础'],
 ucv:['Stanford CS231n · Deep Learning for Computer Vision','https://cs231n.stanford.edu/','大学课程 · 英文','往年公开视频；2026 当期录播要求选课权限，勿误称全部公开'],
 url:['UC Berkeley CS285 · Fall 2023 Deep RL','https://rail.eecs.berkeley.edu/deeprlcourse-fa23/','大学课程 · 英文 · 历届公开视频','模仿学习、RL、离线和模型式 RL；先掌握 Python、概率、线代']
});
const fieldPhases=[
 ['foundation','01 · 从代码到 MCU 数据合同','定义字节、时钟、边界和失败行为。'],
 ['transport','02 · 从 Linux 调度到 ROS 2','用可观察的接口和时效契约连接上下位机。'],
 ['motion','03 · 机器人估计和运动闭环','数字模型先闭环验证，再决定是否迁移实物。'],
 ['learning','04 · 从数据、训练到系统验收','学习模块不直接替代安全条件；复现实验与拒绝发布。']
];
const fieldRefs=[
 ['编程与工程工具',['ucs50','umissing'],'课程提供编程基础和工程工具的练习安排；本站把它们用于独立协议与时效测试。','field-packet'],
 ['电路与嵌入式',['ucircuits','ucornell'],'先建模、测波形，再通过实际设计任务验证。本站的 MCU 守护器是可在电脑验证的逻辑，实际接线另练。','field-guard'],
 ['Linux 操作系统',['uxv6','umissing'],'理解文件、进程、同步、系统调用和内核，区分 xv6 与 Linux。','linux-workshop'],
 ['ROS 与系统集成',['uuef','ueth','ucam','ucamvideo'],'关注接口、仿真和独立功能包，旧 ROS 1 只作为架构史参考。','field-ros'],
 ['机器人学',['umobile','uunder'],'将运动学、动力学和控制拆为可推导、可测试的模型；从轮式扩展到云台、足式、飞行与机械臂。','field-odom'],
 ['机器学习与机器人学习',['ucv','url'],'训练/测试与项目交付优先；暂用自建合成数据实现可复现基线，后续再做视觉、模仿与 RL。','field-learn']
];
function fieldAdd(d){
 sysL(d.group,d.id,d.title,d.pre,d.explain,d.fields,d.solve,d.steps[0].why,d.steps[0].cmd,d.pass,d.trap,d.quiz[0],d.refs);
 Object.assign(sysLessons.at(-1),{level:'project',kind:'guided',workshop:{...d,track:'field'}});
 sysOrder[d.group]+=' '+d.id;
}
const flF=sysF,flR=sysR,flS=lwS,flQ=lwQ;
const flC=lwCell;
fieldAdd({group:'program',id:'field-packet',phase:'foundation',title:'工程数据合同：C++ 与 Python 同一个二进制帧',pre:'C 数组、位运算、C++ 入门、Linux 编译工具',
 explain:'我们原创的巡检车协议不是直接把 C struct 发送出去，而是固定 12 B：帧头 A5、序号 u8、采样时刻 u32 毫秒、前方距离 u16 毫米、有符号速度 i16 mm/s、CRC16 CCITT（初值 FFFF、poly 1021）。多字节显式小端；CRC 覆盖前 10 B，尾部 2 B 小端。该协议只用于教学；真实机器人还应定义长度、版本、时钟同步、超时、复位和流重同步。',
 concepts:[['序号','8 位序号会从 255 回 0；不能将 seq 简单作绝对时间。'],['时间戳','采样时刻，不是接收时刻；同一时钟域才能直接相减。'],['CRC','检测传输错误，不等于认证或加密；错误帧拒绝发布。'],['数据合同','距离毫米、速度毫米/秒、时间毫秒；上位机内部转换为 SI。']],
 fields:[flF('序号','',7,0,255),flF('距离','mm',850,0,1500,50),flF('速度','mm/s',-100,-300,300,50),flF('翻转距离低字节 bit0','0/1',0,0,1)],
 solve:([s,r,v,f])=>{let p=fieldPacket(s,120,r,v,f);return flR([['帧长',p.b.length,'B'],['CRC 验证',p.valid?'通过':'拒绝',''],['十六进制',p.b.map(n=>n.toString(16).padStart(2,'0')).join(' '),'']],['显式打包前 10 B','计算 CRC16 并附加','接收验证，不通过时丢弃'],{cells:p.b.map((b,i)=>flC(['头','seq','t0','t1','t2','t3','d0','d1','v0','v1','crc0','crc1'][i],b.toString(16).padStart(2,'0'),!!(f&&i===6)))})},
 steps:[flS('解包合同，先在纸上算','例如 850 mm=0x0352，小端放 52 03；-100 的 16 位二补码 FF9C，小端 9C FF。输入速度负值只是协议可表达，巡检车守护器另有前进限速。','# 下载本项目 ZIP 后，解压进入 inspection 实训目录\npython3 telemetry.py','帧 a5077800000052039cff7863；收到 (7,120,850,-100)。'),
 flS('运行真实 C++ 编码器','std::array 固定帧长，put/get 显式移位，不依赖 struct padding。CRC 循环逐字节验证。','c++ -std=c++17 -Wall -Wextra -Werror packet.cpp -o packet\n./packet','与 Python 输出相同 hex；PASS: CRC bit flip rejected。'),
 flS('跨语言复现故障','打开 telemetry.py，parse 校验帧头、长度和 CRC，故意翻转数据，不重新计算 CRC。','python3 -c "from telemetry import *; p=bytearray(encode(7,120,850,-100)); p[6]^=1; parse(p)"','ValueError: bad frame；不得输出正常距离。'),
 flS('自己新增边界输入','修改独立实验副本，把 seq=255、stamp=4294967295、距离 0 与速度 -300 编码，Python 解码对照。注意 32 位时钟 wrap 的处理留到下一节。','python3 -c "from telemetry import *; print(parse(encode(255,4294967295,0,-300)))"','(255, 4294967295, 0, -300)。')],
 pass:'提交 C++ 与 Python 逐字节一致的 hex、坏帧错误和边界向量；说明为什么没有直接 memcpy struct。',
 trap:'CRC 通过不保证数据新鲜；帧长固定不等于具备串口重同步；不要把毫米误传为米。',
 quiz:[flQ('850 mm 两字节小端？',['03 52','52 03','85 00'],1,'0x0352 低字节在前。'),flQ('CRC 通过是否说明 500ms 前数据还可用？',['是','不需要看时钟','否'],2,'完整性与时效是不同契约。'),flQ('为什么不直接发送 struct？',['布局/对齐/大小端可能不同','C++ 不支持结构体','CRC 不可计算'],0,'显式编码使跨平台格式可验证。')],
 refs:['ucs50','umissing','ccn','c'],files:['packet.cpp','telemetry.py'],passLinks:['struct','integer','field-guard']});
fieldAdd({group:'program',id:'field-guard',phase:'foundation',title:'下位机控制保护：过期命令、时钟回绕与限速',pre:'二进制帧、uint32_t、基本实时性',
 explain:'巡检车上位机计算速度建议，但下位机负责每 20ms 检查命令时间与范围。有些命令到得很晚，即使 CRC 正确也不能执行。用同一单调 tick 域的 uint32_t 差值处理 wrap，TTL=120 ms，窗口小于 2^31 ms。age>120 拒绝；未来时间戳、无效 bit、负向速度和超 300 mm/s 全拒绝。实际跨机不能直接比较未同步的时间戳；需局部接收时刻和明确时钟映射。此函数仅输出软件目标速度，不是急停认证或真正制动。',
 concepts:[['时效不是连接状态','通信连接仍活着，也可能一直传旧指令。'],['回绕','unsigned 模 2^32 差值在有限窗口可用。'],['安全输出与实测','命令设 0 后机械运动不会瞬间停止，还要考虑制动距离、驱动使能、独立安全机制。']],
 fields:[flF('当前时刻相对命令','ms',100,-20,240,10),flF('速度建议','mm/s',200,-100,400,50),flF('帧有效','0/1',1,0,1),flF('跨 uint32 wrap','0/1',0,0,1)],
 solve:([delta,speed,valid,wrap])=>{let stamp=wrap?0xfffffff6:1000,r=fieldGuard((stamp+delta)>>>0,stamp,120,valid,speed);
 return flR([['无符号年龄',r.age,'ms'],['执行目标',r.cmd,'mm/s'],['判定',r.cmd===speed&&valid&&r.age<=120&&speed>=0&&speed<=300?'接受':'停止目标','']],['接收完整帧','单调时钟与期限检查','速度限幅合同（拒绝越界）','交给独立控制环'],{cells:[flC('valid',valid?'true':'false',!valid),flC('age',r.age+'ms',r.age>120),flC('setpoint',r.cmd)]})},
 steps:[flS('在电脑验证纯 C 保护函数','guard.c 与 MCU HAL 无关，使用 stdint 和 bool；command_at 可单独单元测试。先不接任何电机。','cc -std=c11 -Wall -Wextra -Werror guard.c -o guard\n./guard','PASS: deadline, future stamp, tick wrap, invalid command, speed limit。'),
 flS('边界由需求定义','读 assert：120ms 被接受，121ms 被拒绝；未来 stamp 被拒绝。明确系统是否应该使用 >= 或 >，本实验定义 >120。',' # 在副本将 age 120 边界改 121，预测每个 assert','能解释为什么 off-by-one 会改变控制合同。'),
 flS('把逻辑迁移到 MCU 的位置','画 STM32 TIM 20ms 周期触发，ISR 只发布标志，由确定性的控制任务读取快照；通信 RX/DMA 更新缓冲，控制任务原子/锁保护读取。不在 IRQ 执行重日志或阻塞。',' # 仅软件设计：写出 TIM / RX / guard / PID / drive 分工','能标注 ISR、任务、tick、超时，以及实际电机安全测试不能省略。'),
 flS('实际闭环时验证响应，不只看零目标','在后面的 pipeline 模型给通信中断，检查所有 stale tick 的 cmd 均为 0，以及 v 逐渐下降。','python3 pipeline.py --outage --csv outage.csv','输出 stale>0；CSV 记录命令与速度的差异。')],
 pass:'给出 120/121ms、回绕、未来时间戳、通信断开五种对照，区分软件目标速度与真实停止。',
 trap:'不能拿不同设备的 uptime 直接相减；零速度目标不代表实际停止；实物需限速、联锁、安全设计与实测。',
 quiz:[flQ('age=121ms、TTL=120ms，CRC 正确怎么办？',['继续执行','目标速度置零','更改 CRC'],1,'已过时，必须走期限策略。'),flQ('命令速度 0 后，机器人一定立即静止？',['否','是','与制动无关'],0,'机械制动有惯性、电流限制与时间。'),flQ('MCU 和 Linux 未同步时钟，能直接减两个 tick？',['能','看 CRC','不能'],2,'需明确映射或以本地收包期限为基础。')],
 refs:['ucornell','uxv6','freertos','st'],files:['guard.c'],passLinks:['deadline','linux-uart','field-poll']});
fieldAdd({group:'linux',id:'field-poll',phase:'transport',title:'Linux 数据管道：等待可读、积压与最新帧策略',pre:'Linux 应用实验、短读、monotonic 期限',
 explain:'传感器每 S ms 生成一帧，单推理线程每 P ms 完成一个；P>S 时 FIFO 待处理持续增长。latest 模式不杀死正在处理的帧，而在待处理区用新帧替换旧帧（容量最多 1）；它只限制排队，不保证端到端期限。selectors/poll 等待 fd 就绪，固定总期限防止忙等。本站将延迟从采样时刻一直跟到控制 tick，记录队列、丢弃和 stale。',
 concepts:[['吞吐','到达率 1000/S，服务能力 1000/P，单位 Hz。'],['最坏延时','服务中 + 等待 + 通信 + 控制调度，都要计入。'],['FIFO / latest','离线录包和控制实时流可有不同策略；不能盲目丢掉需要完整数据的路径。']],
 fields:[flF('采样周期','ms',20,20,200,20),flF('推理周期','ms',80,20,200,20),flF('待处理策略','0=FIFO 1=latest',0,0,1),flF('通信中断','0/1',0,0,1)],
 solve:([s,p,m,o])=>{const r=fieldSim({sample:s,latency:p,mode:m,outage:o});return flR([['待处理最大',r.maxQ,'帧'],['主动丢弃',r.dropped,'帧'],['最大数据年龄',r.maxAge,'ms'],['过期/无数据周期',r.stale,'/250']],['采样时间记录','推理单服务器 → 等待区','结果抵达或中断丢失','控制按原采样时间拒绝过期'],{series:[{name:'帧年龄 ms（-1=未收）',values:r.trace.map(x=>x[3])},{name:'TTL 120ms',values:r.trace.map(()=>120)}],unit:'20ms/tick，5s'})},
 steps:[flS('本地传输实验','不连接任何网络设备。telemetry.py 使用 socketpair 模拟流，select 等待可读，.recv 处理短读，deadline 用 monotonic。','python3 telemetry.py','返回完整帧，缺失帧 TimeoutError 被捕获。'),
 flS('复现积压','服务速率 12.5Hz、到达 50Hz。实际运行模型，观察 max_q 与 stale。','python3 pipeline.py --sample 20 --latency 80 --mode fifo --csv fifo.csv','max_q=187，stale_ticks=247；不把结果当实际 PC 推理基准。'),
 flS('改为 latest，重新运行','只改变待处理策略，保持输入、延迟、控制规则一致。CSV 可用 libreoffice 或 Python 画图。','python3 pipeline.py --sample 20 --latency 80 --mode latest --csv latest.csv','max_q=1，stale_ticks=65；仍有过期，不应声称彻底解决。'),
 flS('引入通信停止','模拟 1000≤t<2500ms 结果被丢弃，队列策略不能恢复断链；按真实控制期限拒绝旧帧。','python3 pipeline.py --outage --csv gap.csv','blocked>0，stale>0；fresh=false 时命令全为 0。')],
 pass:'提交三份 CSV，对比队列峰值、年龄、stale、主动丢帧与恢复；解释为什么“平均 FPS”不是控制可用性。',
 trap:'latest 不是取消当前推理；不能拿平均推理时间证明硬实时；真实应用还要测调度和时钟同步。',
 quiz:[flQ('20ms 采样、80ms 推理，服务跟不上吗？',['跟得上','跟不上，到达 50Hz 服务 12.5Hz','二者同速'],1,'FIFO 在持续输入时增长。'),flQ('latest 是否一定无过期？',['一定','无需 TTL','不一定'],2,'在途服务和通信延迟仍存在。'),flQ('控制时效采用哪个时刻？',['原采样时刻','收到结果时刻冒充采样','打印日志时刻'],0,'这样才能体现排队造成的旧数据。')],
 refs:['umissing','uxv6','lwman','ask'],files:['telemetry.py','pipeline.py'],passLinks:['linux-stream','perf','field-ros']});
fieldAdd({group:'ros',id:'field-ros',phase:'transport',title:'独立 ROS 2 功能包：数据话题、监控和失联判定',pre:'ROS 2 Humble 节点、Topic、QoS；Linux 工作区',
 explain:'本项目提供两个 rclpy 节点 Source 与 Monitor。Source 每 40ms 发 [seq, stamp_ms, range_mm]，Monitor 每 20ms 发 FRESH/STALE；QoS depth=1 + BEST_EFFORT + VOLATILE，只要求当前数据，应用仍需检查时效。只用 /edusoc_inspection/frame 与 /edusoc_inspection/status，不发布 /cmd_vel，不接真实机器人。Int64MultiArray 是教学快捷接口，产品应自定义带单位和 timestamp 的消息；本例 monotonic_ns 仅同机使用，不与其他设备时间比较。',
 concepts:[['package.xml / setup.py','依赖声明与 entry_points；colcon 安装后由 ros2 run 解析。'],['QoS','depth 限制中间件历史，不等于应用队列策略；发布订阅兼容才能交换。'],['状态','FRESH 表示该监控合同，不表示机器人已到位、已停车或安全。']],
 fields:[flF('数据年龄','ms',40,0,240,20),flF('Source 在线','0/1',1,0,1),flF('最后帧有效','0/1',1,0,1),flF('发布/订阅 QoS 兼容','0/1',1,0,1)],
 solve:([a,online,valid,q])=>{let fresh=valid&&a<=120;return flR([['状态（含已有历史）',fresh?'FRESH':'STALE',''],['未来新帧',online&&q?'可达（假设）':'不可达',''],['停止 Source 后',online&&q?'持续监控':'到期后 STALE','']],['Source → frame topic','DDS QoS 匹配 / 历史','Monitor → 20ms 检查 → status'],{cells:[flC('Source',online?'ON':'OFF',!online),flC('DDS',q?'match':'mismatch',!q),flC('age',a+'ms',!fresh),flC('status',fresh?'FRESH':'STALE',!fresh)]})},
 steps:[flS('确认环境、建立独立工作区','Ubuntu 22.04/ROS 2 Humble 已按官方文档安装后运行，未安装先看站内 ROS 2 路线。用独立 ROS_DOMAIN_ID 和本站命名空间，不连接实物。','source /opt/ros/humble/setup.bash\nmkdir -p "$HOME/edusoc-inspect-ws/src"\n# 在已解压的实训包根目录运行以下命令\ncp -r ros2/edusoc_inspection "$HOME/edusoc-inspect-ws/src/"','新工作区 src/edusoc_inspection 下有 package.xml、setup.py、Python 包。'),
 flS('构建、启动 Monitor','终端 A 使用相同 ROS_DOMAIN_ID（示例 42，确保不与现有系统冲突），source underlay 并构建。','cd "$HOME/edusoc-inspect-ws"\nsource /opt/ros/humble/setup.bash\nexport ROS_DOMAIN_ID=42\ncolcon build --packages-select edusoc_inspection\nsource install/setup.bash\nros2 run edusoc_inspection monitor','构建成功且 monitor 持续运行；此时无采样，状态 STALE。'),
 flS('启动 Source，观察话题','另开 B/C 两个终端，各自 source 同样环境并设相同 domain。B 运行 source；C echo status，topic info -v 查看 QoS。','source /opt/ros/humble/setup.bash\nsource "$HOME/edusoc-inspect-ws/install/setup.bash"\nexport ROS_DOMAIN_ID=42\n# B 终端\nros2 run edusoc_inspection source\n# C 终端（同样 source 与 domain）\nros2 topic echo /edusoc_inspection/status','正常同机时通常持续 FRESH；具体 ROS 调度需实测。'),
 flS('注入断流，录下证据','在 B Ctrl+C 停止 Source，观察 C 的状态转 STALE；重新运行 B 恢复。Ctrl+C 结束各教学节点。避免把监控状态误当成电机命令。','ros2 topic info /edusoc_inspection/frame -v\n# 停止 Source 后观察 status，再重新启动','记录节点名、QoS、STALE 与恢复 FRESH；没有 ROS 环境则未运行。')],
 pass:'提交 colcon 日志、节点列表、QoS 输出、停止 Source 前后状态与恢复对照；只标记仿真/软件环境，不算真机。',
 trap:'不要把 ROS1 catkin、roscpp 教程直接用于 Humble；QoS 兼容也不保证时效；不要把演示节点连真实 /cmd_vel。',
 quiz:[flQ('Source 停止但最后帧还很新，状态立即 STALE 吗？',['必然立即','不一定，要等帧期限','一直 FRESH'],1,'监控依据数据年龄，而非连接瞬态。'),flQ('旧 ETH ROS1 公开视频可直接用来安装 Humble？',['可以','照抄 catkin','不可以按 ROS2 版本核对'],2,'架构思想可借鉴，API 和构建不同。'),flQ('status 是 FRESH，说明什么？',['当前数据满足此监控时效合同','真实机器人安全','电机已经到位'],0,'不能从单层状态扩大推断。')],
 refs:['uuef','ueth','ucam','ros','fish'],files:['ros2/edusoc_inspection/package.xml','ros2/edusoc_inspection/setup.py','ros2/edusoc_inspection/setup.cfg','ros2/edusoc_inspection/edusoc_inspection/nodes.py'],passLinks:['package','qos','dds','field-odom']});
fieldAdd({group:'robot',id:'field-odom',phase:'motion',title:'差速运动学和标定：轮子偏差如何累积成轨迹误差',pre:'弧度、长度单位、二维坐标与三角函数',
 explain:'左右轮增量距离 dl/dr，车轮间距 b。车体中心移动 ds=(dl+dr)/2，转角 dθ=(dr-dl)/b。以中点角 θ+dθ/2 积分 x/y；仅对小步长近似。右轮每步多 2%（编码器标定或实际轮径不同）时，即使命令直行也积累 yaw 和横移。这个二维里程计任务与机械臂位姿、云台角度偏差的共性是参数误差会积累，差异在于约束和坐标系。',
 concepts:[['车体系 vs 世界系','轮增量首先属于车体，累加到世界坐标要旋转。'],['标定与验证','用一组已知距离/角度估计尺度，再用未参与标定的轨迹判断是否泛化。'],['局限','轮滑、运动模型误差和编码器量化没有被完整建模；不能将理想里程计当真值。']],
 fields:[flF('右轮尺度','%',102,95,105),flF('轮距','m',.30,.20,.50,.05),flF('步数','每步左轮 1cm',100,20,200,20)],
 solve:([r,b,n])=>{let o=fieldOdom(r,b,n);return flR([['末端世界 X',sysN(o.x),'m'],['横移 Y',sysN(o.y),'m'],['累计 yaw',sysN(o.theta*180/Math.PI),'°'],['与理想直行距离',sysN(Math.hypot(o.x-n*.01,o.y)),'m']],['编码器增量 → 轮距模型','计算 ds/dθ','中点方向积分 → 与真值比较'],{xy:o.points.filter((_,i)=>i%Math.max(1,Math.floor(n/20))===0||i===n),connect:true})},
 steps:[flS('手算一小步','b=.30m、dl=.010m、dr=.0102m，ds=.0101m、dθ=.0006667rad。预测向左转（正 yaw）再跑代码。','python3 odometry.py','尺度一致 x≈1m，y=0；+2% 尺度时 y≈0.03365m，yaw≈0.06667rad。'),
 flS('独立复现轨迹','修改参数，不改积分公式；分别计算 95%、100%、105%，比较符号和弯曲程度。','python3 -c "from odometry import run; print(run(right_scale=.95)); print(run()); print(run(right_scale=1.05))"','负、零、正横移；误差随步数积累。'),
 flS('用留出轨迹检验','假设测得直行 1m 时有偏航，先通过独立短轨迹估计轮尺度，再用 2m 或反方向路线验证，而不是每段都手调到对齐。','python3 -c "from odometry import run; print(run(right_scale=1.02,ticks=200)); print(run(right_scale=1,ticks=200))"','偏差 2m 组更大；尺度修正后理想 2m 组接近零横移。'),
 flS('迁移到三维场景','将世界/车体/轮坐标分别画图，说明云台使用角度反馈，机械臂用多关节正运动学，飞行器需姿态和动力学；不要把差速模型套到全部机器人。',' # 使用本实验坐标图说明哪一项是轮距，哪一项是尺度','提交坐标图和至少两个其他场景迁移差异。')],
 pass:'交付手算 dθ、三组轨迹、留出验证与单位/坐标图；不把模型误差写成实测误差。',
 trap:'轮距和轮径尺度不可混为同一参数；度与弧度不能混用；不能用同一组点标定又声称独立精度。',
 quiz:[flQ('右轮走得略多，坐标约定下 yaw 正负？',['正','负','永远零'],0,'(dr-dl)/b 为正。'),flQ('角度计算 dθ 的单位？',['度','弧度','毫米'],1,'长度比为弧度（小转角）。'),flQ('验证标定最重要的证据？',['只看参与拟合的路线','动画很好看','用未参与标定的轨迹测误差'],2,'独立验证才有意义。')],
 refs:['umobile','ucam','mr','uunder'],files:['odometry.py'],passLinks:['diffdrive','se3','field-control']});
fieldAdd({group:'robot',id:'field-control',phase:'motion',title:'停车闭环：采样、延迟、标定误差和有限制动同时存在',pre:'速度、距离、时效保护、Linux 队列模型',
 explain:'原创走廊模型用共享时钟：墙 x=1m，停车目标 x=.85m（预留 15cm），dt=20ms。距离测量=1-x+bias，速度目标=min(.3,max(0,2*(测距-.15)))；只有原始采样年龄≤120ms才接受。机器人速度受最大加速度 .6m/s²、制动能力 b 限制，欧拉积分 x。停止命令不会瞬间让 v=0；这里不是完整实体动力学、障碍规划或安全证明。改变偏置、延迟和中断可看到跨层误差。',
 concepts:[['反馈','距离随 x 变化，P 型速度规则根据观测剩余距离调整。'],['制动','理想匀减速距离 v²/(2b)；延迟期间还会走 v·t。'],['终点误差','abs(.85-x)，要基于独立真值而不只是传感器读数。']],
 fields:[flF('距离标定偏置','mm',0,-100,100,10),flF('通信中断','0/1',0,0,1),flF('制动能力','m/s²',.8,.2,1.2,.1),flF('推理延迟','ms',40,20,200,20)],
 solve:([b,o,br,p])=>{let r=fieldSim({bias:b,outage:o,brake:br,latency:p});return flR([['最终位置',sysN(r.x),'m'],['真实目标误差',sysN(r.error*1000),'mm'],['stale ticks',r.stale,'/250'],['接触墙',r.contact?'是':'否','']],['环境距离 → 样本 + bias','排队/推理 → 时效检查','速度目标 → 加减速限制','位置反馈 → 真值误差'],{series:[{name:'车位置 m',values:r.trace.map(x=>x[1])},{name:'目标 .85 m',values:r.trace.map(()=>.85)},{name:'墙 1 m',values:r.trace.map(()=>1)}],unit:'20ms/tick，5s'})},
 steps:[flS('先验收理想情况','先读 pipeline.py 的 DT_MS、TARGET 与 Config，正常运行。最终位置用真值，不用传感器看起来“刚好”。','python3 pipeline.py --csv normal.csv','error≈0.0006m，no contact；无数据初始 tick=2。'),
 flS('偏置导致系统看似正确但位置错','加入 +80mm 距离偏置，会报告距墙比真实更远。保持其他参数一致。','python3 pipeline.py --bias 80 --csv bias.csv','error≈0.0788m，真实误差大于 5cm。'),
 flS('指令停止与速度下降分开看','通信断开时 fresh=false，cmd=0，但 v 按限制下降；CSV 中分别画 v 与 cmd。','python3 pipeline.py --outage --csv stop.csv','blocked、stale 上升，模型中断段 v 不一定立刻为零。'),
 flS('降低制动能力并比较','固定上位机规则，把 brake 从 .8 降到 .2。若接触或误差越线，拒绝模型通过。','python3 pipeline.py --brake .2 --csv weak.csv','error≈0.092m，虽未触墙但停车精度不合格。')],
 pass:'正常误差≤35mm且无接触；标定、弱制动与断链分别检查真实误差、过期目标、恢复日志；不是实机安全证明。',
 trap:'不能从命令为零推出实体立即停车；不能从模型未碰墙推出真实机器人满足安全规范；不要忽略时间戳。',
 quiz:[flQ('测距偏置 +80mm 最可能？',['停得更靠近墙','必然更远','不会影响控制'],0,'控制认为剩余距离更大，可能继续前进。'),flQ('0.3m/s、制动 .6m/s²，纯制动距离？',['0.5m','0.075m','0.003m'],1,'v²/(2b)=.09/1.2=.075m，不含时延。'),flQ('5s 末未触墙但误差 92mm，35mm 门槛？',['通过','按动画判断','拒绝'],2,'所有要求并行成立才能通过。')],
 refs:['umobile','uunder','ucam','mr'],files:['pipeline.py'],passLinks:['trajectory','pid','field-learn']});
fieldAdd({group:'ai',id:'field-learn',phase:'learning',title:'原创感知训练：合成数据、独立测试集和域偏移',pre:'Python、向量、概率、精确率与召回率',
 explain:'此练习不使用任何外部模型或课件数据：固定种子的 LCG 生成两个合成特征（距离特征、对比度特征），障碍标签为 0/1；400 个训练样本来自 seed11，200 个测试样本来自 seed22。logistic regression 用 sigmoid(w·x+b)，全批量梯度下降最小化二元交叉熵。调分类阈值改变误报/漏报，而不改变训练权重；给测试距离特征加 shift 模拟域偏移。不等于相机 CNN、YOLO 或实际障碍检测，仅作可运行评测基线；实际安全仍由独立距离和时效约束完成。',
 concepts:[['训练/测试分离','训练权重只看 train；测试集用于最终评测，调阈值应额外使用验证集。'],['precision / recall','precision=TP/(TP+FP)，recall=TP/(TP+FN)；漏报常与安全相关。'],['域偏移','场景与训练分布不同，独立测试可能显著掉分。']],
 fields:[flF('训练迭代','步',200,20,400,20),flF('测试阈值','',.5,.2,.8,.1),flF('测试域偏移','距离特征',0,-1,2,.2)],
 solve:([n,t,s])=>{let a=fieldTrain(n,t,s);return flR([['TP / FP',a.tp+' / '+a.fp,''],['TN / FN',a.tn+' / '+a.fn,''],['Recall',sysN(a.recall),''],['Precision',sysN(a.precision),'']],['固定训练合成数据','梯度更新权重 → 冻结','独立 seed 测试 + shift','混淆矩阵和阈值'],{series:[{name:'训练交叉熵',values:a.loss}],unit:'迭代步'})},
 steps:[flS('先跑真实 CPU 训练','无需 GPU、numpy 或联网。learn.py 使用确定随机数，训练与测试独立。打印权重和测试混淆矩阵。','python3 learn.py','默认约 TP=76、TN=113、FP=7、FN=4；Recall=.95。'),
 flS('单独改变决策阈值','保留训练 seed/步数，使用 .7 阈值。通常减少误报也可能增加漏报。此次是教学敏感性分析，真实最终评测阈值不可按测试集挑。','python3 learn.py --threshold .7','权重不变，混淆矩阵变化。'),
 flS('引入场景域偏移','把测试距离特征加 1.2，保持训练数据不变。记录召回变化，不能用训练损失低掩盖。','python3 learn.py --shift 1.2','召回可能明显下降；检查 FN 而非只看 accuracy。'),
 flS('迁移到真实感知的下一步','学生可以自行采集无人员隐私的桌面障碍/通道图像，按采集场景分 train/val/test，先简单基线再 CNN，记录失败案例；不要把合成模型称 YOLO 或 VLA。','python3 learn.py --steps 40\npython3 learn.py --steps 400','比较学习收敛与独立测试；保留种子、代码版本、数据说明。')],
 pass:'提交固定种子、200 个独立样本混淆矩阵、阈值与域偏移对照，说明模型输出不能替代独立安全条件。',
 trap:'重复根据 test 调阈值会产生测试泄漏；合成特征不能证明真实相机准确率；模型精度不替代延时测试。',
 quiz:[flQ('模型召回率 0.95 表示？',['所有预测 95% 正确','真实正类中约 95% 被检出','延迟 95ms'],1,'recall=TP/(TP+FN)。'),flQ('改变 threshold 会更新权重吗？',['会','必须重训','不会，只有决策规则变'],2,'训练冻结，比较不同判定策略。'),flQ('真实机器人是否能仅靠此合成分类器判安全？',['不能','可以','训练损失小就可以'],0,'合成数据不代表现场，且需要独立安全约束。')],
 refs:['ucv','url','d2l','torch','lerobot'],files:['learn.py'],passLinks:['train','metrics','vla','field-regression']});
fieldAdd({group:'ai',id:'field-regression',phase:'learning',title:'跨层工程验收：正常、延迟、断链、标定和弱制动回归',pre:'完成前七课的模型和至少一个真实本机代码练习',
 explain:'将原创工程主线收束成可复现的测试矩阵。系统规格是正常场景 5s 最终真实误差≤35mm、无接触墙；任何 stale tick 的 cmd=0；异常场景故意制造故障，记录根因而不是修改标准。队列峰值、stale 数、真实误差需要同时观察。部署闸门不能只看一组平均结果。这里的模型是 1D 定步长，无障碍避让、无真实 MCU、无安全认证；ROS 包与学习基线是独立软件练习，尚未整合为实物控制程序。',
 concepts:[['先定义验收合同','正常目标、异常拒绝、恢复和证据环境。'],['单变量对照','尽量保持其他参数不变，以定位故障来源。'],['证据等级','代码真实运行、离散教学模型、ROS 同机消息与硬件实测分别标记。']],
 fields:[flF('故障场景','0正常 1FIFO 2latest 3断链 4偏置 5弱制动',0,0,5),flF('末端误差门槛','mm',35,10,100,5)],
 solve:([n,limit])=>{const configs=[{}, {sample:20,latency:80,mode:0},{sample:20,latency:80,mode:1},{outage:1},{bias:80},{brake:.2}],all=configs.map(fieldSim),r=all[n],safe=r.trace.every(x=>x[6]||x[4]===0);return flR([['当前误差',sysN(r.error*1000),'mm'],['无效时是否拒绝',safe?'是（模型）':'否',''],['当前到位闸门',!r.contact&&r.error*1000<=limit&&safe?'该场景通过':'拒绝',''],['队列峰值 / stale',r.maxQ+' / '+r.stale,'']],['固定测试输入和日志','逐场景模型执行','按合同给结果而非按喜好挑选','复现故障、修复、重测'],{bars:all.map((v,i)=>[['正常','FIFO','latest','断链','偏置','弱制动'][i]+' 误差 mm',v.error*1000])})},
 steps:[flS('一次运行完整回归','程序断言正常误差、无接触、FIFO/latest 队列对照、断流 stale 拒绝、偏置误差。每项有固定预期，不把故障出现本身当测试失败。','python3 pipeline.py --regression','六行场景指标，最后 PASS: deterministic regression。'),
 flS('导出原始轨迹给复盘','按正常、FIFO、latest、通信中断依次输出 CSV，对照每个时刻的 age、cmd、v、queue。','python3 pipeline.py --csv normal.csv\npython3 pipeline.py --sample 20 --latency 80 --mode fifo --csv fifo.csv\npython3 pipeline.py --outage --csv gap.csv','每份 250 行样本 + 表头；以相同 dt 对齐。'),
 flS('写一次故障报告','选择最坏异常，报告哪个层先失败、观测证据、改进方案、回归用例。不要只列“换更强 GPU”。',' # 报告建议：规格 → 复现 → 首个失效层 → 修复 → 新旧指标','例如 FIFO 积压→年龄超期，而不是控制算法一定错误。'),
 flS('迁移到其他设备','云台将 x 换成角度、飞行器引入姿态与三维动力学、机械臂增加多轴位姿/碰撞、足式需接触状态。复用消息时效、日志、回归方法，不复用错误物理模型。',' # 提交一张跨场景输入/输出/控制频率/验收对照表','说清复用接口和不可复用的物理约束；实机需另行安全验证。')],
 pass:'六场景记录、三份原始 CSV、一个真实代码运行日志、一份故障报告；正常场景与异常拒绝合同区分，标明未实测项目。',
 trap:'回归通过只代表测试预期符合，不意味着每个故障场景都到位，更不等于产品获安全认证。',
 quiz:[flQ('FIFO 最终不到位但过期命令总为零，如何判断？',['所有系统都通过','局部保护通过，任务性能失败','应去掉保护'],1,'分别评价失效保护与任务成功。'),flQ('回归 PASS 是否意味着六场景均在 35mm 内？',['是','模型没有异常','否，异常有预期失败'],2,'验收异常拒绝是一种正确行为。'),flQ('迁移机械臂时可以直接复用什么？',['时效与证据合同','差速车几何模型','一维墙位置'],0,'物理模型要换，跨层规则可以迁移。')],
 refs:['ucam','uunder','url','umissing'],files:['pipeline.py','guard.c','README.md'],passLinks:['deployment','perf','linux-workshop','field-packet'].filter(s=>s!=='linux-workshop')});
const fieldLessons=sysLessons.filter(l=>l.workshop?.track==='field');
sysLessons.sort((a,b)=>sysGroups.findIndex(g=>g[0]===a.group)-sysGroups.findIndex(g=>g[0]===b.group)||sysOrder[a.group].split(' ').indexOf(a.id)-sysOrder[b.group].split(' ').indexOf(b.id));
