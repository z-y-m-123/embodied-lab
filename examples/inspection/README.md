# 电子学社原创：走廊巡检机器人系统工程实训
本实验使用自建合成数据及独立源码。无需购买开发板，无任何真实电机控制命令。所有指标只针对假设模型。
- C++17 协议：c++ -std=c++17 -Wall -Wextra -Werror packet.cpp -o packet && ./packet
- C11 时效保护：cc -std=c11 -Wall -Wextra -Werror guard.c -o guard && ./guard
- python3 telemetry.py（Linux/WSL 本机 socketpair）
- python3 odometry.py
- python3 pipeline.py --regression；python3 pipeline.py --outage --csv run.csv
- python3 learn.py；python3 learn.py --shift 1.2 --threshold .7
- ROS 2 包（Humble/Ubuntu 22.04 或兼容环境）：复制 ros2/edusoc_inspection 到自己的新工作空间 src，source /opt/ros/humble/setup.bash，colcon build --packages-select edusoc_inspection；source install/setup.bash，分别 ros2 run edusoc_inspection monitor/source；ros2 topic echo /edusoc_inspection/status。停止 source，观察 STALE。只同一台机器内使用单调时间，不连接真实机器人。
上游公开课链接仅作为参考；代码/题目/数据和场景均为本站新建。模型并不证明硬件实时性或安全性；ROS 包需安装环境运行验证。
