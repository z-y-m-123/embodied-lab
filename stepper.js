// Deterministic teaching traces, not a C interpreter or cycle-accurate emulator.
const stepManual='https://www.st.com/resource/en/reference_manual/rm0008-stm32f103xx-advanced-armbased-32bit-mcus-stmicroelectronics.pdf';
const stepHex=n=>'0x'+(n>>>0).toString(16).toUpperCase().padStart(8,'0');
const stepCases={
 gpio:{name:'GPIO · 寄存器点灯',intro:'从 C 的位操作走到 PB0 电平，认识 RCC、CRL、BSRR 与 ODR。',pre:'C 位运算、LED 极性、推挽输出',link:'stm32/blink',source:stepManual,chapter:'RM0008 · GPIO 与 RCC',option:['初始 ODR 其他位','全部为 0','PB1 已为 1'],code:[
 'RCC->APB2ENR |= (1u << 3);','GPIOB->CRL = (GPIOB->CRL & ~0xFu) | 0x2u;','GPIOB->BSRR = 1u << 0;','GPIOB->BSRR = 1u << 16;'
 ],question:'为什么不直接 GPIOB->ODR = 1？',choices:['会把其他输出位清零','因为 ODR 不能写','BSRR 会改变输入模式'],correct:0,answer:'整字赋值会改写其他输出锁存位；BSRR 用一次写操作只置位或复位目标位。不要把 BSRR 当普通可读存储器。',real:'CubeIDE 创建 F103 工程，核对 PB0 管脚和 RCC；断电接 PB0 → 330 Ω → LED 阳极，阴极 → GND。启动后在 Debug 的 SFR 检查 CRL/ODR，用万用表对地看高低电平；不以本页替代实测。'},
 exti:{name:'EXTI · 中断如何打断主程序',intro:'跟着 PA0 边沿进入 ISR，理解 pending、清标志和恢复执行。',pre:'GPIO 输入、中断与轮询、volatile',link:'stm32/irq',source:stepManual,chapter:'RM0008 · EXTI pending register',option:['ISR 清标志','正确写 1 清除','故意漏清'],code:[
 'volatile uint32_t hits = 0;','// main: do_background_work();','// PA0 rising edge (hardware)','void EXTI0_IRQHandler(void) {','  hits++;','  EXTI->PR = 1u << 0;  // W1C','}'
 ],question:'写 EXTI->PR = 0 能清除 PR0 吗？',choices:['能','不能，PR 对应位需写 1','只有轮询时能'],correct:1,answer:'PR 是写 1 清除（W1C）。不要用 |= 读改写清标志，否则可能清掉其他已置位的标志。漏清可能反复进入 ISR。',real:'CubeMX 将 PA0 配成上升沿 EXTI，启用对应 NVIC IRQ。该裸寄存器 ISR 与 HAL 处理函数二选一；HAL 工程在生成的 IRQ 中调用 HAL_GPIO_EXTI_IRQHandler，在 Callback 内计数。用 watch 看 hits；机械按键另做消抖。'},
 dma:{name:'DMA · ADC 循环缓冲',intro:'观察 ADC 每次转换怎样经 DMA 进入 SRAM，以及 CPU 读取哪个半区。',pre:'数组、ADC、DMA 通道、半传输和传输完成',link:'stm32/adc',source:stepManual,chapter:'RM0008 · DMA circular mode',option:['CPU 消费速度','及时读取完成半区','延迟至下次写入后'],code:[
 'uint16_t buf[4];','HAL_ADC_Start_DMA(&hadc1, (uint32_t*)buf, 4);','// ADC conversion -> DMA transfer (hardware)','// half/full IRQ publishes completed half','// main consumes completed half'
 ],question:'为什么不能无条件读取整个循环缓冲区？',choices:['因为 DMA 总是停止','因为 DMA 可能同时改写其中一半','因为 SRAM 只能由 CPU 写'],correct:1,answer:'DMA 与 CPU 并行访问内存。按 HT/TC 事件交接已完成半区，在下一轮覆盖前处理或复制，并监测丢失；volatile 本身不能保证一致的缓冲快照。',real:'F103 ADC1 配 DMA1 Channel1、外设/内存半字、内存递增、循环模式。开启 ADC 连续转换或配置适当触发，开启 DMA IRQ；用 HAL 半满/全满回调通知主程序。CNDTR 是剩余传输元素数，不是字节数。'},
 rtos:{name:'FreeRTOS · 高低优先级抢占',intro:'看控制任务每 5 ms 的释放、运行、阻塞与日志任务的 CPU 预算。',pre:'任务、周期、优先级、系统 tick',link:'guide/rtos',source:'https://developer.freertos.org/Documentation/02-Kernel/02-Kernel-features/01-Tasks-and-co-routines/04-Task-scheduling',chapter:'FreeRTOS · Task scheduling',option:['控制任务每次 CPU 耗时','2 ms','5 ms（占满预算）'],code:[
 'void Control(void *arg) { // priority 3','  TickType_t wake = xTaskGetTickCount();','  for (;;) {','    control_step(); // modeled CPU time','    vTaskDelayUntil(&wake, pdMS_TO_TICKS(5));','  }','}','void Logger(void *arg) { // priority 1','  for (;;) log_step(); // always ready','}'
 ],question:'当控制任务一直 Ready 时，低优先级日志任务会怎样？',choices:['按照优先级轮流公平运行','可能一直得不到 CPU','每 5 ms 必定执行一次'],correct:1,answer:'在单核固定优先级抢占调度下，最高优先级 Ready 任务先运行。高优先级任务不阻塞可能饿死低优先级任务；真实系统还要考虑 ISR、临界区与抖动。',real:'在 CubeIDE 的 FreeRTOS 工程配置 1 kHz tick、抢占调度；两任务分别翻转测试 GPIO，用逻辑分析仪测执行窗口与抖动。配置栈大小并检查栈余量，勿在高优先级控制任务内阻塞打印。'}
};
function stepTrace(id,variant=0){
 const a=[];let s={};const add=(line,actor,title,why,patch={})=>{s={...s,...patch};a.push({line,actor,title,why,state:{...s}})};
 if(id==='gpio'){
  const other=variant?2:0;
  add(-1,'初始','观察复位状态','只演示 PB0 模式与输出锁存值；PB1 可预先被其他代码置位。',{RCC:'IOPBEN=0',CRL:stepHex(0x44444444),ODR:stepHex(other),PB0:'输入 / 高阻',LED:'未驱动',BSRR:'—'});
  add(0,'CPU','打开 GPIOB 时钟','APB2ENR bit 3 置 1，GPIOB 才可配置。',{RCC:'IOPBEN=1'});
  add(1,'CPU','配置 PB0','清最低 4 位再写 0x2：CNF=00，MODE=10，推挽输出 2 MHz 档。',{CRL:stepHex(0x44444442),PB0:'低电平',LED:'灭'});
  add(2,'CPU → 外设','置位 PB0','写 BSRR bit0；ODR bit0 变 1。BSRR 显示的是本次写入值。',{ODR:stepHex(other|1),BSRR:stepHex(1),PB0:'高电平',LED:'亮'});
  add(3,'CPU → 外设','复位 PB0','写 BSRR bit16；ODR bit0 变 0，PB1 仍保持原值。',{ODR:stepHex(other),BSRR:stepHex(65536),PB0:'低电平',LED:'灭'});
 }else if(id==='exti'){
  add(0,'CPU','初始化计数','假设已配置 PA0 上升沿、EXTI0 和 NVIC，尚无事件。',{PA0:'0',PR0:0,CPU:'main',hits:0});
  add(1,'CPU','执行主循环','没有中断时 CPU 运行普通代码。');
  add(2,'硬件','PA0 上升沿','EXTI 把 PR0 置 1 并请求中断，不需要 main 轮询。',{PA0:'1',PR0:1});
  add(3,'NVIC','进入中断','模型假设 IRQ 未屏蔽且有足够优先级；保存现场并进入 ISR。',{CPU:'EXTI0 IRQ'});
  add(4,'ISR','计数加一','volatile 让编译器实际读写变量，并不保证任意复合操作原子性。',{hits:1});
  add(5,'ISR',variant?'故意漏清标志':'写 1 清 PR0',variant?'故障注入：跳过这条语句，PR0 仍为 1。':'W1C：写入 1 把对应 pending 位清零。',{PR0:variant?1:0});
  add(6,'NVIC','退出 ISR','硬件恢复原执行上下文；是否重新响应取决于挂起请求。',{CPU:'main'});
  if(variant){add(3,'NVIC','再次响应未清请求','没有新的 PA0 上升沿，未清的请求仍可能使 ISR 再运行。',{CPU:'EXTI0 IRQ'});add(4,'ISR','重复计数','计数不等于真实按键边沿，必须清标志。',{hits:2});}
  else add(1,'CPU','继续主程序','一次边沿只产生此次计数。');
 }else if(id==='dma'){
  let b=['—','—','—','—'];let lost=0;
  add(0,'CPU','准备 4 个半字','示意循环模式，初始未采样。',{缓冲:b.join(' | '),CNDTR:4,下次写入:0,事件:'—',覆盖风险:0});
  add(1,'CPU','启动 ADC 与 DMA','CubeMX 配置已完成，CPU 不再逐项搬运。');
  for(let i=0;i<6;i++){
   let pos=i%4;b[pos]=100+(i+1)*10;
   if(variant&&i>=4)lost++;
   add(2,'外设 → DMA','ADC 样本 '+b[pos]+' 写 buf['+pos+']','DMA 自动递增地址、减剩余数；循环模式末项后自动重装。',{缓冲:b.join(' | '),CNDTR:4-(i+1)%4,下次写入:(pos+1)%4,事件:'—',覆盖风险:lost});
   if(pos===1||pos===3){
    add(3,'DMA IRQ',pos===1?'HT：半传输':'TC：传输完成','通知已完成半区，不代表 DMA 停止。',{事件:pos===1?'HT · buf[0..1]':'TC · buf[2..3]'});
    if(!variant||i===5)add(4,'CPU',variant?'读取时原半区已被覆盖':'消费已完成半区',variant?'旧的两项已丢失，当前 buf[0..1] 是新一轮数据。':'假设 CPU 在下一次覆盖前完成复制或处理。',{事件:variant?'迟到（旧数据失效）':'已处理'});
   }
  }
 }else if(id==='rtos'){
  let cost=variant?5:2,log=0,remaining=0;
  add(1,'调度器','启动任务','1 ms tick，控制优先级 3，日志优先级 1；忽略 ISR 与切换开销。',{时间:'0 ms',运行:'—',控制剩余:0,日志累计:'0 ms',控制状态:'Ready'});
  for(let t=0;t<12;t++){
   if(t%5===0){remaining=cost;add(2,'调度器','控制任务释放','每 5 ms 周期唤醒，抢占低优先级任务。',{时间:t+' ms',运行:'Control',控制剩余:remaining,控制状态:'Running'});}
   if(remaining>0){
    remaining--;add(3,'Control','控制运算 1 ms','区间 ['+t+','+(t+1)+') ms。',{时间:(t+1)+' ms',运行:'Control',控制剩余:remaining});
    if(!remaining)add(4,'Control','到周期等待点',cost===5?'已到下一释放时刻：没有空闲预算，不进入持续阻塞。':'周期未到，进入 Blocked，允许低优先级任务运行。',{控制状态:cost===5?'Ready':'Blocked'});
   }else{log++;add(8,'Logger','日志任务运行','控制任务阻塞，调度器选日志任务。',{时间:(t+1)+' ms',运行:'Logger',日志累计:log+' ms'});}
  }
 }
 return a;
}
let stepCurrent=null;
function stepSearchItems(){return [['stepper','代码单步调试台','实践工具','STM32 寄存器 中断 DMA FreeRTOS 逐行执行'],...Object.entries(stepCases).map(([id,c])=>['stepper/'+id,c.name,'代码单步',c.intro])]}
function stepEntry(){return '<div class="kitLinks"><a href="#stepper">代码单步调试台 · 逐行看寄存器、中断、DMA、RTOS</a></div>'}
const stepRelatedMap={'stm32/blink':'gpio','stm32/gpio':'gpio','stm32/exti':'exti','stm32/irq':'exti','stm32/adc':'dma','stm32/dma':'dma','stm32/rtos':'rtos','guide/rtos':'rtos'};
function stepRelated(route){const id=stepRelatedMap[route];return id?'<div class="kitLinks"><a href="#stepper/'+id+'">单步调试 · '+safe(stepCases[id].name)+'</a></div>':''}
function stepper(id){
 if(!Object.hasOwn(stepCases,id)){stepCurrent=null;app.innerHTML='<section class="train stepShell"><a href="#labs">← 实践中心</a><h1>代码单步调试台</h1><p>先预测下一步，再看程序如何改变芯片状态。四个可重复的无硬件实验，不是实际 MCU 仿真器。</p><div class="stepCards">'+Object.entries(stepCases).map(([key,c])=>'<a href="#stepper/'+key+'"><strong>'+safe(c.name)+'</strong><p>'+safe(c.intro)+'</p><small>前置：'+safe(c.pre)+'</small></a>').join('')+'</div></section>';return}
 const c=stepCases[id];stepCurrent={id,variant:0,index:0,trace:stepTrace(id)};
 app.innerHTML='<section class="train stepShell"><a href="#stepper">← 全部单步实验</a><h1>'+safe(c.name)+'</h1><p>'+safe(c.intro)+'</p><p>前置：'+safe(c.pre)+' · <a href="#'+c.link+'">配套课程</a></p><label class="stepSelect">'+safe(c.option[0])+' <select aria-label="'+safe(c.option[0])+'" onchange="stepVariant(this.value)"><option value="0">'+safe(c.option[1])+'</option><option value="1">'+safe(c.option[2])+'</option></select></label><div id="stepView"></div><label for="stepPrediction">先预测或记录排错发现</label><textarea id="stepPrediction" placeholder="下一步哪些位、数组或任务会变化？"></textarea><button onclick="stepSave()">保存到技术笔记</button><p id="stepMessage" aria-live="polite"></p><h2>理解测试</h2><p>'+safe(c.question)+'</p><div class="stepChoices">'+c.choices.map((q,i)=>'<button onclick="stepAnswer('+i+')">'+safe(q)+'</button>').join('')+'</div><p id="stepAnswer" aria-live="polite"></p><h2>转到实物：CubeIDE 验证</h2><p>'+safe(c.real)+'</p><p><a href="'+safe(c.source)+'" target="_blank" rel="noopener noreferrer">'+safe(c.chapter)+'（官方原文）</a> · <a href="#system/sources">中文资料索引</a></p>'+sysRefLinks(id==='rtos'?['freertosschedule','freertos']:['stcn','jx'])+'<p class="stepLimit">教学事件模型：省略启动代码、完整初始化和真实指令时序；代码是关键片段。断点暂停 CPU 时外设是否继续运行取决于硬件调试配置。</p></section>';
 stepPaint();
}
// Visualize exactly the same snapshot as the watch table.
function stepGraphic(id,e,trace,index){
 const s=e.state;
 if(id==='gpio'){
  const n=Number(s.ODR);
  return '<div class="stepDiagram"><div><b>ODR 低 8 位</b><div class="stepBits">'+Array.from({length:8},(_,i)=>7-i).map(i=>'<span class="'+((n>>i)&1?'stepOn':'')+'"><small>b'+i+'</small><b>'+((n>>i)&1)+'</b></span>').join('')+'</div></div><div class="stepWire"><b>PB0</b> <span>── 330 Ω ──</span> <i class="stepLed '+(s.LED==='亮'?'stepLit':'')+'"></i> <span>── GND</span><strong>'+safe(s.LED)+'</strong></div></div>';
 }
 if(id==='exti')return '<div class="stepDiagram"><div class="stepWire"><b>PA0 = '+s.PA0+'</b><span>→</span><b>EXTI PR0 = '+s.PR0+'</b><span>→</span><b>NVIC</b><span>→</span><b class="stepNode">'+safe(s.CPU)+'</b></div></div>';
 if(id==='dma')return '<div class="stepDiagram"><b>ADC1 → DMA1 CH1 → SRAM（4 个半字）</b><div class="stepBits">'+s.缓冲.split(' | ').map((v,i)=>'<span class="'+(i===s.下次写入?'stepOn':'')+'"><small>buf['+i+']</small><b>'+safe(v)+'</b>'+(i===s.下次写入?'<small>下次写</small>':'')+'</span>').join('')+'</div><small>左 2 项为前半区，右 2 项为后半区；高亮下一写入位置。</small></div>';
 const ticks=trace.slice(0,index+1).filter(x=>x.line===3||x.line===8);
 return '<div class="stepDiagram"><b>CPU 执行时间线（每格 1 ms）</b><div class="stepTicks">'+Array.from({length:12},(_,i)=>'<span class="'+(ticks[i]?(ticks[i].line===3?'stepCtrl':'stepLog'):'')+'"><small>'+i+'</small><b>'+(ticks[i]?(ticks[i].line===3?'控':'志'):'·')+'</b></span>').join('')+'</div><small>控 = Control；志 = Logger；· = 尚未运行</small></div>';
}
function stepPaint(){
 if(!stepCurrent)return;
 const {id,trace,index}=stepCurrent,c=stepCases[id],e=trace[index],previous=index?trace[index-1].state:{};
 const code=c.code.map((line,i)=>'<li class="'+(i===e.line?'stepActive':'')+'"><button aria-label="定位第 '+(i+1)+' 行的下一事件" onclick="stepLine('+i+')"><span>'+String(i+1).padStart(2,'0')+'</span><code>'+safe(line)+'</code></button></li>').join('');
 const rows=Object.entries(e.state).map(([k,v])=>'<div class="stepCell '+(index&&previous[k]!==v?'stepChanged':'')+'"><small>'+safe(k)+'</small><strong>'+safe(String(v))+'</strong>'+(index&&previous[k]!==v?'<small>之前：'+safe(String(previous[k]??'—'))+'</small>':'')+'</div>').join('');
 $('#stepView').innerHTML='<div class="stepControls"><button onclick="stepMove(0)" '+(index===0?'disabled':'')+'>回到开始</button><button onclick="stepMove('+Math.max(0,index-1)+')" '+(index===0?'disabled':'')+'>上一步</button><button onclick="stepMove('+Math.min(trace.length-1,index+1)+')" '+(index===trace.length-1?'disabled':'')+'>下一步 →</button><span>事件 '+(index+1)+' / '+trace.length+'</span></div><label class="stepSeek">定位事件 <input aria-label="事件位置" type="range" min="0" max="'+(trace.length-1)+'" value="'+index+'" onchange="stepMove(Number(this.value))"></label><div class="stepGrid"><div><h2>代码 · 点击行跳到对应事件</h2><ol class="stepCode">'+code+'</ol></div><div><h2>当前状态 <small>黄色 = 与上一步不同</small></h2><div class="stepState">'+rows+'</div></div></div>'+stepGraphic(id,e,trace,index)+'<div class="stepEvent" aria-live="polite"><small>'+safe(e.actor)+'</small><h3>'+safe(e.title)+'</h3><p>'+safe(e.why)+'</p></div><div class="stepTimeline" aria-label="事件序列">'+trace.map((x,i)=>'<button title="'+safe(x.title)+'" aria-label="'+safe((i+1)+' '+x.title)+'" class="'+(i===index?'stepSelected':'')+'" onclick="stepMove('+i+')">'+(i+1)+'</button>').join('')+'</div>';
}
function stepMove(i){if(stepCurrent&&Number.isInteger(i)&&i>=0&&i<stepCurrent.trace.length){stepCurrent.index=i;stepPaint()}}
function stepLine(line){if(!stepCurrent)return;let {trace,index}=stepCurrent,i=trace.findIndex((x,j)=>j>index&&x.line===line);if(i<0)i=trace.findIndex(x=>x.line===line);if(i>=0)stepMove(i);else $('#stepMessage').textContent='此代码行是上下文声明，当前模型没有独立执行事件。'}
function stepVariant(value){if(!stepCurrent||!['0','1'].includes(String(value)))return;stepCurrent.variant=Number(value);stepCurrent.trace=stepTrace(stepCurrent.id,stepCurrent.variant);stepCurrent.index=0;stepPaint();$('#stepAnswer').textContent='';$('#stepMessage').textContent='参数已改变，回到第一步。'}
function stepAnswer(i){if(!stepCurrent)return;const c=stepCases[stepCurrent.id];$('#stepAnswer').textContent=(i===c.correct?'正确。':'再想一想。')+c.answer}
function stepSave(){if(!stepCurrent)return;let p=$('#stepPrediction').value.trim();if(!p){$('#stepMessage').textContent='先写下预测或发现。';return}const {id,index,trace,variant}=stepCurrent,c=stepCases[id],e=trace[index];if(Number.isInteger(state.draft?.edit))state.draft.edit++;state.notes.unshift({title:'单步调试 · '+c.name,date:new Date().toLocaleDateString(),body:['证据环境：网页事件模型（未实测）','预测 / 发现：'+p,'条件：'+c.option[variant+1],'事件：'+e.title,'状态：'+Object.entries(e.state).map(([k,v])=>k+'='+v).join('；'),'解释：'+e.why].join('\n')});save();$('#stepMessage').textContent='已保存技术笔记；不改变课程成绩。'}
