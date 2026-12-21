// Companion experiments for the STM32F103C8T6, LQFP48. Independent lesson and question IDs.
labRefs.rm8=['ST · RM0008，查 GPIO、TIM2 to TIM5 和 PWM input mode','https://www.st.com/resource/en/reference_manual/rm0008-stm32f101xx-stm32f102xx-stm32f103xx-stm32f105xx-and-stm32f107xx-advanced-armbased-32bit-mcus-stmicroelectronics.pdf'];
labRefs.spl=['ST · STM32F10x 标准外设库 STSW-STM32054','https://www.st.com/en/embedded-software/stsw-stm32054.html'];
const benchRefs=['ds','rm8','mx','ide','hal','spl'];
guides.output={
 title:'PB0 写了 1，为什么电表还读到 0 V？',label:'GPIO · 推挽与开漏',
 before:['stm32/blink','用 GPIO 点灯'],next:['guide/tick','让硬件按节拍接手'],
 goal:'在同一个引脚上，对照程序写入的值、引脚读回的值和电压。先用屏幕上的开关做实验，再决定是否上板。',
 intro:'假设小车的两个模块共用一根低电平报警线。没报警时，谁来把线拉高？先只接一个输出，用电阻模拟外部负载。学过电阻和回路就可以开始。',
 steps:[
 ['01　看懂引脚里的两个开关','把上管想成通向 3.3 V 的开关，下管通向地。推挽写 1 时上管导通，写 0 时下管导通。开漏只保留下管的驱动能力，写 1 意味着松手。此时外部电阻决定电平，两边都没接时，引脚可能受残余电荷或干扰影响。'],
 ['02　先猜读数，再改接法','ODR 记录软件希望输出什么，IDR 反映输入电路采到的逻辑值，电表测的是相对 GND 的电压。先让 PB0 写 1，外接下拉。把推挽切成开漏，观察哪条支路断开。试着去掉电阻，再试一个上拉。'],
 ['03　看电流往哪走','10 kΩ 就是 10 000 Ω。低电平配上拉时，电流从 3.3 V 经电阻、下管流向地，约为 3.3 ÷ 10 000 A，也就是 0.33 mA。图里用闭合的线表示导通，忽略压降和漏电。悬空状态不能用一个固定电压代替。'],
 ['04　从图纸找到开发板','准备 STM32F103C8T6 板、调试器、10 kΩ 电阻、万用表和跳线。翻数据手册 Pin definitions，找到 LQFP48 的 18 脚 PB0，再顺开发板原理图的 PB0 网标找到排针。排针序号不等于封装脚号。断电，撤掉 LED、跳线和其他外设，确认 PB0 没有板载负载。'],
 ['05　配置一个静止的输出','用下方环境入口建工程。CubeMX 选 PB0 → GPIO_Output，取消此脚的定时器复用。在 System Core → GPIO 中选 PB0，初值 High，先选 Output Push Pull，低速，保持串行线调试。生成代码，在 CubeIDE 搜 MX_GPIO_Init，找到 GPIOB 时钟、初值和 Mode。改成 Output Open Drain 后重新生成，再比对 Mode。'],
 ['06　用电压挡确认，不用电流挡','断电接线，每次只装一只电阻。上拉跨接 PB0 与板上 3V3，下拉跨接 PB0 与 GND。黑表笔插 COM 接 GND，红表笔插 VΩ 接 PB0，选直流电压挡。先测板上 3V3 作基准，再运行程序看静态读数。换线前断电。不要直接短接电源或两个输出，不接 5 V。'],
 ['07　用证据解释现象','保持写 1，依次记录推挽下拉、开漏下拉、开漏上拉的 ODR、IDR 与电压。预期电压依次接近电源、地、电源。打开 RM0008 的 GPIO 功能框图，从输出锁存器追到驱动管，再沿输入缓冲器找到 IDR。']
 ],
 code:`// Core/Src/main.c，MX_GPIO_Init() 之后的 USER CODE BEGIN 2
// 先在 CubeMX 选择推挽或开漏。每次重编前仅改这一项或下行写入值。
HAL_GPIO_WritePin(GPIOB, GPIO_PIN_0, GPIO_PIN_SET);
HAL_Delay(10);  // 只用于这个静态测量
volatile uint32_t requested = GPIOB->ODR & 1u;
volatile uint32_t actual = HAL_GPIO_ReadPin(GPIOB, GPIO_PIN_0);
(void)requested;
(void)actual;   // 在这一行打断点，观察两个变量`,
 explain:'把 SET 换成 RESET 再测一次。若在写入前就停住，读到的是初始化值。写 SET 只改变输出锁存器，ReadPin 查看输入端。变量只采集一次，改接线后需要重启程序。',
 fault:'推挽写 1 也读到低？先断电检查量程、表笔和排针，移除负载，确认程序运行到了断点，再查 PB0 是否已交给其他外设。若怀疑短路，保持断电排查。浮空时读到一次高电平也不能作为验收。',
 transfer:'I²C 的 SDA 线上，多台器件都能把线拉低，全部释放后由上拉电阻恢复高电平。实际选值还取决于总线电容、上升时间和允许的灌电流。这里的 10 kΩ 只是静态实验值。',
 check:'让 PB0 使用开漏并写 1，选择一个确定的外接电阻，使程序读回 0。',refs:benchRefs,
 questions:[
 ['release','开漏写 1，外部电阻拆掉也没有其他负载。能预测 PB0 一定为高吗？',['一定高','一定低','电平不确定'],2,'下管关断，外面也没有确定的拉高或拉低通路。'],
 ['current','开漏写 0，10 kΩ 上拉到 3.3 V。忽略管压降，电流约多少？',['0.33 mA','3.3 mA','0 mA'],0,'电流是 3.3 除以 10000 安，乘 1000 换为毫安。'],
 ['readback','开漏写 1 接下拉，想知道芯片实际采到了什么，看哪里？',['ODR','IDR','只看源代码'],1,'IDR 读数字输入端。还想知道具体电压，需要电表或示波器。']]
};
labDefaults.output=[0,1,2];
labFields.output=[['驱动方式','推挽','开漏'],['写入 ODR','0','1'],['外部接线','不接电阻','10 kΩ 上拉','10 kΩ 下拉']];
function pinLevel(mode,bit,bias){
 const top=!mode&&bit===1,bottom=bit===0;
 const level=top?1:bottom?0:bias===0?null:bias===1?1:0;
 const current=(top&&bias===2)||(bottom&&bias===1)?0.33:0;
 return {top,bottom,level,current}
}
function outputVisual([mode,bit,bias]){
 const {top,bottom,level,current}=pinLevel(mode,bit,bias);
 const value=level===null?'不定':level?'约 3.3 V':'约 0 V';
 const node=level===null?'#ffcc85':level?'#7af0ca':'#9fcaff';
 const wire=(on,y)=>`<path d="M96 ${y}l${on?0:24} 32" stroke="${on?'#7af0ca':'#ffcc85'}" stroke-width="4"/>`;
 const outside=bias===1?'M280 124V98h-10V64h20v34h-10M280 64V36H96':
   bias===2?'M280 124v26h-10v34h20v-34h-10M280 184v28H96':'';
 return [`<svg viewBox="0 0 360 244" role="img" class="ptScope" aria-label="PB0 驱动示意，上管${top?'通':'断'}，下管${bottom?'通':'断'}，${value}">
 <g stroke="#9db9dd" fill="none" stroke-width="2.4"><path d="M96 36v26m0 32v60m0 32v26M96 124H280"/><path d="${outside}" stroke="${current?'#ffcc85':'#9db9dd'}"/>${wire(top,62)}${wire(bottom,154)}</g>
 <g fill="#ebf2ff" font-size="15"><text x="71" y="25">3.3 V</text><text x="76" y="233">GND</text><text x="16" y="83">${mode?'禁用':'上管'}</text><text x="16" y="176">下管</text><text x="146" y="108">PB0</text><text x="134" y="151" fill="${node}">${value}</text>
 <text x="${bias?201:276}" y="${bias===2?172:bias?85:111}">${bias?'10 kΩ':'未接'}</text></g>
 <g fill="#bdd6ef">${[36,62,94,154,186,212].map(y=>`<circle cx="96" cy="${y}" r="4"/>`).join('')}</g><circle cx="96" cy="124" r="6" fill="${node}"/><circle cx="280" cy="124" r="5" fill="${node}"/></svg>
 <p>${top?'上管主动拉高。':bottom?'下管主动拉低。':bias?'两个开关都未导通，外部电阻给出了电平。':'没有到电源或地的确定通路，读回可能变化。'} 电阻电流约 ${current} mA。</p>`,
 `ODR = ${bit} · IDR ${level===null?'不确定':'= '+level} · 表读数${value}`,mode===1&&bit===1&&level===0]
}
guides.loopback={
 title:'用一根跳线，测出 PWM 的周期和脉宽',label:'TIM · 双通道回测',
 before:['stm32/capture','用相邻上升沿测周期'],next:['stm32/encoder','从脉冲到轮速'],
 goal:'只看 LED 亮度无法确认频率。让 TIM3 发出信号，让 TIM2 像秒表一样接住边沿，验证 1 kHz、75% 这两个要求能否同时成立。',
 intro:'先在网页做双通道输入捕获，无需开发板。再用 STM32F103C8T6 按同一接线复现。这里固定向上计数、PWM 模式 1、高有效。上升沿是低变高，下降沿是高变低。',
 steps:[
 ['01　把计数变成波形','把一圈分为 1000 格，CNT 从 0 数到 999，下一拍回到 0。CCR3 像一条水平线，CNT 在它下方时 PB0 为高。如果每格 1 µs，CCR3 等于 250，前 250 µs 为高。把门槛抬高，斜坡的周期会改变吗？'],
 ['02　先认三条边，再认寄存器','选定时器输入 TI2。第一条上升沿 A 把 TIM2 的计数器清零。下降沿 B 把刚走过的格数记入 CCR1。下一条上升沿 C 先把这一整圈记入 CCR2，再重新开始。B−A 是高电平时间，C−A 是周期。第一条上升沿前的残值不能用。'],
 ['03　拖动读数线','先把读数线拖到 B，再拖到 C，看两个读数何时出现。将比较值从 250 换成 750。试试断线、捕获时钟减半和把 8 MHz 误配成 16 MHz。这里的竖线用真实经过的微秒定位，理想模型忽略输入滤波及同步误差。'],
 ['04　从图纸到跳线','打开芯片数据手册 Pin definitions，按 LQFP48 列找 PB0（18 脚）与 PA1（11 脚），再核对板上丝印和原理图。使用默认映射，TIM3_CH3 从 PB0 输出，TIM2_CH2 从 PA1 输入。断电移除其他模块和 LED，确认 PA1 没有配置为输出。通过 1 kΩ 串联电阻接这两根排针，同板共地。切勿将两个推挽输出相连。'],
 ['05　让两个计时器使用同一把尺','新建或复制独立工程，保留 SWD。在 CubeMX 的 Clock Configuration 看 APB1 Timer clocks，确认 TIM2、TIM3 都为 8 MHz。两者 Prescaler 都填 7，8 MHz ÷ (7 + 1) = 1 MHz。若你保持 72 MHz 的定时器时钟，两者应填 71。先读出定时器时钟，不能直接套用 CPU 频率。'],
 ['06　配置发射端 TIM3','在 Timers → TIM3 选 Internal Clock，Channel 3 选 PWM Generation CH3。Counter Mode 选 Up，Counter Period 填 999，PWM mode 1，Pulse 先填 250，极性 High。回看引脚图，PB0 应归 TIM3_CH3。先单测输出，确认后再回接。'],
 ['07　配置接收端 TIM2','选内部计数时钟，向上数，ARR 填 65535。选 PWM Input on CH2 或等效的成对输入捕获。CH2 直接接 TI2，抓上升沿。CH1 间接接同一条 TI2，抓下降沿。两个通道捕获均不分频，滤波先填 0。Slave Mode 选 Reset Mode，Trigger Source 选 TI2FP2，上升沿触发。只需 PA1 一根输入线。'],
 ['08　检查自动生成的代码','生成工程，在 CubeIDE 打开 MX_TIM2_Init。找 DIRECTTI、INDIRECTTI、TIM_SLAVEMODE_RESET 和 TIM_TS_TI2FP2。若只生成一个捕获通道，回到配对模式核查。RM0008 的 TIM2 to TIM5 → PWM input mode 举例从 TI1 输入，换成 TI2 后周期在 CCR2，高电平在 CCR1。编号由信号路径决定。'],
 ['09　独立测一次','先断电接探头，普通接地示波器地夹只接确认共地的板端 GND，探头接 PB0。上电用直流耦合，1 V/格、200 µs/格、约 1.6 V 上升沿触发。周期预期 5 格，高电平先是 1.25 格，换成 750 后是 3.75 格。再量 PA1 核对信号是否到达。没有仪器时只把网页结果记为仿真。']
 ],
 code:`// main.c · USER CODE BEGIN 2，两个 MX_TIMx_Init 之后
// 在无其他 TIM2 读者、无中断的独立工程中，只取一组样本
if (HAL_TIM_IC_Start(&htim2, TIM_CHANNEL_1) != HAL_OK ||
    HAL_TIM_IC_Start(&htim2, TIM_CHANNEL_2) != HAL_OK ||
    HAL_TIM_PWM_Start(&htim3, TIM_CHANNEL_3) != HAL_OK) {
    Error_Handler();
}
volatile uint32_t period = 0, high = 0, ok = 0;
uint32_t t0 = HAL_GetTick();
__HAL_TIM_CLEAR_FLAG(&htim2, TIM_FLAG_CC1 | TIM_FLAG_CC2 |
    TIM_FLAG_CC1OF | TIM_FLAG_CC2OF);
for (unsigned n = 0; n < 2; n++) {
    while (!__HAL_TIM_GET_FLAG(&htim2, TIM_FLAG_CC2)) {
        if (HAL_GetTick() - t0 >= 20u) goto finished;
    }
    // 读 CCR2 消耗本次上升沿标志。第一次数值不完整
    period = HAL_TIM_ReadCapturedValue(&htim2, TIM_CHANNEL_2);
    if (n == 0) {
        __HAL_TIM_CLEAR_FLAG(&htim2, TIM_FLAG_CC1 | TIM_FLAG_CC1OF);
        continue;
    }
    if (!__HAL_TIM_GET_FLAG(&htim2, TIM_FLAG_CC1)) goto finished;
    high = HAL_TIM_ReadCapturedValue(&htim2, TIM_CHANNEL_1);
    if ((TIM2->SR & (TIM_SR_CC1OF | TIM_SR_CC2OF | TIM_SR_CC2IF)) == 0
        && high > 0 && high < period) ok = 1;
}
finished:
(void)ok;  // 在此停下，ok 为 1 时再查看 period 和 high`,
 explain:'HAL_GetTick 在此工程中按毫秒前进。等待超过 20 ms 就退出，不能把超时当成 0% 占空比。只在实验末尾暂停，不能在边沿之间单步。先用 250，改 Pulse 为 750 后重新生成、编译、下载。预期 period 约 1000，high 约 250 或 750。这里只演示稳定信号和快速轮询，需要连续可靠测量时还要处理过捕获、采样配对和中断延迟。',
 fault:'PB0 有波形而 PA1 没有，先检查连线和排针。两端都有波形却没结果，再查通道使能、极性和触发源。读数同时减半但比值正确，检查两侧计数频率。若两个计时器一起快了一倍，回测数字反而可能全对，必须用独立时间基准排查。',
 transfer:'小车验收分三步。示波器确认控制脉冲，输入捕获确认信号到达，编码器确认轮子真的转动。即使这次回测满分，也没有证据证明车速已经达标。',
 check:'恢复正常连线与时钟，设 CCR3 为 750，将读数线移到 C，取得同一周期的两项记录。',refs:benchRefs,
 questions:[
 ['first','刚看到第一条上升沿，为什么还不能报周期？',['时钟还没开启','还缺下一条同向边沿','必须再买一块板'],1,'第一条边沿只是起点。还要一条上升沿才能知道完整周期。'],
 ['pair','本课从 TI2 输入，CCR2 为 1000，CCR1 为 750，每格 1 µs。结果是什么？',['1 kHz，75%','750 Hz，100%','1 kHz，25%'],0,'周期 1000 µs，频率 1000 Hz，高电平占 750 ÷ 1000。'],
 ['blind','两个计时器的实际时钟一起翻倍，分频不改，回测仍是 1000 格。怎样证实真实周期？',['只看占空比','重复读同一寄存器','用独立示波器量相邻上升沿'],2,'发射端用时减半，接收端每格时长也减半，格数相同会掩盖误差。'],
 ['motion','脉冲回测正确，车却没有动。接下来要什么证据？',['直接报告到位','检查驱动器状态和编码器反馈','把占空比写到 100%'],1,'回测只覆盖信号路径。还要分别确认驱动、机械和实际速度。']]
};
labDefaults.loopback=[250,0,0];
labFields.loopback=[['CCR3',0,1000,25],['实验条件','正常','跳线断开','捕获时钟减半','两端时钟翻倍'],['读数线 / µs',0,1000,0.5]];
function pairRead(compare,mode,t){
 const scale=mode===3?2:1, rate=mode===2?0.5:scale;
 const period=1000/scale,high=compare/scale;
 const edge=mode!==1&&compare>0&&compare<1000;
 // Latch the first complete cycle, even when a faster signal repeats.
 const width=edge&&t>=high?Math.floor(high*rate):null;
 const cycle=edge&&t>=period?Math.floor(period*rate):null;
 return {period,high,width,cycle,edge,scale}
}
function pairVisual([compare,mode,t]){
 const {period,high,width,cycle,edge,scale}=pairRead(compare,mode,t);
 const x=u=>52+u*.42,y=v=>119-.08*v;
 const cursor=x(t),count=(t*scale)%1000;
 let ramp='',out='';
 for(let i=0;i<scale;i++){
  const left=x(period*i),cut=x(period*i+high),right=x(period*(i+1));
  ramp+=`M${left} 119L${right} 39V119`;
  out+=compare===0?`M${left} 212H${right}`:compare===1000?`M${left} 164H${right}`:`M${left} 212V164H${cut}V212H${right}V164`
 }
 const mark=`<path d="M52 ${y(compare)}H472" stroke="#ffbd75" stroke-width="2" stroke-dasharray="5 4"/>`;
 const plot=`<svg viewBox="0 0 496 258" class="ptScope" role="img" aria-label="同一时间轴，斜坡为计数，虚线为比较门槛，下方为 PB0 实际波形">
 <g stroke="#36516e">${Array.from({length:11},(_,k)=>`<path d="M${x(k*100)} 36V220"/>`).join('')}<path d="M52 119H472M52 212H472"/></g>
 <g fill="none" stroke-width="3"><path d="${ramp}" stroke="#9cc5ff"/><path d="${out}" stroke="#70e5c3"/>${mark}</g>
 <g font-size="17" fill="#dfeaff"><text x="12" y="23" fill="#9cc5ff">CNT ${count}</text><text x="163" y="23" fill="#ffbd75">CCR3 ${compare}</text><text x="352" y="23">PB0 ${count<compare?'高':'低'}</text>
 <text x="12" y="121">0</text><text x="12" y="172">高</text><text x="12" y="218">低</text><text x="48" y="244">0</text><text x="236" y="244">500</text><text x="398" y="244">1000 µs</text></g>
 <path d="M${cursor} 34V221" stroke="white" stroke-width="2"/><circle cx="${cursor}" cy="${y(count)}" r="5" fill="#fff"/></svg>`;
 const info=!edge?mode===1?'PA1 悬空，实际可能误触发，模型不采信任何读数。':'PB0 没有跳变，不能靠边沿推算周期。':
 mode===3?'两端一起加速，回测仍有 1000 格。独立观察波形，实际每 500 µs 就重复一次。':
 mode===2?'TIM2 每 2 µs 才数一格，边沿落在两格之间时，模型向下取整。':'TIM2 每格 1 µs。到 C 时锁住第一组完整读数。';
 const status=`CCR1 高电平 ${width??'—'} 格 · CCR2 周期 ${cycle??'—'} 格`+(cycle?` · 回测 ${labRound(100*width/cycle)}%`:'');
 return [plot+`<div class="benchSwitch">${[0,high,period].map((u,i)=>`<button type="button" ${!edge?'disabled':''} onclick="moveProbe(${u})">${'ABC'[i]} ${u} µs</button>`).join('')}</div><p>${info}</p>`,status,mode===0&&compare===750&&cycle===1000&&width===750]
}
function moveProbe(t){
 const input=document.querySelector('#ptLab input[aria-label="读数线 / µs"]');
 input.value=t;labSet('loopback',2,t)
}
const benchCode={
 output:[
 [`HAL_GPIO_WritePin(GPIOB, GPIO_PIN_0, GPIO_PIN_SET);
uint32_t actual = HAL_GPIO_ReadPin(GPIOB, GPIO_PIN_0);`,
 '在 GPIO 初始化后执行。WritePin 更新输出，ReadPin 从输入端读逻辑电平。实际测量请用下方带等待的片段。'],
 [`// 标准库工程，先使能 GPIOB 时钟
RCC_APB2PeriphClockCmd(RCC_APB2Periph_GPIOB, ENABLE);
GPIO_InitTypeDef pin;
pin.GPIO_Pin = GPIO_Pin_0;
pin.GPIO_Mode = GPIO_Mode_Out_OD; // 推挽改为 GPIO_Mode_Out_PP
pin.GPIO_Speed = GPIO_Speed_2MHz;
GPIO_SetBits(GPIOB, GPIO_Pin_0);
GPIO_Init(GPIOB, &pin);
uint8_t actual = GPIO_ReadInputDataBit(GPIOB, GPIO_Pin_0);`,
 '先把输出锁存器置 1，再切换模式。GPIO_Speed_2MHz 是输出速度等级，不能让引脚自动生成 2 MHz 波形。'],
 [`// F103，使用器件头文件的寄存器名
RCC->APB2ENR |= RCC_APB2ENR_IOPBEN;
(void)RCC->APB2ENR;
GPIOB->BSRR = 1u;
GPIOB->CRL = (GPIOB->CRL & ~0xFu) | 0x6u;
uint32_t actual = GPIOB->IDR & 1u;`,
 'PB0 占 CRL 最低四位。0110 的高两位 01 是普通开漏，低两位 10 为 2 MHz 输出。改为 0010 就是推挽。先清这四位再填值，保留其他脚。']
 ],
 loopback:[
 [`uint32_t period = HAL_TIM_ReadCapturedValue(&htim2, TIM_CHANNEL_2);
uint32_t high = HAL_TIM_ReadCapturedValue(&htim2, TIM_CHANNEL_1);`,
 '定时器句柄选 TIM2，通道编号决定读哪个捕获寄存器。对照下方完整轮询片段，先确认标志再读取。'],
 [`uint16_t period = TIM_GetCapture2(TIM2);
uint16_t high = TIM_GetCapture1(TIM2);`,
 '标准外设库把通道编号写进了函数名。需在自己的标准库工程配置 TIM_PWMIConfig，输入选通道 2，并配置 TI2FP2 触发复位。'],
 [`uint32_t period = TIM2->CCR2;
uint32_t high = TIM2->CCR1;`,
 '在输入捕获模式下，硬件在边沿到达时记下计数。软件稍后取走这些值。直接读取 CCR 会影响相应的捕获标志，不要让调试器不断刷新寄存器窗口。']
 ]
};
function benchTab(id,idx){
 const area=$('#benchCompare'),[code,note]=benchCode[id][idx];
 area.innerHTML='<pre><code>'+safe(code)+'</code></pre><p>'+note+'</p>';
 document.querySelectorAll('#benchTabs button').forEach((b,k)=>b.setAttribute('aria-pressed',String(idx===k)))
}
function benchExtra(id){
 if(!benchCode[id])return '';
 const pair=id==='loopback';
 return `<section class="benchCard"><h2>${pair?'对照代码 · 在 C 边沿后读出一对值':'对照代码 · 给 PB0 写 1 再读回'}</h2>
 <p>三种写法单独看，不能混用。${pair?'假定通道已配好，完整周期已到，两个捕获值都有效。':'这里只对照关键操作。刚切换的瞬间读数可能还没稳定。'}</p>
 <div class="benchSwitch" role="group" aria-label="代码视角" id="benchTabs">${['HAL 库','标准外设库','寄存器'].map((s,i)=>`<button aria-pressed="${!i}" onclick="benchTab('${id}',${i})">${s}</button>`).join('')}</div><div id="benchCompare"></div>
 <details><summary>在 CubeIDE 运行 HAL 实验片段</summary><p>先完成上面的引脚和时钟配置，使用 Debug 构建。在 main.c 指定的用户区放入以下代码，编译后用 ST-LINK 下载。示例未做实板验证。</p><pre><code>${safe(guides[id].code)}</code></pre><p>${guides[id].explain}</p></details></section>`
}
function benchWiring(id){
 const pair=id==='loopback';
 return `<div class="benchCard"><b>${pair?'同一块板 · 信号方向从左到右':'两次接线 · 每次只选一行'}</b>
 ${pair?`<svg class="ptWire" viewBox="0 0 360 90" role="img" aria-label="PB0 输出串联一千欧电阻到 PA1 输入">
 <rect x="2" y="12" width="96" height="68" rx="7" fill="#23476e"/><rect x="262" y="12" width="96" height="68" rx="7" fill="#156653"/>
 <g fill="#fff" font-size="14" text-anchor="middle"><text x="50" y="39">PB0 输出</text><text x="50" y="61">TIM3_CH3</text><text x="310" y="39">PA1 输入</text><text x="310" y="61">TIM2_CH2</text></g>
 <path d="M98 46H154m52 0H262m-9 -7l8 7-8 7M154 38h52v16h-52Z" fill="none" stroke="currentColor" stroke-width="2"/>
 <text x="180" y="27" text-anchor="middle" fill="currentColor" font-size="15">1 kΩ</text></svg>`:
 `<table><thead><tr><th>方式</th><th>第一端</th><th>串联</th><th>另一端</th></tr></thead><tbody><tr><td>上拉</td><td>3V3</td><td>10 kΩ</td><td>PB0</td></tr><tr><td>下拉</td><td>GND</td><td>10 kΩ</td><td>PB0</td></tr></tbody></table>`}
 <a href="#stm32/cube">安装工具并建工程</a>　<a href="#stm32/pins">查引脚和复用</a></div>`
}
function benchJournal(id){
 if(!benchCode[id])return '';
 return `<section class="benchCard"><h2>迁移到机器人</h2><p>${guides[id].transfer}</p>
 <label for="benchLog">我的实验记录 · 自动保存在本机</label>
 <textarea id="benchLog" rows="4" maxlength="2000" oninput="benchWrite('${id}',this.value)" placeholder="仿真或实测？写下引脚、预期值、读数、故障和复测结果。">${safe(state.guideV1?.[id]?.journal||'')}</textarea>
 <p>下方保存笔记时会带上这段记录。网页达标只表示完成了仿真。</p></section>`
}
function benchWrite(id,text){labData(id).journal=text;save()}
