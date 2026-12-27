// #learn — 学习地图：把全站收成一条从基础到作品的路。
// 纯读：只调用现有的只读统计/快照，不 save()、不创建 state、不改任何旧字段。
const archLearnStages=[
 {key:'foundation',num:'01',tone:'blue',title:'打地基',kicker:'先能读懂代码和电路',goal:'不求快，先把后面反复用到的东西看懂。',
  what:'零基础预备课把 C、电路和 STM32 前置拆成 24 个小任务；数模电基础按需补电压、电流、器件与数字时序的直觉。',
  output:'能写第一段 C、看懂一张分压/滤波电路、知道 3.3 V 与高低电平。',
  entries:[['#start','零基础预备课 · 24 课'],['#analog','数模电基础 · 24 讲']],
  skip:'已经会 C、能读简单电路？直接跳到需要的课时，或从“学主干”开始。'},
 {key:'core',num:'02',tone:'teal',title:'学主干',kicker:'九大学科是图书馆，不是通关清单',goal:'先选一条目标路线，只学当前阶段要用的章节。',
  what:'技术栈主课程 14 章 120 节覆盖编程、数学、电子、嵌入式、Linux、机械、控制、机器人与 AI；路线告诉你先看什么、看到什么程度。',
  output:'完成路线各阶段的知识点、练习与阶段交付物。',
  entries:[['#plan','按目标选路线 · 4 条'],['#road','按起点看路线图 · 3 条'],['#courses','技术栈主课程 · 120 节']],
  skip:'已经做过项目？用“按起点看路线图”定位，再按路线查缺补漏。'},
 {key:'practice',num:'03',tone:'amber',title:'练专项',kicker:'把“知道”变成手上的确定感',goal:'一次只挑一个入口，先预测，再验证，最后记下边界。',
  what:'电子实操、STM32 实验、制作实操负责动手；工程排错、应用场景负责在故障和任务里做判断；工程师工具箱帮你先算一笔再上电。',
  output:'留下可回看的实验记录、排错链和场景验收；仿真、外站与实测分开写清。',
  entries:[['#labs','实践中心 · 129 个条目'],['#electronics','电子实操 · 31'],['#stm32','STM32 实验 · 55'],['#make','制作实操 · 14'],['#studio','五级排错 · 20'],['#map','应用场景 · 5'],['#toolbox','工程师工具箱 · 7']],
  skip:'没有板也能先做网页实验和读数练习；有板再补实测。'},
 {key:'work',num:'04',tone:'violet',title:'做作品',kicker:'学完不是结束，收成一个能展示的东西',goal:'作品不是另起项目，而是把已有记录收成作品卡。',
  what:'三条 Capstone 主线把课程、实操、排错和场景串成阶段交付；学习档案按 E0–E3 汇总证据，并给出下一步。',
  output:'灯键板全栈交付、移动机器人 · 视觉停车、机械臂 · 视觉抓取三选一，形成可复盘的交付物与作品卡。',
  entries:[['#capstones','全栈作品中心'],['#portfolio','学习档案 · 作品集'],['#resources','资源中心 · 资料与外部课程']],
  skip:'第一次来？先不用管作品：走完“打地基”的前几课后，再回来看它。'}
];
const archLearnMap=[
 {tone:'blue',title:'打地基',note:'基础前置，按需补',items:[
  ['零基础预备课','24 课：把 C、电路与 STM32 前置放进一个个小实验。','#start','24 课'],
  ['数模电基础','24 讲：电压电流、器件、运放、数字时序与接口；独立课程，不混入 120 节编号。','#analog','24 讲']
 ]},
 {tone:'teal',title:'学主干',note:'路线优先，目录查阅',items:[
  ['技术栈主课程','14 章 120 节，九大学科共用一套编号与记录。','#courses','120 节'],
  ['按目标选路线','4 条目标路线：零基础全栈、嵌入式固件、具身智能、硬件设计；每阶段有交付物。','#plan','4 条'],
  ['按起点看路线图','3 条经验路线 + 学科全景；可拖拽、可切换任务清单。','#road','思维导图'],
  ['零基础实践主线','7 个环节，把 C、电路、STM32 与小车串成一条完整项目链；想一口气走通一遍时用。','#path','7 环节'],
  ['测验与复习','错题回看与重做；答对只代表最近一次作答，不等于掌握。','#tests','错题'],
  ['技术笔记','实验、预测与复盘的统一落点，随学习记录一起导出。','#notes','笔记']
 ]},
 {tone:'amber',title:'练专项',note:'挑一个入口，先预测再验证',items:[
  ['实践中心','129 个可筛选条目：先找到现在能做的实验，再看验收契约与证据边界。','#labs','129 项'],
  ['电子实操','31 项：接线、读数、示波器、电源、驱动、通信，从画图到上电。','#electronics','31 项'],
  ['STM32 实验','55 课：从配脚、时钟、外设到 RTOS 联调，含 Arduino 对照。','#stm32','55 课'],
  ['制作实操','14 项：嘉立创 EDA 画板、SolidWorks 建模与装配。','#make','14 项'],
  ['五级排错','20 个工程故障：从灯不亮、波形不对，到轮子不转。','#studio','20 关'],
  ['应用场景','移动机器人、云台、四足、飞行器、机械臂 5 条场景线。','#map','5 条'],
  ['工程师工具箱','7 个工程计算器：LED 限流、RC、PWM、ADC、带宽、积压、轮速。','#toolbox','7 个']
 ]},
 {tone:'violet',title:'做作品',note:'把记录收成能展示的东西',items:[
  ['全栈作品中心','3 条 Capstone 主线：灯键板全栈交付、移动机器人 · 视觉停车、机械臂 · 视觉抓取。','#capstones','3 条'],
  ['学习档案 · 作品集','只读聚合进度、证据、笔记与下一步；换设备前先导出。','#portfolio','只读'],
  ['资源中心','安装、手册、B 站与外部课程、项目资料与反馈渠道。','#resources','资料'],
  ['反馈与纠错','发现错漏、想看什么内容：走 GitHub Issue，不收集本机数据。','#feedback','反馈']
 ]}
];
const archLearnRoutes=[
 {tone:'blue',kicker:'路线 A · 从零开始',title:'零基础 → 机器人全栈',who:'没写过或刚开始学，想把硬件和软件连起来。',
  steps:[['预备课 24 课','先会写 C、看电路，再碰芯片'],['主课程 1–4 章','只学路线当前阶段用到的章节'],['电子实操 + STM32','从画图、接线到配脚、PWM、串口'],['排错与场景','用故障和场景做判断训练'],['移动机器人作品','把记录收成作品卡']],
  primary:['#plan/robot','看完整路线'],secondary:['#start','从预备课第一课开始'],foot:'建议 80–120 小时，按自己的节奏推进；不用一次刷完。'},
 {tone:'teal',kicker:'路线 B · 学过一点',title:'嵌入式软件 / 固件',who:'会一点 C 或做过 Arduino，想把 MCU 做成可交付固件。',
  steps:[['按起点定位','刚开始编程 / 用 AI 调通过 / 能独立开发'],['补当前缺口','主课程 3、4、6 章：电路、RTOS、通信'],['STM32 55 课','配脚、时钟、外设、任务与联调'],['排错与工具','用五级排错和工具箱验证判断'],['灯键板作品','与硬件路线共用作品，侧重固件与可靠性']],
  primary:['#plan/firmware','看完整路线'],secondary:['#road','按起点看路线图'],foot:'已会的内容可以跳过；不要求从预备课第一课重新开始。'},
 {tone:'violet',kicker:'路线 C · 有基础 / 想进阶',title:'机器人系统集成 / 具身智能',who:'会编程、做过 AI 项目，或想把感知—决策—执行连起来。',
  steps:[['先看系统全貌','主课程 8、9、10、11、12 章的当前阶段'],['ROS 2 与通信','消息、时序、队列与系统联调'],['应用场景','移动机器人与机械臂，先回放故障再验收'],['排错与测点','先写假设，再选测点、留证据'],['机械臂作品','把场景与排错记录收成作品卡']],
  primary:['#plan/embodied','看完整路线'],secondary:['#plan/hardware','想做硬件？看硬件设计路线 →'],foot:'阶段 5 以 `#map` 的机械臂场景为主线，`rover-parking` 可作备选作品。'}
];
const archLearnPrinciples=[
 ['先选路线，再进目录','九大学科是查阅目录，不是必须按 01→14 刷完的任务清单。当前阶段要什么，就学什么。'],
 ['一次只走一条主线','不要同时开四条路线。零基础先把“预备课 → 机器人全栈”或“嵌入式固件”走通，再横向扩展。'],
 ['先动手，再补理论','卡住时先用实验、工具箱或纸面预测验证，再回主课程/数模电补原理。看懂不等于会做。'],
 ['每一步留下证据','做题、读数、波形和失败复盘都写清“环境 + 条件 + 观察”。学习档案自动汇总，不另记一套。'],
 ['允许跳过，也允许回头','预备课、主课程、数模电都可以按已会内容跳过；路线进度是本机自评，不是平台认证。']
];
const archLearnFaq=[
 ['我一定要买开发板吗？','不用。预备课、主课程的大部分练习、电子实操的前半段、STM32 的配脚/波形练习都能先在浏览器、纸面或外站仿真里做。有板后再补实物测量，并把“仿真”和“实测”分开写。'],
 ['预备课、主课程、数模电是什么关系？','预备课（24 课）是零基础前置；主课程（14 章 120 节）是九大学科的主干；数模电（24 讲）是独立的“够用就好”电路课。零基础先预备课；有基础直接按路线查主课程；数模电卡在哪补哪。'],
 ['学习地图、按目标选路线、按起点看路线图有什么区别？','学习地图告诉你全站有哪些内容、怎么串起来；按目标选路线（4 条）回答“我想做出什么”；按起点看路线图（3 条 + 学科全景）回答“我现在会到哪一步”。先看地图，再用两个视角挑一条。'],
 ['我已经学了不少，能不能跳过？','可以。预备课和数模电都可按已会内容跳过；路线和课程目录只读取已有记录，不会要求你重做。用“按起点看路线图”或“我的进度/下一步”定位缺口，只补需要的部分。'],
 ['学完能拿到证书吗？','本站是公开的自学资料站，不提供平台认证或证书。学习档案里的完成度、证据 E0–E3 和作品卡都是本机自评记录，可用于自己复盘或整理成作品集；不要把仿真写成实测。'],
 ['大概要多久？','四条目标路线给出的建议投入约 45–140 小时，按节奏推进会变；课程不排固定日程，一次做一个小任务，比计划“每天学几章”更可持续。'],
 ['B 站视频和外部课程怎么看？','把视频当作“卡点补充”，不要替代本站的预测与练习。资源中心整理了 B 站 UP 主与外部课程的方向，下面也给了三条使用原则。']
];
const archLearnChallenges=[
 {title:'给按键加 20 ms 消抖',brief:'先预测：不消抖时，按一次会读成几次？再比较软件延时、定时器采样和状态机三种做法。',links:[['#electronics/key','电子实操 · 按键'],['#analog/d5','数模电 · 锁存器与触发器'],['#stm32/exti','STM32 · 外部中断']],boundary:'仿真/网页现象不等于实板消抖通过；有板再测一次真实抖动。'},
 {title:'把 1 kHz PWM 真正算出来',brief:'给定 72 MHz 时钟，先手算 PSC/ARR 与占空比，再用定时器计算器核对，最后看一次仿真波形。',links:[['#toolbox','工程师工具箱 · PWM'],['#analog/a12','数模电 · DAC/PWM 与误差预算'],['#stm32/pwm','STM32 · PWM 输出']],boundary:'计算与仿真通过 ≠ 实测占空比；示波器测量要写清探头与负载。'},
 {title:'用分压器读懂电池电压',brief:'电池 4.2 V 经过分压后进 ADC，先算读数与误差来源，再对照一次采样实验。',links:[['#unit/3-5','主课程 · 从电阻分压到传感器读数'],['#analog/a2','数模电 · 分压与负载效应'],['#electronics/adc','电子实操 · ADC 采样']],boundary:'网页数字只代表模型；真实电池内阻与 ADC 参考电压都要另测。'},
 {title:'让小车在目标前停下：先预测再改一个参数',brief:'打开闭环仿真，先预测延迟变大时小车会冲过头还是提前停；只改一个参数，再解释曲线变化。',links:[['#bench','闭环仿真'],['#unit/1-5','主课程 · 让小车停在目标前'],['#plan/robot','路线 · 零基础机器人全栈']],boundary:'网页仿真不是实车；实车还要考虑地面、摩擦和电机差异。'},
 {title:'抓一次“串口丢包”：先查帧格式还是先查时机？',brief:'读一段串口抓包记录：从波特率、帧格式、IDLE 与 DMA 四个方向提出假设，再选一个测点验证。',links:[['#electronics/frame','电子实操 · 串口帧'],['#analog/d9','数模电 · UART/SPI/I²C'],['#stm32/idle','STM32 · IDLE 收包']],boundary:'回放与纸面分析只到 E2；真实丢包率要在你的板卡和线材上复测。'},
 {title:'用示波器看懂一阶 RC 充电',brief:'先算时间常数，再看波形达到 63% 的时间；改变 R 或 C，预测波形怎么变。',links:[['#electronics/scope','电子实操 · 示波器'],['#analog/a4','数模电 · RC 低通/高通'],['#start/rc','预备课 · RC 充电']],boundary:'网页示波器是模型；实物测量要记录探头倍率、负载和电源。'},
 {title:'给灯键板写一页可验收的需求',brief:'把“做一个灯键板”改写成 3–5 条可验证的需求，再对照作品阶段与验收边界检查缺了什么。',links:[['#make/nets','制作实操 · 读图与网络'],['#plan/hardware','路线 · 硬件设计与装配'],['#capstones/light-board','作品 · 灯键板全栈交付']],boundary:'需求清单是自检工具，不是硬件验收或安全认证。'}
];
const archLearnCreatorIdeas=[
 ['硬件茶谈','硬件与电子电路的可视化科普：把电流、器件和电源讲成图。','配合主课程第 3 章与数模电的电路、电源、器件部分看；看完回到电子实操留一次读数。'],
 ['江协科技','STM32 入门与工程创建的系统视频，适合对着配置步骤学。','卡在 CubeMX/外观配置时对照；看完按本站 STM32 课自己配一次脚并留证据。'],
 ['野火 / 正点原子','成体系的 STM32 教程与开发板资料，适合需要长时间跟学时。','当作主线视频参考；本站路线挑“当前阶段”的几课，不必整季追完。'],
 ['稚晖君','硬核项目与机器人系统演示，适合建立“项目可以做到什么程度”的想象。','当作项目灵感与系统视角；回到本站按 Capstone 阶段拆成可交付的小步。'],
 ['立创开源硬件平台','真实开源硬件项目与 PCB 案例，适合看别人如何做板与选料。','与制作实操、硬件路线配合；先看再画，注意核对原理图与封装。'],
 ['工科男孙老师','嵌入式与 C 语言基础讲解，适合把预备课里的代码和指针弄明白。','当作预备课的补充讲解；看完一定回到本站小实验运行并写预测。'],
 ['爱上半导体','半导体、芯片与器件原理科普，适合建立器件直觉。','配合数模电的二极管、MOS、运放部分按需看，不替代自测与计算。']
];
const archLearnExtensions=[
 ['CS50（哈佛）','英文公开课；讲计算思维与 C 语言，适合想补计算机基础的同学。','bilibili 搜索「CS50 中字」或官网公开课，按需看前几周。'],
 ['Adafruit Learn / SparkFun Learn','国外开源硬件教程，接线图、代码与故障排查清楚，适合电子实操对照。','看接线和测量方法；以本站的引脚、电压和验收边界为准。'],
 ['Roadmap.sh / roadmap 类站点','用一张图看技能先后顺序，和本站“按起点看路线图”思路相同。','用来校验自己的技能地图，不要当成待刷完的清单。'],
 ['Wokwi / CircuitJS / Tinkercad','外站仿真工具，本站实践中心有入口与 6 个外站练习任务。','只记 E2 外站仿真；结果不能写成实测。']
];
function archLearnEsc(v){return String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function archLearnSnap(){try{return typeof archPortfolioSnapshot==='function'?archPortfolioSnapshot():null}catch(e){return null}}
function archLearnWeekNo(){try{const d=new Date();const a=new Date(d.getFullYear(),0,1);return Math.max(1,Math.ceil((((d-a)/86400000)+a.getDay()+1)/7))}catch(e){return 1}}
function archLearnChallenge(){const w=archLearnWeekNo();return {no:w,item:archLearnChallenges[(w-1)%archLearnChallenges.length]}}
function archLearnProgress(){
 const s=archLearnSnap();
 if(!s)return {ok:false,html:'',next:null};
 const goals=s.views&&s.views.goals?s.views.goals:[],caps=s.views&&s.views.caps?s.views.caps:[];
 const capDone=caps.reduce((n,c)=>n+((c.progress&&c.progress.done)||0),0),capTotal=caps.reduce((n,c)=>n+((c.progress&&c.progress.total)||0),0);
 const zero=s.zero||{done:0,total:24},course=s.course||{read:0,total:120},analog=s.analog||{learned:0,total:24},kit=s.kit||{passed:0,total:31},f103=s.f103||{done:0,total:55},studio=s.studio||{passed:0,total:20},track=s.track||{done:0,total:35};
 const active=(zero.done||course.read||analog.learned||f103.done||kit.passed||studio.passed||track.done||capDone)>0;
 const next=(s.next&&s.next[0])||null;
 const bar=(pct)=>'<span class="learn-progressBar" aria-hidden="true"><i style="width:'+Math.max(0,Math.min(100,Math.round(pct)))+'%"></i></span>';
 const row=(label,val,tot)=>'<div class="learn-progressRow"><span class="learn-progressLabel">'+label+'</span>'+bar(tot?val/tot*100:0)+'<b>'+val+' / '+tot+'</b></div>';
 const nextHtml=next?'<div class="learn-next"><span class="learn-nextKicker">'+archLearnEsc(next.kind)+(next.route?' · '+archLearnEsc(next.route):'')+(next.stage?' / '+archLearnEsc(next.stage):'')+'</span><b>'+archLearnEsc(next.label)+'</b>'+(next.why?'<small>'+archLearnEsc(next.why)+'</small>':'')+'<a class="learn-btn learn-btnPrimary" href="'+archLearnEsc(next.href)+'">继续这一步 →</a></div>':'';
 const html='<div class="learn-progress'+ (active?' is-active':'')+'"><div class="learn-progressHead"><div><p class="learn-kicker">我的进度 · 只读本机</p><h2>你在哪里，下一步做什么</h2></div><a class="learn-textLink" href="#portfolio">打开完整学习档案 →</a></div>'
  +'<p class="learn-progressLead">'+(active?'按本机已有记录汇总，不新增完成规则；进度只是自评，不是平台认证。':'还没有本机学习记录——下面是推荐的第一步，做完会自动出现在这里。')+'</p>'
  +'<div class="learn-progressGrid">'
  +'<div class="learn-progressCol"><div class="learn-progressColHead"><b>打地基</b><span>预备课 + 数模电</span></div>'+row('预备课',zero.done||0,zero.total||24)+row('数模电',analog.learned||0,analog.total||24)+'</div>'
  +'<div class="learn-progressCol"><div class="learn-progressColHead"><b>学主干</b><span>主课程 + 路线</span></div>'+row('主课程已读',course.read||0,course.total||120)+row('主课程答对',course.correct||0,course.total||120)+'</div>'
  +'<div class="learn-progressCol"><div class="learn-progressColHead"><b>练专项</b><span>实操 + 实验 + 排错</span></div>'+row('电子实操',kit.passed||0,kit.total||31)+row('STM32',f103.done||0,f103.total||55)+'</div>'
  +'<div class="learn-progressCol"><div class="learn-progressColHead"><b>做作品</b><span>Capstone 阶段</span></div>'+row('作品进度',capDone,capTotal||36)+'<div class="learn-progressFoot">目标路线合计 '+goals.reduce((n,g)=>n+((g.progress&&g.progress.done)||0),0)+' / '+goals.reduce((n,g)=>n+((g.progress&&g.progress.total)||0),0)+' 项</div></div>'
  +'</div>'+nextHtml+'</div>';
 return {ok:true,html,next,active:!!active};
}
function archLearnPage(){
 const snap=archLearnSnap();
 const progress=archLearnProgress();
 let firstStart='#start',firstLabel='从预备课第一课开始';
 try{if(typeof zFirst==='function'&&zFirst()){firstStart='#start/'+zFirst().id;firstLabel='从预备课第一课开始'}}catch(e){}
 const week=archLearnChallenge();
 const toc=[['learn-stages','四段旅程'],['learn-map','全站地图'],['learn-routes','推荐走法'],['learn-weekly','本周一练'],['learn-faq','常见问题']];
 const heroActions=progress.next
  ?'<a class="learn-btn learn-btnPrimary" href="'+archLearnEsc(progress.next.href)+'">'+ (progress.active?'继续我的下一步 →':'开始第一步 →')+'</a>'
  :'<a class="learn-btn learn-btnPrimary" href="'+firstStart+'">'+firstLabel+' →</a>';
 const stageStats=[
  (snap&&snap.zero?snap.zero.done+' / '+(snap.zero.total||24):'0 / 24'),
  (snap&&snap.course?snap.course.read+' / '+(snap.course.total||120):'0 / 120'),
  (snap&&snap.kit?snap.kit.passed+' / '+(snap.kit.total||31):'0 / 31'),
  (snap&&snap.views&&snap.views.caps?snap.views.caps.reduce((n,c)=>n+((c.progress&&c.progress.done)||0),0)+' / '+snap.views.caps.reduce((n,c)=>n+((c.progress&&c.progress.total)||0),0):'0 / 36')
 ];
 const html='<section class="learnRoot" id="learnPage" aria-labelledby="learnTitle">'
  +'<div class="learnHero"><div class="learnHeroMain"><p class="learn-crumb"><a href="#home">电子学社</a><span>/</span>学习地图</p>'
  +'<p class="learn-kicker">学习地图 · LEARNING MAP</p><h1 id="learnTitle">先看全貌，<br class="learn-br">再选一条路。</h1>'
  +'<p class="learn-lead">这座站不是一堆并列的课程，而是一条从基础到作品的路：<b>打地基 → 学主干 → 练专项 → 做作品</b>。第一次来，先看这一页；已经学过，直接看“我的进度”和“推荐走法”，只补缺口。</p>'
  +'<div class="learn-actions">'+heroActions+'<a class="learn-btn" href="#plan">按目标选路线</a><a class="learn-btn" href="#road">按起点看路线图</a></div>'
  +'<p class="learn-heroNote">不必按顺序刷完九大学科，也不必买齐设备才开始。一次只走一条路线。</p></div>'
  +'<aside class="learnHeroAside"><div class="learnHeroBadge">一条主线</div><ol class="learnHeroFlow">'+['打地基','学主干','练专项','做作品'].map((t,i)=>'<li><span>0'+(i+1)+'</span><b>'+t+'</b><small>'+['读懂代码和电路','只学当前阶段','动手 + 判断','收成作品卡'][i]+'</small></li>').join('')+'</ol><p class="learnHeroAsideNote">每个阶段都可以单独进入；路线会告诉你什么时候来。</p></aside></div>'
  +'<nav class="learn-toc" aria-label="学习地图本页目录"><span class="learn-tocLabel">本页目录</span>'+toc.map(([id,t])=>'<a href="#'+id+'">'+t+'</a>').join('')+'</nav>'
  +'<section class="learn-sec learn-entrySec" aria-labelledby="learnEntryTitle"><div class="learn-secHead"><div><p class="learn-kicker">先对号入座</p><h2 id="learnEntryTitle">你是哪一种？</h2></div><p class="learn-secNote">不确定也没关系：选最接近的，先走起来；走错了随时换路线。</p></div>'
  +'<div class="learn-entryGrid">'
  +'<a class="learn-entry learn-entry--blue" href="'+firstStart+'"><span class="learn-entryTag">A · 完全零基础</span><h3>先从预备课开始</h3><p>没写过代码、没碰过电路：先走“零基础 → 机器人全栈”，一次只做一课，不用先买板。</p><span class="learn-entryGo">'+firstLabel+' →</span><small>走完预备课，再进入“零基础 → 机器人全栈”的完整路线</small></a>'
  +'<a class="learn-entry learn-entry--teal" href="#road"><span class="learn-entryTag">B · 学过一点</span><h3>按起点定位缺口</h3><p>会一点 C、玩过 Arduino、用 AI 调通过项目：选最接近现在的起点，再按目标路线查缺补漏。</p><span class="learn-entryGo">按起点看路线图 →</span><small>或直接 <u>按目标选路线</u></small></a>'
  +'<a class="learn-entry learn-entry--amber" href="#learn-map"><span class="learn-entryTag">C · 有基础 / 带着问题来</span><h3>直接查你需要的</h3><p>查一个知识点、找一个实验、做一次计算、做一个作品：不用从头开始，地图里每块都写了“什么时候来”。</p><span class="learn-entryGo">看全站地图 →</span><small>也可以直接去 <u>课程目录</u> 或 <u>实践中心</u></small></a>'
  +'</div></section>'
  +progress.html
  +'<section class="learn-sec" id="learn-stages" aria-labelledby="learnStagesTitle"><div class="learn-secHead"><div><p class="learn-kicker">四段旅程</p><h2 id="learnStagesTitle">从“不会”到“做出来”，只走这四段</h2></div><p class="learn-secNote">每一段都写清：学什么、什么时候来、完成后能做什么、从哪个入口进。</p></div>'
  +'<div class="learn-stages">'+archLearnStages.map((s,i)=>'<article class="learn-stage learn-stage--'+s.tone+'"><div class="learn-stageTop"><span class="learn-stageNum">'+s.num+'</span><span class="learn-stageKicker">'+archLearnEsc(s.kicker)+'</span></div><h3>'+s.title+'</h3><p class="learn-stageGoal">'+archLearnEsc(s.goal)+'</p><p class="learn-stageWhat">'+archLearnEsc(s.what)+'</p><div class="learn-stageOutput"><b>完成后</b><span>'+archLearnEsc(s.output)+'</span></div><div class="learn-stageLinks">'+s.entries.map(e=>'<a href="'+e[0]+'">'+archLearnEsc(e[1])+' →</a>').join('')+'</div><p class="learn-stageSkip"><b>可以跳过吗？</b>'+archLearnEsc(s.skip)+'</p><span class="learn-stageStat">我的进度 '+stageStats[i]+'</span></article>').join('')+'</div></section>'
  +'<section class="learn-sec" id="learn-map" aria-labelledby="learnMapTitle"><div class="learn-secHead"><div><p class="learn-kicker">全站地图</p><h2 id="learnMapTitle">每个模块，什么时候用它</h2></div><p class="learn-secNote">这是全站唯一的总目录：先认路，再进去；不需要今天全部看完。</p></div>'
  +'<div class="learn-mapGrid">'+archLearnMap.map(m=>'<article class="learn-map learn-map--'+m.tone+'"><header class="learn-mapHead"><span class="learn-mapDot"></span><h3>'+m.title+'</h3><span class="learn-mapNote">'+archLearnEsc(m.note)+'</span></header><ul class="learn-mapList">'+m.items.map(it=>'<li><div class="learn-mapItemTop"><a href="'+it[2]+'">'+archLearnEsc(it[0])+' →</a><span>'+archLearnEsc(it[3])+'</span></div><p>'+archLearnEsc(it[1])+'</p></li>').join('')+'</ul></article>').join('')+'</div></section>'
  +'<section class="learn-sec" id="learn-routes" aria-labelledby="learnRoutesTitle"><div class="learn-secHead"><div><p class="learn-kicker">推荐走法</p><h2 id="learnRoutesTitle">三条完整走法，先选一条</h2></div><a class="learn-textLink" href="#plan">四条目标路线全览 →</a></div>'
  +'<div class="learn-routeGrid">'+archLearnRoutes.map(r=>'<article class="learn-route learn-route--'+r.tone+'"><p class="learn-kicker">'+archLearnEsc(r.kicker)+'</p><h3>'+archLearnEsc(r.title)+'</h3><p class="learn-routeWho">'+archLearnEsc(r.who)+'</p><ol class="learn-routeSteps">'+r.steps.map((st,i)=>'<li><span>0'+(i+1)+'</span><div><b>'+archLearnEsc(st[0])+'</b><small>'+archLearnEsc(st[1])+'</small></div></li>').join('')+'</ol><div class="learn-routeActions"><a class="learn-btn learn-btnSmall learn-btnPrimary" href="'+r.primary[0]+'">'+archLearnEsc(r.primary[1])+' →</a><a class="learn-btn learn-btnSmall" href="'+r.secondary[0]+'">'+archLearnEsc(r.secondary[1])+' →</a></div><p class="learn-routeFoot">'+archLearnEsc(r.foot)+'</p></article>').join('')+'</div></section>'
  +'<section class="learn-sec" id="learn-weekly" aria-labelledby="learnWeeklyTitle"><div class="learn-secHead"><div><p class="learn-kicker">本周一练 · 第 '+week.no+' 周</p><h2 id="learnWeeklyTitle">给你一个这周就能做完的小挑战</h2></div><p class="learn-secNote">不用注册、不用打卡；每周自动换一个，先预测，再验证。</p></div>'
  +'<article class="learn-weekly"><div class="learn-weeklyMain"><p class="learn-weeklyTag">本周挑战</p><h3>'+archLearnEsc(week.item.title)+'</h3><p>'+archLearnEsc(week.item.brief)+'</p><div class="learn-weeklyLinks">'+week.item.links.map(l=>'<a href="'+l[0]+'">'+archLearnEsc(l[1])+' →</a>').join('')+'</div><p class="learn-boundary"><b>边界：</b>'+archLearnEsc(week.item.boundary)+'</p></div><aside class="learn-weeklyAside"><b>做完后</b><ul><li>写一句预测，再记下实际结果</li><li>把“网页 / 仿真 / 实测”分开写</li><li>去 <a href="#portfolio">学习档案</a> 看下一步</li></ul><a class="learn-btn learn-btnSmall" href="#learn">换一个挑战？每周自动轮换</a></aside></article></section>'
  +'<section class="learn-sec" id="learn-faq" aria-labelledby="learnFaqTitle"><div class="learn-secHead"><div><p class="learn-kicker">常见问题</p><h2 id="learnFaqTitle">开始前，你可能想问</h2></div><p class="learn-secNote">还有别的？去 <a href="#feedback">反馈与纠错</a>。</p></div>'
  +'<div class="learn-principles"><div class="learn-principlesHead"><p class="learn-kicker">少走弯路</p><h3>五条学习原则</h3></div><ol>'+archLearnPrinciples.map(p=>'<li><b>'+archLearnEsc(p[0])+'</b><span>'+archLearnEsc(p[1])+'</span></li>').join('')+'</ol></div>'
  +'<div class="learn-faq">'+archLearnFaq.map((q,i)=>'<details class="learn-faqItem"'+(i===0?' open':'')+'><summary><span>0'+(i+1)+'</span>'+archLearnEsc(q[0])+'<i aria-hidden="true">+</i></summary><p>'+archLearnEsc(q[1])+'</p></details>').join('')+'</div></section>'
  +'<section class="learn-sec learn-extSec" aria-labelledby="learnExtTitle"><div class="learn-secHead"><div><p class="learn-kicker">延伸学习 · 不要只看视频</p><h2 id="learnExtTitle">跟着谁学？怎么用外部内容？</h2></div><a class="learn-textLink" href="#resources">资源中心 · 完整清单 →</a></div>'
  +'<div class="learn-extGrid"><div class="learn-extCreators">'+archLearnCreatorIdeas.slice(0,4).map(c=>'<div class="learn-creator"><b>'+archLearnEsc(c[0])+'</b><p>'+archLearnEsc(c[1])+'</p><small>'+archLearnEsc(c[2])+'</small></div>').join('')+'</div>'
  +'<aside class="learn-extHow"><h3>用外部视频的三条原则</h3><ol><li>先看本站的路线/练习，带着一个具体卡点去找视频。</li><li>视频只补一个点；看完回到本站动手验证，写一句“我原来错在哪”。</li><li>不把“看过视频”当完成；也不要把外站仿真写成实测。</li></ol><p>资源中心整理了 7 位 B 站 UP 主与 4 类外部学习站的方向，按需取用即可。</p><a class="learn-btn learn-btnSmall" href="#resources">看外部资源清单 →</a></aside></div>'
  +'<div class="learn-cta"><div><p class="learn-kicker">现在，只做一件事</p><h2>选一个最小的下一步，开始。</h2><p>不用等到“准备好了”。先做一课、做一个实验，或者把一条路线加进自己的计划。</p></div><div class="learn-ctaActions">'+heroActions+'<a class="learn-btn" href="#plan">看看四条路线</a></div></div></section>'
  +'</section>';
 try{if(typeof app!=='undefined'&&app)app.innerHTML=html}catch(e){}
 return html;
}
