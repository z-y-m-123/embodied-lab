"""Export the static site, excluding repository documents and exercises."""
from pathlib import Path
from shutil import copyfile
from html.parser import HTMLParser
import sys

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
print(f"{len(assets)} files exported to {out}")
