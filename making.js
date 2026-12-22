// Stable IDs keep these lessons independent of the original question banks.
const mkRefs={
 "bd": ["STM32 快速开始","https://docs.baud-dance.com/docs/stm32/getting-started"],
 "bd3": ["安装 CubeIDE","https://docs.baud-dance.com/docs/stm32/getting-started/getting-started_InstalCube"],
 "bd4": ["如何使用开发环境","https://docs.baud-dance.com/docs/stm32/getting-started/getting-started_software"],
 "bd5": ["下载工程到硬件","https://docs.baud-dance.com/docs/stm32/getting-started/getting-started_hardware"],
 "bd6": ["开始探索","https://docs.baud-dance.com/docs/stm32/getting-started/getting-started_finish"],
 "bd9": ["常见问题解决","https://docs.baud-dance.com/docs/stm32/FAQ/"],
 "bd10": ["例程文档","https://docs.baud-dance.com/docs/stm32/example/"],
 "bd13": ["安装 STM32CubeMX","https://docs.baud-dance.com/docs/stm32/CubeMX/install"],
 "bd14": ["《FreeRTOS极速通关》课程资料","https://docs.baud-dance.com/docs/stm32/freertos/course"],
 "bd15": ["HAL库函数速查手册","https://docs.baud-dance.com/docs/stm32/HAL/"],
 "bd16": ["启动模式 Boot0与Boot1","https://docs.baud-dance.com/docs/stm32/knowledge/BootMode"],
 "ex7": ["〖GPIO〗点灯大师","https://docs.baud-dance.com/docs/stm32/example/GPIO_ledMaster"],
 "ex8": ["〖GPIO〗按键控制","https://docs.baud-dance.com/docs/stm32/example/GPIO_key"],
 "ex10": ["〖GPIO〗外部中断","https://docs.baud-dance.com/docs/stm32/example/GPIO_EXTI"],
 "ex13": ["〖I²C总线〗OLED屏幕","https://docs.baud-dance.com/docs/stm32/example/I2C_OLED"],
 "ex15": ["〖SPI〗软件SPI库","https://docs.baud-dance.com/docs/stm32/example/SPI_Soft"],
 "ex16": ["〖ADC转换〗读取电位器电压","https://docs.baud-dance.com/docs/stm32/example/ADC_Potentiometer"],
 "ex21": ["〖PWM〗彩色呼吸灯","https://docs.baud-dance.com/docs/stm32/example/PWM_RGB"],
 "ex22": ["〖PWM〗舵机控制","https://docs.baud-dance.com/docs/stm32/example/PWM_Servo"],
 "ex26": ["〖PWM〗直流电机","https://docs.baud-dance.com/docs/stm32/example/PWM_DRV8833"],
 "ex27": ["〖UART 串口〗命令点灯","https://docs.baud-dance.com/docs/stm32/example/UART_RGB"],
 "ex28": ["〖UART 串口〗命令点灯（中断）","https://docs.baud-dance.com/docs/stm32/example/UART_RGB_IT"],
 "ex29": ["〖UART 串口〗任意数据的收发","https://docs.baud-dance.com/docs/stm32/example/UART_ECHO"],
 "ex30": ["〖UART 串口〗循环缓冲区+命令解析","https://docs.baud-dance.com/docs/stm32/example/UART_COMMAND"],
 "src2": ["Z-billi · roboArm","https://github.com/Z-billi/roboArm"],
 "src3": ["以特征为基础的模型 - 2023 - SOLIDWORKS Design 帮助","https://help.solidworks.com/2023/chinese-simplified/SolidWorks/acadhelp/c_Feature_based_Models.htm"],
 "src4": ["配合 - 2025 - SOLIDWORKS Design 帮助","https://help.solidworks.com/2025/chinese-simplified/SolidWorks/sldworks/c_Mates_Overview_Assemblies.htm?id=7.6"],
 "src5": ["导出3D文件","https://prodocs.lceda.cn/cn/pcb/export-3d-file/index.html"],
 "src6": ["检查DRC","https://prodocs.lceda.cn/cn/pcb/design-check-drc/"],
 "src7": ["在 SolidWorks 中打开 STEP","https://help.solidworks.com/2025/Chinese-simplified/SolidWorks/sldworks/t_reading_step_iges_acis_sw.htm"],
 "src8": ["ST · CubeIDE 2.0 工具变化","https://community.st.com/stm32cubeide-mcus-28/stm32cubeide-2-0-0-released-159542"],
 "n1": ["BCN3D · Moveo","https://github.com/BCN3D/BCN3D-Moveo"],
 "n3": ["干涉检查 PropertyManager - 2024 - SOLIDWORKS D","https://help.solidworks.com/2024/chinese-simplified/SolidWorks/sldworks/HIDD_DVE_INTERFERENCE.htm"],
 "n4": ["完全定义草图 PropertyManager - 2026 - SOLIDWORKS","https://help.solidworks.com/2026/chinese-simplified/SolidWorks/sldworks/HIDD_FULLY_DEFINE_SKETCH.htm"],
 "n5": ["生成拉伸特征 - 2023 - SOLIDWORKS Design 帮助","https://help.solidworks.com/2023/Chinese-simplified/SolidWorks/sldworks/t_creating_an_extrude_feature.htm"],
 "n6": ["钻孔表","https://prodocs.lceda.cn/cn/pcb/place-drill-table/"],
 "n7": ["创建符号","https://prodocs.lceda.cn/cn/symbol/file-new-symbol/"],
 "n8": ["铺铜区域","https://prodocs.lceda.cn/cn/pcb/place-copper-region/"],
 "n9": ["将尺寸插入工程图中 - 2025 - SOLIDWORKS Design 帮助","https://help.solidworks.com/2025/chinese-simplified/SolidWorks/sldworks/c_Inserting_Dimensions_into_Drawings.htm"]
};
const mkTracks={circuit:'嘉立创 EDA',mechanics:'SolidWorks',mcu:'波特律动 · STM32'};
const mkLessons=[];
function mkAdd(area,id,title,goal,base,refs,steps,fail,proof,quiz,code=''){
 mkLessons.push({area,id,title,goal,base,refs,steps,fail,proof,quiz,code})
}
mkAdd('circuit','nets','沿电流读图，画出五张网','把“按一下按钮”拆成电压变化、引脚读数和软件动作。先在纸上画图，再打开嘉立创 EDA 专业版。','electronics/setup','P8 P11 P13 P15 n7',[
 '按原理图视角画两个回路。PB0 输出高电平时，电流从 J1.1 经 R1、D1 回到 GND。PB1 是输入，松手时 R2 把 KEY_N 拉到 3.3 V，按下时 SW1 把它接地。两条支路由程序关联。',
 '新建工程，添加原理图页 LED_KEY。放置 1×4 直插排针、1 kΩ 与 10 kΩ 电阻、红色 LED 和常开双脚按键。双击器件逐个填位号，电阻值和封装分开填。',
 '从引脚端点拉线，在短线上放网标。按下图逐行高亮网络，核对每个端点。LED 的 A 是阳极，K 是阴极。原理图中的脚号还要在封装里逐脚对应。',
 '把 J1.3 与开关分开放置，用相同网标连接。用网络高亮确认能跨过空白同时选中两端，再运行原理图检查。'
],'只改 J1.3 一端为 KEY_M。即使两个标签看上去很像，高亮范围也会变小。恢复后确认 R2、按键与 J1.3 同时亮起。','保存一张高亮截图，标出松开和按下时 PB1 的预期电压，并解释为什么不能去掉限流电阻。',['按住按键，忽略开关电阻，R2 电流约多少？',['3.3 mA','0.33 mA','0 mA'],1,'3.3 V ÷ 10 000 Ω = 0.00033 A。输入引脚主要读电压，电流经 R2 和开关返回地。'])
mkAdd('circuit','header','从手册画 J1 符号与封装','符号决定接到哪里，封装决定能否插进去。用同一编号连接这两张图。','stm32/read','P6 P16 P17 n7',[
 '先拿到具体排针的机械图。标出俯视或底视、相邻中心距、针脚截面及推荐板孔。无实物时只画尺寸草图，孔径留待确认。',
 '文件中新建符号，画外框，依次放四个无源引脚。把可接线端朝外，编号 1、2、3、4。名称可以显示信号名，编号用于匹配焊盘。另存为 J1_4P。',
 '新建封装，切换到 mm。把 1 号通孔焊盘中心设为局部原点，沿同一轴每隔 2.54 mm 放下一个。依次编号，用方焊盘或清晰丝印标 1。孔径按推荐成品孔和工艺确定，检查环宽和焊盘间距。',
 '保存并绑定到器件，在封装管理器里对照编号。用顶视图量 1 到 4，再打印原大纸样，把实物从元件面试插。'
],'把 4 脚复制成第二个 3 脚。外观不变，网表映射却不再一一对应。在副本修正编号并同步 PCB。','交一张带视角箭头的尺寸草图，列出四个坐标和对应网络。方针若为 0.64 mm，截面对角线约 0.91 mm，还要留装配余量。',['四脚首尾为 10.16 mm，哪里错了？',['把四个脚当成四个间隔','漏算了板厚','忘记加铜厚'],0,'四个中心之间有三个间隔，3 × 2.54 = 7.62 mm。'])
mkAdd('circuit','outline','先放安装孔，再摆接口','给原有 40 × 25 mm 练习板做一个 B 版副本，增加两个机械孔，给后续底板装配留基准。','stm32/layout','P21 M11 M12 n6',[
 '保存副本。更新原理图到 PCB，逐个核实新增、删除及变更项。顶视图以板框左下角为 (0,0)，向右为 X 正，向上为 Y 正。用板框层闭合 40 × 25 mm 外轮廓。',
 '放置两枚非金属化机械孔，课堂假设直径 3.2 mm，中心 (4,4)、(36,4)。量到中心，别量到圆边。画出螺钉头、垫圈和工具的避让区域，按所选紧固件另查尺寸。',
 '左侧靠上放 J1，插头要能从上方拔出。D1 靠上，SW1 靠右且远离螺钉，R1 跟随灯，R2 靠近按键。检查两面实体及插拔空间。',
 '核查钻孔表。J1 的四个焊孔要导电，两个安装孔按本练习用非金属化孔。导出前用测量工具核对两孔中心距。'
],'把右孔改成距右边 5 mm。此时中心距变为 31 mm，电气连接仍能全部通过。先预测底板第二孔会偏多少，再试下图。','给出板框、孔心、孔径和接口朝向，并写清哪些尺寸仍须查实物。双孔为装配练习，按键受力和板弯曲另需验证。',['底板比 PCB 四边各伸出 5 mm，左孔相对底板左下角在哪里？',['(4,4)','(14,14)','(9,9)'],2,'坐标原点换到了底板左下角，两个分量各加 5，孔距保持 32 mm。'])
mkAdd('circuit','copper','从飞线追到回流路径','先用飞线判断哪些点属于同一网络，再想象电流如何回到电源。','stm32/route','P22 P23 M14 M16 n8 src6',[
 '在 PCB 设计规则中核实线宽、间距、孔与板边距离。沿用本课双层低压信号练习值 0.25 mm 线宽、0.20 mm 线间距，实际制板另按电流、工艺和安全要求设定。',
 '点亮 PWM 网络，从 J1.1 布到 R1.1，再经 LED_A 连接 R1.2 与 D1.A。把 KEY_N 三端连通，3V3 连到 R2.1。走线遇到螺钉避让区先挪件。',
 '在底层放置铺铜区域，网络选 GND，重建铜区。沿 D1.K 和 SW1 的地端追到 J1.4，检查通孔是否连接，是否存在孤岛或被长线切断的窄颈。',
 '执行 DRC 和未布线检查，逐条定位，修正后重新铺铜重查。截取一条信号线和紧邻地返回路径，解释长绕行为何增加环路面积。'
],'在副本中暂时去掉 GND 铺铜并重新检查。观察哪些连接真的靠铜区完成。即使没有新增飞线，也要检查实际回流是否绕远。','记录未布线数量、规则检查结果和一条真实回流路径。不能只交“全绿”的截图。',['没有飞线能证明什么？',['所有间距合规','工具认定所需网络已连通','机械装配正确'],1,'连接、规则和装配是三种检查。错误的原理图也可能被完整布通。'])
mkAdd('circuit','handoff','从 Gerber 到 STEP，核对交接文件','制造检查关注每一层和每一个孔，装配检查还需要器件高度。','stm32/review','P24 M17 M19 src5 n6',[
 '丝印写上板名、B 版、J1.1、LED 极性和信号方向。检查字符避开露铜焊盘。将原理图、BOM、设计规则报告与版本号保存在同一目录。',
 '导出 Gerber 与钻孔文件，在独立查看器中只开板框和钻孔，量外形与孔距。再叠加顶铜、阻焊开窗和丝印，检查 D1 极性、J1 方焊盘与孔有无错位。',
 '给接口和按键绑定对应型号的 3D 模型，检查装配面、旋转角与偏移。导出 3D 文件选择 STEP，重新打开量外形、板厚和接口高度；缺模型时按机械图另建包络。',
 '将 STEP 交给下一节，附一张标有连接器最高点和插拔方向的图。只做本地检查，不下单。'
],'暂时移走 J1 模型再导出。对照 BOM 找出缺失的实体，区分“板上有焊盘”和“装配里有插头”。','提交一份交接清单，分别写出板框、钻孔、层图、器件高度和未知尺寸的依据。',['想验证上盖会不会顶住插头，优先交付什么？',['带插头包络并核过高度的 STEP','只有顶铜的 Gerber','仅有 BOM'],0,'层图和物料清单不包含完整的装配位置与高度，STEP 也要核实有没有漏件。'])
mkAdd('mechanics','model','拆读开源装配，找到设计基准','先学会从装配里找一个零件、一个定位面和一对孔，再独立重画底板。无需先学完整的二维制图软件。','stm32/layout','src2 n1 src3',[
 '打开下方 roboArm 仓库的说明和模型目录。SLDASM 记录零件如何装配，SLDPRT 记录零件几何。保留目录结构，只在副本研究。没有 SolidWorks 时先用下方尺寸图在纸上完成同一练习。',
 '从装配树隔离一块支架和它连接的零件。选最大平面作为候选安装面，沿螺钉轴看孔位。先猜哪个面限制上下、哪个孔限制左右，再展开配合核实。',
 '打开单个零件，在特征树找草图、拉伸和切除。用回退栏查看打孔前的形状，恢复后测孔中心距。如果只有导入实体，切到剖面视图，量外形和定位尺寸，再自己决定建模顺序。',
 '再看 Moveo 的 CAD files。选一个不同的安装接口，写出相同的定位关系与不同的受力方向。复用学习方法前，分别核对仓库许可和第三方零件声明。'
],'在副本单独打开总装文件，遇到缺失引用先核对目录和零件清单。将导入的 STEP 与原装配对照，逐项核实紧固件、运动副和电缆。','画一张爆炸草图，标出固定件、活动件、基准面和孔轴。把尺寸分成保持不变的接口尺寸与允许变化的外形尺寸。',['只有 STEP 实体，没有草图历史，怎么练习参数化？',['直接改扩展名','测量接口并重建特征','把全部面固定'],1,'交换文件可提供几何参照，驱动尺寸和约束关系需要自己重建。'])
mkAdd('mechanics','sketch','用约束画一块可改宽的底板','宽度从 50 改为 54 mm 时，让底板向两边等量伸出。先确定设计意图，再标尺寸。','make/model','n4 n5',[
 '用已有授权的 SolidWorks 新建零件，右下角选择 MMGS。选上视基准面，进入草图，正视该面。原点代表底板中心，向右、向上分别为图中的 X、Y。',
 '选择中心矩形，从原点开始拖动，使矩形中心与原点重合。用智能尺寸分别点选水平边、竖直边，键入 50、35。尺寸控制大小，重合与水平垂直关系控制位置和方向。',
 '拖一个角，看哪里还会动。检查状态栏是否完全定义。若仍能平移，显示几何关系，检查中心和原点。若过定义，找出重复的驱动尺寸，需保留读数时改为从动。',
 '退出草图，在特征中选拉伸凸台，沿板法线给定深度 3 mm，确定后重命名为底板。编辑草图把宽改为 54，重建，量两边相对原点是否各为 27，再恢复 50。'
],'删掉中心与原点的重合关系后试拖。宽高不变却能整块移动，说明尺寸和定位缺一不可。','提交修改前后的两次半宽、草图定义状态、板厚和特征树。纸笔练习需标出中心线、宽度和对称关系。',['宽 54 mm，PCB 仍为 40 mm 且居中，左右各余多少？',['14 mm','5 mm','7 mm'],2,'总差为 14，中心重合让两侧各分到 7。'])
mkAdd('mechanics','holes','从 PCB 孔表到贯穿切除','板角坐标适合从图纸读数，中心坐标适合保持接口居中。把同一对孔用两种方法表达。','make/sketch','n4 n5 n6',[
 '在 50 × 35 × 3 mm 底板的上表面新建草图。PCB 左下角离底板左下角各 5 mm。把板上的 (4,4) 和 (36,4) 平移到 (9,9) 和 (41,9)。',
 '以底板中心为局部原点，分别减去 25、17.5，得到 (−16,−8.5) 与 (16,−8.5)。过原点画竖直构造中心线，约束为竖直且穿过原点，可用无限长构造线。',
 '左侧画圆，圆心在原点左 16、下 8.5 mm。用智能尺寸给直径 3.2 mm，再镜像到另一侧。若镜像已约束直径和位置，孔距只作为从动参考。',
 '退出草图，选择拉伸切除，方向朝向实体，终止条件选完全贯穿。剖视确认两孔打通。改宽至 54 后孔距仍为 32，左孔距左边变为 11，验证后还原。'
],'在副本把左孔改为距左边固定 9 并镜像。加宽后两孔一起外移。比较这两种标注对后续换板的影响。','量出两种坐标、切除方向和改宽后的中心距。Ø3.2 是课堂示例，真实孔径还要核对紧固件等级、加工误差与装配余量。',['孔距要保持 32 mm，左右对称时单孔距中线多远？',['16 mm','9 mm','32 mm'],0,'孔距是两条轴线的距离。对称约束使每条轴线离中心一半孔距。'])
mkAdd('mechanics','mates','把 STEP 板装到底板上','一对面、一个圆柱轴、一处方向约束，逐项观察还剩什么自由度。','make/holes','src7 src4',[
 '打开嘉立创导出的 STEP，测量 40 × 25 外形与 32 孔距。没有文件可用相同方法画一块 1.6 mm 厚的板代替，采用 PCB 的孔表。另存为零件或装配体。',
 '新建装配体，先插入底板并固定。再插 PCB，确认可浮动。选择底板顶面和 PCB 底面，距离配合 6 mm 模拟隔柱。看侧视图，若板进入底板，翻转方向。',
 '选左侧两孔的圆柱面加同心配合，暂不锁旋转。拖动 PCB，观察还能否绕孔轴转。选两块板同侧长边做平行配合，确认方向，防止翻转 180°。',
 '右孔不加多余的配合。用评估里的测量查看右孔两条轴线距离，检查前后板边余量。把底板孔距改到 31，重建后记录偏差。'
],'先强加右孔同心再改孔距，观察冲突。压缩多余配合，用距离找出不一致的源尺寸。不能通过“固定 PCB”消除几何误差。','保留三步拖动观察、6 mm 间隔和右孔偏差。说明固定边和验证边分别是哪一边。',['左轴完全对齐且板边平行，底板孔距 31、PCB 32，右轴偏多少？',['0.5 mm','1 mm','2 mm'],1,'以左孔为基准时，孔距差全部落在右孔。若保持两块板中心重合，偏差分布才会不同。'])
mkAdd('mechanics','fit','合盖后，插头能拔出吗','干涉检查找相交实体，保留维修空间还要检查插拔时扫过的区域。','make/mates','n3 src5',[
 '以底板顶面为零，放置 6 mm 隔柱、1.6 mm PCB。以板顶为起点建立连接器与已插插头的包络块，高度假设 12 mm。把上盖内表面放在 22 mm 高处。',
 '在装配体中选择评估 → 干涉检查，选中上盖和有关零件，计算并逐个定位。再用测量读出静态净空 22 − 6 − 1.6 − 12 = 2.4 mm。',
 '在副本沿拔出方向再增加 5 mm 行程包络，重算。若上盖必须保持关闭，当前还差 2.6 mm。选择提高上盖、改变接口方向或设计拆盖维护，并重测。',
 '在下图改变盖高，再临时隐藏接头模型。实机设计还要把焊脚、线缆弯曲、制造公差和工具空间逐项加入。仅用名义尺寸不能确认量产可装。'
],'把上盖降到 18 mm 会产生 1.6 mm 静态侵入。恢复到 22，静态无干涉，拔出仍失败。写出两种失败各应改哪个尺寸。','分别记录静态间隙、拔出余量、模型完整性与整改后数值。要求两个余量均为正，另列公差预算。',['若上盖升到 26 mm，按图中假设拔出后还剩多少？',['6.4 mm','4 mm','1.4 mm'],2,'26 − (6 + 1.6 + 12 + 5) = 1.4 mm。扣掉公差和额外安全余量后再判断。'])
mkAdd('mechanics','drawing','选修 · 用二维图交接孔位','只练看图、尺寸和 DXF 复核。三维模型表达装配关系，二维工程图传递加工要求。','make/holes','n9',[
 '从底板零件生成工程图，放置俯视与侧视，写明 mm、版本和观察方向。给圆心加中心标记，侧面标板厚 3，俯视标外形 50 × 35。',
 '选择左下角作为读图基准。用基准尺寸标出两孔的 X、Y，孔标注写 2 × Ø3.2 贯穿。孔距 32 若同时列出，注明参考，避免重复约束。',
 '下载下方练习 DXF，用已有 CAD 工具按毫米、1:1 导入，量板宽和孔距再叠放。该文件只含底板外形和孔，图框、厚度和公差由工程图另给。',
 '打印时关闭适应页面，先量已知 50 mm 的边，再比较两孔。若读数整体成比例偏差，先核实单位与打印缩放。'
],'将导入单位改成英寸后复测，再恢复毫米。若所有长度都变为 25.4 倍，先排查单位解释。','提交两视图及复测值。图中缺材料、公差、表面要求时标为待确认，练习文件不能直接投产。',['屏幕读数为 50 mm，纸上读数为 48 mm，先查哪里？',['打印比例和页面适配','把模型孔距加 2 mm','改挤出方向'],0,'48 ÷ 50 = 96%。先修正输出比例，避免把打印误差写进模型。'])
mkAdd('mcu','port','把波特律动的 PA7 点灯移到 PB0','先找板上的灯和真实电流路径，再改工程。学习板上的绿色 LED 接 PA7，本课地阔星用 PB0 外接红灯。','stm32/cube','bd bd3 bd4 bd5 bd13 src8',[
 '先读下方快速开始和开发环境示例，对照板型、原理图、LED 有效电平和下载器。记录差异。没有实物可先画出下面两条路径，再对照代码标出需同时修改的端口与位。',
 '新建 F103C8T6 工程。CubeIDE 2.x 使用独立 CubeMX 做配置，旧教程的内置配置画面只用来对照选项。SYS 选 Serial Wire，RCC 保留 HSI，确认系统时钟 8 MHz。PB0 配置 GPIO_Output、推挽、初始低、低速。选择 STM32CubeIDE 生成工程，导入 IDE。',
 '断电接 PB0 → 1 kΩ → 红灯阳极，阴极回 GND。若用灯键板，直接用 J1.1 和 J1.4 对应这条支路，不重复串灯。按原板说明接 SWD，共地并使用单一合规电源。保留 PA13、PA14 调试。',
 '在生成的 main 循环用户区放入下方两行。编译，下载，运行。断点停在翻转后看 GPIOB 的 ODR 第 0 位，继续运行再量 PB0。若电平变化而灯不亮，断电核实极性和地。'
],'只在纸上把 GPIOB 改为 GPIOA，保留 PIN_0。它实际指向 PA0，既没有迁回 PA7，也没有驱动 PB0。','保存配置页与电流路径，记下一个完整亮灭周期和测点。说明运行成功、寄存器改变、外部亮灯分别能证明什么。',['每 250 ms 翻转一次，完整周期是多少？',['250 ms','500 ms','1 s'],1,'完整周期包含一次变高和一次变低。忽略代码开销约为 2 Hz。'],`HAL_GPIO_TogglePin(GPIOB, GPIO_PIN_0);
HAL_Delay(250);  // 只用于这个独立点灯实验`)
mkAdd('mcu','duty','从 RGB 呼吸灯拆出单通道 PWM','拿掉颜色混合，只保留 TIM3_CH3。先量固定占空比，再做渐变。','stm32/pwm','ex21 ex22 bd15',[
 '另存实验副本。波特律动的示例使用 TIM3 三个通道，默认映射为 PA6、PA7、PB0。这里只启用第三通道，沿用 PB0 的外接限流灯。确认没有其它任务写 PB0。',
 '在 CubeMX 选 TIM3 内部时钟，通道 3 选 PWM Generation CH3。使能默认映射，检查 PB0 为复用推挽。确认 TIM3 输入 8 MHz，向上计数，PWM 模式 1、高有效，PSC=7，ARR=999，Pulse=250。',
 '初始化完成后在循环前启动一次。计数器每微秒加一，数 0 到 999 共 1000 个节拍。逻辑分析仪接 PB0 和板上 GND，先测周期和高电平。再在循环里运行后半段。',
 '把下限改成 250，上限改成 750。用两个时刻的脉宽检查渐变，保存各自读数。串口和按键需要响应时，改用时间戳推进亮度，不在中断里等待。'
],'暂时把 PSC 改为 15。预测周期翻倍，先验频率再看亮度。若周期正确却亮暗相反，画出接法并复核极性。','保留 PSC、ARR、输入时钟和两组波形。固定比较值时验证 250 µs 与 750 µs 两档高电平。',['若输入时钟变成 72 MHz，保留 ARR 和 1 kHz，PSC 填几？',['7','72','71'],2,'需要 72 分频得到 1 MHz。预分频器实际除以 PSC + 1。'],`// MX_TIM3_Init() 之后，进入 while 之前
if (HAL_TIM_PWM_Start(&htim3, TIM_CHANNEL_3) != HAL_OK) {
    Error_Handler();
}
int level = 250, delta = 10;
// 将下面四行放进 while (1)
__HAL_TIM_SET_COMPARE(&htim3, TIM_CHANNEL_3, level);
HAL_Delay(20);
level += delta;
if (level >= 750 || level <= 250) delta = -delta;`)
mkAdd('mcu','queue','串口发来半条命令，灯该不该亮','把命令点灯拆成收字节、暂存、分行、执行。先在纸上走一遍，再用仓库 examples/led_queue.c 的主机程序复现。','stm32/uart','ex27 ex28 ex29 ex30',[
 '沿用 GPIO 输出版本，关闭占用 PB0 的 PWM。打开 USART1 异步 115200、8N1，按本板默认映射用 PA10 接 3.3 V 串口 TX，PA9 接 RX，共地，断电改线。先用回显确认收到的字节。',
 '自定简化协议，单字符 1 或 0 后接 LF 才生效。用十六进制依次发 31、0A，再发 30、0A。每一步都记录灯态。串口工具关闭自动追加 CR，避免多一个 0D。',
 '先读下方主循环解析器。接收中断只收字节、写入环形队列并及时重启接收，主循环按序取出交给 feed。若接收出错或队列溢出，记录次数并通知主循环丢弃不完整行，等下一个 LF 后重新同步。',
 '画八格数组，读写指针相等代表空，预留一格区分满。连续放七字节，取走三，再放三，记录写指针如何从末尾绕回开头。115200、8N1 约 86.8 µs 到一个字节，七格只容约 0.61 ms 连续数据。'
],'先发 31 58 0A（1X 换行），确认不改变输出；再发 31 0A，确认可以恢复。若在收到 31 时立刻亮，说明执行早于整行校验。','分别保存半包、错行、合法行和溢出恢复的输入与输出。此例只演示解析，队列接入与中断配置见下方例程。',['八格队列预留一格，已缓存六字节，再来三字节且暂时无人读取，多少字节装不下？',['2','1','0'],0,'最多放七字节，剩一个位置。还要明确丢弃策略，避免截断后误执行。'],`// 在 main.c 的用户函数区定义。主循环每取出一个字节就调用一次。
static void feed(uint8_t b) {
    static int pending = -1; // -1 空，-2 整行无效
    if (b == '\\n') {
        if (pending >= 0)
            HAL_GPIO_WritePin(GPIOB, GPIO_PIN_0,
                pending ? GPIO_PIN_SET : GPIO_PIN_RESET);
        pending = -1;
    } else {
        pending = (pending == -1 && (b == '0' || b == '1'))
                  ? b - '0' : -2;
    }
}`)
const mkTopics={
 uses:'bd bd10',cube:'bd3 bd4 bd13 bd15',pins:'bd4',blink:'bd4 ex7',bootstack:'bd16',swdebug:'bd5 bd9',regbits:'bd15',irq:'ex8 ex10',exti:'ex10',adc:'ex16',impedance:'ex16',pwm:'ex21',servolimit:'ex22',bridge:'ex26',uart:'ex27 ex28',packet:'ex29 ex30',idle:'ex29',oled:'ex13',i2c:'ex13',spi:'ex15',spimode:'ex15',rtosport:'bd14',notify:'bd14',joint:'ex8 ex16 ex21',bringup:'bd5 bd9',schematic:'P8 P16 P17 M9',layout:'P21 M11',route:'P22 M16',review:'P24 M17 M19'
};
const mkVideo={P8:'识读原理图',P11:'符号与封装',P13:'软件安装',P15:'环境设置',P6:'查手册',P16:'绘制符号',P17:'绘制封装',P21:'布局',P22:'布线原则',P23:'实际布线',P24:'丝印检查与导出',M9:'STM32 最小系统',M11:'模块布局',M12:'整板布局',M14:'信号布线',M16:'铺地',M17:'丝印与 DRC',M19:'测试'};
function mkSources(keys){
 return edList(keys.split(' ').map(k=>{
  if(mkVideo[k]){
   const basic=k[0]==='P',page=k.slice(1);
   return ['https://www.bilibili.com/video/'+(basic?'BV1At421h7Ui':'BV1fFAfeZEBE')+'?p='+page,(basic?'入门与强化':'大师篇')+' P'+page+' · '+mkVideo[k],'B 站 · Expert电子实验室']
  }
  const [name,url]=mkRefs[k];
  return [url,name,url.includes('baud-dance')?'波特律动':url.includes('github')?'开源项目':url.includes('lceda')?'嘉立创官方':url.includes('solidworks')?'SolidWorks 中文帮助':'ST 官方']
 }))
}
function mkRelated(id){
 const keys=mkTopics[id];if(!keys)return '';
 const board=/^[PM]/.test(keys);
 const dest=({schematic:'nets',layout:'outline',route:'copper',review:'handoff',pwm:'duty',joint:'duty',bridge:'duty',servolimit:'duty',packet:'queue',uart:'queue',idle:'queue'})[id]||'port';
 return `<details class="cnGuide"><summary>${board?'Expert电子实验室 · 对应分集':'波特律动 · 对照读例程'}</summary><p>${board?'按播放器分 P 找主题。51 核心板用于看绘制方法，具体接线以本课为准。':'先对照板型、时钟、引脚、有效电平和库版本。学习板绿灯在 PA7，本课用 PB0 外接灯。'}</p>${mkSources(keys)}${edList([['make/'+dest,mkGet(dest).title,'动手验证']])}</details>`
}
function mkGet(id){return mkLessons.find(t=>t.id===id)}
function mkStatus(id){const x=state.makeV1?.[id];return x?.ok?(x.report?'已答对 · 有记录':'已答对'):x?.ok===false?'待复习':''}
function mkIndexList(area){
 const rows=mkLessons.filter(t=>t.area===area);
 return edList(rows.map(t=>['make/'+t.id,t.title,mkStatus(t.id)||t.goal]))
}
function mkIndex(area){
 const count=mkLessons.filter(t=>t.area===area).length;
 return `<details class="cnGuide"><summary>${mkTracks[area]} · ${count} 节实操</summary>${mkIndexList(area)}</details>`
}
function mkReview(){return `<div class="kitLinks"><a href="#make">画板、装配与固件 · ${mkLessons.filter(t=>state.makeV1?.[t.id]?.ok).length} / ${mkLessons.length}</a>${mkLessons.filter(t=>mkStatus(t.id)==='待复习').map(t=>`<a href="#make/${t.id}">重测 · ${t.title}</a>`).join('')}</div>`}
// Dimensions in millimetres. The left hole stays aligned when changing pitch.
function mkFit(p,h,complete){
 const gap=+(h-19.6).toFixed(1),travel=+(gap-5).toFixed(1);
 return {offset:p-32,gap,travel,summary:[p===32?'两孔名义对齐':'右孔轴偏移 '+(p-32)+' mm',!complete?'缺少接头，净空未知':gap<=0?'上盖接触或相交':travel<=0?'能合盖，拔出空间不足':'名义插拔空间足够'].join(' · ')}
}
function mkDxf(p){
 const parts=[0,'SECTION',2,'HEADER',9,'$ACADVER',1,'AC1015',9,'$INSUNITS',70,4,0,'ENDSEC',0,'SECTION',2,'ENTITIES'];
 const pts=[[0,0],[50,0],[50,35],[0,35],[0,0]];
 for(let i=1;i<5;i++)parts.push(0,'LINE',100,'AcDbEntity',8,'0',100,'AcDbLine',10,pts[i-1][0],20,pts[i-1][1],30,0,11,pts[i][0],21,pts[i][1],31,0);
 for(const x of [9,9+p])parts.push(0,'CIRCLE',100,'AcDbEntity',8,'0',100,'AcDbCircle',10,x,20,9,30,0,40,1.6);
 return [...parts,0,'ENDSEC',0,'EOF',''].join('\r\n')
}
function mkDownload(){
 const p=Number($('#mkPitch').value);
 smSaveFile('practice-plate-'+p+'mm.dxf',mkDxf(p))
}
function mkRedraw(){
 const p=Number($('#mkPitch').value),h=Number($('#mkHeight').value),complete=$('#mkComplete').checked;
 $('#mkPV').textContent=p+' mm';$('#mkHV').textContent=h+' mm';
 $('#mkPlots').innerHTML=mkPlots(p,h,complete)
}
function mkSvg(label,body,height=248){
 return `<svg role="img" aria-label="${label}" viewBox="0 0 332 ${height}" xmlns="http://www.w3.org/2000/svg"><g fill="#e7f8f5" font-size="13">${body}</g></svg>`
}
function mkPlots(p,h,complete){
 const {summary,gap,travel}=mkFit(p,h,complete),right=70+p*6,y=207-6*h;
 return `<div class="mkViews">${mkSvg('底板俯视图，左孔对准，青色实线为底板孔，黄虚线为电路板孔',`
 <text x="16" y="22">01　俯视 · 底板 50 × 35</text>
 <g transform="translate(0 6) scale(1 .91)">
 <rect x="16" y="32" width="300" height="210" fill="#234860" stroke="#9fbcce"/>
 <rect x="46" y="62" width="240" height="150" fill="#135952" stroke="#6be1c1"/>
 <g fill="#091e30" stroke="#8ef7e0" stroke-width="2"><circle cx="70" cy="188" r="9.6"/><circle cx="${right}" cy="188" r="9.6"/></g>
 <path d="M70 175V151M262 175V151M70 158H262" stroke="#ffd282"/>
 <g fill="none" stroke="#ffd282" stroke-width="2" stroke-dasharray="3 2"><circle cx="70" cy="188" r="9.6"/><circle cx="262" cy="188" r="9.6"/></g>
 <rect x="64" y="75" width="17" height="64" rx="2" fill="#072637"/>
 ${[84,99,114,129].map(a=>`<circle cx="72" cy="${a}" r="4" fill="#ffc979"/>`).join('')}
 <text x="90" y="91">J1</text><text x="135" y="113">PCB 40 × 25</text>
 <text x="104" y="148" fill="#ffd282">板孔中心距 32 mm</text><text x="106" y="195">底板孔距 ${p} mm</text>
 <text x="21" y="235">0</text><text x="200" y="235">X →　Y ↑</text></g>`)}
 ${mkSvg('侧视图，虚线表示向上拔出插头的额外行程',`
 <text x="16" y="22">02　侧视 · 底板顶面作零点</text>
 <rect x="16" y="207" width="300" height="18" fill="#416881"/><text x="112" y="221">底板 3 mm</text>
 <path d="M70 207V171M262 207V171" stroke="#a0b9cb" stroke-width="14"/>
 <rect x="46" y="161.4" width="240" height="9.6" fill="#6be1c1"/>
 <text x="104" y="194">隔柱 6 mm</text><text x="175" y="155">PCB 1.6 mm</text>
 ${complete?`<rect x="57" y="89.4" width="61" height="72" fill="#437c89"/><rect x="57" y="59.4" width="61" height="30" fill="none" stroke="#ffd282" stroke-dasharray="4 3"/><text x="65" y="79" fill="#ffd282">↑ 5</text><text x="65" y="133">12 mm</text>`:'<text x="40" y="138" fill="#ffd282">缺少接头</text>'}
 <path d="M16 ${y-4}H316" stroke="${complete&&gap<=0?'#ff917d':'#ffc878'}" stroke-width="8"/><text x="160" y="${y+18}">盖高 ${h} mm</text>`)}
 </div><div class="mkReadout" role="status"><b>${summary}</b><br>${complete?`静态净空 ${gap} mm　·　拔出余量 ${travel} mm`:'补齐模型后再检查上盖。'}</div>`
}
function mkRig(){
 return `<div class="mkBox"><b>装配试验台　/　B 版 · mm</b><p>先把底板孔距改为 31，再把盖高调到 26。图中左孔保持对齐。青色实线代表底板孔，黄色虚线代表 PCB 孔与插拔行程。</p>
 <div id="mkPlots">${mkPlots(32,22,true)}</div>
 <div class="mkViews">${[['Pitch','底板孔距',29,35,32,'PV'],['Height','上盖内高',17,28,22,'HV']].map(([k,label,min,max,val,out])=>`<label>${label}　<output id="mk${out}">${val} mm</output><input type="range" id="mk${k}" min="${min}" max="${max}" value="${val}" oninput="mkRedraw()"></label>`).join('')}</div>
 <label><input id="mkComplete" type="checkbox" checked onchange="mkRedraw()"> 已包含接头和插头模型</label>
 <div class="edActions"><button class="edBtn" onclick="mkDownload()">按当前孔距下载底板 DXF</button><button class="edBtn" onclick="$('#mkPitch').value=32;$('#mkHeight').value=22;$('#mkComplete').checked=true;mkRedraw()">恢复示例</button></div>
 <small>图为原理示意。DXF 按毫米输出底板轮廓与两孔，不含公差或 PCB，偏移设置也会导出。仅供练习。</small></div>`
}
function mkPanel(t){
 if(t.area==='mechanics'||['outline','handoff'].includes(t.id))return mkRig();
 if(t.area==='circuit')return `<div class="mkBox"><b>J1 顶视 · 按 1 脚起算</b><div class="mkViews"><div>${smCircuit}</div><div>${mkSvg('排针局部坐标与五张网络',`<text x="18" y="24">中心距 / mm</text><text x="160" y="24">核对远端</text>${['PWM → R1.1','3V3 → R2.1','KEY_N → R2.2、SW1.1','GND → SW1.2、D1.K'].map((x,i)=>`<g transform="translate(0 ${56+i*44})"><text x="18" y="5">${(2.54*i).toFixed(2)}</text><rect x="69" y="-12" width="24" height="24" rx="${i?12:1}" fill="#ffd282"/><text x="77" y="5" fill="#091e30">${i+1}</text><path d="M94 0H128" stroke="#8ef7e0"/><text x="133" y="5">${x}</text></g>`).join('')}<text x="18" y="232">第 5 张网　R1.2 → LED_A → D1.A</text>`)}</div></div></div>`;
 const queue=t.id==='queue',pwm=t.id==='duty';
 return `<div class="mkBox"><b>${queue?'按顺序发送十六进制字节':pwm?'先改变比较值，再读波形':'从绿色板载灯到外部红灯'}</b><div class="mkSignal" id="mkSignal">${mkSignal(t.id,0)}</div><div class="edActions">${(queue?['31','31 58','31 58 0A','31 58 0A 31 0A']:pwm?['CCR = 250','CCR = 500','CCR = 750']:['波特律动','地阔星 + 外接灯']).map((v,i)=>`<button class="edBtn" onclick="$('#mkSignal').innerHTML=mkSignal('${t.id}',${i})">${v}</button>`).join('')}</div></div>`
}
function mkSignal(id,i){
 if(id==='duty'){
  const x=72*(i+1);
  return mkSvg('1 kHz 高有效 PWM',`<text x="20" y="25">高电平 ${250*(i+1)} µs　·　占空比 ${25*(i+1)}%</text><path d="M22 103V52h${x}V103H310V52" fill="none" stroke="#8ef7e0" stroke-width="3"/><text x="18" y="129">0</text><text x="245" y="129">1000 µs</text>`,145)
 }
 const q=id==='queue',rows=q?['字节流　'+['31','31 58','31 58 0A','31 58 0A 31 0A'][i],['暂存 1，等待换行','多了 X，整行标为无效','遇到 LF，丢弃错行并清空','新行合法，执行 1'][i],i===3?'PB0 置高，亮灯':'PB0 保持初始低电平，灯灭']:i?['GPIOB · PIN_0　→　PB0','J1.1 → 1 kΩ → LED → J1.4','高电平点亮 · 共地']:['GPIOA · PIN_7　→　PA7','学习板上的绿色 LED','有效电平查对应版本的原理图'];
 return mkSvg(rows.join('，'),rows.map((v,j)=>`<rect x="18" y="${12+j*52}" width="296" height="37" rx="8" fill="${j===2?'#155d56':'#234860'}"/><text x="166" y="${36+j*52}" text-anchor="middle">${v}</text>${j<2?`<path stroke="#ffcd77" d="M166 ${49+j*52}v13m-4 -5l4 5 4 -5"/>`:''}`).join(''),165)
}
function mkEntry(id){return (state.makeV1??={})[id]??={}}
function mkRecord(t){
 const x=state.makeV1?.[t.id]||{};
 return [t.title+' · '+(mkStatus(t.id)||'未答')+' · 尝试 '+(x.count||0)+' 次',x.report,x.draft&&'草稿 · '+x.draft].filter(Boolean).join('\n')
}
function mkFeedback(t){
 const x=state.makeV1?.[t.id];
 if(!x?.count)return '选一项看解析。';
 return (x.ok?'答对了。':'再试一次。')+'你选了「'+t.quiz[1][x.last]+'」。'+t.quiz[3]
}
function mkAnswer(id,last){
 const t=mkGet(id),x=mkEntry(id);
 x.ok=last===t.quiz[2];x.last=last;x.count=(x.count||0)+1;
 save();$('#mkReply').textContent=mkFeedback(t);
 $('#mkReply').setAttribute('data-ok',String(x.ok));
 $('#mkLessonIndex').innerHTML=mkIndex(t.area)
}
function mkNote(id){
 const msg=$('#mkMsg'),value=$('#mkDraft').value.trim();
 if(!value){msg.textContent='先写测点、读数或找到的故障。';return}
 const x=mkEntry(id),t=mkGet(id);
 x.report=$('#mkMode').value+' · '+value;x.draft='';
 if(Number.isInteger(state.draft?.edit))state.draft.edit++;
 state.notes.unshift({title:mkTracks[t.area]+' · '+t.title,body:mkRecord(t),date:new Date().toLocaleDateString()});
 save();$('#mkDraft').value='';msg.textContent='已存入技术笔记，可在个人中心导出。';
 $('#mkLessonIndex').innerHTML=mkIndex(t.area)
}
function make(id){
 const t=mkGet(id);
 if(!t){
  edPanel('一块灯键板的三个实验','从原理图到装配，再写程序。可以直接选感兴趣的环节，没装软件也能先用图做预测。',Object.keys(mkTracks).map(k=>`<h2>${mkTracks[k]}</h2><div class="edBox">${edList(mkLessons.filter(r=>r.area===k).map(r=>['make/'+r.id,r.title,mkStatus(r.id)||r.goal]))}</div>`).join(''));return
 }
 const i=mkLessons.indexOf(t),next=mkLessons[i+1],prev=mkLessons[i-1],x=state.makeV1?.[id]||{};
 const group=mkLessons.filter(r=>r.area===t.area);
 edPanel(t.title,t.goal,`<article class="mkLesson">
 <div class="kitLinks"><a href="#make">全部实操</a><a href="#courses/${t.area}">${mkTracks[t.area]}　${group.indexOf(t)+1} / ${group.length}</a><a href="#${t.base}">先修 · ${edItems().find(r=>r[0]===t.base)[1]}</a></div>
 ${mkPanel(t)}
 <h2>跟着做</h2><ol>${t.steps.map(s=>`<li>${s}</li>`).join('')}</ol>
 ${t.code?`<pre><code>${safe(t.code)}</code></pre>`:''}
 <div class="mkBox"><b>故意改错一次</b><p>${t.fail}</p><b>交什么算学会</b><p>${t.proof}</p></div>
 <h2>${t.area==='circuit'?'Expert电子实验室 · 对应分集':t.area==='mechanics'?'模型与中文帮助':'波特律动 · 对照例程'}</h2>
 ${t.area==='circuit'?'<p>按 B 站播放器分 P 定位，标题课号可能相差一集。强化篇以 51 板为例，重点看操作顺序。灯键板的网络和尺寸按本课核对。</p>':t.area==='mcu'?'<p>对照读法和操作。引脚、时钟和有效电平回到自己的板图确认，避免直接烧录异板工程。</p>':''}
 <div class="edBox">${mkSources(t.refs)}</div>
 <h2>先判断，再看解析</h2><b>${t.quiz[0]}</b><div class="edActions">${t.quiz[1].map((a,j)=>`<button class="edBtn" onclick="mkAnswer('${id}',${j})">${a}</button>`).join('')}</div>
 <p id="mkReply" class="mkReadout" role="status" data-ok="${x.ok===true}">${mkFeedback(t)}</p>
 <h2>实验记录</h2><label>证据来自　<select id="mkMode" onchange="mkEntry('${id}').mode=this.value;save()">${['纸上预测','网页模拟','软件复核','实物测量'].map(m=>`<option ${m===x.mode?'selected':''}>${m}</option>`).join('')}</select></label>
 <textarea id="mkDraft" rows="4" aria-label="实操记录" placeholder="我改了什么？预计多少？读到多少？下一次只改哪一项？" oninput="mkEntry('${id}').draft=this.value;save()">${safe(x.draft||'')}</textarea>
 <div class="edActions"><button class="edBtn" onclick="mkNote('${id}')">保存到技术笔记</button><a href="#notes">查看笔记</a><a href="#tests">复习与重测</a></div><small id="mkMsg" role="status">${x.report?'已有记录。':'草稿保存在本浏览器。'}</small>
 <div class="edActions">${prev?`<a href="#make/${prev.id}">← 上一节</a>`:''}<a class="edBtn filled" href="${next?'#make/'+next.id:'#stm32/joint'}">下一步 · ${next?next.title:'旋钮、按键和灯联调'} →</a></div><div id="mkLessonIndex">${mkIndex(t.area)}</div></article>`)
}
