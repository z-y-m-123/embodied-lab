// DS5319 Rev 20, Fig. 8. Reuse the same 48 records as the allocation exercise and export.
const pinScenes={
 loopback:['PWM 回测','PB0 经 1 kΩ 接 PA1。同板共地，只有 PB0 是输出。',{PB0:'TIM3_CH3 输出',PA1:'TIM2_CH2 输入'}],
 output:['GPIO 电平','电表黑表笔接 GND，红表笔量 PB0。',{PB0:'GPIO 输出'}],
 blink:['点灯','PB0 经 1 kΩ 接 LED 阳极，阴极接 GND。',{PB0:'GPIO 输出'}],
 pwm:['PWM 调光','探头接 PB0，地夹接已确认共地的 GND。',{PB0:'TIM3_CH3 输出'}],
 irq:['按键','地阔星板载 KEY 按下为高，观察 PA0。',{PA0:'EXTI0 输入'}],
 adc:['ADC 分压','分压中点接 PA5，先断开 SPI 时钟。',{PA5:'ADC1_IN5 输入'}],
 encoder:['编码器','A 相接 PB6，B 相接 PB7。先断开 I²C1。',{PB6:'TIM4_CH1 输入',PB7:'TIM4_CH2 输入'}],
 uart:['串口','发送日志只接 PA9 到模块 RX 并共地。PA10 为可选接收。',{PA9:'USART1_TX 输出',PA10:'USART1_RX 输入'}],
 i2c:['I²C','时钟接 SCL，数据接 SDA。核对两线到 3V3 的上拉。',{PB6:'I2C1_SCL 时钟',PB7:'I2C1_SDA 双向'}],
 spi:['SPI 回环','PA7 经 1 kΩ 接 PA6。PA5 输出时钟，无需片选。',{PA7:'SPI1_MOSI 输出',PA6:'SPI1_MISO 输入',PA5:'SPI1_SCK 输出'}],
 can:['CAN','这里仅做片内回环，无需外接。先排除 USB 占用。',{PA11:'CAN_RX 输入',PA12:'CAN_TX 输出'}],
 swd:['下载调试','保留 PA13 和 PA14，按调试器手册核对参考电压和共地。',{PA13:'SWDIO 双向',PA14:'SWCLK 输入',NRST:'复位 · 可选'}],
 board:['灯键扩展板','在练习板图纸上追踪 PWM 与 KEY_N 两条网络。',{PB0:'LED 输出',PB1:'按键输入'}],
 power:['供电与地','检查全部电源与地。数字电源有三对，模拟电源另有一对。',{VDD_1:'数字供电',VDD_2:'数字供电',VDD_3:'数字供电',VSS_1:'数字地',VSS_2:'数字地',VSS_3:'数字地',VDDA:'模拟供电',VSSA:'模拟地',VBAT:'备份域'}]
};
const pinGuideScenes={output:'output',pulse:'pwm',loopback:'loopback'};
const pinLessonScenes={blink:'blink',irq:'irq',pwm:'pwm',capture:'loopback',encoder:'encoder',adc:'adc',dma:'adc',uart:'uart',i2c:'i2c',spi:'spi',can:'can',guard:'pwm',schematic:'board',layout:'board',route:'board',review:'board'};
function pinPosition(i){
 const side=Math.floor(i/12),p=i%12;
 return [[p+2,14,13-p,1][side],[1,p+2,14,13-p][side],['left','bottom','right','top'][side]]
}
function pinGrid(active,highlights,bad=[],exercise=false){
 const pads=pinRows.map(([name,roles],i)=>{
  const [row,col,side]=pinPosition(i);
  const kind=bad.includes(name)?'collision':highlights.includes(name)?'linked':/^V/.test(name)?'supply':/^(PA13|PA14|BOOT0|NRST)$/.test(name)?'reserved':'';
  const label=`${name} · ${i+1} 脚 · ${roles}`;
  return `<button type="button" aria-pressed="${active===i}" aria-label="${label}" title="${label}" class="poPad ${side} ${kind}" style="grid-area:${row}/${col}" onclick="${exercise?'smPick':'pinPick'}(${i})"><span>${name}<small>${i+1}</small></span></button>`
 }).join('');
 const [name]=pinRows[active];
 return `<div class="poFrame"><div class="poGrid"><div class="poBody"><i>1</i><span>STM32F103C8T6</span><strong>${name}</strong><span>第 ${active+1} 脚</span><small>LQFP48 · 俯视</small></div>${pads}</div></div>`
}
const pinNum=name=>pinRows.findIndex(row=>row[0]===name);
const pinNorm=s=>s.toUpperCase().replaceAll('²','2').replace(/[\s_-]/g,'').replace(/^ADC[12]IN/,'ADCIN').replaceAll('UART','USART');
function pinMatches(q){
 let key=pinNorm(q);
 if(!key)return [];
 if(/^#?\d+$/.test(key))return pinRows.map((_,i)=>i).filter(i=>i+1===Number(key.replace('#','')));
 const exact=pinRows.findIndex(row=>pinNorm(row[0])===key);
 if(exact>=0)return [exact];
 if(key==='PWM')return pinRows.flatMap(([name,roles],i)=>/TIM\d+_CH[1-4]/.test(roles)?[i]:[]);
 return pinRows.flatMap(([name,roles,desc],i)=>[name,roles,desc].some(t=>pinNorm(t).includes(key))?[i]:[])
}
function pinInfo(i,scene){
 const [name,roles,desc]=pinRows[i],role=pinScenes[scene][2][name];
 const uses=Object.values(pinScenes).filter(s=>s[2][name]).map(s=>s[0]);
 return `<div class="poName"><b>${name}</b>封装第 ${i+1} 脚</div>
 ${role?`<strong>${pinScenes[scene][0]} · ${role}</strong>`:''}
 <div class="poRoles">${roles.split(' ').map(t=>`<span>${t}</span>`).join('')}</div>
 <p>${desc}</p>${uses.length>1?`<p class="poHint">${uses.join('、')}共用此脚，切换前核对接线和配置。</p>`:''}`
}
function pinSummary(scene){
 const [name,hint,links]=pinScenes[scene];
 const keys=Object.keys(links);
 return `<div class="poWires">${keys.map((p,i)=>`${i===1&&scene==='loopback'?'<span class="poBridge">1 kΩ →</span>':''}<button type="button" onclick="pinJump(${pinNum(p)})"><span><b>${p}</b> <small>${pinNum(p)+1} 脚</small></span>${links[p]}</button>`).join('')}</div><p class="poNote">${hint}</p>`
}
function pinAtlas(scene,active){
 const pins=Object.keys(pinScenes[scene][2]);
 return `<div class="poAtlas"><div id="poDrawing">${pinGrid(active,pins)}</div>
 <div class="poAside"><label>查端口、脚号或外设<input type="search" id="poFind" autocomplete="off" placeholder="如 PA1、18、TIM3、I²C" oninput="pinFind(this.value)"></label><div id="poHits" aria-live="polite"></div>
 <div id="poInfo" aria-live="polite">${pinInfo(active,scene)}</div>
 <div class="poKey"><span>选中</span><span>本组</span><span>电源与地</span><span>调试 / 启动 / 复位</span></div>
 <p class="poNote">从圆点旁的 1 脚逆时针数。图中是芯片脚号，板上按丝印找端口。仅列常用功能，实际映射以配置为准。</p>
 <div class="poSources"><a href="${mcuSources.ds}#page=26" target="_blank" rel="noopener noreferrer">ST 封装图 · 英文 ↗</a><a href="${mcuSources.board}" target="_blank" rel="noopener noreferrer">地阔星中文资料 ↗</a><a href="#stm32/pins">练配脚</a></div></div></div>`
}
function pinWidget(scene,standalone=false,selected){
 if(!scene)return '';
 const active=selected??pinNum(Object.keys(pinScenes[scene][2])[0]);
 return `<section class="poWidget" id="poWidget" data-scene="${scene}">
 <div class="poHead"><b>${standalone?'选择实验':'本课引脚'}</b>${standalone?`<select aria-label="选择实验" onchange="pinChange(this.value)">${Object.entries(pinScenes).map(([key,[title]])=>`<option value="${key}" ${key===scene?'selected':''}>${title}</option>`).join('')}</select>`:`<a href="#pinout/${scene}">全部实验 ↗</a>`}</div>
 <div id="poSummary">${pinSummary(scene)}</div>
 <details id="poDetails" ${standalone?'open':''}><summary>STM32F103C8T6 · 48 脚速查图</summary><div id="poMap">${pinAtlas(scene,active)}</div></details>
 </section>`
}
function pinout(param){
 const hit=pinNum(String(param).toUpperCase());
 const scene=Object.hasOwn(pinScenes,param)?param:hit>=0?Object.keys(pinScenes).find(k=>pinScenes[k][2][pinRows[hit][0]])||'loopback':'loopback';
 edPanel('STM32 引脚速查','点端口查看可用功能和接线提示。换个实验，对照哪些脚会被占用。',pinWidget(scene,true,hit>=0?hit:undefined)+'<div class="edActions"><a class="edBtn" href="#guide/loopback">PWM 回测实验</a><a class="edBtn" href="#courses/mcu">嵌入式课程</a></div>')
}
function pinChange(scene){
 $('#poWidget').dataset.scene=scene;
 $('#poSummary').innerHTML=pinSummary(scene);
 $('#poMap').innerHTML=pinAtlas(scene,pinNum(Object.keys(pinScenes[scene][2])[0]))
}
function pinPick(i){
 const scene=$('#poWidget').dataset.scene;
 const prior=document.activeElement;
 const pads=document.querySelectorAll('#poDrawing .poPad');
 const refocus=prior&&Array.from(pads).includes(prior);
 $('#poDrawing').innerHTML=pinGrid(i,Object.keys(pinScenes[scene][2]));
 $('#poInfo').innerHTML=pinInfo(i,scene);
 if(refocus)document.querySelectorAll('#poDrawing .poPad')[i].focus({preventScroll:true})
}
function pinJump(i){
 $('#poDetails').open=true;
 $('#poFind').value='';$('#poHits').innerHTML='';
 pinPick(i);
 $('#poDrawing').scrollIntoView({block:'center'})
}
function pinFind(query){
 const ids=pinMatches(query);
 $('#poHits').innerHTML=!query.trim()?'':ids.length?ids.map(i=>`<button type="button" onclick="pinPick(${i})">${pinRows[i][0]} · ${i+1}</button>`).join(''):'没有匹配，试试 PB0 或 ADC。';
 if(ids.length)pinPick(ids[0])
}
