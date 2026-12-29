"""Generate the source-view JS and explicit ZIP manifest for original inspection course."""
from pathlib import Path
import json, sys
root=Path(__file__).resolve().parents[1]
paths=["README.md","packet.cpp","guard.c","telemetry.py","odometry.py","pipeline.py","learn.py",
       "ros2/edusoc_inspection/package.xml","ros2/edusoc_inspection/setup.py",
       "ros2/edusoc_inspection/setup.cfg","ros2/edusoc_inspection/resource/edusoc_inspection",
       "ros2/edusoc_inspection/edusoc_inspection/__init__.py","ros2/edusoc_inspection/edusoc_inspection/nodes.py"]
files={p:(root/"examples/inspection"/p).read_text(encoding="utf8") for p in paths}
value="// Generated from examples/inspection/ by tools/sync_inspection_files.py\nconst fieldFiles="+json.dumps(files,ensure_ascii=False,indent=2)+";\n"
out=root/"field-files.js"
if "--check" in sys.argv:
    if not out.exists() or out.read_text(encoding="utf8")!=value:sys.exit("inspection source listing stale")
else:out.write_text(value,encoding="utf8")
