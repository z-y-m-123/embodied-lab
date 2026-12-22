# 电子学社维护交接

本仓库根目录是完整静态网站。第 18 版迁入时，原站 dist 下的网页文件逐字节平铺到根目录。直接修改根目录源文件，不要再维护一份 dist 副本。无需 npm、数据库或服务端密钥。

## 本地预览

在仓库根目录运行以下命令。输出目录需为空。浏览器打开 http://127.0.0.1:8000/embodied-lab/ ，验证项目子路径和刷新后深链接。

```sh
python3 tools/build_site.py dist/embodied-lab
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

## 修改入口

- index.html 管理脚本顺序、哈希路由、主课程题库、笔记和导出。普通脚本共用全局作用域。新增脚本同步检查 tests/flow.cjs。
- academy.js 管理首页、课程检索和导航。pathways.js 管理各方向知识树。road.js 管理拖拽布局。
- primer.js、electronics.js、mcu.js、studio.js 分别管理预备课、电子实践、单片机基础和工程排错。bench.js 管理工作台。
- f103-lessons.js 和 f103.js 管理 STM32 进阶内容与展示。pinout.js、illustrations.js、study-cn.js 对应引脚、图解和资料。
- making.js 与 making.css 对应 #make、嘉立创、SolidWorks、波特律动、装配演示与 DXF 下载。
- examples 和 labs 是可运行的独立示例。各模块样式见同名 CSS 或 index.html。

## GitHub Pages 发布

- 在线地址：https://z-y-m-123.github.io/embodied-lab/
- 工作流：`.github/workflows/pages.yml`。push 到 `main` 或手动运行 `workflow_dispatch` 时触发。
- 构建命令：`python3 tools/build_site.py dist/embodied-lab`。工作流只上传该导出目录作为 Pages artifact，并用 `include-hidden-files` 保留 `.nojekyll`；`AGENTS.md`、`tests/`、`examples/`、`labs/`、`tools/` 等维护资料不会进入网页产物。
- 仓库及提交历史现已公开。原 ChatGPT Sites 部署继续保留，仅用于原站私密访问，不参与 GitHub Pages 构建。
- 不要提交根目录的 `dist/`（已在 `.gitignore` 中）。修改根目录网页源文件并 push 到 `main` 即可自动发布。

## 兼容与发布

保留旧锚点、题目 ID、历史错题和 joint-lab.v1。新增课程使用独立稳定 ID，不要重排既有题目编号。存储受浏览器来源隔离，换域名不能自动读取原站进度。个人笔记、API 密钥和本地状态不进仓库。

静态资源保持相对路径，保留 .nojekyll。发布优先使用上面导出的目录内容，避免公开仓库中的维护资料。GitHub Pages 托管权限和仓库权限不同，发布前先确认访问范围。原站独立托管，保留在 migration/sites-hosting.json 的原始配置仅供追溯，不用于 GitHub 发布。

## 回归检查

使用 Node 20+、Python 3 和 C/C++ 编译器。检查首页、#courses、#road、#stm32、#make/fit、#tests、#notes，并运行以下命令。

```sh
node tests/flow.cjs
python3 tests/verify_course.py
python3 tests/mcu_host.py
python3 tests/primer.py
python3 tests/workshop.py
python3 labs/arm.py
python3 examples/f103_replay.py
cc -std=c11 -Wall -Wextra -Werror examples/led_queue.c -o /tmp/led_queue
/tmp/led_queue
```
