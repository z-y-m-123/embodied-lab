// Navigation uses stable course anchors. Do not renumber the existing curriculum.
const edAreas=[
 ['code','编程基础','C 语言、Python 与数据结构','先在电脑上跑一行代码，再把采样数据处理成可以检查的结果。','start/print','start/variable start/divide start/branch start/repeat start/samples start/function start/bits start/address','1','start/repeat','从打印到数组','循环与采样'],
 ['math','数学与物理','微积分、线性代数与力学','从单位和刻度开始，用位置、速度和误差理解机器人的运动。','start/units','unit/2-5 unit/2-6 unit/2-7','2','bench','读数与运动','位置控制仿真'],
 ['circuit','电子技术','电路基础、测量与 PCB 设计','沿着一条灯路认识元件，学会测量、读图，再把图纸变成布线。','start/path','start/ohm start/led start/meter start/network start/holes start/nets start/divider start/switch start/rc electronics/setup electronics/draw electronics/divide electronics/supply electronics/scope electronics/pcb stm32/schematic stm32/layout stm32/route stm32/review','3','start/meter','接线、测量与画板','虚拟万用表'],
 ['mcu','嵌入式系统','STM32、ESP32 与实时系统','学会从手册查引脚，让外设采集信号，再安排多个任务按时执行。','start/pin','start/config start/bounce start/final stm32 electronics/boot electronics/onboard electronics/blink electronics/key electronics/irq electronics/pwm electronics/adc electronics/cal electronics/dma electronics/period electronics/timing electronics/queue electronics/lock electronics/uart electronics/rs485 electronics/i2c electronics/spi electronics/can electronics/frame electronics/stale','4 5 6','inside','从引脚到实时任务','芯片内部实验'],
 ['linux','Linux 与上位机','嵌入式 Linux、ROS 2 与通信','从进程、设备和日志开始，追踪一帧消息怎样到达另一个节点。','unit/7-1','unit/7-2 unit/8-1 electronics/network electronics/profile','7 8 13','studio/topic0','设备与消息','排查 ROS 2 收不到图像'],
 ['mechanics','机械设计','SolidWorks 建模、装配与传动','从开源机器人学装配，给灯键板设计底板，试装后检查孔位和插拔空间。二维工程图与 DXF 可选学。','make/model','unit/3-7 electronics/gear unit/2-7 unit/9-8 stm32/layout stm32/encoder unit/9-9','', 'studio/layout0','从传动到装配','封装与装配尺寸检查'],
 ['control','控制与电机','PID、驱动与运动控制','先看轮速反馈，再研究控制误差、驱动输出和电流限制。','electronics/speed','electronics/drive stm32/pwm stm32/capture stm32/encoder unit/9-3 unit/9-4 unit/9-5 unit/9-6 unit/9-7 unit/9-8','', 'studio/wheel0','采样、驱动与反馈','轮速标定挑战'],
 ['robot','机器人学','运动学、定位与路径规划','把位置与姿态、反馈与规划连起来，最后把同一套思路迁移到不同机器人。','unit/1-5','unit/2-2 unit/9-1 unit/10-1 unit/11-1','9 10 11 14','drive','先理解运动闭环','差速小车实验'],
 ['ai','人工智能与具身智能','视觉感知、深度学习与具身策略','先弄清训练数据和输出含义，再看模型如何部署到设备上，验证机器人是否及时响应。','unit/12-1','unit/10-2 unit/12-6 unit/12-7 unit/13-2 unit/14-7','12 13','trace','从数据到动作','逐帧比较推理延迟']
];
const edPaths={
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
 palette:'M12 3a9 9 0 0 0 0 18c2 0 2-1.7 1-3s-.4-3 1.5-3h3C23 15 22 3 12 3ZM7 13h.1M8 8h.1M13 7h.1M17 10h.1',
 menu:'M3 6h18M3 12h18M3 18h18',close:'M6 6l12 12M6 18 18 6',down:'M6 9l6 6 6-6',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 way:'M9 5l6 3 6-3v14l-6 3-6-3-6 3V8l6-3v14m6-11v14',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 moon:'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',
 user:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 7 0 0 1 16 0'
};
const edIcon=k=>'<svg aria-hidden="true" class="edIcon" viewBox="0 0 24 24"><path d="'+edPaths[k]+'"/></svg>';
const edGlyphs=[
 'M4 9Q4 5 8 5H28Q32 5 32 9V27Q32 31 28 31H8Q4 31 4 27ZM4 12H32M9 8.6h.3m3 0h.3M10 18l4 4-4 4m8 0h7',
 'M21 18A16 6.7 0 1 1-11 18A16 6.7 0 1 1 21 18',
 'M4 10H14l4 4h14M4 26h9l5-5h14M4 18h5M23 5v4m0 16v6M11 5v5m12 4v7M8 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0M30 11a3 3 0 1 1 0 6 3 3 0 1 1 0-6M30 18a3 3 0 1 1 0 6 3 3 0 1 1 0-6M4 7a3 3 0 1 1 0 6 3 3 0 1 1 0-6M4 23a3 3 0 1 1 0 6 3 3 0 1 1 0-6',
 'M8 8h20v20H8zM13 13h10v10H13zM12 3v5m6-5v5m6-5v5M12 28v5m6-5v5m6-5v5M3 12h5m-5 6h5m-5 6h5M28 12h5m-5 6h5m-5 6h5',
 'M4 8Q4 5 7 5H29Q32 5 32 8V24Q32 27 29 27H7Q4 27 4 24ZM12 32h12m-6-5v5M10 11l5 5-5 5m9-1h6',
 'M15 3h6l1 4 3 1 4-2 3 5-3 3 1 4 4 2-2 6-4-1-3 3v4l-6 1-2-4-4-1-3 3-5-4 2-4-2-3-4-1 1-6h4l3-4-1-3 5-2zM24 18a6 6 0 1 1-12 0 6 6 0 1 1 12 0Z',
 'M2 19h7l4-13 7 24 5-16 3 5h6',
 'M5 30h17l2 3H3zM8 30v-4a5 5 0 0 1 10 0v4M10 21 6 12m10 10-4-11M13 8a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0M13 6l12 5m-13 1 10 4M30 14a4 4 0 1 1-8 0 4 4 0 1 1 8 0M26 18v4m-5 5v-5h10v5',
 'M8 9l10 9L8 27m0-18h18l-8 9 8 9H8m-2-15v12m22-12v12'
];
function edGlyph(i){
 let x=i===1?[0,60,120].map(a=>'<ellipse cx="18" cy="18" rx="16" ry="6" transform="rotate('+a+' 18 18)"/>').join('')+'<circle fill="currentColor" cx="18" cy="18" r="2"/>':'<path d="'+edGlyphs[i]+'"/>';
 if(i===8)x+=[[6,8],[30,8],[18,18],[6,28],[30,28]].map(([a,b])=>'<circle cx="'+a+'" cy="'+b+'" r="3.4" fill="var(--tile)"/>').join('');
 return '<i class="edGlyph g'+i+'"><svg viewBox="0 0 36 36" aria-hidden="true">'+x+'</svg></i>'
}
const edLogo='<svg viewBox="0 0 40 40" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M29 7H14L5 16v8l9 9h14M5 20h17M15 14h8l6-7M15 26h7l7 7"/></g><circle cx="30" cy="7" r="4" fill="currentColor"/><circle cx="30" cy="33" r="4" fill="currentColor"/><circle cx="29" cy="20" r="4.5" fill="#ff913b"/></svg>';
function edBot(){
 return `<svg viewBox="0 0 300 310" class="edBot" aria-hidden="true">
 <defs>
 <linearGradient id="shell" x1=".35" y1=".1" x2=".73" y2="1"><stop stop-color="#fff"/><stop offset=".65" stop-color="#e9f2ff"/><stop offset="1" stop-color="#98b6ee"/></linearGradient>
 <linearGradient id="edge" x1=".25" y1="0" x2=".65" y2="1"><stop stop-color="var(--shine)"/><stop offset=".62" stop-color="var(--accent)"/><stop offset="1" stop-color="var(--deep)"/></linearGradient>
 <linearGradient id="face" x1=".2" y1=".05" x2=".8" y2=".94"><stop stop-color="#314c75"/><stop offset=".45" stop-color="#10264a"/><stop offset="1" stop-color="#061936"/></linearGradient>
 <radialGradient id="orb" cx=".32" cy=".25" r=".78"><stop stop-color="#ffeab5"/><stop offset=".52" stop-color="#ffa436"/><stop offset="1" stop-color="#f5751c"/></radialGradient>
 <radialGradient id="botshade"><stop stop-color="var(--accent)" stop-opacity=".27"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></radialGradient>
 </defs>
 <ellipse cx="153" cy="278" rx="98" ry="13" fill="url(#botshade)"/>
 <g class="edFloat" stroke-linejoin="round">
 <g transform="rotate(8 152 200)">
 <path d="M105 215q-32-2-37 14t17 17l33-5M174 223l10 23q24 16 37-1l-22-31" fill="url(#edge)" stroke="var(--deep)" stroke-width="2"/>
 <path d="M78 224q-20 22 12 19l18-4m87 8q23 12 23-1l-7-13" fill="url(#shell)"/>
 <path d="M117 162C95 181 91 215 109 231Q144 254 185 233C212 215 203 169 179 157Z" fill="url(#shell)" stroke="#789cde" stroke-width="2"/>
 <path d="M114 175Q153 194 186 168" fill="none" stroke="var(--accent)" stroke-width="9"/>
 <rect x="123" y="192" width="40" height="25" rx="11" fill="url(#edge)"/>
 <path d="M139 198l-6 7 6 6m8-13 6 7-6 6" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"/>
 <circle cx="186" cy="192" r="13" fill="url(#edge)"/>
 <path d="M191 193Q215 201 238 174" stroke="var(--deep)" stroke-width="14" fill="none" stroke-linecap="round"/>
 <path d="M205 199Q201 189 213 182l12-10 19 17c-10 18-32 29-39 10Z" fill="url(#shell)" stroke="#7299de" stroke-width="2"/>
 <g class="edWave"><rect x="223" y="158" width="31" height="27" rx="10" fill="url(#edge)" transform="rotate(24 238 170)"/>
 <path d="M226 165q-16-18-8-22t12 8l4-21q4-7 9-1l-1 20 9-18q9-4 9 4l-8 19 10-9q10-2 7 7l-14 19q-8 11-29-6Z" fill="url(#shell)" stroke="#779cdb" stroke-width="2"/></g>
 <path d="M106 183q-24 4-32 26" stroke="var(--deep)" stroke-width="14" fill="none"/>
 <ellipse cx="82" cy="197" rx="16" ry="24" transform="rotate(37 82 197)" fill="url(#shell)" stroke="#779cdb" stroke-width="2"/>
 <ellipse cx="67" cy="213" rx="13" ry="12" fill="url(#edge)"/>
 </g>
 <g transform="rotate(-9 135 111)">
 <path d="M150 62l12-28" stroke="var(--deep)" stroke-width="6" stroke-linecap="round"/><circle cx="163" cy="30" r="11" fill="url(#orb)"/>
 <rect x="40" y="92" width="32" height="53" rx="14" fill="url(#edge)"/>
 <path d="M53 108Q53 59 99 54Q134 48 175 56Q217 65 216 117Q219 163 175 175Q137 184 94 174Q52 165 53 108Z" fill="url(#shell)" stroke="#789dde" stroke-width="2"/>
 <path d="M65 110Q65 82 88 78Q126 71 161 80Q184 84 182 123Q181 151 155 155Q121 161 85 153Q63 149 65 110Z" fill="url(#face)" stroke="#6686b9" stroke-width="3"/>
 <path d="M75 100Q80 77 135 83" fill="none" stroke="#7695bd" stroke-width="3" stroke-linecap="round" opacity=".55"/>
 <g fill="#60ecff" class="edEyes"><rect x="88" y="100" width="13" height="26" rx="6.5"/><rect x="139" y="100" width="13" height="26" rx="6.5"/></g>
 <path d="M111 132q8 8 16 0" fill="none" stroke="#96f5ff" stroke-width="3.5" stroke-linecap="round"/>
 <path d="M80 129h10m62 0h10" stroke="#ff9854" stroke-width="4" stroke-linecap="round"/>
 <rect x="192" y="95" width="32" height="53" rx="15" fill="url(#edge)" stroke="var(--deep)" stroke-width="2"/><rect x="201" y="104" width="16" height="32" rx="8" fill="url(#shell)"/>
 <circle cx="209" cy="120" r="4" fill="#ff9436"/></g></g>
 <g fill="none" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"><path d="m240 86 6-12m4 22 14-8m-4 20 11-1"/></g>
 <path d="M47 43q1 15 15 16-14 2-15 17-2-15-16-17 14-1 16-16" fill="#ff982e"/><path d="M239 233q2 11 12 12-10 1-12 12-1-11-11-12 10-1 11-12" fill="var(--accent)"/></svg>`
}
function edBoard(){
 const pins=Array.from({length:6},(_,i)=>'<path d="M'+(94+13*i)+' 136v12m0 92v12M75 '+(161+13*i)+'h12m92 0h12"/>').join('');
 return `<svg class="edBoard" viewBox="0 0 300 310" aria-hidden="true">
 <g transform="rotate(-9 110 90)">
 <rect x="43" y="45" width="136" height="95" rx="14" fill="var(--shade)" stroke="var(--accent)" stroke-width="2"/>
 <rect x="39" y="39" width="136" height="95" rx="14" fill="var(--surface)" stroke="var(--accent)" stroke-width="2.5"/>
 <path d="M39 61h136" stroke="var(--accent)" stroke-width="2"/><circle cx="53" cy="50" r="3.2" fill="#ff9539"/><circle cx="64" cy="50" r="3.2" fill="var(--accent)"/><circle cx="75" cy="50" r="3.2" fill="var(--shine)"/>
 <g stroke="var(--accent)" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="5"><path d="m72 81-17 16 17 14m36-30 16 16-16 14m-24 4 12-38"/><path d="M139 88h22m-22 10h12m-12 10h18" stroke-width="3" opacity=".52"/></g></g>
 <g transform="matrix(.87 .42 -.79 .5 172 46)">
 <rect x="44" y="113" width="182" height="169" rx="14" fill="var(--deep)"/><rect x="44" y="102" width="182" height="169" rx="14" fill="var(--accent)" stroke="var(--deep)" stroke-width="2"/>
 <g fill="none" stroke="#cbeaff" stroke-width="2"><path d="M47 178h19l28 25m-47 8h21l24 26m10-134v18l23 22m30-40v20l-12 13m82 26h-20l-20 23m39 14h-24l-12 13m-22 59v-17l26-26M62 103v31l22 20m18 116v-16l-26-27"/></g>
 <g stroke="#eefaff" stroke-width="6">${pins}</g>
 <rect x="83" y="145" width="100" height="96" rx="9" fill="#132653"/><rect x="79" y="136" width="100" height="96" rx="9" fill="#223e75" stroke="#92bafa" stroke-width="2"/>
 <path d="M103 186h12l8-22 10 39 9-17h13" stroke="#81efff" stroke-width="5" fill="none" stroke-linecap="round"/>
 <circle cx="90" cy="147" r="3.5" fill="#fff"/><g fill="#ffb358"><rect x="183" y="117" width="19" height="10" rx="3"/><rect x="183" y="130" width="19" height="10" rx="3"/><rect x="61" y="240" width="15" height="9" rx="3"/></g>
 <g fill="#e0faff"><circle cx="58" cy="116" r="5"/><circle cx="211" cy="116" r="5"/><circle cx="58" cy="257" r="5"/><circle cx="211" cy="257" r="5"/></g></g>
 <g stroke="var(--accent)" stroke-width="3" stroke-linecap="round"><path d="M219 72v18m-9-9h18M30 154v10m-5-5h10"/></g><circle cx="239" cy="138" r="6" fill="#ff9e42"/></svg>`
}

const edLinks=[['learn','学习地图'],['courses','课程中心'],['labs','实践中心'],['capstones','作品中心'],['portfolio','学习档案'],['resources','资源中心']];
const edMapLinks=[
 ['learn','学习地图','四段旅程 · 全站模块 · 常见问题'],
 ['plan','按目标选路线','4 条目标路线：按你想做出的东西选'],
 ['road','按起点看路线图','3 条经验路线、学科全景与可拖拽路线图']
];
function edHeader(){
 $('#edHead').innerHTML=`<div class="edHead"><a class="edBrand" href="#home">${edLogo}电子学社</a>
 <nav id="edNav" aria-label="主导航">${edLinks.map(([url,name],i)=>{if(url==='courses')return `<div class="edFly"><a href="#courses">课程中心 ${edIcon('down')}</a><div class="edFlyout">${edAreas.map(([slug,title],k)=>'<a href="#courses/'+slug+'">'+edGlyph(k)+title+'</a>').join('')}<a class="edFlyoutMore" href="#analog"><span class="edFlyoutMoreTag">独立课程</span><span><b>数模电基础</b><small>模拟 + 数字 · 24 讲</small></span></a><div class="edFlyoutExtra"><span>专项</span><a href="#stm32">STM32</a><a href="#electronics">电子实操</a><a href="#make">制作实操</a><a href="#toolbox">工具箱</a></div></div></div>`;if(url==='learn')return `<div class="edFly edFly--routes"><a href="#learn">学习地图 ${edIcon('down')}</a><div class="edFlyout edFlyout--routes">${edMapLinks.map(([u,t,d],k)=>`<a href="#${u}"><span class="edRouteMenuNum">0${k+1}</span><span><b>${t}</b><small>${d}</small></span></a>`).join('')}</div></div>`;return '<a href="#'+url+'">'+name+'</a>'}).join('')}</nav>
 <div class="edTools"><button class="edSearch" aria-label="搜索课程" onclick="edOpen('find')">${edIcon('search')}<span>搜索课程</span><kbd>⌘ K</kbd></button>
 <button aria-label="外观设置" title="外观设置" onclick="edOpen('theme')">${edIcon('palette')}</button>
 <a class="edAccount" aria-label="学习档案 · 作品集" title="学习档案 · 作品集" href="#portfolio">${edIcon('user')}</a>
 <button id="edMenu" aria-label="展开导航" aria-controls="edNav" aria-expanded="false" onclick="edMenuToggle()">${edIcon('menu')}</button></div></div>`;
}
function edMenuToggle(force){
 const btn=$('#edMenu'),yes=force??btn.getAttribute('aria-expanded')!=='true';
 btn.setAttribute('aria-expanded',String(yes));$('#edNav').classList.toggle('edOn',yes)
}
function edAreaGrid(){
 const groups=[
  ['基础','先读懂代码、电路与数学',[0,1,2]],
  ['硬件与系统','让芯片、实时任务和电机动起来',[3,4,6]],
  ['机器人与智能','把结构、运动、感知与决策连起来',[5,7,8]]
 ];
 return '<div class="edAreaGroups">'+groups.map(([name,desc,idx])=>'<section class="edAreaGroup"><div class="edAreaGroupHead"><b>'+name+'</b><span>'+desc+'</span></div><div class="edGrid">'+idx.map(i=>{const [slug,title,topics]=edAreas[i];return '<a href="#courses/'+slug+'">'+edGlyph(i)+'<div><h3>'+title+'</h3><p>'+topics+'</p></div></a>'}).join('')+'</div></section>').join('')+'</div>'
}
function edTraces(){
 let left='M0 165H128L210 247H310L350 287H465L495 317H700';
 return `<svg class="edTraces" viewBox="0 0 1400 390" preserveAspectRatio="none" aria-hidden="true">
 <defs><g id="edTrack"><path d="${left}M0 190H125L205 270H300L339 309H449L479 339H565M0 108H90L130 148H229L264 113H323M0 283H134L215 364H408M140 0V37L197 94H230M75 0V75L128 128"/><g fill="var(--surface)" stroke-width="2"><circle cx="565" cy="339" r="4"/><circle cx="323" cy="113" r="4"/><circle cx="408" cy="364" r="4"/><circle cx="230" cy="94" r="4"/></g></g></defs>
 <g fill="none" stroke="var(--trace)" stroke-width="1.5"><use href="#edTrack"/><use href="#edTrack" transform="translate(1400) scale(-1 1)"/>
 <path class="edPulse" pathLength="1000" d="${left}H905L935 287H1050L1090 247H1190L1272 165H1400" stroke="var(--accent)" stroke-width="3" stroke-linecap="round"/></g></svg>`
}
function home(){
 const features=[['start/repeat','代码可视化','逐行看变量、循环与灯的状态怎么变。','<pre><span>for</span> (int i = 0; i &lt; 4; i++) {\n<b>    led = 1 - led;</b>\n}</pre>'],['start/meter','虚拟电子实验','放好两支表笔，量出电阻两端的压差。',zCircuit('meter',{v:0,b:1}).match(/<svg[\s\S]*?<\/svg>/)[0]],['bench','机器人仿真','改变推理延迟，看小车能否及时停下。',$('#fleet').innerHTML]];
 const goalViews=archAllGoalViews(),lastId=state.course?.last;
 const hasProgress=Object.keys(learning?.read||{}).length+Object.keys(learning?.scores||{}).length+Object.keys(learning?.done||{}).length>0||zCount()>0;
 const cont=hasProgress&&lastId?getLesson(lastId):null;
 let snap=null;try{snap=typeof archPortfolioSnapshot==='function'?archPortfolioSnapshot():null}catch(e){snap=null}
 const zero=snap&&snap.zero?snap.zero:{done:0,total:24};
 const courseS=snap&&snap.course?snap.course:{read:0,total:120};
 const kit=snap&&snap.kit?snap.kit:{passed:0,total:31};
 const caps=snap&&snap.views&&snap.views.caps?snap.views.caps:[];
 const capDone=caps.reduce((n,c)=>n+((c.progress&&c.progress.done)||0),0),capTotal=caps.reduce((n,c)=>n+((c.progress&&c.progress.total)||0),0)||36;
 const firstStart=(typeof zFirst==='function'&&zFirst())?'#start/'+zFirst().id:'#start';
 const startHref=cont?'#unit/'+cont.id:firstStart;
 const startLabel=cont?'继续上次学习':((zBook().last&&zCount()<zLessons.length)?'继续预备课':'从预备课开始');
 const goalCards=goalViews.map((g,i)=>`<a class="archHome-goal" href="#plan/${g.id}"><span class="archHome-goalTop"><span class="archHome-num">0${i+1}</span><span>${safe(g.tags[0]||'路线')}</span></span><b>${safe(g.title)}</b><small>${safe(g.short)}</small><span class="archHome-bar" aria-hidden="true"><i style="width:${g.progress.pct}%"></i></span><em>${g.progress.done} / ${g.progress.total} 项 · ${g.stages.length} 个阶段</em></a>`).join('');
 const resumeRow=cont?`<p class="homeResumeRow"><a class="homeResume" href="#unit/${cont.id}"><span>上次停在</span><b>${safe(cont.row[0])}</b><span>继续 →</span></a></p>`:'';
 app.innerHTML=`<div class="edHome"><section class="edHero">
 <div class="edArt">${edTraces()}${edBoard()}${edBot()}</div>
 <div class="edIntro"><h1>从第一行代码，<br class="edBreak">到<span>第一台机器人</span><em>。</em></h1>
 <p>从编程与电子电路出发，动手学习嵌入式系统、机器人与具身智能。</p>
 <div class="edActions"><a class="edBtn filled" href="#learn">${edIcon('way')}先看学习地图</a><a class="edBtn" href="#plan">按目标选路线</a><a class="edBtn" href="${startHref}">${edIcon('book')}${startLabel}</a></div>${resumeRow}</div></section>
 <section class="edBlock homeStartSec" aria-labelledby="homeStartTitle"><div class="edTitle"><h2 id="homeStartTitle">先对号入座</h2><a href="#learn">学习地图 · 全站总览</a></div>
 <p class="archHome-lede">这座站不是一堆并列的课。按你现在的状态选一个入口，先走起来；走错了随时换路线。</p>
 <div class="learn-entryGrid"><a class="learn-entry learn-entry--blue" href="${firstStart}"><span class="learn-entryTag">A · 完全零基础</span><h3>先从预备课开始</h3><p>没写过代码、没碰过电路：预备课 24 课从第一行 C 和第一张电路图开始，不用先买板。</p><span class="learn-entryGo">从预备课第一课开始 →</span><small>之后走“零基础 → 机器人全栈”路线</small></a><a class="learn-entry learn-entry--teal" href="#road"><span class="learn-entryTag">B · 学过一点</span><h3>按起点定位缺口</h3><p>会一点 C、玩过 Arduino、用 AI 调通过项目：选最接近现在的起点，再按路线只补缺口。</p><span class="learn-entryGo">按起点看路线图 →</span><small>也可以直接按目标选路线</small></a><a class="learn-entry learn-entry--amber" href="#plan"><span class="learn-entryTag">C · 有目标 / 有基础</span><h3>按目标选一条路线</h3><p>想做小车、固件、具身智能还是硬件？四条路线写清阶段、交付物与作品；想直接查内容，去学习地图。</p><span class="learn-entryGo">按目标选路线 →</span><small>已学过不少？用学习地图定位你现在在哪</small></a></div></section>
 <section class="edBlock homeJourneySec" aria-labelledby="homeJourneyTitle"><div class="edTitle"><h2 id="homeJourneyTitle">四段旅程</h2><a href="#learn-stages">每一段学什么、什么时候来 →</a></div>
 <div class="homeJourney"><div class="homeJourneyStep homeJourneyStep--blue"><span class="homeJourneyNum">01</span><div class="homeJourneyBody"><b>打地基</b><small>先能读懂代码和电路</small><p><a href="#start">预备课 · 24 课 →</a><a href="#analog">数模电基础 · 24 讲 →</a></p><em>我的进度 预备课 ${zero.done}/${zero.total}</em></div></div><div class="homeJourneyStep homeJourneyStep--teal"><span class="homeJourneyNum">02</span><div class="homeJourneyBody"><b>学主干</b><small>九大学科，按路线查</small><p><a href="#plan">目标路线 →</a><a href="#courses">主课程 · 120 节 →</a></p><em>已读 ${courseS.read}/${courseS.total} 节</em></div></div><div class="homeJourneyStep homeJourneyStep--amber"><span class="homeJourneyNum">03</span><div class="homeJourneyBody"><b>练专项</b><small>动手、判断与计算</small><p><a href="#labs">实践中心 →</a><a href="#stm32">STM32 · 55 课 →</a></p><em>电子实操 ${kit.passed}/${kit.total}</em></div></div><div class="homeJourneyStep homeJourneyStep--violet"><span class="homeJourneyNum">04</span><div class="homeJourneyBody"><b>做作品</b><small>收成能展示的东西</small><p><a href="#capstones">3 条作品线 →</a><a href="#portfolio">学习档案 →</a></p><em>作品 ${capDone}/${capTotal} 项</em></div></div></div></section>
 <section class="edBlock" aria-labelledby="homeGoalsTitle"><div class="edTitle"><h2 id="homeGoalsTitle">选一条目标路线</h2><a href="#plan">全部路线与当前条件 →</a></div>
 <p class="archHome-lede">不用先研究九大学科。选一条最接近“你想做出什么”的路线；路线会告诉你先学什么、哪些可以跳过，进度自动从已有记录算出。</p>
 <div class="homeGoalGrid">${goalCards}</div></section>
 <section class="edBlock"><div class="edTitle"><h2>探索学习方向</h2><a href="#courses">${edIcon('grid')}全部课程</a></div><p class="archHome-lede">九大学科是查阅目录，不是必须按顺序通关的关卡。路线会告诉你先学什么；已经会的可以跳过，只补缺口。</p>${edAreaGrid()}</section>
 <section class="edBlock"><div class="edTitle"><h2>动手试一试</h2><a href="#labs">进入实践中心</a></div><p class="archHome-lede">先预测，再改一个参数，观察结果。这里是网页模拟；做完后到实践中心对照“本机运行 / 外站仿真 / 实物实测”的证据边界。</p><div class="edGrid edFeatures">${features.map(([u,n,p,img])=>'<a href="#'+u+'"><div class="edScene" aria-hidden="true">'+img+'</div><h3>'+n+'</h3><p>'+p+'</p></a>').join('')}</div></section>
 <section class="edBlock"><div class="edTitle"><h2>工具、资料与下一步</h2><a href="#resources">资源中心</a></div><div class="homeTools"><a href="#toolbox"><span>工程师工具箱</span><b>7 个工程计算器</b><small>先估算，再实测</small></a><a href="#capstones"><span>全栈作品中心</span><b>3 条作品主线</b><small>把记录收成作品卡</small></a><a href="#portfolio"><span>学习档案</span><b>进度、证据与下一步</b><small>只读本机，换设备前导出</small></a><a href="#resources"><span>资源中心</span><b>手册、安装与 B 站参考</b><small>带着卡点看，不替代练习</small></a></div><p class="homeFeedback">发现错漏，或者有想看的专题？<a href="#feedback">反馈与纠错 →</a></p></section></div>`
}

function edItems(){
 return [...Object.entries(guides).map(([id,g])=>['guide/'+id,g.title,g.label,g.intro]),...zLessons.map(t=>['start/'+t.id,t.title,'零基础预备课',t.goal]),...list.map(t=>['unit/'+t.id,t.row[0],chapters[t.i][0],t.id+' '+t.row[1]]),...kitRows.map(t=>['electronics/'+t[0],t[1],'电子实操',t[5]]),...fLessons.map(t=>['stm32/'+t.id,t.title,'STM32 实验',t.goal]),...smRows.map(t=>['stm32/'+t[0],t[1],'STM32 与 Arduino',t[3]]),...swIds.map(id=>['studio/'+id,swCases[id].title,'工程排错',swCases[id].goal]),...mkLessons.map(t=>['make/'+t.id,t.title,mkTracks[t.area],t.goal+(t.area==='circuit'?' Expert电子实验室':'')])]
}
function edResults(query){
 const q=query.trim().toLowerCase(),pool=[['learn','学习地图','开始 · 全站总览','从哪开始 四段旅程 打地基 学主干 练专项 做作品 全站地图 常见问题 路线 推荐走法'],...edAreas.map(t=>['courses/'+t[0],t[1],'学习方向',t[2]]),...edItems(),...tbSearchItems(),...(typeof archAnalogSearchItems==='function'?archAnalogSearchItems():[]),['stm32','看图学 STM32','图解','波形 电路 引脚 图解 概念'],['resources','STM32 中文资料','中文教程','示例 中文版 HAL 外设'],['pinout','STM32 引脚速查图','工具','STM32F103C8T6 48 脚 配脚 pinout GPIO PWM '+pinRows.map(r=>r.slice(0,2).join(' ')).join(' ')],...edLinks.map(t=>[...t,'栏目','']),['path','零基础实践主线','学习路线','STM32 实时系统 RTOS PCB'],['inside','拆解 PB0','芯片内部',''],['bench','闭环仿真','实验室','小车'],['tests','测验与复习','个人中心','错题'],['map','应用场景与实践','实践中心','机械臂 飞行器 云台 四足机器人 移动机器人 场景验收'],['notes','技术笔记','个人中心','导出'],['trace','逐帧实验','实验室','延迟 积压'],['plan','目标路线向导','学习路线','按目标 按条件 零基础 嵌入式 机器人 硬件'],['capstones','全栈作品中心','作品','Capstone 灯键板 移动机器人 机械臂'],['portfolio','学习档案 · 作品集','个人中心','进度 证据 作品 复盘 导出'],['feedback','反馈与内容治理','帮助','报错 纠错 提问 贡献 GitHub Issue'],['labs','实践中心 · 实验索引','实验','实验索引 验收契约 外部仿真 Wokwi CircuitJS']];
 const rank=t=>t[1].toLowerCase().includes(q)?0:1;
 const hits=q?pool.filter(t=>q.split(/\s+/).every(w=>t.join(' ').toLowerCase().includes(w))).sort((a,b)=>rank(a)-rank(b)):pool.slice(0,edAreas.length);
 return '<p class="edDim">'+(q?'找到 '+hits.length+' 项':'按方向浏览')+'</p>'+hits.map(([url,n,tag])=>'<a class="edLine" href="#'+url+'"><b>'+safe(n)+'</b><small>'+safe(tag)+'</small></a>').join('')+(hits.length?'':'<p>可以试试「按键」「PWM」或「ROS」。</p>')
}
function edPanel(n,desc,body){
 app.innerHTML='<section class="edPanel"><a class="edCrumb" href="#home">电子学社</a><h1>'+n+'</h1><p>'+desc+'</p>'+body+'</section>'
}
function edList(rows){
 return rows.map(([url,n,info])=>'<a class="edLine" href="'+(url.startsWith('https:')?url+'" target="_blank" rel="noopener noreferrer':'#'+url)+'"><b>'+safe(n)+'</b><small>'+safe(info||'')+'</small></a>').join('')
}
function edSpecialGrid(){
 const items=[
  ['#start','零基础预备课','24 课 · 打地基','没写过代码、没碰过电路：从第一行 C 与第一张电路图开始，不用先买板。'],
  ['#analog','数模电基础','24 讲 · 按需补','独立课程：电压电流、器件、运放、数字时序与接口；不混入 120 节编号。'],
  ['#path','零基础实践主线','7 个环节 · 完整项目链','想把 C、电路、STM32 与小车一口气串起来，按这条实践主线走一遍。'],
  ['#stm32','STM32 实验','55 课 · 配脚到联调','嵌入式专项：先看波形，再配脚、外设、RTOS 与联调；含 Arduino 对照。'],
  ['#electronics','电子实操','31 项 · 接线到通信','画图、读数、示波器、电源、驱动、按键、总线与采集，一项一项做。'],
  ['#make','制作实操','14 项 · EDA / SolidWorks','从原理图、PCB、打样到结构装配，把图纸变成能装起来的东西。'],
  ['#toolbox','工程师工具箱','7 个 · 工程计算器','LED 限流、RC、PWM、ADC、串口带宽、相机积压、轮速：先算再测。'],
  ['#plan','按目标选路线','4 条 · 阶段 + 交付物','不想自己排先后？让路线告诉你先学哪门、何时做实验、最后交什么。']
 ];
 return '<div class="edSpecialGrid">'+items.map(([href,title,tag,desc])=>'<a class="edSpecial" href="'+href+'"><span class="edSpecialTag">'+tag+'</span><b>'+title+' →</b><p>'+desc+'</p></a>').join('')+'</div>';
}
function courses(id){
 const i=edAreas.findIndex(t=>t[0]===id);
 if(i<0){
  edPanel('课程中心','课程目录：按需查，不必从头刷到尾。先看学习地图选一条路线，再来这里查当前阶段要学的章节。',`<div class="edActions"><a class="edBtn filled" href="#learn">先看学习地图</a><a class="edBtn" href="#plan">按目标选路线</a><a class="edBtn" href="#start">零基础预备课</a><a class="edBtn" href="#analog">数模电基础 · 24 讲</a><button class="edBtn" onclick="edOpen('find')">${edIcon('search')}搜索课程</button></div><p class="edDim edCourseNote">课程分三层：<b>基础前置</b>（预备课 / 数模电）→ <b>技术栈主干</b>（九大学科 14 章 120 节）→ <b>专项训练</b>（STM32 / 电子实操 / 制作 / 工具箱）。<b>路线负责排先后，目录负责查内容。</b></p><h2>基础与专项入口</h2>${edSpecialGrid()}<h2>九大学科 · 按方向查阅</h2><p class="edDim edCourseNote">九大学科是查阅目录，不是必须按 01→14 刷完的任务清单。想按目标学，用 <a href="#plan">按目标选路线</a>；想按已有基础定位，用 <a href="#road">按起点看路线图</a>。</p>${edAreaGrid()}<h2>技术栈总目录</h2><p class="edDim edCourseNote">目录用于查阅与定位：先学路线当前阶段需要的章节，其余按需回来查。展开某一章可看节次与测验入口。</p><div class="options">${['全部',...levels].map((n,i)=>'<button onclick="catalog('+(i-1)+')">'+n+'</button>').join('')}</div><div id="catalog"></div>`);catalog(-1);return
 }
 const [,title,,desc,first,links,chs,lab,sub,labName]=edAreas[i],items=edItems();
 const entries=[...new Set([first,...links.split(' ')])].map(k=>k==='stm32'?['stm32','STM32 与 Arduino 专题','配脚、时钟、驱动与 PCB']:items.find(t=>t[0]===k));
 const more=chs?chs.split(' ').map(j=>chapter(Number(j)-1)).flat().filter(t=>!entries.some(e=>e[0]==='unit/'+t.id)):[];
 edPanel(title,desc,`<div class="edActions"><a href="#${first}" class="edBtn filled">从第一课开始</a><a href="#${lab}" class="edBtn">${labName}</a>${id==='mcu'?'<a href="#stm32" class="edBtn">STM32 全部课程</a><a href="#pinout" class="edBtn">引脚速查图</a>':''}<a href="#learn" class="edBtn">学习地图</a><a href="#courses">所有方向</a></div>${mkTracks[id]?mkIndex(id):''}<h2>分层知识树</h2>${pathTree(id)}<details><summary>原有目录 · ${sub}</summary><div class="edBox">${edList(entries)}</div>${more.length?'<h2>更多相关课程</h2><div class="edBox">'+edList(more.map(t=>['unit/'+t.id,t.row[0],chapters[t.i][0]]))+'</div>':''}</details>`)
}

function me(){
 const read=list.filter(t=>learning.read[t.id]).length;
 edPanel('个人中心','进度和笔记保存在当前浏览器。换设备前请导出学习记录。',`<div class="edActions"><a class="edBtn filled" href="#portfolio">打开学习档案 · 作品集</a><button class="edBtn" onclick="download()">导出学习记录</button><button class="edBtn" onclick="edOpen('theme')">外观设置</button></div><div class="edBox">${edList([
 ['portfolio','学习档案 · 作品集','路线进度、证据分组与下一步建议'],['start/'+zFirst().id,'零基础预备课',zCount()+' / '+zLessons.length+' 课已通过'],['unit/'+prevLesson().id,'继续学习 · '+prevLesson().row[0],read+' / '+list.length+' 节已读'],['tests','测验与复习',misses().length+' 道技术栈错题'],['start/review','预备课复习',zLessons.filter(t=>zWeak(t.id)).length+' 课有错题'],['studio','工程排错',swCount()+' / '+swIds.length*2+' 项通过'],['notes','技术笔记',state.notes.length+' 篇'],['map','应用场景与阶段项目','五条实践路线']])}</div>`)
}
function resources(){
 const bili=q=>'https://search.bilibili.com/all?keyword='+encodeURIComponent(q);
 const creators=[
  ['硬件茶谈','硬件茶谈','硬件与电子电路的可视化科普：把电流、器件和电源讲成图。','配合主课程第 3 章与数模电的电路、电源、器件部分看；看完回到电子实操留一次读数。'],
  ['江协科技','江协科技 STM32','STM32 入门与工程创建的系统视频，适合对着配置步骤跟做。','卡在 CubeMX/工程创建时对照；看完按本站 STM32 课自己配一次脚并留证据。'],
  ['野火 / 正点原子','野火 STM32 教程','成体系的 STM32 教程与开发板资料，适合需要长时间跟学时。','当作主线视频参考；本站路线只取“当前阶段”的几课，不必整季追完。'],
  ['稚晖君','稚晖君 机器人','硬核项目与机器人系统演示，适合建立“项目可以做到什么程度”的想象。','当作项目灵感与系统视角；回到本站把 Capstone 阶段拆成可交付的小步。'],
  ['立创开源硬件平台','立创开源硬件平台','真实开源硬件项目与 PCB 案例，适合看别人如何做板、选料与复刻。','与制作实操、硬件路线配合；先看再画，核对原理图、封装与 BOM。'],
  ['工科男孙老师','工科男孙老师 嵌入式','嵌入式与 C 语言基础讲解，适合把预备课里的代码和指针弄明白。','当作预备课的补充讲解；看完一定回到本站小实验运行并写预测。'],
  ['爱上半导体','爱上半导体','半导体、芯片与器件原理科普，适合建立器件直觉。','配合数模电的二极管、MOS、运放部分按需看，不替代自测与计算。']
 ];
 const extSites=[
  ['CS50（哈佛）','英文公开课：计算思维与 C 语言，适合想补计算机基础的同学。','https://cs50.harvard.edu/x/','cs50.harvard.edu'],
  ['Adafruit Learn','国外开源硬件教程：接线图、代码与故障排查清楚，适合电子实操对照。','https://learn.adafruit.com/','learn.adafruit.com'],
  ['SparkFun Learn','电子基础与传感器教程，先修/材料/接线/排错的结构值得参考。','https://learn.sparkfun.com/','learn.sparkfun.com'],
  ['roadmap.sh','用一张图看技能先后顺序，和本站“按起点看路线图”的思路相同。','https://roadmap.sh/','roadmap.sh']
 ];
 return edPanel('资源中心','先看地图选路线，再用官方手册与外部内容补卡点；外部内容只作补充，不替代本站的练习与证据。',`<div class="edActions"><a class="edBtn filled" href="#learn">先看学习地图</a><a class="edBtn" href="#plan">按目标选路线</a><a class="edBtn" href="#make">嘉立创 EDA、SolidWorks 与波特律动实操</a></div>
 <h2>先看地图，再找资料</h2><div class="edBox">${edList([['learn','学习地图','四段旅程与全站模块：不知道从哪开始，先看这里'],['plan','按目标选路线','按你想做出的东西选 4 条路线'],['road','按起点看路线图','按已有基础定位缺口'],['portfolio','学习档案 · 作品集','看进度、证据与下一步']])}</div>
 <h2>跟着谁学：B 站与外部课程</h2><p class="edDim">外部内容会更新、改名或下架；下面按“适合补哪一块”整理方向，链接是 B 站搜索而不是特定视频背书。先带着本站的一个具体卡点去看，看完回到本站动手与记录。</p>
 <div class="edCreators">${creators.map(c=>'<article class="edCreator"><div class="edCreatorTop"><b>'+c[0]+'</b><a target="_blank" rel="noopener noreferrer" href="'+bili(c[1])+'">B 站搜索 ↗</a></div><p>'+c[2]+'</p><small>'+c[3]+'</small></article>').join('')}</div>
 <div class="edExtNote"><b>用外部视频的三条原则：</b>① 先看路线/练习，带着一个卡点去找；② 只补一个点，看完回本站验证，写一句“我原来错在哪”；③ 不把“看过视频”当完成，也不把外站仿真写成实测。</div>
 <h2>其他外部学习站</h2><div class="edExtSites">${extSites.map(s=>'<a class="edExtSite" target="_blank" rel="noopener noreferrer" href="'+s[2]+'"><b>'+s[0]+' ↗</b><span>'+s[1]+'</span><small>'+s[3]+'</small></a>').join('')}</div>
 <h2>上电前自检 · 常见接线错误图鉴</h2><p class="edDim">先看现象，再查根因，最后用清单复核。以下是最常见的 6 类错误，按“先断电、再改线、再上电”的顺序检查；涉及市电、大电流或真实机械臂时，请在有经验的人指导下操作。</p>
 <div class="edPitfalls">${[
  ['忘了共地','串口乱码、ADC 读数乱跳、示波器看到“对但不对”的波形。','两块板/两个电源之间没有共同参考地；信号电压没有回路。','断电：把电源地与信号地一一对应连起来；上电后先测两个 GND 之间的电压，应接近 0 V。'],
  ['LED 没限流或反接','不亮；或一亮就发烫、烧坏；换一颗又不亮。','少了限流电阻、方向接反，或把 5 V 直接灌进 3.3 V IO。','先算 (VCC−VF)/IF 选电阻；核对 A/K 与封装脚位；用二极管档确认方向和压降。'],
  ['5 V 信号接 3.3 V IO','读数不稳定、偶发复位，严重时 IO 损坏。','没有确认电平兼容；以为“能亮就行”。','查手册的绝对最大额定值与输入门限；需要时用分压、电平转换或开漏 + 上拉。'],
  ['电机直接接 IO','一启动就复位、串口掉线、IO 发烫。','IO 只能给逻辑信号，驱动电流和续流回路在驱动板上。','使用 H 桥/驱动模块并共地；先空载、限流测试；核对电机电压与电源余量。'],
  ['按键输入悬空','不按也触发、按一次跳好几次。','输入没有确定电平（缺上拉/下拉），或机械抖动没处理。','先确定松开时是高还是低；加上拉/下拉；再比较软件延时、定时器采样与状态机消抖。'],
  ['只测一次就下结论','“换块板就好了”“换个参数就正常了”，无法复现。','没有控制变量，也没写清环境、探头、量程与负载。','一次只改一个条件；记下板型、供电、测点和读数；用同一条件复测两次，再写结论。']
 ].map(p=>'<article class="edPitfall"><div class="edPitfallTop"><b>'+p[0]+'</b><i>现象</i></div><p class="edPitfallSymptom">'+p[1]+'</p><div class="edPitfallRow"><i>根因</i><span>'+p[2]+'</span></div><div class="edPitfallRow"><i>检查</i><span>'+p[3]+'</span></div></article>').join('')}</div>
 <div class="edExtNote"><b>上电前 60 秒：</b>① 电源与地是否共地、极性是否对？② 3.3 V IO 是否只接 3.3 V 逻辑？③ 电机/大电流是否走驱动并共地？④ 断电改线，上电先看电流与发热；⑤ 写清环境、测点、读数与“仿真 / 仿真外站 / 实测”。</div>
 <h2>安装与练习</h2><div class="edBox">${edList([['start/print','安装 GCC 并运行 C 程序','Windows · MSYS2'],['electronics/setup','安装嘉立创 EDA','从首张原理图开始'],['stm32/cube','配置 STM32 开发环境','CubeMX 与 CubeIDE'],['electronics/boot','配置 ESP-IDF','乐鑫开发环境'],['stm32/uno','Arduino IDE','上传第一份草图']])}</div>
 ${cnHub()}<h2>手册与配套教程</h2><div class="edBox">${edList(['board','ds','ref','hal','timer','jx','eda','quick','ide','mx'].map(k=>[mcuSources[k],mcuLabels[k],cnLanguage(mcuSources[k])]))}</div>
 <h2>项目资料</h2><div class="edBox">${edList([[repo,'课程源码与示例','GitHub · 公开仓库'],['capstones','全栈作品中心','灯键板、移动机器人与机械臂'] ,['road','学习路线图','九大学科知识树与任务清单']])}</div>
 <h2>工具箱与反馈</h2><div class="edBox">${edList([['toolbox','工程师工具箱','七种工程计算与预测练习'],...archTools.map(t=>[t.url,t.name,t.tag]),['labs','实践中心','实验索引、验收契约与仿真入口'],['feedback','反馈与内容治理','报错、提问与贡献']])}</div>`)
}

function edRoad(){
 const i=routes[learning.path]?Number(learning.path):0;
 app.innerHTML=`<section class="edPanel rmPage">
 ${archRouteTabs('road')}
 <div class="rmTop"><div class="rmHead"><p class="archRouteKicker">学习路线 · 按起点</p><h1>按起点看路线图</h1><p class="archRouteIntro">先选最接近现在的起点：刚开始编程、用 AI 调通过项目、能独立开发，或直接看学科全景。地图可拖动、缩放，点节点看任务；想按“做出什么”来选，用上面的切换条。</p></div><div class="rmSwitch" role="group" aria-label="查看方式">
 <button id="rmMapBtn" onclick="roadMode(false)">${edIcon('way')}思维导图</button>
 <button id="rmListBtn" onclick="roadMode(true)">${edIcon('menu')}任务清单</button></div></div>
 <div class="rmTabs" role="group" aria-label="选择学习起点">${[...routes.map(t=>t[0]),'学科全景'].map((name,k)=>'<button data-road="'+k+'" onclick="roadSelect('+k+')">'+name+'</button>').join('')}</div>
 <div id="rmMain"></div><div id="planBody" hidden></div>
 <p class="archRouteAsideLink">零基础想走一条完整项目链？<a href="#path">看零基础实践主线</a>；想动手做实验或作品，去<a href="#labs">实践中心</a>。</p></section>`;roadSelect(state.routeMapV1?.overview?routes.length:i)
}
const edPrefs={
 mode:['主题模式',['浅色','深色','跟随系统']],
 hue:['主题色',['科技蓝','蓝紫','翡翠绿','活力橙']],
 size:['阅读字号',['标准','小','大','特大']],
 width:['正文宽度',['标准','紧凑','宽屏']],
 code:['代码背景',['跟随主题','浅色','深色']],
 motion:['动画效果',['正常','减少','关闭']],
 focus:['专注阅读',['关闭','开启']]
};
function edPref(k){return state.appearanceV1?.[k]??0}
function edTheme(){
 const root=document.documentElement;if(!root)return;
 const dark=edPref('mode')===1||edPref('mode')===2&&window.matchMedia('(prefers-color-scheme: dark)').matches;
 for(const k in edPrefs)root.dataset[k]=edPref(k);
 root.dataset.dark=dark?'yes':'no';
 root.dataset.snippet=edPref('code')===1||!edPref('code')&&!dark?'light':'dark';
}
function edChoose(key,n){
 if(!Object.hasOwn(edPrefs,key)||!edPrefs[key][1][n])return;
 (state.appearanceV1??={})[key]=n;save();edTheme();
 document.querySelectorAll('[data-pref="'+key+'"]').forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)))
}
function edOpen(kind){
 edMenuToggle(false);
 const box=$('#edDialog'),search=kind==='find';
 box.innerHTML=`<div class="edDialogBar"><h2 id="edDialogTitle">${search?'搜索课程':'外观设置'}</h2><button aria-label="关闭对话框" onclick="$('#edDialog').close()">${edIcon('close')}</button></div>`+
 (search?`<input type="search" id="edQuery" placeholder="输入课程、实验或知识点" aria-label="课程关键词" oninput="$('#edHits').innerHTML=edResults(this.value)"><div id="edHits">${edResults('')}</div>`:
 Object.entries(edPrefs).map(([key,[name,items]])=>`<div class="edOption" role="group" aria-label="${name}"><b>${name}</b><div>${items.map((v,i)=>`<button data-pref="${key}" aria-pressed="${edPref(key)===i}" onclick="edChoose('${key}',${i})">${key==='hue'?'<i style="background:'+['#2563eb','#6366f1','#059669','#f97316'][i]+'"></i>':''}${v}</button>`).join('')}</div></div>`).join('')+'<small>显示偏好保存在当前浏览器。字号、宽度与专注模式在阅读课程时生效。</small>');
 box.showModal();box.scrollTop=0;if(search)$('#edQuery').focus()
}
function edClose(){edMenuToggle(false);if($('#edDialog').open)$('#edDialog').close()}
function edMount(){
 edHeader();edTheme();if(!document.addEventListener)return;
 $('kbd').textContent=(/Mac|iPhone|iPad/.test(navigator.platform)?'⌘':'Ctrl')+' K';
 window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',edTheme);
 document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();edOpen('find')}
  if(e.key==='Escape')edClose()
 });
 document.addEventListener('click',e=>{
  const anchor=e.target.closest('a[href^="#"]');
  if(anchor){edClose();if(anchor.closest('.edFly'))anchor.blur()}
  if(e.target===$('#edDialog')){
   const r=e.target.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)edClose()
  }
  if(!e.target.closest('#edHead'))edMenuToggle(false)
 });
}
function edNavigate(name){
 roadDispose();
 edClose();
 const section=({learn:'learn',toolbox:'labs',make:'courses',pinout:'courses',path:'learn',guide:'courses',start:'courses',unit:'courses',stm32:'courses',electronics:'courses',analog:'courses',plan:'learn',road:'learn',inside:'labs',trace:'labs',loop:'learn',practice:'labs',map:'labs',quiz:'learn',studio:'labs',capstones:'capstones',bench:'labs',drive:'labs',lab:'labs',test:'portfolio',tests:'portfolio',notes:'portfolio',me:'portfolio',portfolio:'portfolio',feedback:'resources',labs:'labs'})[name]||name;
 document.querySelectorAll('#edHead a').forEach(a=>{
  const inFlyout=a.closest&&a.closest('.edFlyout');
  a.classList.toggle('edActive',!inFlyout&&a.hash==='#'+section);
 });
 if(document.documentElement)document.documentElement.dataset.view=name;
}
