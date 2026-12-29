"""Build and run actual Linux user-space examples without sudo or device changes."""
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]

def run(cmd, cwd, ok=True):
    result = subprocess.run(cmd, cwd=cwd, text=True, stdout=subprocess.PIPE,
                            stderr=subprocess.PIPE, timeout=20)
    if ok and result.returncode:
        raise AssertionError(f"{cmd}: {result.stdout} {result.stderr}")
    return result

class TestLinuxWorkshop(unittest.TestCase):
    def test_user_and_failure_paths(self):
        with tempfile.TemporaryDirectory() as tmp:
            user = Path(tmp) / "user"
            shutil.copytree(ROOT / "examples/linux/user", user)
            res = run(["make", "check"], user)
            self.assertIn("PASS: 3 boundary checks", res.stdout)
            self.assertIn("frames=2 trailing=0", res.stdout)
            self.assertIn("PASS: newline framed", res.stdout)
            (user / "sample.bin").write_bytes(b"ABCDEF")
            res = run(["./fd_demo", "sample.bin"], user)
            self.assertIn("read=4: ABCD", res.stdout)
            self.assertIn("read=2: EF", res.stdout)
            self.assertIn("EOF\ntotal=6", res.stdout)
            (user / "empty.bin").write_bytes(b"")
            self.assertIn("EOF\ntotal=0", run(["./fd_demo", "empty.bin"], user).stdout)
            res = run(["./fd_demo", "missing"], user, ok=False)
            self.assertEqual(res.returncode, 1)
            self.assertIn("open:", res.stderr)
            # Reproduce a truncated frame without modifying canonical files.
            src = (user / "stream_demo.c").read_text().replace('"ABCDEF", 6) != 6','"ABCDE", 5) != 5')
            (user / "partial.c").write_text(src)
            run(["cc","-std=c11","-Wall","-Wextra","-Werror","partial.c","-o","partial"], user)
            res = run(["./partial"], user, ok=False)
            self.assertIn("frames=1 trailing=2", res.stdout)
            self.assertEqual(res.returncode, 1)
            src = (user / "pty_demo.py").read_text().replace('b"OK\\n"', 'b"OK?"')
            (user / "pty_timeout.py").write_text(src)
            res = run(["python3", "pty_timeout.py"], user, ok=False)
            self.assertIn("TimeoutError", res.stderr)
            self.assertNotEqual(res.returncode, 0)
            # Compiled by make; never run device_test against an unknown /dev node.
            self.assertTrue((user / "device_test").is_file())
    def test_site_source_zip(self):
        run(["python3","tools/sync_linux_files.py","--check"], ROOT)
        with tempfile.TemporaryDirectory() as tmp:
            out=Path(tmp)/"site"
            run(["python3","tools/build_site.py",str(out)], ROOT)
            with ZipFile(out/"linux-workshop.zip") as bundle:
                self.assertEqual(len(bundle.namelist()),13)
                for p in bundle.namelist():
                    self.assertEqual(bundle.read(p),(ROOT/"examples/linux"/p).read_bytes())
                self.assertFalse(any(p.startswith("/") or ".." in Path(p).parts for p in bundle.namelist()))
            self.assertTrue((out/"linux-workshop-data.js").exists())
            self.assertFalse((out/"examples").exists())

if __name__=="__main__":
    unittest.main(verbosity=2)
