"""Validate the private course, links, quiz content and chapter source files offline."""
import json
import re
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
HTML = (ROOT / "index.html").read_text(encoding="utf-8")
README = (ROOT / "README.md").read_text(encoding="utf-8")
CHAPTERS, _ = json.JSONDecoder().raw_decode(HTML.split("const chapters=", 1)[1].lstrip())
LESSONS = {f"{i}-{j}": row for i, c in enumerate(CHAPTERS, 1)
           for j, row in enumerate(c[6], 1)}


class CourseChecks(unittest.TestCase):
    def test_navigation(self):
        self.assertEqual(len(CHAPTERS), 14)
        self.assertEqual(len(LESSONS), 60)
        self.assertEqual(set(re.findall(r"#unit/(\d+-\d+)\)", README)), set(LESSONS))
        self.assertEqual(set(re.findall(r"#test/(\d+)\)", README)),
                         {str(i) for i in range(1, len(CHAPTERS) + 1)})
        self.assertIn("#test/mix", README)

    def test_lesson_content_and_choices(self):
        questions = set()
        for key, row in LESSONS.items():
            with self.subTest(lesson=key):
                self.assertEqual(len(row), 9)
                self.assertTrue(all(isinstance(s, str) and s.strip() for s in row))
                self.assertEqual(len(set(row[5:8])), 3)
                self.assertNotIn(row[4], questions)
                questions.add(row[4])

    def test_chapter_examples(self):
        for i, chapter in enumerate(CHAPTERS, 1):
            with self.subTest(chapter=i):
                self.assertTrue(chapter[5].startswith("https://"))
                example = ROOT / "examples" / (f"{i:02d}.py" if i != 8 else "08.md")
                source = example.read_text(encoding="utf-8")
                self.assertIn(chapter[7][2].strip(), source)
                if i != 8:
                    compile(source, str(example), "exec")


if __name__ == "__main__":
    unittest.main(verbosity=2)
