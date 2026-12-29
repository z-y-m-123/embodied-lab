# 电子学社 Linux 实训包
用户态练习在 Linux / WSL 内执行：cd user; make check。
fd_demo：printf ABCDEF > sample.bin; ./fd_demo sample.bin（文件专用于学习）。
内核驱动只能在独立 Ubuntu 22.04/24.04 VM（先做快照）中构建和加载。
驱动目录：make -C "/lib/modules/$(uname -r)/build" M="$PWD" modules
模块需匹配运行内核；签名策略拒绝则停止，不关闭安全机制，不强制加载。
模块不访问真实硬件。确认仅影响 VM 后，按网站逐课操作。
device_test 只针对 /dev/edusoc_lab，绝不对其他设备运行。
board/lab.dts 仅用于 dtc 编译练习，禁止替代真实开发板 DTB。
实验包在当前开发环境已运行用户态程序；内核模块、QEMU 和真实硬件需在匹配环境验收。
