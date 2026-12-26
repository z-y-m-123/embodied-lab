// One reading order for the original lessons and the extended labs. No index is a storage key.
const fBlocks=[
 ['认识控制板','uses select read rails','画出一条从引脚到执行端的信号路径。'],
 ['安装、构建与启动','cube bootstack swdebug pins','独立构建工程，找到复位后执行的第一行。'],
 ['电平与时间','blink regbits clock pll irq exti','区分电平、边沿、时钟和中断。'],
 ['定时器与运动','counting pwm capture servolimit bridge encoder quad','生成一个脉冲，量回来，再读出方向。'],
 ['模拟采样与搬运','adc impedance sensor dma halfdma','用读数和处理时间证明样本可信。'],
 ['通信与显示','uart idle packet i2c unblock imu oled spi spimode nor can canfilter','从信号到字节，定位一条丢失的消息。'],
 ['掉电、时钟与保护','wear dualcopy rtc standby guard','解释掉电后恢复哪个值，如何知道重启原因。'],
 ['实时任务','rtosport notify otheros','检查任务栈，并让按键中断唤醒任务。'],
 ['嘉立创 PCB','schematic layout route review bringup','画出灯键扩展板，逐区检查最小系统。'],
 ['升级与整机联调','handoff rollback joint latency','演练中断升级，再测从输入到响应的延迟。']
].map(([title,ids,goal])=>({title,ids:ids.split(' '),goal}));
const fOrder=fBlocks.flatMap(b=>b.ids);
const fBook=Object.fromEntries(fLessons.map(t=>[t.id,t]));
const fOld=Object.fromEntries(smRows.map(r=>[r[0],r]));
const fName=id=>fBook[id]?.title||fOld[id]?.[1];
const fExtra={blink:'output',clock:'tick',pwm:'pulse',capture:'loopback',rtosport:'rtos',notify:'mail'};
function fStatus(id){
 if(!fBook[id]){
  const x=state.mcuLab?.[id];
  return x?.correct===false?'待复练':x?.correct?x.record?'有记录':'已答对':''
 }
 const x=state.f103V1?.[id];
 if(!x)return '';
 const answers=fBook[id].quiz.map(([k])=>x.answers?.[k]?.ok);
 return answers.includes(false)?'待复练':answers.every(Boolean)?x.report?'有记录':'已答对':x.report?'待答题':'学习中'
}
const fDone=id=>['已答对','有记录'].includes(fStatus(id));
function fIndex(){
 const next=fOrder.find(id=>!fDone(id))||fOrder[0];
 const count=fOrder.filter(fDone).length;
 const rows=fBlocks.map(({title,ids,goal},j)=>`<details ${ids.includes(next)?'open':''}><summary><span>${two(j+1)}</span><b>${title}</b><small>${ids.filter(fDone).length} / ${ids.length}</small></summary><div class="ptTwig"><p>${goal}</p>
 ${ids.map(id=>`<a href="#stm32/${id}"><b>${two(fOrder.indexOf(id)+1)}　${safe(fName(id))}</b><small>${fStatus(id)||(fBook[id]?'实验课':'基础课')}</small></a>`).join('')}</div></details>`).join('');
 const bonus=Object.values(fExtra).map(k=>`<a href="#guide/${k}">${guides[k].label}</a>`).join('');
 return `<section class="kit fIndex"><div class="kitTop"><a href="#courses/mcu">← 嵌入式课程</a><a href="#pinout">引脚速查图</a></div>
 <div class="fBanner"><div><div class="eyebrow">立创地阔星　/　STM32F103C8T6</div><h1>STM32 从入门到联调</h1>
 <p>先在浏览器看信号、试参数，再用 CubeMX 配置，在 CubeIDE 调试。最后把旋钮、按键和灯接到同一套系统里。</p>
 <div class="edActions"><a class="edBtn filled" href="#stm32/${next}">${count===0?'从第一课开始':count===fOrder.length?'回顾第一课':'继续第 '+two(fOrder.indexOf(next)+1)+' 课'}</a><a class="edBtn" href="#stm32/cube">安装与建工程</a></div></div>
 <aside><span>知识题已答对</span><b>${count} <small>/ ${fOrder.length} 课</small></b><progress max="${fOrder.length}" value="${count}"></progress><span>实操另存证据，答对不等于上板成功</span></aside></div>
 <div class="kitLinks"><a href="#start/print">先学 C 语言</a><a href="#start/path">先学电路</a><a href="#stm32/pins">配脚练习</a><a href="#resources">中文资料</a><a href="#stm32/schematic">嘉立创画板</a><a href="#tests">错题与复习</a><a href="#notes">我的笔记</a></div>
 ${fGuide()}<div class="ptTree">${rows}</div>
 <h2>再动手一次</h2><div class="kitLinks">${bonus}</div>
 <h2>Arduino 对照课</h2><div class="kitLinks">${smRows.filter(r=>!fOrder.includes(r[0])).map(r=>`<a href="#stm32/${r[0]}">${r[1]}</a>`).join('')}<a href="#electronics">ESP32-S3 实验</a></div></section>`
}
function fTitle(id){
 const b=fBlocks.find(g=>g.ids.includes(id));
 return `${b.title}　${two(fOrder.indexOf(id)+1)} / ${fOrder.length}`
}
function fNav(id){
 const at=fOrder.indexOf(id),prev=fOrder[at-1],next=fOrder[at+1];
 return `<div class="fNav">${prev?`<a href="#stm32/${prev}">← ${safe(fName(prev))}</a>`:'<a href="#path">← 零基础路线</a>'}<a href="#stm32">目录</a>
 ${next?`<a href="#stm32/${next}">${safe(fName(next))} →</a>`:'<a href="#tests">复习与重测 →</a>'}</div>`
}
function fReview(){
 const failed=fLessons.filter(t=>fStatus(t.id)==='待复练');
 return `<div class="kitLinks"><a href="#stm32">STM32 实验课 · ${fLessons.filter(t=>fDone(t.id)).length} / ${fLessons.length}</a>${failed.map(t=>`<a href="#stm32/${t.id}">复练 · ${safe(t.title)}</a>`).join('')}</div>`
}
function fEntry(id){
 return (state.f103V1??={})[id]??={answers:{}}
}
function fLine(flow){
 return `<ol class="fLine">${flow.map(x=>`<li>${safe(x)}</li>`).join('')}</ol>`
}
function fAnswer(id,index,choice){
 const [key,,,answer]=fBook[id].quiz[index], x=fEntry(id);
 x.answers[key]={ok:choice===answer,history:[...(x.answers[key]?.history||[]),choice]};
 save();$('#fQuiz').innerHTML=fQuiz(id)
}
function fQuiz(id){
 const x=state.f103V1?.[id];
 const n=fBook[id].quiz.filter(([key])=>x?.answers[key]?.ok).length;
 return `<h2>理解测试　<small>${n} / ${fBook[id].quiz.length} 答对</small></h2>`+fBook[id].quiz.map(([key,q,choices,answer,why],j)=>{
  const a=x?.answers[key];
  return `<fieldset><legend>${safe(q)}</legend>${choices.map((s,i)=>`<button aria-pressed="${a?.history.at(-1)===i}" onclick="fAnswer('${id}',${j},${i})">${safe(s)}</button>`).join('')}
  ${a?`<p role="status">${a.ok?'答对了。':'再想一想。'}${safe(why)}</p>`:''}</fieldset>`
 }).join('')+(n===fBook[id].quiz.length?'<p>理解测试通过。按验收任务留下读数和一次失败对照。</p>':'<p>答错后可以重新选择。历次答案会随学习记录导出。</p>')
}
function fRecord(id){
 const x=state.f103V1?.[id],t=fBook[id];
 return [t.title,t.check,...t.quiz.flatMap(([key,q,choices,,why])=>x?.answers[key]?[q,'历次选择　'+x.answers[key].history.map(i=>choices[i]).join(' → '),why]:[]),
 x?.report||'',x?.draft?'草稿　'+x.draft:''].filter(Boolean).join('\n')
}
function fNote(id){
 const value=$('#fEvidence').value.trim();
 if(!value){$('#fInfo').textContent='先写下一个现象或一项测量。';return}
 const x=fEntry(id),t=fBook[id];
 x.report=$('#fSource').value+'　'+value;
 x.draft='';
 if(Number.isInteger(state.draft?.edit))state.draft.edit++;
 state.notes.unshift({title:'STM32 · '+t.title,body:fRecord(id),date:new Date().toLocaleDateString()});
 save();$('#fEvidence').value='';$('#fInfo').textContent='已保存到技术笔记，可在个人中心导出。'
}
function fCase(id,i){
 const [label,value,why]=fBook[id].cases[i];
 return `<div class="fChoices">${fBook[id].cases.map(([s],k)=>`<button type="button" aria-pressed="${k===i}" onclick="$('#fCase').innerHTML=fCase('${id}',${k})">${safe(s)}</button>`).join('')}</div>
 <output>${safe(value)}</output><p>${safe(why)}</p>`
}
function fCode(t){
 return t.code.map(([caption,code,explain],i)=>`<details class="fCode" ${i===0?'open':''}><summary>${safe(caption)}</summary><pre><code>${safe(code)}</code></pre><p>${safe(explain)}</p></details>`).join('')
}
function fLink(id){
 const pre={regbits:'blink',sensor:'adc',pll:'clock',exti:'irq',counting:'clock',servolimit:'pwm',bridge:'pwm',quad:'encoder',impedance:'adc',halfdma:'dma',idle:'uart',packet:'idle',unblock:'i2c',imu:'i2c',oled:'i2c',spimode:'spi',nor:'spimode',canfilter:'can',dualcopy:'wear',standby:'rtc',otheros:'notify',bringup:'review',handoff:'bootstack',rollback:'handoff',latency:'joint'}[id];
 if(pre)return `<a href="#stm32/${pre}">先修 · ${fName(pre)} →</a>`;
 const extra=fExtra[id];
 return extra?`<a class="fLink" href="#guide/${extra}">配套实验 · ${guides[extra].label} →</a>`:''
}
function fPage(id){
 const t=fBook[id],x=state.f103V1?.[id];
 app.innerHTML=`<article class="ptGuide fPage">
 <div class="ptRow"><a href="#stm32">← STM32 课程目录</a><small>${fTitle(id)}</small></div>
 <h1>${safe(t.title)}</h1><p class="ptGoal">${safe(t.goal)}</p>${archAnalogReviewStrip('stm32/'+id)}${tbRelated('stm32/'+id)}
 ${fContext(id)}<p><b>先弄懂　</b>${safe(t.before)}</p>${fLink(id)}
 ${smPicture(id)}${cnPerLesson(id)}${fLine(t.flow)}${pinWidget(pinLessonScenes[id])}
 <p class="fSafety">无板可先做读数练习和测试。接线前断电，只接低压逻辑，先核对板型与丝印。文中的数值示例和代码片段未经实板验证。</p>
 ${t.steps.map(([title,detail],k)=>`<h2>${two(k+1)}　${safe(title)}</h2><p>${safe(detail)}</p>${k===1?fMeter(id):''}`).join('')}
 <h2>对照操作与代码</h2>${fCode(t)}
 <section class="ptPanel"><h2>换个条件，读一次结果</h2><p>这是教学样例。先预测，再切换条件核对。</p><div id="fCase">${fCase(id,0)}</div></section>
 <div class="ptGoal"><b>结果不对时</b><p>${safe(t.fault)}</p></div>
 <section id="fQuiz">${fQuiz(id)}</section>
 <section class="benchCard"><h2>留下验收证据</h2><p>${safe(t.check)}</p>
 <label>记录类型　<select id="fSource" onchange="fEntry('${id}').source=this.value;save()">${['网页练习','图纸检查','电脑运行','硬件实测'].map(name=>`<option ${x?.source===name?'selected':''}>${name}</option>`).join('')}</select></label>
 <textarea rows="4" id="fEvidence" aria-label="实验记录" placeholder="条件、预期、观测、失败原因和复测结果" maxlength="2400" oninput="fEntry('${id}').draft=this.value;save()">${safe(x?.draft||'')}</textarea>
 <div class="ptRow"><button class="edBtn filled" onclick="fNote('${id}')">保存实验与答题笔记</button><a href="#notes">我的笔记</a></div><small role="status" id="fInfo">${x?.report?'已有验收记录。':'草稿保存在当前浏览器。'}</small></section>
 ${cnOriginal(id,t.refs)}
 ${fNav(id)}</article>`
}
Object.assign(pinScenes,{
 bootpins:['启动选择','复位期间读启动脚，正常 Flash 启动先确认 BOOT0 低。',{BOOT0:'主启动选择',PB2:'BOOT1',NRST:'低有效复位'}],
 mco:['时钟输出','仅 PA8 接探头，PD0、PD1 用来读图核对晶体。',{PA8:'MCO 输出',PD0:'OSC_IN',PD1:'OSC_OUT'}],
 light:['光敏报警','分压中点进 PA5，PB0 只接限流 LED 或兼容的模块逻辑输入。',{PA5:'IN5 分压输入',PB0:'报警输出'}],
 readflash:['SPI 存储器','先拆回环线。主机发给 DI，从 DO 接收。',{PA4:'片选 /CS',PA5:'SCK',PA6:'MISO ← DO',PA7:'MOSI → DI'}],
 logic:['驱动逻辑','只接逻辑分析仪，勿直接接电机。',{PB0:'PWMA',PB12:'AIN1',PB13:'AIN2',PB14:'STBY'}],
 timing:['响应延迟','用同一台分析仪记录三个通道，共地。',{PA0:'按键事件',PB12:'任务标记',PB0:'PWM 输出'}],
 scanpair:['双通道采样','移除 SPI，两个引脚均设为模拟输入。',{PA5:'Rank 1',PA6:'Rank 2'}],
 scope:['SPI 波形','不接外设，只用分析仪读取片选、时钟与数据。',{PA4:'片选',PA5:'SCK',PA7:'MOSI'}]
});
Object.assign(pinLessonScenes,{rails:'power',bootstack:'bootpins',swdebug:'swd',pll:'mco',regbits:'blink',sensor:'light',exti:'irq',counting:'loopback',servolimit:'pwm',bridge:'logic',quad:'encoder',impedance:'adc',halfdma:'scanpair',idle:'uart',packet:'uart',unblock:'i2c',imu:'i2c',oled:'i2c',spimode:'scope',nor:'readflash',canfilter:'can',standby:'irq',rtosport:'blink',notify:'irq',bringup:'power',latency:'timing'});
const fReading=[
 ['2–9','套件、资源、总线和最小系统','uses select read rails pins'],
 ['11–22','寄存器、标准库、GPIO 和低有效灯','cube blink regbits'],
 ['23–27','按键与光敏器件','sensor irq'],
 ['29–30','OLED 显示','oled'],
 ['32–39','中断、AFIO 与旋转输入','exti encoder'],
 ['41–49','时钟、定时更新与外部计数','clock pll counting'],
 ['50–58','输出比较、调光、舵机与直流电机','pwm servolimit bridge'],
 ['59–64','输入捕获与 PWMI','capture'],
 ['65–68','定时器编码器接口','quad'],
 ['70–78','ADC 单次与多路采样','adc impedance'],
 ['79–85','DMA 搬运和 ADC 序列','dma halfdma'],
 ['87–97','串口时序、数据表示和日志','uart idle'],
 ['98–102','中断接收与数据包','packet'],
 ['104–107','I²C 两线协议','i2c unblock'],
 ['108–118','MPU6050 与寄存器读写','imu'],
 ['119–123','SPI 与 W25Q64','spi spimode nor']
].map(([pages,name,ids])=>({pages,name,ids:ids.split(' ')}));
function fLibraryBody(){
 return `<div class="fGuideRows">${fReading.map(r=>`<div><b>${r.pages} 页　${r.name}</b><div class="fGuideChips">${r.ids.map(id=>`<a href="#stm32/${id}">${safe(fName(id))}</a>`).join('')}</div></div>`).join('')}</div>`
}
function fGuideTab(key){
 const root=$('#fGuide');if(!root)return;
 root.querySelectorAll('.fGuideTab').forEach(tab=>{
  const on=tab.getAttribute('data-guide')===key;
  tab.setAttribute('aria-selected',on?'true':'false');tab.tabIndex=on?0:-1;
 });
 root.querySelectorAll('.fGuidePane').forEach(pane=>{pane.hidden=pane.getAttribute('data-guide')!==key});
}
function fGuideKey(event,key){
 const keys=['make','pic','book'],i=keys.indexOf(key);
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
 event.preventDefault();
 const next=event.key==='Home'?keys[0]:event.key==='End'?keys[keys.length-1]:keys[(i+(event.key==='ArrowRight'?1:keys.length-1))%keys.length];
 fGuideTab(next);
 const tab=document.getElementById?document.getElementById('fGuide-'+next):$('#fGuide-'+next);
 if(tab&&tab.focus)tab.focus();
}
function fGuide(){
 const tabs=[['make','波特律动','3 节实操'],['pic','看图找课','按现象'],['book','讲义页码','123 页']];
 return `<details class="fGuide" id="fGuide">
 <summary><span class="fGuideTitle">STM32 学习导航</span><span class="fGuideSub">波特律动实操 · 看图找课 · 讲义页码</span></summary>
 <div class="fGuideBody">
  <div class="fGuideTabs" role="tablist" aria-label="STM32 找课方式">${tabs.map(([key,label,meta],i)=>`<button type="button" role="tab" class="fGuideTab" id="fGuide-${key}" data-guide="${key}" aria-controls="fGuidePane-${key}" aria-selected="${i===0}" tabindex="${i===0?0:-1}" onclick="fGuideTab('${key}')" onkeydown="fGuideKey(event,'${key}')">${label}<small>${meta}</small></button>`).join('')}</div>
  <div class="fGuidePane" id="fGuidePane-make" role="tabpanel" aria-labelledby="fGuide-make" data-guide="make">
   <p class="fGuideLead"><b>波特律动 · STM32 · 3 节实操</b>先对照板型、时钟、引脚和有效电平；学习板绿灯在 PA7，本站用 PB0 外接灯。</p>
   <div class="fGuideList">${mkIndexList('mcu')}</div>
  </div>
  <div class="fGuidePane" id="fGuidePane-pic" role="tabpanel" aria-labelledby="fGuide-pic" data-guide="pic" hidden>
   <p class="fGuideLead"><b>看图学 STM32 · 按现象找实验</b>按现象、波形或外设找课，直达带交互图的实验。</p>
   ${smAtlasBody()}
  </div>
  <div class="fGuidePane" id="fGuidePane-book" role="tabpanel" aria-labelledby="fGuide-book" data-guide="book" hidden>
   <p class="fGuideLead"><b>按《STM32笔记》页码找课 · 123 页对照</b>按 PDF 页序查对应主题。讲义常用标准外设库，网站用 CubeF1 HAL。实验采用本站板型和引脚，拓展内容由本站补充。</p>
   ${fLibraryBody()}
  </div>
 </div></details>`
}
const fTips={
 uses:'找一颗传感器，顺着图纸写出信号进哪一脚、哪个外设保存数据、CPU 从哪里读。把电机电流路径另画一条线。',
 select:'在型号表圈 C、8、T 三个位置，核对 48 脚、64 KiB Flash、LQFP。再数所需外设能否同时引出。',
 read:'用讲义第 9 页练读图。沿电源、地、复位、启动、调试五组网名反查立创板图。不要照抄排针顺序。',
 cube:'讲义里包含 stm32f10x.h 的工程与 CubeMX 生成的 stm32f1xx_hal.h 工程使用不同驱动。先比对使能、模式和动作，再迁移业务逻辑。把 .ioc 和第一次无错误构建记录一起保存。',
 pins:'先占 PB6、PB7 给 I²C1，再开 TIM4 编码器。两路重合时要重新分配或分实验接，不能靠更改初始化顺序共存。',
 blink:'讲义图里的低有效 LED 从电源流向 IO。本课外接 LED 由 PB0 向地供电。试把延时改成亮 100 ms、灭 900 ms，观察是否反相。',
 clock:'先从 RCC 图找 APB1 预分频，再确定 TIM3 输入。若 APB1 分频为 1，别额外乘 2。把你算出的输入频率写在参数旁。',
 irq:'板载 KEY 按下为高。若换成讲义里的上拉按键，检查是否应改为下降沿。逐次记录 IDR、原始边沿、有效按下次数。',
 pwm:'对照第 52 页画 CNT 从 0 数到 ARR。若 TIM 输入 72 MHz、ARR=99，要得到 1 kHz，预分频系数为 720，PSC 应填 719。本站 8 MHz、PSC=7、ARR=999 也得 1 kHz。比较两者能调多少档。',
 capture:'本课先用 CH2 两次上升沿作差，只测周期。点击下方双通道实验再配置 PWMI。第 61 页的 PA6 → PA0 走 TI1。本站双通道用 PB0 → PA1 走 TIM2_TI2，CH2 直接捕获周期，CH1 间接捕获高电平宽度。1 MHz 计数时若 CCR2=1000、CCR1=250，就是 1 kHz、25%。换线还要换触发源和通道，不能只交换变量。',
 encoder:'先用讲义的边沿法，在 A 上升时读取 B。再看定时器四倍频。慢转一圈，比较每相周期数和计数变化量，注明观察的是哪根轴。',
 adc:'先算 0、半量程、满量程三个理想码，再用实测 VDDA 换算。两个已知点拟合后，留第三点做盲测。',
 dma:'仿照讲义做内存搬运，源数组填 11、22、33、44，目标清零。若结果全为 11，查源地址递增。换 ADC 时外设地址应固定，内存地址仍递增。',
 uart:'讲义中的 printf 需要重定向。先用 HAL 发 0x31，再打印十进制 1。终端都可能显示 1。切换 HEX 观察换行是否额外发出 0D、0A。不要在中断里阻塞打印。',
 i2c:'用波形标注开始、地址、ACK、寄存器号、重复开始、数据和结束。比较软件模拟 I²C 与硬件 I²C，两者都需要开漏和上拉。',
 spi:'用 0xA5 回环前先预测线上位序。改接外部 Flash 时必须断开回环线，避免两个输出同时驱动。',
 can:'把标准帧 ID 写成十一位，再把业务数据画到另一栏。过滤器查 ID，不能替代数据合法性检查。',
 rtc:'把普通复位、主电源断开而备份电源保持、备份域复位分开列表，预测计数与备份寄存器的变化。',
 guard:'让主循环继续喂狗，但故意让上位机 100 ms 不发新目标。记录看门狗是否复位和命令是否过期，两项分别验收。',
 schematic:'在图纸上遮住网名，沿 LED 电流画一圈。还原网名后看 PB0 是否只通向目标电阻。同时核符号极性和焊盘号。',
 layout:'打印 1:1 纸样，把实际排针和按键放上去比对。核对顶视和底视，尤其注意接插件翻到背面的镜像。',
 route:'布完后高亮地网，从负载返回 J1。局部铜皮若只剩很窄的连接，先移动走线再重铺铜，别只数飞线。',
 review:'把 Gerber、钻孔和装配方向图交给没看过工程的人。请对方独立指出 1 号脚、3V3 和 LED 极性，再对照原图。',
 joint:'单独确认旋钮、按键和灯，再一次只加一个外设。记录 PA5 原始码、允许输出标志、CCR 与实测脉宽，找出首次偏离预期的位置。'
};
function fContext(id){
 const chapter=fReading.find(r=>r.ids.includes(id));
 return `<div class="fCtx"><a href="#stm32">${chapter?'《STM32笔记》 '+chapter.pages+' 页 · '+chapter.name:'工程拓展 · STM32 专题'}</a>${fTips[id]?`<p>${fTips[id]}</p>`:''}</div>`
}
function fHex(n,w=2){return n.toString(16).toUpperCase().padStart(w,'0')}
function fGlyph(){
 const glyph=[255,129,129,129,129,129,129,255];
 return `<section class="ptPanel"><b>在显存上画一个图案</b><p>点一个格子，观察对应列的十六进制值。第一行对应 bit 0。</p><div class="fDots">${glyph.map((n,x)=>`<div>${Array.from({length:8},(_,y)=>`<button aria-label="列 ${x} 位 ${y}" aria-pressed="${!!(n&(1<<y))}" onclick="fFlip(this,${y})"></button>`).join('')}<output>${fHex(n)}</output></div>`).join('')}</div></section>`
}
function fFlip(el,y){
 const out=el.parentElement.querySelector('output');
 const n=parseInt(out.textContent,16)^(1<<y);
 out.textContent=fHex(n);el.setAttribute('aria-pressed',!!(n&(1<<y)))
}
function fMeter(id){
 if(id==='oled')return fGlyph();
 const t=fKnobs[id];if(!t)return '';
 const [label,min,max,step,v]=t;
 return `<section class="ptPanel fMeter"><label>${label}<input type="range" min="${min}" max="${max}" step="${step}" value="${v}" oninput="this.parentElement.nextElementSibling.innerHTML=fReadout('${id}',+this.value)"></label><output>${fReadout(id,v)}</output></section>`
}
function fReadout(id,n){
 const calc=fKnobs[id][5];
 return `<strong>${n}</strong>　${calc(n)}`
}
function fPulse(n,period){
 const x=20+340*n/period;
 return `<svg viewBox="0 0 380 80" role="img" aria-label="一个周期，高电平 ${n} 微秒"><path stroke="currentColor" opacity=".18" d="M20 6V70H360V6M20 16H360" fill="none"/><path stroke="var(--link)" stroke-width="3" d="M10 60H20V16H${x}V60H360V16" fill="none"/></svg>`
}
const fKnobs={
 regbits:['PB0 输出位',0,1,1,1,n=>n?'外接灯亮 · 低有效灯灭':'外接灯灭 · 低有效灯亮'],
 sensor:['上臂光敏电阻 / kΩ',1,60,1,10,n=>`${(33/(n+10)).toFixed(2)} V · 约 ${Math.round(40950/(n+10))} 码`],
 pll:['8 MHz 输入的 PLL 倍数 · 只做换算',2,9,1,9,n=>`SYSCLK ${8*n} MHz · APB1 除 2 后 ${4*n} MHz`],
 counting:['外部上升沿总数 · 从 0 起，ARR=4',0,25,1,6,n=>`更新 ${Math.floor(n/5)} 次 · CNT=${n%5}`],
 servolimit:['请求脉宽 / µs · 图中为 20 ms',1000,2000,10,1500,n=>{let u=Math.max(1400,Math.min(1600,n));return `输出 ${u} µs · ${(u/200).toFixed(2)} %`+fPulse(u,20000)}],
 bridge:['CCR3 · 图中为 1 ms',1,999,1,250,n=>`${n} µs · ${n/10} %`+fPulse(n,1000)],
 quad:['10 ms 内的计数差 · 每圈 400 计数',-20,20,1,4,n=>`${n*15} rpm · ${n===0?'静止或不足一格':n>0?'正向':'反向'}`],
 impedance:['采样档序号 · ADC 4 MHz',1,8,1,1,n=>{const c=[1.5,7.5,13.5,28.5,41.5,55.5,71.5,239.5][n-1];return `${c} 拍 · 采样 ${c/4} µs · 总计 ${(c+12.5)/4} µs`}],
 halfdma:['处理耗时 / ms',1,32,1,12,n=>`距下一次覆盖 ${16-n} ms · ${n<16?'尚有余量':n===16?'没有余量':'已过期'}`],
 idle:['新位置 · 上次停在 60',1,64,1,3,n=>`新增 ${n>=60?n-60:4+n} 字节`],
 packet:['亮度值 · 拖动查看十六进制帧',0,255,1,50,n=>`AA　${fHex(n)}　${fHex(170^n)}`],
 unblock:['七位地址 · 十进制',8,119,1,104,n=>`0x${fHex(n)} · 写 ${fHex(n*2)} · 读 ${fHex(n*2+1)}`],
 imu:['两个字节合成的无符号数',0,65535,1,49152,n=>`0x${fHex(n,4)} · ${((n>=32768?n-65536:n)/16384).toFixed(4)} g`],
 spimode:['SPI 模式',0,3,1,0,n=>`CPOL ${n>>1} · CPHA ${n&1} · ${[0,3].includes(n)?'上升':'下降'}沿采样`],
 nor:['主机连续发送的字节数',1,4,1,1,n=>`${8*n} 个时钟 · ${n-1} 个身份字节`],
 canfilter:['标准数据帧 ID · 十进制',272,319,1,298,n=>`0x${fHex(n)} · ${(n&0x7f0)===288?'接收':'过滤'}`],
 wear:['追加记录总数 · 从空白页开始',1,256,1,65,n=>`回收 ${Math.floor((n-1)/64)} 次 · 本页余 ${63-(n-1)%64} 格`],
 rtosport:['栈水位 / 字 · 每字 4 B',0,128,1,28,n=>`最小剩余 ${4*n} B`],
 notify:['累计通知次数',1,8,1,3,n=>`清零模式返回 ${n} · 逐个减模式 ${Array.from({length:n},(_,i)=>n-i).join(' → ')}`],
 latency:['等任务 / ms · 其余三段共 21.4 ms',0,5,.1,4,n=>`总延迟 ${(21.4+n).toFixed(1)} ms · ${n>3.6?'超过 25 ms':'预算内'}`]
};
