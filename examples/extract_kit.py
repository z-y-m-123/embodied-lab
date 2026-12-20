"""Export the same source the browser offers, without modifying any existing project."""
import json
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[1]
js = root / 'electronics.js'
if not js.exists():
    js = root / 'dist' / 'electronics.js'
sources = json.JSONDecoder().raw_decode(js.read_text(encoding='utf-8').split('const kitFiles=', 1)[1])[0]
if __name__ == '__main__':
    dest = Path(sys.argv[1] if len(sys.argv)>1 else 'joint-kit')
    dest.mkdir(parents=True, exist_ok=False)
    for name, source in sources.items():
        if name.endswith('.c'):
            project = dest / Path(name).stem
            main = project / 'main'
            main.mkdir(parents=True)
            (project / 'CMakeLists.txt').write_text(
                'cmake_minimum_required(VERSION 3.16)\n'
                'include($ENV{IDF_PATH}/tools/cmake/project.cmake)\n'
                'project(joint_' + project.name + ')\n', encoding='utf-8')
            (main / 'CMakeLists.txt').write_text(
                'idf_component_register(SRCS "' + name + '" INCLUDE_DIRS ".")\n', encoding='utf-8')
            target = main / name
        else:
            target = dest / name
        target.write_text(source, encoding='utf-8')
    print(len(sources), 'examples written to', dest)
