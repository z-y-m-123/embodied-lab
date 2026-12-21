# 章节实验手册
先预测输出，再看代码。用 Python 3 运行对应文件，例如 `python examples/01.py`。每次只改一个参数，写下结果和解释。第 08 章需要 ROS 2 环境，命令请分终端执行。第 07 章的实测输出取决于运行环境。

| 章节 | 练习 | 观察重点 |
| --- | --- | --- |
| 01 | [检测采样停顿](01.py) | 找出 20 到 45 ms 之间的异常间隔。 |
| 02 | [变换与逆变换](02.py) | 代入 (1, 0)，先旋转 90° 再平移。反算应回到起点。 |
| 03 | [估算供电与量化](03.py) | 把效率从 90% 换到 75%，比较输入功率。 |
| 04 | [定时器参数](04.py) | 限定向上计数的 PWM 模式，分别修改自动重装值和比较值。 |
| 05 | [定位超期任务](05.py) | 逐行比较计划释放时刻和完成时刻。单位为毫秒。 |
| 06 | [解析一帧小端数据](06.py) | 本例只验证长度、字节序和新鲜度。时间戳假设已经同步，序号不回绕。 |
| 07 | [测一次调度偏差](07.py) | 使用单调时钟测量 10 ms 休眠的实际耗时，结果随负载而变。 |
| 08 | [用命令行验证发布订阅](08.md) | 需安装 ROS 2 及 demo_nodes_cpp。先在每个终端加载对应环境。A 保持运行，B 依次检查。再在 C 启动 listener，回到 B 比较订阅数量。用 Ctrl+C 结束持续命令。 |
| 09 | [从车体目标反算轮速](09.py) | 车体目标设为 0.3 m/s 和 0.5 rad/s。在差速实验核对结果。 |
| 10 | [从像素回投到相机坐标](10.py) | 假设图像已去畸变，Z 为沿光轴的深度。修改深度并观察横坐标。 |
| 11 | [理解 A* 的候选顺序](11.py) | 这是一次候选排序，尚未执行完整的路径搜索。把启发值设为 0 再试。 |
| 12 | [检查示范时间对齐](12.py) | 选择图像时刻起 100 ms 内的动作。改变时间偏移，看错位对配对的影响。 |
| 13 | [比较平均延迟和 P95](13.py) | 这里用最近秩法计算 P95。调节慢请求的个数，观察指标何时变化。 |
| 14 | [检查断连检测边界](14.py) | 假设超过 100 ms 没有新数据就报告超时。用 99、100、101 ms 保护边界。 |

## 综合实验

[闭环停车](closed_loop.py)用相同的简化模型比较正常、低采样、长延迟和丢包四组输入。用 `python examples/closed_loop.py 20 50 550` 自定义采样率（Hz）、延迟（ms）和中断时长（ms）。调参时一次只改一个值。

## 从一帧图像追到控制器

在仓库根目录运行 [frame_trace.py](frame_trace.py)，对照[在线逐帧实验](https://joint-lab-zym-123.knobbyox7.chatgpt.site/#trace)。

```bash
python3 examples/frame_trace.py --hz 30 --cost 50 --ttl 100 --outage 0
python3 examples/frame_trace.py --outage 400
python3 examples/frame_trace.py --cost 20 --json
```

采样率用 Hz，推理时间、有效期、中断时长均用 ms。默认按序处理时第 4 帧在 100 ms 拍摄，等到 150 ms 才开始处理，200 ms 完成，205 ms 到达控制周期。帧龄 105 ms，超过有效期。换成只留最新帧，205 ms 时收到第 5 帧，帧龄只有 72 ms。试把有效期改为 105 ms，判断等于阈值时是否会拒绝。

加入断连后，分别数一下传输丢失和到达后超龄的帧。JSON 按两种策略输出完整事件，比较同一控制时刻的帧号、采集时间、排队时间和采用结果。帧龄从采集开始计算，每 5 ms 检查一次，超时后目标速度归零，惯性使实际速度逐渐衰减。这是教学用的简化模型。

## 嘉立创与立创 ESP32S3R8N8

从仓库根目录运行以下命令，目标目录需要尚不存在。脚本与网页读取同一份源码。每个 C 文件生成一个独立工程，避免共享引脚的实验同时运行。

```bash
python3 examples/extract_kit.py joint-kit
python3 joint-kit/cal.py
cd joint-kit/pwm
idf.py set-target esp32s3
idf.py build
```

最后两条需 ESP-IDF 5.4.x 环境。先在[立创开发板资料中心](https://wiki.lckfb.com/zh-hans/esp32s3r8n8/download-center.html)核对板次。将所有外接模块断开，按网页中的实验说明单独烧录和接线。设备端 C 示例未经过实际编译、烧录与仪表验证。可先运行生成的 Python 示例学习帧解析、标定、时序和统计。不要把模拟数据当成实测。

[嘉立创 EDA 专业版](https://lceda.cn/page/download)用于绘图和电路仿真，[乐鑫国内下载](https://dl.espressif.cn/dl/esp-idf/)提供 Windows 开发工具。课程不会自动上传或创建外部工程。

## STM32 和 Arduino 教学文件

在仓库根目录运行 `node examples/export_mcu.cjs joint-mcu`，脚本只创建新目录。打开 pins.csv 对照封装图，checklist.csv 可用来填个人实验记录。

- hal-fragments 中的 .c 是互相独立的插入片段。在 CubeMX 中按课程说明启用对应外设，保持默认集中初始化。打开生成的 Core/Src/main.c，将片段放在注释指定区域，不能直接把整个目录加入工程。
- arduino 中每个目录是一份 UNO R3 独立草图。使用 Arduino IDE 选择 Arduino AVR Boards 下的 Arduino Uno。两种板子的供电和逻辑电平需要分别核对。
- 电脑版测试使用模拟接口与宿主机编译器，不能验证 HAL 工程配置、固件时序、PCB 规则或硬件接线。实物证据需记录测点、单位、仪器设置和失败对照。
## 不接板的工程实训

在仓库根目录运行 `python3 examples/workshop.py`。打印的结果与[工程台](https://joint-lab-zym-123.knobbyox7.chatgpt.site/#studio)采用相同理想假设。先遮住结果预测，再做三次单变量修改。

1. 为 led_ma 传入 2000 Ω。保持推挽、写高、接地，比较电流与 1000 Ω 的结果。
2. 把 pulse_us 的 ARR 从 999 改为 499，CCR 保持 250。用高电平时间除以周期，解释为什么亮度会变化。
3. 在 Trace 中保持采集时间 1000 ms、结束时间 1060 ms，先后用接收时间 1100 和 1101。对比拒绝边界，并解释为什么这条检查本身不足以证明可以驱动电机。

将自己改动过的输入、预期、实际和误差原因写进项目页。脚本使用标准库，不连接串口、开发板或机器人。
## 从零开始跑 C 程序

在仓库根目录执行 `node examples/primer.cjs primer-c`，请使用尚不存在的输出目录。每个文件名由课程标识和参数组成。以 `gcc -std=c11 -Wall -Wextra primer-c/print-7.c -o first` 编译，运行 `./first` 应输出 7。Windows 的 UCRT64 终端可用 `-o first.exe`，再执行 `./first.exe`。首课有详细安装步骤。

在有 Python 3、Node.js 和 GCC 的电脑执行 `python3 tests/primer.py`，会在临时目录编译全部输入组合，逐一比对终端输出。用 `node tests/flow.cjs` 核对网页进度、操作达成、错题重测与笔记导出。

最后一课的 final-0 与 final-2 电脑程序输出相同。灯回线断开只发生在网页电路模型，无法靠桌面程序知道。stm32-hal-fragment.txt 需要放进生成的 STM32CubeF1 工程，与这些独立的桌面程序分开使用。
