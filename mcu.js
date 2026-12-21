// Companion lessons. Keep IDs independent of the original course and electronics trials.
const mcuSources={
  "chip": "https://www.st.com/en/microcontrollers-microprocessors/stm32f103c8.html",
  "ref": "https://www.st.com/resource/en/reference_manual/rm0008-stm32f101xx-stm32f102xx-stm32f103xx-stm32f105xx-and-stm32f107xx-advanced-armbased-32bit-microcontrollers-stmicroelectronics.pdf",
  "ds": "https://www.st.com/resource/en/datasheet/stm32f103c8.pdf",
  "timer": "https://www.st.com/resource/en/application_note/an4776-generalpurpose-timer-cookbook-for-stm32-microcontrollers-stmicroelectronics.pdf",
  "mx": "https://www.st.com.cn/zh/development-tools/stm32cubemx.html",
  "ide": "https://www.st.com.cn/zh/development-tools/stm32cubeide.html",
  "prog": "https://www.st.com.cn/zh/development-tools/stm32cubeprog.html",
  "hal": "https://github.com/STMicroelectronics/STM32CubeF1",
  "uno": "https://docs.arduino.cc/hardware/uno-rev3/",
  "get": "https://www.arduino.cc/en/software/",
  "analog": "https://docs.arduino.cc/language-reference/en/functions/analog-io/analogWrite/",
  "au": "https://docs.arduino.cc/tutorials/uno-rev3/getting-started",
  "core": "https://github.com/stm32duino/Arduino_Core_STM32/wiki/Getting-Started",
  "motor": "https://www.st.com/en/embedded-software/x-cube-mcsdk.html",
  "g4": "https://www.st.com/en/microcontrollers-microprocessors/stm32g4-series.html",
  "h7": "https://www.st.com/en/microcontrollers-microprocessors/stm32h7-series.html",
  "u5": "https://www.st.com/en/microcontrollers-microprocessors/stm32u5-series.html",
  "f4": "https://www.st.com/en/microcontrollers-microprocessors/stm32f4-series.html",
  "g0": "https://www.st.com/en/microcontrollers-microprocessors/stm32g0-series.html",
  "docmx": "https://www.st.com/resource/en/user_manual/um1718-stm32cubemx-for-stm32-configuration-and-initialization-c-code-generation-stmicroelectronics.pdf",
  "power": "https://www.st.com/resource/en/application_note/an2586-stm32-hardware-design-guidelines-stmicroelectronics.pdf",
  "version": "https://community.st.com/stm32cubeide-mcus-28/stm32cubeide-2-0-0-released-159542",
  "jx": "https://www.jiangxiekeji.com/tutorial/32.html",
  "bv": "https://www.bilibili.com/video/BV1th411z7sn/",
  "board": "https://wiki.lckfb.com/zh-hans/dkx-stm32f103c8t6/",
  "led": "https://wiki.lckfb.com/zh-hans/dkx-stm32f103c8t6/beginner/led-principle.html",
  "key": "https://wiki.lckfb.com/zh-hans/dkx-stm32f103c8t6/beginner/key.html",
  "pwm": "https://wiki.lckfb.com/zh-hans/dkx-stm32f103c8t6/beginner/pwm.html",
  "adc": "https://wiki.lckfb.com/zh-hans/dkx-stm32f103c8t6/beginner/adc.html",
  "uart": "https://wiki.lckfb.com/zh-hans/dkx-stm32f103c8t6/beginner/uart.html",
  "eda": "https://lceda.cn/page/download",
  "quick": "https://prodocs.lceda.cn/cn/quick-start.html",
  "pcb": "https://prodocs.lceda.cn/cn/schematic/design-update-convert-schematic-to-pcb/",
  "foot": "https://prodocs.lceda.cn/cn/schematic/tools-footprint-manager/",
  "gerber": "https://prodocs.lceda.cn/cn/pcb/export-pcb-fabrication-file-gerber/",
  "model": "https://prodocs.lceda.cn/cn/pcb/view-preview-3d/",
  "dat": "https://docs.arduino.cc/resources/datasheets/A000066-datasheet.pdf",
  "can": "https://www.ti.com/lit/ds/symlink/sn65hvd230.pdf"
};
const mcuLabels={chip:'F103C8 产品页',ref:'RM0008 参考手册',ds:'F103 数据手册',timer:'定时器 AN4776',mx:'STM32CubeMX 中文站',ide:'STM32CubeIDE 中文站',prog:'CubeProgrammer',hal:'STM32CubeF1 固件库',uno:'UNO R3',get:'Arduino IDE',analog:'analogWrite',au:'UNO 入门',core:'STM32duino',motor:'ST 电机控制',docmx:'CubeMX 操作手册',power:'最小系统 AN2586',version:'IDE 2.0 版本说明',jx:'江协科技课程',bv:'B 站教学视频',board:'立创地阔星资料',led:'地阔星灯电路',key:'地阔星按键',pwm:'地阔星 PWM',adc:'地阔星 ADC',uart:'地阔星串口',eda:'嘉立创 EDA 下载',quick:'EDA 快速入门',pcb:'转到 PCB',foot:'核对封装',gerber:'导出 Gerber',model:'3D 预览',dat:'UNO 引脚手册',can:'收发器资料'};

const pinRows=`VBAT|备份域|给 RTC 和备份寄存器供电。不用独立电池时按 AN2586 接 VDD。
PC13|TAMPER RTC|立创板教程把它接作灯。ST 对 PC13～15 有驱动限制，不在此脚外接源电流负载。
PC14|OSC32_IN|可接 32.768 kHz 晶体输入。先看板上是否已装晶体。
PC15|OSC32_OUT|低速晶体另一端，启用 LSE 时不可挪作普通口。
PD0|OSC_IN|高速外部晶振输入。复用为 GPIO 需检查 AFIO 和实际晶振接线。
PD1|OSC_OUT|高速外部晶振输出，不在振荡网络上接普通负载。
NRST|低有效复位|追到复位按键与调试接头。若始终为低，应用不会运行。
VSSA|模拟地|ADC 的参考地，检查采样回流路径。
VDDA|模拟电源|即使暂不用 ADC 也要按手册供电与去耦。
PA0|ADC_IN0 TIM2_CH1 WKUP USART2_CTS|地阔星 KEY 占用。按下高，松开低，先读输入。
PA1|ADC_IN1 TIM2_CH2 USART2_RTS|本课用作输入捕获，接收 PB0 的测试方波。
PA2|ADC_IN2 USART2_TX TIM2_CH3|串口 2 发送，接对端 RX。
PA3|ADC_IN3 USART2_RX TIM2_CH4|串口 2 接收，先核对逻辑电平。
PA4|ADC_IN4 SPI1_NSS USART2_CK|可设为普通推挽输出手动拉低片选。
PA5|ADC_IN5 SPI1_SCK|分压采样或 SPI 时钟，不能同时接模拟源和时钟。
PA6|ADC_IN6 SPI1_MISO TIM3_CH1|SPI 从机返回数据，或定时器输入。
PA7|ADC_IN7 SPI1_MOSI TIM3_CH2|SPI 主机输出，和 PA6 区分方向。
PB0|ADC_IN8 TIM3_CH3|本课外接红灯。推挽 GPIO 与定时器复用输出二选一。
PB1|ADC_IN9 TIM3_CH4|练习板外置按键低有效，与地阔星 PA0 的方向不同。
PB2|BOOT1|启动时参与选择启动源，先查跳线，不随意给外部电平。
PB10|I2C2_SCL USART3_TX|第二组 I²C 时钟，或第三路串口的发送脚。
PB11|I2C2_SDA USART3_RX|第二组 I²C 数据，或第三路串口的接收脚。
VSS_1|数字地|与 VDD_1 对应，核对就近回流。
VDD_1|数字电源|逐个核对全部 VDD，靠近管脚放去耦电容。
PB12|SPI2_NSS I2C2_SMBAI TIM1_BKIN|可用于高级定时器刹车输入，须验证有效电平和故障响应。
PB13|SPI2_SCK TIM1_CH1N|互补通道不等于能直接驱动功率管。
PB14|SPI2_MISO TIM1_CH2N|看主从方向，输入脚与输出脚不能对顶。
PB15|SPI2_MOSI TIM1_CH3N|查互补输出的使能、极性和死区。
PA8|TIM1_CH1 MCO USART1_CK|可输出时钟供测量，也能作高级定时器通道。
PA9|USART1_TX TIM1_CH2|默认串口发送，先排除板上串口桥的占用。
PA10|USART1_RX TIM1_CH3|默认串口接收，只接一处发送源。
PA11|USB_DM CAN_RX TIM1_CH4|USB D− 与 CAN 接收冲突。F103 的 USB 和 CAN 还共享专用 SRAM。
PA12|USB_DP CAN_TX TIM1_ETR|USB D+ 或 CAN 发送，CAN 另需收发器。
PA13|SWDIO JTMS|预留调试数据通道。不要把它当普通 LED 脚。
VSS_2|数字地|核对该电源对的就近回流。
VDD_2|数字电源|不能因为另有 VDD 就悬空。
PA14|SWCLK JTCK|调试时钟，和 PA13 一起留给下载器。
PA15|JTDI SPI1_NSS重映射 TIM2_CH1重映射|若要释放 JTAG 脚，先保留 Serial Wire。
PB3|JTDO SPI1_SCK重映射 TIM2_CH2重映射|查 SWJ 与重映射配置，不能只看丝印。
PB4|NJTRST SPI1_MISO重映射 TIM3_CH1重映射|上电有调试用途，先核对 AFIO。
PB5|I2C1_SMBAI SPI1_MOSI重映射 TIM3_CH2重映射|同一外设按组切换映射，不能任意挑一根。
PB6|I2C1_SCL TIM4_CH1 USART1_TX重映射|I²C 时钟和正交编码器 A 会冲突。
PB7|I2C1_SDA TIM4_CH2 USART1_RX重映射|I²C 数据和编码器 B 会冲突。
BOOT0|启动选择|正常从主 Flash 启动时保持低。按复位后采样启动配置。
PB8|TIM4_CH3 I2C1_SCL重映射 CAN_RX重映射|重映射 I²C 与 CAN 仍可能争用。
PB9|TIM4_CH4 I2C1_SDA重映射 CAN_TX重映射|检查手册 AFIO_MAPR 和生成的 MSP 代码。
VSS_3|数字地|核对全部数字地与模拟地的连接。
VDD_3|数字电源|查看电源端最近的去耦回路。`.split('\n').map(s=>s.split('|'));
const muxGroups={
swd:['调试 SWD','PA13 PA14'],led:['灯 GPIO','PB0'],pwm:['TIM3 PWM','PB0'],key:['按键 EXTI','PA0'],adc:['ADC1 IN5','PA5'],spi:['SPI1','PA4 PA5 PA6 PA7'],i2c:['I²C1','PB6 PB7'],i2cr:['I²C1 改脚','PB8 PB9'],enc:['TIM4 编码器','PB6 PB7'],cap:['TIM2 捕获','PA1'],serial:['USART1','PA9 PA10'],usb:['USB FS','PA11 PA12'],can:['CAN','PA11 PA12'],canr:['CAN 改脚','PB8 PB9']};
const missions=[
['让 PB0 输出 PWM，同时用 PA5 采样、串口 1 报数，保留调试。','swd pwm adc serial'],
['同时读 TIM4 编码器与 I²C1 传感器。编码器保持默认映射，保留调试。','swd enc i2cr'],
['保留 ADC1 IN5 和调试口，用 TIM2 读回 TIM3 的方波，不要额外占用其他脚。','swd adc pwm cap']];
function muxConflicts(picks){
 let used={},bad=[];
 for(let k of picks)for(let pin of muxGroups[k][1].split(' '))(used[pin]??=[]).push(k);
 for(let [pin,x] of Object.entries(used))if(x.length>1)bad.push(pin+' 被 '+x.map(k=>muxGroups[k][0]).join(' 和 ')+' 同时占用');
 if(picks.includes('usb')&&picks.some(k=>k==='can'||k==='canr'))bad.push('USB 与 CAN 共享专用 SRAM，换脚也不能同时使用');
 for(let k of ['i2c','can'])if(picks.includes(k)&&picks.includes(k+'r'))bad.push(muxGroups[k][0]+' 不能同时选两组映射');
 return {used,bad}
}
function timerValues(div,psc,arr,ccr){
 let pclk=8000000/div,tim=pclk*(div===1?1:2),rate=tim/(psc+1)/(arr+1);
 return {pclk,tim,rate,duty:100*ccr/(arr+1),us:ccr*(psc+1)*1e6/tim}
}

const smProjects=[
['移动底盘','轮速闭环','上位机发 0.3 m/s，STM32 每 5 ms 读取左右轮编码器增量，算转速误差并给驱动器占空比。','TIM 编码器、PWM、串口或 CAN','把一个轮子的反馈冻结。应报告失联或堵转嫌疑，不能一直加大输出。','encoder'],
['云台','稳定视线','上位机给目标角，MCU 用 SPI 读陀螺仪和加速度计，把角速度和目标角变成驱动指令。','SPI、数据就绪中断、定时器','固定机身记录零偏。只转一个轴，看反馈方向和时间戳是否正确。','spi'],
['机械臂','判断关节到位','规划器发目标 60°。控制板检查角度、速度、限位和指令年龄，再向上报告状态。智能伺服可能自带电流环。','编码器、CAN、GPIO 限位','实测 55°，允许误差 ±1°。只能回报未到位，不能放开夹爪。','can'],
['足式机器人','同步多关节','主机算步态，各节点定时采样关节和触地信号，携带序号和时间返回，按同步目标更新。','定时触发 ADC、DMA、CAN','人为漏一条消息，记录是否识别序号缺口。负载预算要包含所有节点和重发。','dma'],
['飞行仿真','验证周期与故障','在仿真中，传感器样本进入姿态估计，再分配各通道输出。MCU 的关键任务是守住采样和控制节拍。','SPI、定时器、看门狗','只回放日志和模拟信号，不接桨。插入延迟，检查超时保护与重启后的状态。','guard'],
['工厂输送线','检测、联锁与计件','光电传感器经合适的输入调理后才进 MCU。按工位状态决定放行，按脉冲边沿定位。','EXTI、输入捕获、隔离接口','模拟件到但输送带未停。禁止放行。普通 MCU 练习不能替代安全控制器。','irq'],
['电机与电源','同步采样与保护','定时器在合适相位触发电流采样。闭环计算下一周期占空比，硬件保护可在故障时封锁输出。','高级定时器、ADC、刹车输入','只用低压逻辑信号检查使能与极性。要做多相电机，先评估 G4 等型号的采样和保护资源。','pwm'],
['便携记录仪','节能与存储','定时唤醒，读温度和电池电压，保存时间戳后再休眠。功耗要算整个周期。','RTC、ADC、I²C、低功耗模式','10 mA 运行 1 s，0.1 mA 等待 9 s，平均 1.09 mA。实测还要计入稳压器和板载灯。','rtc']];
const smCode={
blink:`// main.c · USER CODE BEGIN 2；PB0 已配置成输出
for (;;) {
    HAL_GPIO_TogglePin(GPIOB, GPIO_PIN_0);
    HAL_Delay(500);
}`,
irq:`// main.c · USER CODE BEGIN 0，PA0 上升沿，开启 EXTI0
volatile uint32_t presses;
void HAL_GPIO_EXTI_Callback(uint16_t pin) {
    static uint32_t last;
    uint32_t now = HAL_GetTick();
    if (pin == GPIO_PIN_0 && (uint32_t)(now-last) >= 30U) {
        last = now;
        presses++;  // 只记事件，打印交给主循环
    }
}`,
pwm:`// main.c · USER CODE BEGIN 2
if (HAL_TIM_PWM_Start(&htim3,TIM_CHANNEL_3)!=HAL_OK) Error_Handler();
__HAL_TIM_SET_COMPARE(&htim3,TIM_CHANNEL_3,250); // 250 / 1000
// 在调试器里查 TIM3 的 PSC、ARR、CCR3 和 CNT。`,
capture:`// main.c · USER CODE BEGIN 2
if (HAL_TIM_PWM_Start(&htim3,TIM_CHANNEL_3)!=HAL_OK) Error_Handler();
if (HAL_TIM_IC_Start(&htim2,TIM_CHANNEL_2)!=HAL_OK) Error_Handler();
static volatile uint16_t period_us;
uint16_t last=0;
int have=0;
for (;;) {
    if (__HAL_TIM_GET_FLAG(&htim2,TIM_FLAG_CC2)) {
        __HAL_TIM_CLEAR_FLAG(&htim2,TIM_FLAG_CC2);
        uint16_t now=(uint16_t)HAL_TIM_ReadCapturedValue(&htim2,TIM_CHANNEL_2);
        if (have) period_us=(uint16_t)(now-last);
        have=1;
        last=now;
    }
}`,
encoder:`// main.c · USER CODE BEGIN 2
if (HAL_TIM_Encoder_Start(&htim4,TIM_CHANNEL_ALL)!=HAL_OK) Error_Handler();
static volatile int32_t step;
uint16_t last=(uint16_t)__HAL_TIM_GET_COUNTER(&htim4);
for (;;) {
    HAL_Delay(100); // 便于手转观察，非精确定时
    uint16_t now=(uint16_t)__HAL_TIM_GET_COUNTER(&htim4);
    uint16_t delta=(uint16_t)(now-last);
    step=delta<32768U ? (int32_t)delta : (int32_t)delta-65536;
    last=now;
}`,
adc:`// main.c · USER CODE BEGIN 2
static volatile uint32_t raw;
if (HAL_ADCEx_Calibration_Start(&hadc1)!=HAL_OK) Error_Handler();
for (;;) {
    if (HAL_ADC_Start(&hadc1)!=HAL_OK) Error_Handler();
    if (HAL_ADC_PollForConversion(&hadc1,10)!=HAL_OK) Error_Handler();
    raw=HAL_ADC_GetValue(&hadc1);
    HAL_ADC_Stop(&hadc1);
    HAL_Delay(100);
}`,
dma:`// main.c · USER CODE BEGIN 2
static volatile uint16_t samples[32] __attribute__((aligned(4)));
if (HAL_ADCEx_Calibration_Start(&hadc1)!=HAL_OK) Error_Handler();
if (HAL_ADC_Start_DMA(&hadc1,(uint32_t*)samples,32)!=HAL_OK) Error_Handler();
// 在调试器里看 samples。循环 DMA 会改写内存，快照可能跨帧。`,
uart:`// main.c · USER CODE BEGIN 2
uint8_t b[]="joint 01\\r\\n";
for (;;) {
    if (HAL_UART_Transmit(&huart1,b,sizeof b-1,50)!=HAL_OK) Error_Handler();
    HAL_Delay(500);
}`,
i2c:`// main.c · USER CODE BEGIN 2；TMP102 默认 12 位模式，ADD0 接地
uint8_t b[2];
static volatile int32_t raw12;
for (;;) {
    if (HAL_I2C_Mem_Read(&hi2c1,0x48U<<1,0,I2C_MEMADD_SIZE_8BIT,b,2,50)!=HAL_OK)
        Error_Handler();
    int32_t n=((int32_t)b[0]<<4)|(b[1]>>4);
    raw12=n>=2048 ? n-4096 : n;
    HAL_Delay(500);
}`,
spi:`// main.c · USER CODE BEGIN 2；仅回环
uint8_t tx=0x96, rx=0;
static volatile uint8_t observed;
for (;;) {
    if (HAL_SPI_TransmitReceive(&hspi1,&tx,&rx,1,20)!=HAL_OK) Error_Handler();
    observed=rx;
    HAL_Delay(100);
}`,
can:`// main.c · USER CODE BEGIN 2；仅限内部 Loopback
CAN_FilterTypeDef f={0};
f.FilterBank=0;
f.FilterMode=CAN_FILTERMODE_IDMASK;
f.FilterScale=CAN_FILTERSCALE_32BIT;
f.FilterFIFOAssignment=CAN_FILTER_FIFO0;
f.FilterActivation=ENABLE;
if (HAL_CAN_ConfigFilter(&hcan,&f)!=HAL_OK || HAL_CAN_Start(&hcan)!=HAL_OK)
    Error_Handler();
CAN_TxHeaderTypeDef tx={.StdId=0x123,.IDE=CAN_ID_STD,.RTR=CAN_RTR_DATA,.DLC=1};
CAN_RxHeaderTypeDef rx;
uint32_t mailbox;
uint8_t b[8]={0x5a}, data[8]={0};
if(HAL_CAN_AddTxMessage(&hcan,&tx,b,&mailbox)!=HAL_OK) Error_Handler();
uint32_t start=HAL_GetTick();
while (!HAL_CAN_GetRxFifoFillLevel(&hcan,CAN_RX_FIFO0)) {
    if ((uint32_t)(HAL_GetTick()-start)>100) Error_Handler();
}
if (HAL_CAN_GetRxMessage(&hcan,CAN_RX_FIFO0,&rx,data)!=HAL_OK) Error_Handler();
if (rx.StdId!=0x123 || data[0]!=0x5a) Error_Handler();
static volatile int loop_ok;
loop_ok=1;`,
rtc:`// main.c · USER CODE BEGIN 2；仅在练习板上设置测试时间
RTC_TimeTypeDef start={.Hours=12,.Minutes=0,.Seconds=0};
if(HAL_RTC_SetTime(&hrtc,&start,RTC_FORMAT_BIN)!=HAL_OK) Error_Handler();
static volatile uint8_t second;
for(;;) {
    RTC_TimeTypeDef t;
    RTC_DateTypeDef d;
    if(HAL_RTC_GetTime(&hrtc,&t,RTC_FORMAT_BIN)!=HAL_OK) Error_Handler();
    HAL_RTC_GetDate(&hrtc,&d,RTC_FORMAT_BIN);
    second=t.Seconds;
    HAL_Delay(200);
}`,
guard:`// main.c · USER CODE BEGIN 2；只接 LED，模拟仅收到一条指令
if(HAL_TIM_PWM_Start(&htim3,TIM_CHANNEL_3)!=HAL_OK) Error_Handler();
uint32_t born=HAL_GetTick();
for(;;){
    uint32_t age=HAL_GetTick()-born;
    __HAL_TIM_SET_COMPARE(&htim3,TIM_CHANNEL_3,age<=100U?250:0);
    HAL_Delay(5); // 演示轮询，不保证严格 5 ms
}`,
uno:`// Arduino UNO R3 · 保存为 uno/uno.ino
void setup() {
    pinMode(LED_BUILTIN, OUTPUT);
    Serial.begin(115200);
}
void loop() {
    digitalWrite(LED_BUILTIN,HIGH);
    Serial.println("on");
    delay(500);
    digitalWrite(LED_BUILTIN,LOW);
    delay(500);
}`,
fade:`// UNO R3 · 外接 D9 灯
void setup() { pinMode(9,OUTPUT); }
void loop() {
    analogWrite(9,64);
    delay(2000);
    analogWrite(9,192);
    delay(2000);
}`,
knob:`// UNO R3 · A0 读电位器，D9 控灯
void setup() {
    Serial.begin(115200);
    pinMode(9,OUTPUT);
}
void loop() {
    int raw=analogRead(A0);
    int out=raw/4;
    analogWrite(9,out);
    Serial.print(raw);
    Serial.print(',');
    Serial.println(out);
    delay(50);
}`
};
// 稳定路由 / 标题 / 原课 / 目标 / 图纸与接线 / 操作 / 验收 / 问题 / 答案 / 解析 / 资料
const smRows=`uses|从任务判断 STM32 该做什么|14-1|以小车为例。主机从画面判断要往哪走，控制板按节拍读轮子、更新指令，驱动器提供电流。先画接口与故障边界，再挑芯片。|在纸上画主机、MCU、驱动器、编码器。每条箭头标方向、单位、频率与有效期。标出消息收到、执行中、反馈到位三个不同状态。|用下方场景切换，给每种设备写出一个快任务和一个慢任务。若驱动器已有速度环，MCU 可以专注多轴同步、限位及通信。|提交一张分工图和一个失败用例。相机停更时，即使传输正常也应判断观测年龄。|5 ms 更新一次，每秒更新几次？|200|1000 ÷ 5 得 200 Hz。控制周期不由相机帧率决定。|chip motor jx
select|F103、G4、F4、H7 怎么选|13-5|先列同时使用的通道。例如两路正交编码器占四根信号线，通常要两组支持编码器模式的定时器，另需两路 PWM。|查精确型号、封装、原理图和固件支持。F103C8 是 Cortex-M3，最高 72 MHz，标称 64 KB Flash、20 KB SRAM。先按标称值预算。|入门用 F103。成本敏感的简单控制比较 G0；电流采样与电机控制看 G4；浮点信号处理考虑有 FPU 的 F4；高吞吐、多路外设考虑 H7；电池设备再比 U5。系列内部也要逐型号查。|列出引脚、定时器、DMA、内存和最坏时间五项证据。若要跑大视觉模型，先给上位机单列预算。|两块 1024 点的 16 位缓冲，共占多少字节？|4096|2×1024×2。还要给栈、其他变量和通信队列留空间。|chip g0 g4 f4 h7 u5
read|先读图，再找脚|3-4|认清三种编号。PB0 是芯片的 B 端口第 0 位，18 是 LQFP48 的物理脚号，排针 J1.1 是这块练习板的接口定义。|打开数据手册搜索 LQFP48 和 Pin definitions。俯视找圆点旁 1 脚，沿逆时针数到 18。回板卡原理图搜 PB0，再顺同名网络走到排针。接线时认板上丝印和图纸。|在嘉立创 EDA 打开原理图，点引脚端的线，查看网络名，查找所有同名网络，逐一写下端点。跨页同名网也可能连通。再从排针反查芯片脚。|举例对照地阔星 PC13 与其他板。ST 数据手册对 PC13～15 的源电流有专门限制，本路线把外接灯放在 PB0。|PB0 对应该封装的几号脚？|18|芯片脚号与排针位置分开查。下方图可点选全部 48 脚。|ds board led power
cube|用 CubeMX 配图，导入 CubeIDE|4-5|先只装软件并生成能编译的空工程。没有开发板也可以做完配脚、时钟树、生成与构建。|安装 ST 官方 STM32CubeMX 和 STM32CubeIDE。检查 Help → About。IDE 2.x 从独立 CubeMX 建工程；旧版若有内置编辑器，可双击 .ioc 进入相同配置页。|按下方清单逐个操作。每个实验另存一份工程，保持默认按 main.c 集中生成初始化函数。保存 .ioc、引脚图和时钟页截图。|构建结果应有 ELF 且无错误。找不到头文件先查 STM32CubeF1 包，找不到图形页先确认当前版本。|只用 SWD 下载调试，除电源地、可选复位外，要保留几个信号脚？|2|PA13 是 SWDIO，PA14 是 SWCLK。下载线还要共地并按探针手册接参考电压。|mx ide version docmx hal
pins|配脚练习 · 找出外设冲突|4-2|一个封装脚有多个候选功能，同一时刻先为它分配一种电气用途。STM32F1 的 AFIO 可成组改变部分外设映射。|从任务清单选通道，在图中检查高亮脚。若用板载晶振、调试或按键，先排除这些网络。|在真实 CubeMX 的 Pinout & Configuration 里从左侧启用外设，检查右边每根脚的名称。对照下方任务尝试替换 I²C 引脚，检查生成的 HAL_I2C_MspInit 和重映射。|保存无冲突配置和一张失败配置，标出冲突位置。还要检查 DMA、板载走线与外设时钟。|默认 I²C1 与 TIM4 编码器重叠几根脚？|2|PB6、PB7。可评估把 I²C1 重映射到 PB8、PB9，先排除 CAN 等冲突。|ds ref docmx
clock|画出时钟树，算对定时器|4-3|振荡器是节拍源。总线分频后，定时器的输入时钟可能与总线时钟不同。|本路线采用内部 HSI 标称 8 MHz，不依赖板上外部晶体。打开 Clock Configuration，从 HSI 沿 SYSCLK、AHB、APB1 找到 APB1 Timer clocks。|选择 HSI 直通、AHB 除 1，分别试 APB1 除 1、2、4。记录 PCLK1 和 TIM3 的输入频率。APB2 保持除 1，ADC 另选除 2。|把模拟器和实际时钟页的数字逐项对上。只有恢复 APB1 除 1 才继续后面默认实验。|HCLK 8 MHz、APB1 除 4，TIM3 时钟多少 MHz？|4|PCLK1 为 2 MHz，此型号 APB 预分频不为 1 时定时器时钟翻倍。|ref timer docmx
blink|第一次下载与单步调试|4-2|让 PB0 控制一只外接红灯。用断点把一行程序和一个真实电平对应起来。|立创地阔星 STM32F103C8T6。断电接 PB0 → 1 kΩ → LED 正极 A，负极 K → GND。先按下方 SWD 表接 ST-LINK。|Pinout 点 PB0 → GPIO_Output。GPIO 页选推挽、低速、无上下拉、初始低。生成后插入示例，构建并 Debug。在 TogglePin 处设断点，用 Step Over 看 GPIOB 的 ODR 位 0。|Resume 连续运行，灯亮暗各约半秒。日志正常但不亮时，量 PB0 对地，再查电阻和灯极性。暂停时软件延时也会停止。|每次翻转相隔 500 ms，完整周期多少 ms？|1000|亮和灭各一次才是一周期。不要把翻转频率当闪烁频率。|board ide prog ds
irq|按键、中断与消抖|4-2|输入需要确定的空闲电平。中断能抓边沿，但触点抖动可能触发多次。|地阔星板载 KEY 在 PA0，板上已有下拉，按下为高。外接练习板的 PB1 则有上拉，按下为低。先画两条电流路径。|PA0 设 GPIO_EXTI0，Rising edge、No pull，NVIC 勾选 EXTI line0。生成后回调放 USER CODE BEGIN 0。调试器看 presses。|手按 10 次，比较有无 30 ms 筛选的计数。若完全不触发，依次看 IDR、EXTI0_IRQHandler、HAL 回调。|100、114、135 ms 三次上升沿，距离上次接受至少 30 ms 才计数，共接受几次？|2|接受 100 和 135。极快的真实按压也可能被过滤。|key ref bv
pwm|TIM3 通道 3 输出 PWM|4-3|让定时器自动切换引脚。江协科技 6-3、6-4 可配合看输出比较和 PWM；本课使用 HAL，配置与标准库分开。|照点灯实验接 PB0 和外接 LED。示波器地夹仅接板地，探头测电阻之前的 PB0。|TIM3 → Internal Clock → PWM Generation CH3，确认 PB0。Prescaler 7，Counter Period 999，向上计数，PWM mode 1，Pulse 250，极性 High。生成后运行启动代码。|1 V/格、200 µs/格、上升沿触发约 1.6 V。周期约 1 ms，高约 250 µs。只改比较值为 750 再量，周期不变。|相同设置，把 CCR3 设 600，占空比百分数是多少？|60|比较值除以 ARR 加一。寄存器配置好后还需要启动 PWM。|pwm timer bv
capture|一根跳线测回 PWM|4-8|定时器把边沿到来的计数值锁住，连续两次上升沿之差给出周期。|保留 TIM3 输出，拆灯或只留限流支路。断电经 1 kΩ 把 PB0 接到 PA1，确认 PA1 设为输入。|TIM2 内部时钟，CH2 Input Capture direct mode，上升沿、不分频，PSC 7，ARR 65535。用本例替代之前的启动片段，观察 period_us。|连续运行后暂停查看稳定值约 1000。改 TIM3 ARR 为 499、Pulse 为 125，预期约 500。暂停可能丢边沿。|计数从 65530 到 14，间隔小于一圈，多少 µs？|20|1 µs 一格。按 65536 回绕求差。|ref timer bv
encoder|用编码器量方向和速度|9-6|正交 A、B 两路相位顺序表示方向。先手转，确认计数每圈到底是多少。|选 3.3 V 兼容双相编码器，A 到 PB6、B 到 PB7，公共地。开漏输出按手册上拉到 3.3 V。断开 I²C1。|TIM4 Combined Channels → Encoder Mode，选 TI1 and TI2，两个输入直连、不分频，Period 65535。看 CNT 和 step。|正反转各一圈，计数符号应相反。用每圈实测计数标定。超过半圈计数范围时缩短采样窗口。|标定每圈 400 个计数，实测 100 ms 增加 40，多少 rpm？|60|40 ÷ 400 ÷ 0.1 再乘 60。不要把线数直接当四倍频计数。|ref timer bv
adc|PA5 分压与 ADC 标定|3-5|把输入电压换成数字码。先用嘉立创 EDA 画出两只 10 kΩ 的分压器。|3V3 → 10 kΩ → 中点 → 10 kΩ → GND。先量中点约 1.65 V，断电后接 PA5。拆掉 SPI 相关接线。|ADC1 勾 IN5，单次软件触发、右对齐、Rank 1、采样 239.5 cycles。PCLK2 8 MHz 除 2。运行校准后读 raw。|换上电阻为 20 kΩ，预期中点约 1.1 V，数字码下降。用表测实际参考电压，不要求固定等于 2048。|理想 12 位、参考 3.3 V，输入 1.1 V，对应最接近的码？|1365|4095 × 1.1 / 3.3。模拟误差、噪声与参考电压都会影响读数。|adc ds bv
dma|ADC 自动搬运到数组|4-7|DMA 按转换请求把数据搬进内存，CPU 可以按块处理。|保持 PA5 分压实验。ADC1 启用连续转换，DMA Settings 新增 ADC1，检查 DMA1 Channel 1。|选 Circular、外设到内存、仅内存递增，两侧 Half Word。使能 DMA 中断，核对 MX_DMA_Init 在 MX_ADC1_Init 之前。用本例替换单次采样代码。|查看 samples 数组及 DMA 剩余计数。改变输入应看到新一轮数据。要记录波形应加入定时触发和半满、全满回调。|32 个半字占多少字节？|64|每个半字 2 字节。32 表示转换个数。|ref hal bv
uart|串口接电脑读日志|6-1|USB 转串口把电脑数据转成逻辑电平。SWD 调试和 USART 日志是两条链路。|先核对板载桥接。仅发送时 PA9 接 3.3 V USB-TTL 模块 RX，GND 接 GND，电源脚不接。不接 RS-232 或 5 V 输出。|USART1 设 Asynchronous，PA9 TX、PA10 RX，9600、8N1、无流控。选正确 COM 口并匹配相同参数。|看到 joint 01 周期输出。若乱码先量每位约 104 µs，再核时钟和波特率。|8N1 发送 9 字节需要几个线上的位？|90|每字节还有一位起始和一位停止。|uart ref bv
i2c|用 I²C 读温度寄存器|6-2|两根开漏线靠上拉回到高电平。设备地址与寄存器地址是两个不同的数。|TMP102 模块 3V3、GND、ADD0 接地。PB6 接 SCL，PB7 接 SDA，各有约 4.7 kΩ 上拉到 3V3，先确认模块已有电阻。|关闭编码器。I2C1 选 I2C，Standard 100 kHz、7 位地址。检查默认引脚。看 raw12，将其乘 0.0625 得摄氏度。|分析仪检查 START、地址、应答和寄存器 0。长时间为低先排查接线。|此 HAL 接口中 7 位地址 0x48 左移一位后，传入十进制多少？|144|0x90 是 144，分析仪仍可能显示七位地址 0x48。|ref hal
spi|用 SPI 回环检验时钟|6-2|时钟决定何时读位，MOSI 和 MISO 方向相反。先回环，再接器件。|关闭 ADC，断电后 PA7 经 1 kΩ 接 PA6。分析仪测 PA5 时钟与 PA7 数据，接公共地。|SPI1 Full Duplex Master，8 bit、MSB first、CPOL Low、CPHA 1 Edge，软件 NSS，分频 64。此回环不接片选。|observed 应等于 0x96。改 0x3C 再确认。外接 Flash 还需 PA4 等 GPIO 拉低片选并按手册发送命令。|8 MHz 除以 64 后时钟多少 kHz？|125|8 位约用 64 µs。回环不证明从设备的模式正确。|ref ds
can|CAN 内部回环与物理层|6-3|先在芯片内部让一帧返回自己，再区分控制器、收发器和真实总线。|仅内部回环，不接车、不接外部总线，不启用 USB 数据外设。PA11 RX、PA12 TX 只在图上核对。|CAN 设 Loopback，PCLK1 8 MHz，Prescaler 4，BS1 13 TQ、BS2 2 TQ、SJW 1 TQ。过滤器只用于独立练习。|看 loop_ok 是否为 1。要验证物理层还需要收发器、匹配端接、第二个正常节点及 ACK，不能拿内部回环代替。|每位 16 TQ，8 MHz 除以 4 再除 16，多少 kbit/s？|125|同步段占 1 TQ。若重映射 PB8、PB9，要再查 I²C 冲突。|ref can
rtc|后备域与实时时钟|4-1|RTC 负责日期时间，普通定时器更适合短周期测量。先验证走时，再考虑掉电保持。|先不装电池。看 VBAT、PC14、PC15 的网络，核对有无 32.768 kHz 晶体。|用 RCC 选择 LSI 内部低速源，RTC 启用时钟并选自动预分频。记录 second 的变化，不依赖板上外部晶体。|用秒表对照 60 秒。程序每次启动会重设时间，不能用于证明掉电保持。正式设计需先检查后备标记和时钟源。|若外部低速源 32768 Hz，要得到 1 Hz，分频系数多少？|32768|分频系数和寄存器写入值要区分。LSI 有偏差，不适合作为精确时基。|ref power
guard|指令超时与看门狗分工|14-5|通信超时处理旧命令，硬件看门狗发现程序失去响应。两种故障分别验证。|沿用 PB0 的 LED 与 PWM 配置，示波器单次触发，不连接电机。|把本例替换 PWM 启动片段，复位观察短脉冲串。把 100 改成 50 再看。再在工程副本查 IWDG 的预分频、重载和 LSI 偏差。|程序能运行但消息停止时，输出到期归零。程序若卡死，轮询就无法保护，实际设计还需驱动器硬件关断和复位默认安全态。|每 5 ms 检查一次，年龄大于 100 ms 才拒绝，理想首次拒绝在多少 ms？|105|100 时仍满足条件。实际有调度和 PWM 更新延迟。|ref hal`.split('\n').map(s=>s.split('|'));
smRows.push(...`schematic|临摹一块灯键扩展板|3-4|目标是画出能用四根线接地阔星的练习板。先按下图描出电流回路，关掉参考图再独立重画。|嘉立创 EDA 专业版新建工程。放 1×4 排针 J1、1 kΩ R1、红灯 D1、10 kΩ R2 和常开两脚按钮 SW1。以引脚号和 A/K 为准，不按符号朝向猜。|放置 → 导线，从引脚端点开始。依次建立 PWM、LED_A、3V3、KEY_N、GND 五张网。点选高亮并逐项核对下方端点表，执行原理图规则检查。|故意把 KEY_N 的标签改错一次，检查同名网、悬空端和断点。PB1 读按键，PB0 只驱动 LED。|按键松开，KEY_N 被上拉，理论电压多少 V？|3.3|按下后经开关接地，读低。即使开关按住，10 kΩ 也限制了电流。|eda quick foot
layout|审封装，画板框，放器件|3-4|把逻辑连接变成装得下、能够插拔的实体。练习板 40 × 25 mm、双层，只做低压信号练习。|在封装管理器逐项核对。J1 选 2.54 mm 单排直插，R1、R2 用轴向 7.62 mm 脚距示例，D1 核对长脚 A 和平边 K，SW1 必须按实际两脚开关尺寸选。|设计 → 更新或转换原理图到 PCB。核对变更再应用，在板框层绘制闭合矩形。把 J1 靠左、灯靠上、按钮靠下，标 1 脚、极性、网名。旋转电阻让飞线少交叉。|量一遍焊盘中心距并做 1:1 纸样比对，3D 预览检查手指能否按下开关。别用封装外框代替器件实体尺寸。|J1 四脚首尾中心间距多少 mm？|7.62|四脚只有三个间隔。孔径还要核对实物引脚截面和制板公差。|pcb foot model
route|跟着飞线布线，再独立复画|3-4|先在下方练习板选两只焊盘建立连接。目标是五个网络各自连通。再到嘉立创 EDA 完成真实铜线布局。|按厂商能力和封装间距设置设计规则。课堂示例先用 0.25 mm 信号线、0.2 mm 间距做低压练习，实际约束须复核。|在顶层从焊盘起线，先连灯和按键，再接供电。用 45° 转角。底层优先保留连续 GND 铜区，选择 GND 网络再重建。不要为消飞线让回流绕远路。|核对剩余未布线数为零，检查铜皮是否实际接地、丝印是否压焊盘、接口方向是否镜像。网页仅检查端点，真实间距与回流需在 EDA 里核查。|12 个焊盘分成 5 张独立网，每次只连两个端点，至少连几次？|7|每网 n 个点最少 n−1 条边。真实铺铜可以整片连接。|quick pcb model
review|交付前检查与最小系统进阶|3-4|交一份设计评审包。灯键板先验收，再尝试裸芯片的最小系统设计。|保存原理图 PDF、BOM、PCB 正反面截图与 DRC 报告。输出 Gerber 和钻孔文件，仅本地查看，核对板框、铜、阻焊、丝印和孔位。|第一轮只断电检查短路、极性和网络；第二轮只接低压电源量 3V3 与 KEY_N；第三轮才接 PB0、PB1。每轮写预期、测点和异常退出条件。|进阶新建一页，按 AN2586 逐对核对 VDD/VSS、VDDA/VSSA、VBAT、去耦、BOOT0、NRST、SWD。画出最短去耦环路。先用 HSI，外晶振按负载与布局另算。|芯片上列出的数字 VDD 有几只？|3|24、36、48。模拟电源 VDDA 和备份电源 VBAT 另查，不能漏接。|power ds gerber
uno|Arduino UNO R3 初次上传|4-1|Arduino 是开发生态，UNO R3 是这里的具体板型。STM32 是芯片家族，部分型号也能用 Arduino Core。先用成熟库验证想法，再决定是否深入外设配置。|只接 UNO R3 数据线。经典 UNO 使用 5 V 逻辑，不能把 D 脚直接连到本课 3.3 V 板。D0、D1 给串口；D13 对应板载灯。|从官网下载 Arduino IDE 2。开发板管理器安装 Arduino AVR Boards，选 Arduino Uno 和插拔后新增端口。打开示例 Blink，先验证编译，再上传本页草图。|串口监视器选 115200。灯亮灭一轮约一秒，串口出现 on。失败先查数据线、串口占用和板型。|亮暗各半秒，10 秒约几轮？|10|每次 loop 周期约一秒。delay 会阻塞主循环。|get uno au core
fade|同一盏灯，两套 PWM|4-3|对照 STM32 的 TIM3，Arduino 用一个函数完成常见调光，具体定时器和频率依赖板型。|只在 UNO R3 上接 D9 → 1 kΩ → LED 正极 → LED 负极 → GND。板上带波浪号的 D3、5、6、9、10、11 是常用 PWM 脚。|上传程序，分别测 64 和 192 两段高电平时间占比。示波器地夹接 UNO GND，探头测 D9，按约 5 V 逻辑调量程。|观察亮度及占比变化。把同样需求迁到 STM32，写出定时器频率、周期、比较值。analogWrite 数值不直接指定输出电压。|按 8 位命令范围，最大输入值是多少？|255|0 到 255 共 256 级。板型变化后要重查分辨率和可用脚。|analog dat
knob|旋钮调光，迁回 STM32|3-3|让模拟输入影响实际输出。把接口简化的原型还原成采样、换算和执行三个环节。|UNO R3 上，10 kΩ 电位器外端接 5 V 与 GND，滑动端到 A0。保留 D9 灯。整套实验与 STM32 分开。|上传，打开串口绘图器看 raw 与 out。转到两端和中间。A4/A5 可作 SDA/SCL，SPI 常用 D11～13；用通信时注意脚位复用。|迁移到 F103 时完全断开 UNO。电位器改用 3.3 V、PA5，灯接 PB0，按 ADC 满量程重新缩放，不复制原始数值。|UNO 原始读数 512，整除 4 得几？|128|10 位采样映到 8 位输出。旋钮直接控灯属于开环，加入亮度传感器反馈才能自动纠偏。|uno dat analog`.split('\n').map(s=>s.split('|')));
const smSections=[[0,3,'任务与读图'],[3,6,'图形化配置'],[6,11,'数字信号与运动'],[11,20,'采样、通信与保护'],[20,24,'嘉立创 PCB 作业'],[24,27,'Arduino 对照']];
const smCircuit=`<svg viewBox="0 0 360 216" class="smSvg" role="img" aria-label="PB0 串联电阻和 LED，PB1 连接上拉电阻和按键"><g fill="none" stroke="#08796d" stroke-width="2.5"><path d="M18 46H98M153 46H218M244 46H330V61M320 61H340M324 66H336M328 71H332"/><rect x="98" y="38" width="55" height="16"/><path d="M218 34L243 46 218 58ZM243 33V59M226 29l10 -10m-7 1 7 -1 -1 7m4 4 10 -10 -7 1m7 -1 -1 7"/><path d="M18 134H99M154 134H259V152M259 182V191M248 191H270M252 196H266M255 201H263M259 152L235 176M259 134H338"/><rect x="99" y="126" width="55" height="16"/><circle cx="259" cy="134" r="3" fill="#08796d"/><circle cx="259" cy="182" r="3"/></g><g fill="#123843" font-size="13"><text x="12" y="26">J1.1 PB0</text><text x="95" y="26">R1 · 1k</text><text x="154" y="69">LED_A</text><text x="212" y="79">A　 K</text><text x="257" y="29">D1</text><text x="285" y="92">J1.4 GND</text><text x="12" y="114">J1.2 3V3</text><text x="95" y="114">R2 · 10k</text><text x="181" y="122">KEY_N</text><text x="278" y="122">J1.3 PB1</text><text x="180" y="174">SW1</text><text x="278" y="199">GND</text></g></svg>`;
const pads=[['J1.1',35,65,0],['J1.2',35,100,1],['J1.3',35,135,2],['J1.4',35,170,3],['R1.1',111,49,0],['R1.2',190,49,4],['D1.A',252,49,4],['D1.K',314,49,3],['R2.1',111,109,1],['R2.2',190,109,2],['SW1.1',212,177,2],['SW1.2',276,177,3]];
const netNames=['PWM','3V3','KEY_N','GND','LED_A'];
function remaining(edges){
 let groups=pads.map((_,i)=>i);
 for(const [a,b] of edges){const from=groups[a],to=groups[b];groups=groups.map(x=>x===from?to:x)}
 return new Set(groups).size-netNames.length
}
function smData(){return state.mcuLab??={}}
function smSaveFile(name,source){
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([source],{type:'text/plain;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)
}
function smCsv(){
 let csv=['位号,规格,网络与焊盘','J1,1x4 2.54mm,1 PWM / 2 3V3 / 3 KEY_N / 4 GND','R1,1k 轴向 7.62mm,1 PWM / 2 LED_A','D1,红灯 核对脚距,A LED_A / K GND','R2,10k 轴向 7.62mm,1 3V3 / 2 KEY_N','SW1,常开两脚 实测孔距,1 KEY_N / 2 GND'];
 smSaveFile('joint-io.csv','\ufeff'+csv.join('\r\n'))
}
let smFirst=-1;
function smPad(i){
 let edges=smData().edges??=[],msg='';
 if(i===-1){edges.pop();smFirst=-1}
 else if(smFirst<0){smFirst=i;msg='起点 '+pads[i][0]+'，请选择另一端。'}
 else{
  if(pads[i][3]!==pads[smFirst][3])msg='跨网误连！'+pads[smFirst][0]+' 与 '+pads[i][0]+' 属于不同网络。请对照图纸，误线未保留。';
  else if(remaining([...edges,[smFirst,i]])===remaining(edges))msg='两点已相通，试试另一组。';
  else edges.push([smFirst,i]);
  smFirst=-1;
 }
 save();$('#pcbLab').innerHTML=smBoard(msg)
}
function smBoard(msg=''){
 let edges=smData().edges||[],n=remaining(edges);
 return `<h3>配线练习 · 先读图，再点焊盘</h3><p>点选两个同网焊盘建立连接。同一元件的两脚不一定同网。图中只画连接关系，不代表真实尺寸、走线或间距。</p>
 <svg class="smSvg" viewBox="0 0 350 226" aria-label="交互练习板，选择两个焊盘"><rect width="350" height="226" rx="14" fill="#103e40"/><path d="M35 65V170 M111 49H190 M252 49H314 M111 109H190 M212 177H276" stroke="#255556" stroke-width="25"/>${edges.map(([a,b])=>'<path d="M'+pads[a][1]+' '+pads[a][2]+'L'+pads[b][1]+' '+pads[b][2]+'" fill="none" stroke="#79e3c5" stroke-width="4"/>').join('')}
 ${pads.map(([name,x,y],i)=>`<g role="button" aria-label="${name}" tabindex="0" onclick="smPad(${i})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();smPad(${i})}"><circle cx="${x}" cy="${y}" r="17" fill="transparent"/><circle cx="${x}" cy="${y}" r="9" stroke="${smFirst===i?'white':'#f2bd64'}" stroke-width="6" fill="#12373b"/><text x="${i<4?52:x}" y="${i<4?y+5:y-18}" text-anchor="${i<4?'start':'middle'}" font-size="13" fill="white">${name}</text></g>`).join('')}</svg>
 <p role="status">${msg} ${n?'还差 '+n+' 组有效连接。':'五张网都连通了。下一步在 EDA 里验证布局和规则。'}</p>
 <div class="actions"><button class="btn" onclick="smPad(-1)">撤销一步</button><button class="btn" onclick="smCsv()">下载 BOM 与端点 CSV</button></div>
 <details><summary>查看端点表</summary>${netNames.map((name,i)=>'<p><b>'+name+'</b>　'+pads.filter(x=>x[3]===i).map(x=>x[0]).join(' · ')+'</p>').join('')}</details>`
}

smRows.splice(19,0,['joint','联调作业 · 旋钮、按键和灯','14-4','把采样、按键与 PWM 放进同一工程，最后用示波器证明按键能覆盖旋钮命令。','PB0 接灯键板 J1.1，3V3 接 J1.2，PB1 接 J1.3，GND 接 J1.4。10 kΩ 电位器两端接 3V3 与 GND，滑动端接 PA5。先完成下一组图纸练习或用面包板等效搭建。','合并 TIM3 CH3、ADC1 IN5 的设置，PWM 初始 Pulse 设 0，PB1 配输入无上下拉，使用板外 10 kΩ 上拉。先查看每个引脚，再生成代码。','旋钮近中点时约 50%，按下按键时输出应低。断开模拟输入后读数不可预测，不能直接接电机。本例只验证关灯逻辑，真实急停须另设保护。','12 位码值 4095，按程序整数缩放到 0～999，最大比较值多少？','999','用整数乘除覆盖 0 到 999，按键覆盖后为零。','ref pwm adc']);
smCode.joint=`// main.c · USER CODE BEGIN 2
if (HAL_ADCEx_Calibration_Start(&hadc1)!=HAL_OK) Error_Handler();
if (HAL_TIM_PWM_Start(&htim3,TIM_CHANNEL_3)!=HAL_OK) Error_Handler();
for (;;) {
    uint32_t duty=0;
    if (HAL_ADC_Start(&hadc1)==HAL_OK && HAL_ADC_PollForConversion(&hadc1,5)==HAL_OK) {
        uint32_t raw=HAL_ADC_GetValue(&hadc1);
        if (HAL_GPIO_ReadPin(GPIOB,GPIO_PIN_1)==GPIO_PIN_SET)
            duty=raw*999U/4095U;
    }
    HAL_ADC_Stop(&hadc1);
    __HAL_TIM_SET_COMPARE(&htim3,TIM_CHANNEL_3,duty);
    HAL_Delay(10);
}`;
let smId='',smPin=17,smMission=0,smPicks=['swd'];
function smPackage(){
 let {used,bad}=muxConflicts(smPicks);
 let buttons=pinRows.map(([name],i)=>{
 let s=Math.floor(i/12),p=i%12,row=[p+2,14,13-p,1][s],col=[1,p+2,14,13-p][s];
 return '<button aria-label="'+(i+1)+' '+name+'" title="'+name+'" class="'+(used[name]?.length>1?'pinBad':used[name]?'pinUsed':'')+(i===smPin?' pinOn':'')+'" style="grid-area:'+row+'/'+col+'" onclick="smPick('+i+')">'+(i+1)+'</button>'
 }).join('');
 let [name,roles,desc]=pinRows[smPin];
 return `<div class="smChip"><div class="smMiddle"><span>● 1　　俯视图</span><strong>STM32<br>F103C8T6</strong><span>LQFP48</span><b>${smPin+1}　${name}</b></div>${buttons}</div>
 <label>按端口找引脚 <select onchange="smPick(+this.value)" aria-label="按端口找引脚">${pinRows.map(([pn],i)=>'<option value="'+i+'" '+(smPin===i?'selected':'')+'>'+(i+1)+' · '+pn+'</option>').join('')}</select></label>
 <div class="kitAccept" aria-live="polite"><b>${name} · 封装第 ${smPin+1} 脚</b><p>${roles.replaceAll(' ',' · ')}</p><p>${desc}</p><small>本次已配　${used[name]?.map(k=>muxGroups[k][0]).join('、')||'未分配'}</small></div>
 <p>点脚号看功能。蓝绿表示占用，红色表示冲突。这里只列常用功能，重映射与电气条件还要查手册。</p>
 ${bad.length?'<p class="smWarn">'+bad.join('。')+'</p>':''}`
}
function smPick(i){smPin=i;$('#smPackage').innerHTML=smPackage()}
function smMux(){
 let bad=muxConflicts(smPicks).bad;
 let correct=!bad.length&&[...smPicks].sort().join(' ')===missions[smMission][1].split(' ').sort().join(' ');
 return `<h3>在图上给外设分配引脚</h3><div class="smBtns">${missions.map((m,i)=>'<button aria-pressed="'+(smMission===i)+'" onclick="smChoose('+i+')">任务 '+(i+1)+'</button>').join('')}</div><p>${missions[smMission][0]}</p><div class="smBtns">${Object.entries(muxGroups).map(([key,[name,pins]])=>`<button aria-pressed="${smPicks.includes(key)}" onclick="smToggle('${key}')">${name}<small>${pins}</small></button>`).join('')}</div>
 <p role="status" class="${bad.length?'smWarn':'kitAccept'}">${bad.length?bad.join('。'):correct?'引脚匹配。请到 CubeMX 再画一次，导出引脚分配截图。':smPicks.includes('swd')?'当前无冲突，继续对照任务，移除多余的外设。':'先恢复调试接口 SWD。'}</p>
 <details><summary>查看一种可行分配</summary>${missions[smMission][1].split(' ').map(k=>muxGroups[k].join(' → ')).join('<br>')}</details>`
}
function smChoose(i){smMission=i;smPicks=['swd'];smPick(17);$('#smMux').innerHTML=smMux()}
function smToggle(k){
 smPicks=smPicks.includes(k)?smPicks.filter(x=>x!==k):[...smPicks,k];
 smPick(pinRows.findIndex(r=>r[0]===muxGroups[k][1].split(' ')[0]));$('#smMux').innerHTML=smMux()
}
function smClock(){
 let vals=['sDiv','sPsc','sArr','sCcr'].map(k=>$('#'+k).value);
 let [div,psc,arr,ccr]=vals.map(Number),out=$('#sClockOut');
 if(vals.some(x=>x==='')||![1,2,4,8,16].includes(div)||[psc,arr,ccr].some(v=>!Number.isInteger(v)||v<0||v>65535)||arr<1||ccr>arr+1){out.textContent='请输入有效整数。ARR 至少为 1，CCR 不超过 ARR + 1，计数值均不超过 65535。';return}
 let x=timerValues(div,psc,arr,ccr);
 out.innerHTML=`<div class="smFlow"><span>HSI<br>8 MHz</span><span>HCLK<br>8 MHz</span><span>PCLK1<br>${x.pclk/1e6} MHz</span><span>TIM3<br>${x.tim/1e6} MHz</span></div>
 <svg viewBox="0 0 320 80" class="smSvg" role="img" aria-label="两个周期的理想 PWM"><rect width="320" height="80" rx="8" fill="#10383e"/><path d="M10 62V18h${1.5*x.duty}V62H160V18h${1.5*x.duty}V62H310" stroke="#7ff1ca" stroke-width="3" fill="none"/></svg>
 <p><b>${+x.rate.toPrecision(5)} Hz · ${+x.duty.toFixed(2)}% · 高电平 ${+x.us.toFixed(3)} µs</b></p><p>计数频率 = TIM3 时钟 ÷ ${psc+1}。每过 ${arr+1} 个计数重复，前 ${ccr} 个计数输出高。图固定显示两周期，改变频率时请读微秒值。</p>`
}
const smClockPanel=`<section class="kitPiece"><h3>跟着时钟树画出 PWM</h3><p>HSI 直通，AHB 除 1。试试把 APB1 从除 1 换成除 2，再换成除 4。</p><div class="smFields"><label>APB1 分频<select id="sDiv" onchange="smClock()"><option>1</option><option>2</option><option>4</option><option>8</option><option>16</option></select></label><label>预分频 PSC<input id="sPsc" type="number" min="0" value="7" oninput="smClock()"></label><label>周期 ARR<input id="sArr" type="number" min="1" value="999" oninput="smClock()"></label><label>比较 CCR3<input id="sCcr" type="number" min="0" value="250" oninput="smClock()"></label></div><div aria-live="polite" id="sClockOut"></div></section>`;
const smRecipe=`<section class="kitPiece"><h2>第一次画 .ioc 配置图</h2>
<p>以下按 STM32CubeMX 经典界面和 STM32CubeIDE 2.x 操作。图框、焊盘和铜线在嘉立创 EDA 完成。本站可练配脚，不会替你改动电脑工程。</p>
<ol><li><b>创建工程。</b>打开独立 CubeMX → New Project → MCU Selector，搜索 STM32F103C8T6，核对 LQFP48 后 Start Project。若列表用 Tx 通配末尾温度等级，仍要核对 C8、封装与订货号。首次按提示安装 STM32CubeF1 固件包。</li>
<li><b>先保住调试。</b>Pinout & Configuration → System Core → SYS → Debug → Serial Wire。确认 PA13、PA14 已分配。暂不启用外部高速晶振。截图保存空工程。</li>
<li><b>先画一只灯。</b>点芯片图 PB0 → GPIO_Output，右键添加 User Label 为 LAMP。System Core → GPIO 里设输出初始低、推挽、低速。右侧引脚变色后再查封装第 18 脚。</li>
<li><b>换成定时器。</b>先把点灯工程另存为 PWM 练习。取消 PB0 原来的 GPIO 分配，Timers → TIM3 → Internal Clock → PWM Generation CH3。Parameter Settings 填 7、999、250，观察 PB0 改为 TIM3_CH3。不要同时保留两个输出用途。</li>
<li><b>检查时钟。</b>Clock Configuration 让 HSI 8 MHz 直接送 SYSCLK，AHB、APB1、APB2 全部除 1。记录 TIM3 时钟，消除红色错误。若练其他外设，回到灯工程副本单独配。</li>
<li><b>生成并导入。</b>Project Manager 选英文目录、工程名和 Toolchain / IDE → STM32CubeIDE。保持默认在 main.c 生成外设初始化，保留 User Code。保存 .ioc，Generate Code。IDE 中 File → Import → General → Existing Projects into Workspace，选生成目录，勾选含 .project 的工程，Finish。</li>
<li><b>编译调试。</b>先 Project → Build Project。打开 Core/Src/main.c，找到 MX_GPIO_Init 或 MX_TIM3_Init，按示例顶部标注粘贴。重新构建。接 ST-LINK 后 Debug As → STM32 C/C++ Application。断点停在初始化后，查 Variables、Expressions 或 SFR 寄存器，再 Resume。若生成后改动不见了，检查是否写在 USER CODE 之外。</li></ol>
<p>验收留存四份证据　引脚图、时钟树、无错误构建结果、测点波形或调试变量。只有电脑时先完成前三份。</p></section>`;
const smDebug=`<details open><summary>SWD 接线与下载失败排查</summary><p>断电后按探针手册辨认接口方向。SWDIO 接 PA13，SWCLK 接 PA14，GND 共地。带 VTref 输入的探针接目标 3V3 作电平参考，按需要接 NRST。不要把探针的供电输出当 VTref，也不要多路供电。BOOT0 保持低。</p><p>先量目标板 3.3 V，再确认 USB 数据线和驱动、调试器型号与 SWD 模式。尝试降低 SWD 频率。程序占用调试脚时，接好 NRST 后可用复位下连接。只在自己的空白练习板上烧录，不执行整片擦除。</p></details>`;

function smBanner(){
 return '<section class="kitEntry smEntry"><div><div class="eyebrow">STM32 实操　/　立创地阔星</div><h2>给芯片配脚，给小板布线</h2><p>从 LQFP48 图纸找到 PB0，配好定时器，再画一块能按键关灯的板。</p></div><div class="actions"><a class="btn primary" href="#stm32">STM32 路线</a><a class="btn" href="#stm32/pins">练习配脚</a><a class="btn" href="#stm32/uno">Arduino</a></div></section>'
}
function smRelated(id){
 let rows=smRows.filter(r=>r[2]===id);
 return rows.length?'<div class="kitLinks"><b>控制板实操</b>'+rows.map(r=>'<a href="#stm32/'+r[0]+'">'+r[1]+'</a>').join('')+'</div>':''
}
function smStatus(){
 let data=smData(),wrong=smRows.filter(r=>data[r[0]]?.correct===false);
 return '<div class="kitLinks"><a href="#stm32">控制板预测 · '+smRows.filter(r=>data[r[0]]?.correct).length+' / '+smRows.length+'</a>'+wrong.map(r=>'<a href="#stm32/'+r[0]+'">复练 · '+r[1]+'</a>').join('')+'</div>'
}
function smIndex(){
 let data=smData();
 return `<section class="kit"><div class="kitTop"><a href="#road">← 学习路线</a><a href="#electronics">嘉立创与 ESP32-S3 实验</a></div>
 <section class="kitStart"><div><div class="eyebrow">立创地阔星　/　STM32F103C8T6</div><h1>从引脚到控制板</h1><p>先在电脑上看图、配脚、画时钟树。再把 PB0 变成调光输出，用另一个引脚测回来，最后设计一块灯键扩展板。</p><div class="actions"><a class="btn primary" href="#stm32/uses">第一课 · 用在哪里</a><a class="btn" href="#stm32/cube">CubeIDE 上手</a></div></div>${smCircuit}</section>
 <div class="kitLinks"><a href="#start">从零学 C 与电路</a><a href="#start/pin">从圆点认芯片引脚</a><a href="#start/final">先做灯键项目</a></div><p>原理视频可配合江协科技，板级连接以立创地阔星为例。示例采用 STM32CubeF1 HAL。标准库视频里的函数名不能直接粘进 HAL 工程。</p>
 <div class="kitLinks"><a href="#stm32/pins">48 脚配图</a><a href="#stm32/clock">时钟树</a><a href="#stm32/route">PCB 连线</a><a href="#stm32/uno">Arduino 对照</a><a href="#notes">技术笔记</a></div>
 ${smStatus()}<div class="kitGrid">${smSections.map(([a,b,title],i)=>'<section><h3>0'+(i+1)+'　'+title+'</h3>'+smRows.slice(a,b).map((r,k)=>'<a href="#stm32/'+r[0]+'"><small>'+two(a+k+1)+'</small><span>'+r[1]+'</span><em>'+(data[r[0]]?.correct?'✓':data[r[0]]?.correct===false?'↻':'→')+'</em></a>').join('')+'</section>').join('')}</div></section>`
}
function smGrade(){
 let r=smRows.find(x=>x[0]===smId),v=$('#smNum').value.trim();
 if(!v||!Number.isFinite(Number(v)))return;
 let p=smData()[smId]??={};p.answer=Number(v);p.correct=p.answer===Number(r[8]);p.tries=(p.tries||0)+1;save();
 $('#smResult').textContent=(p.correct?'正确。':'再练一次。参考值 '+r[8]+'。')+r[9]
}
function smRecord(){
 let r=smRows.find(x=>x[0]===smId),v=$('#smEvidence').value.trim(),p=smData()[smId]??={};
 if(!v){$('#smSaved').textContent='先填一个具体结果。';return}
 let label=$('#smMode').value;p.record=label;
 if(Number.isInteger(state.draft?.edit))state.draft.edit++;
 let body=[r[7],'我的预测　'+(p.answer??'尚未填写'),'证据　'+v,'验收　'+r[6]].join('\n');
 state.notes.unshift({title:r[1]+' · '+label,date:new Date().toLocaleDateString(),body});
 save();$('#smSaved').textContent='已存入技术笔记，可导出 Markdown。';$('#smEvidence').value=''
}
function smDownload(){
 let ext=['uno','fade','knob'].includes(smId)?'.ino':'.c';
 smSaveFile(smId+ext,smCode[smId]+'\n')
}
function smCases(i){
 let [label,title,job,tools,fail,url]=smProjects[i];
 return '<div class="smBtns">'+smProjects.map((x,k)=>'<button aria-pressed="'+(k===i)+'" onclick="document.getElementById(\'smCase\').innerHTML=smCases('+k+')">'+x[0]+'</button>').join('')+'</div><div class="kitAccept"><h3>'+label+' · '+title+'</h3><p>'+job+'</p><p><b>用到的外设　</b>'+tools+'</p><p><b>怎样试错　</b>'+fail+'</p><a href="#stm32/'+url+'">进入对应实验 →</a></div>'
}
function stm32(id){
 const i=smRows.findIndex(x=>x[0]===id);
 if(i<0){app.innerHTML=smIndex();return}
 smId=id;smFirst=-1;
 const r=smRows[i],prev=smRows[i-1],next=smRows[i+1],p=smData()[id]||{},arduino=i>=24;
 let widget='';
 if(id==='uses')widget='<div class="kitPiece" id="smCase">'+smCases(0)+'</div>';
 if(['pins','read','cube'].includes(id))widget='<div class="kitDesk"><section id="smPackage">'+smPackage()+'</section><section id="smMux">'+smMux()+'</section></div>';
 if(['cube','pwm','clock'].includes(id))widget+=smClockPanel;
 if(id==='cube')widget=smRecipe+widget;
 if(id==='blink')widget+='<div class="kitLinks"><a href="#guide/output">实验 · 写 1 后为什么还读到低电平？</a></div>';
 if(id==='capture'||id==='pwm')widget+='<div class="kitLinks"><a href="#guide/loopback">实验 · 同时测回 PWM 周期和脉宽</a></div>';
 if(['route','layout','review','schematic','joint'].includes(id))widget='<div class="kitDesk"><section><h3>原理图 · 灯键扩展板</h3>'+smCircuit+'<p>PB0 输出高电平，电流从 R1 流向 D1。按钮闭合时 PB1 接地，外部上拉 R2 限制电流。D1 的 A、K 要与实际封装编号对应。</p><details><summary>先自己回答三个问题</summary><p>拔掉 R2 后，PB1 在松开时还能保证高电平吗？把 D1 反装后 PB0 还有波形吗？J1 上下翻转后哪条电源网最危险？</p><p>若无其他上拉，输入可能悬空。反装时一般仍有输出波形，灯却不亮。反插导致引脚错接，先断电核对四根线。</p></details></section><section id="pcbLab">'+smBoard()+'</section></div>';
 app.innerHTML=`<section class="kit"><div class="kitTop"><a href="#stm32">← STM32 与 Arduino 目录</a><span>${smSections.find(g=>i>=g[0]&&i<g[1])[2]}　${two(i+1)} / ${smRows.length}</span></div><h1>${r[1]}</h1><p>${r[3]}</p>${swSheet('stm32',id)}${['blink','cube','pins'].includes(id)?swNav('inside'):''}
 <div class="kitLinks">${r[10].split(' ').map(k=>'<a target="_blank" rel="noopener noreferrer" href="'+mcuSources[k]+'">'+(mcuLabels[k]||'STM32'+k.toUpperCase())+' ↗</a>').join('')}</div>
 ${i>=6&&i<24?'<div class="smSafe">先断电改线，使用同一参考地。STM32 实验仅接 3.3 V 逻辑，外设分开搭建。不要把电机、电池或 5 V 信号直接接到 IO。</div>':''}
 <section class="kitPiece"><h3>01　${i>=20&&i<24?'图纸与约束':'准备与接线'}</h3><p>${r[4]}</p><h3>02　${arduino?'在 Arduino IDE 中操作':i>=20?'在嘉立创 EDA 中操作':'动手配置'}</h3><p>${r[5]}</p>
 ${id==='blink'?smDebug:''}<div class="kitAccept"><b>03　验收与故障对照</b><p>${r[6]}</p></div></section>
 ${widget}
 ${smCode[id]?`<section class="kitPiece"><h2>${arduino?'Arduino 草图':'CubeIDE · HAL 代码片段'}</h2><p>${arduino?'保存为同名目录中的 .ino 文件。先验证，再上传。':'先按本课参数生成工程。将下方代码插入 Core/Src/main.c 注释指定的 USER CODE 区，保留自动生成的初始化和边界注释。只选一个实验，不能直接当独立 .c 文件加入构建。'} 未经实体板验证。</p><pre><code>${safe(smCode[id])}</code></pre><div class="actions"><button class="btn" onclick="smDownload()">下载 ${id}.${arduino?'ino':'c'}</button><a href="${arduino?'#stm32/uno':'#stm32/cube'}">回看环境配置</a></div></section>`:''}
 <section class="kitPiece"><div class="eyebrow">独立预测　/　${p.correct?'已答对':p.correct===false?'待复练':'待作答'}</div><h2>${r[7]}</h2>
 <form class="actions" onsubmit="event.preventDefault();smGrade()"><input id="smNum" required type="number" step="any" aria-label="数值答案"><button class="btn primary">检查答案</button></form><p id="smResult" role="status"></p>
 <details><summary>记下你的配置、测点和证据</summary><select aria-label="证据来源" id="smMode"><option>预习记录</option><option>图纸检查</option><option>软件验证</option><option>硬件实测</option></select><textarea id="smEvidence" aria-label="实验证据" rows="4" placeholder="引脚与方向、配置值、读数和单位、故障对照结果"></textarea><div class="actions"><button class="btn" onclick="smRecord()">保存证据</button><a href="#notes">技术笔记</a></div><p id="smSaved" role="status"></p></details></section>
 <div class="kitLinks">${jump(r[2],'回看原理 · '+getLesson(r[2]).row[0])}<a href="#stm32/pins">查引脚</a><a href="#stm32/cube">画配置图</a><a href="#electronics/setup">安装嘉立创 EDA</a></div><div class="kitTop">${prev?'<a href="#stm32/'+prev[0]+'">← 上一课</a>':'<a href="#stm32">目录</a>'}${next?'<a class="btn primary" href="#stm32/'+next[0]+'">下一步 · '+next[1]+'</a>':'<a class="btn primary" href="#stm32">复习与进度</a>'}</div></section>`;
 if(['cube','pwm','clock'].includes(id))smClock()
}
