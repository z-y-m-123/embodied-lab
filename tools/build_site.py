"""Export the static site, excluding repository documents and exercises."""
from pathlib import Path
from shutil import copyfile
from html.parser import HTMLParser
import sys
from zipfile import ZipFile, ZIP_DEFLATED
import subprocess

root = Path(__file__).resolve().parents[1]
out = Path(sys.argv[1]) if len(sys.argv) > 1 else root / "dist"
if out.exists() and any(out.iterdir()):
    sys.exit("Choose an empty output directory.")
assets = {"index.html", ".nojekyll"}


class Assets(HTMLParser):
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'script' and a.get('src'):
            assets.add(a['src'])
        if tag == 'link' and a.get('rel') == 'stylesheet':
            assets.add(a['href'])


Assets().feed((root / 'index.html').read_text(encoding='utf8'))
for name in assets:
    if Path(name).name != name or not (root / name).is_file():
        sys.exit(f"Expected a local file: {name}")
out.mkdir(exist_ok=True, parents=True)
for name in sorted(assets):
    copyfile(root / name, out / name)
# One explicitly allowlisted teaching bundle; do not publish other repository examples.
subprocess.run([sys.executable, str(root / "tools/sync_linux_files.py"), "--check"], check=True)
linux_paths = ["README.md", "user/Makefile", "user/fd_demo.c", "user/frame.h",
               "user/frame.c", "user/frame_demo.c", "user/stream_demo.c", "user/pty_demo.py",
               "user/device_test.c", "driver/Makefile", "driver/edusoc_hello.c",
               "driver/edusoc_char.c", "board/lab.dts"]
with ZipFile(out / "linux-workshop.zip", "w", ZIP_DEFLATED) as bundle:
    for rel in linux_paths:
        bundle.write(root / "examples" / "linux" / rel, rel)
subprocess.run([sys.executable, str(root / "tools/sync_inspection_files.py"), "--check"], check=True)
field_paths = ["README.md","packet.cpp","guard.c","telemetry.py","odometry.py","pipeline.py","learn.py",
               "ros2/edusoc_inspection/package.xml","ros2/edusoc_inspection/setup.py","ros2/edusoc_inspection/setup.cfg",
               "ros2/edusoc_inspection/resource/edusoc_inspection","ros2/edusoc_inspection/edusoc_inspection/__init__.py",
               "ros2/edusoc_inspection/edusoc_inspection/nodes.py"]
with ZipFile(out / "inspection-workshop.zip", "w", ZIP_DEFLATED) as bundle:
    for rel in field_paths:
        bundle.write(root / "examples" / "inspection" / rel, rel)
print(f"{len(assets)} site files + 2 allowlisted code ZIPs exported to {out}")
