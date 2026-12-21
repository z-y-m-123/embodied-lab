"""Compile the exported programs on the host and compare with the browser traces."""
import json
from pathlib import Path
import subprocess as sp
import tempfile

root = Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as tmp:
    folder = Path(tmp) / 'programs'
    sp.run(['node',root/'examples/primer.cjs',folder],check=True)
    manifest = json.loads((folder/'expected.json').read_text())
    for item in manifest:
        sp.run(['gcc','-std=c11','-Wall','-Wextra','-Werror','-pedantic',
                folder/item['name'],'-o',folder/'run'],check=True)
        stdout = sp.check_output([folder/'run'],text=True,timeout=3)
        assert stdout == item['stdout'], (item['name'],stdout,item['stdout'])
    outputs = {item['name']:item['stdout'].splitlines() for item in manifest}
    assert outputs['final-0.c'] == outputs['final-2.c'] == ['0','1','1','0']
    assert outputs['final-1.c'] == ['1','0','0','1']
    assert outputs['bounce-3.c'] == ['1'] and outputs['bounce-1.c'] == ['2']
    assert outputs['bits-3.c'] == ['12','4']
    assert outputs['divide-3251.c'] == ['0','1625']
    assert outputs['repeat-3.c'] == ['0 1','500 0','1000 1']
    print('OK: every C11 program matched the expected terminal output')
