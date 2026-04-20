import json
import re
import subprocess
import sys
import unittest
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
PNG_SIGNATURE = b"\x89PNG\r\n\x1a\n"


class ExtensionHealthTests(unittest.TestCase):
    def test_manifest_keeps_permissions_tight(self):
        manifest = json.loads((ROOT / "manifest.json").read_text(encoding="utf-8"))

        self.assertEqual(manifest["manifest_version"], 3)
        self.assertEqual(manifest.get("permissions"), ["storage"])
        self.assertEqual(manifest["content_scripts"][0]["matches"], ["<all_urls>"])

    def test_build_db_generates_truth_db_in_repo_root(self):
        subprocess.run([sys.executable, "build_db.py"], cwd=ROOT, check=True)

        truth_db = ROOT / "truth_db.js"
        self.assertTrue(truth_db.exists())
        self.assertIn("const TRUTH_DB", truth_db.read_text(encoding="utf-8"))

    def test_database_uses_full_name_candidates(self):
        truth_db = (ROOT / "truth_db.js").read_text(encoding="utf-8")
        names_blocks = re.findall(r'"names": (\[[^\]]+\])', truth_db)

        self.assertGreater(len(names_blocks), 0)
        for block in names_blocks:
            for name in json.loads(block):
                self.assertIn(" ", name, f"Ambiguous single-token candidate found: {name}")

    def test_database_includes_memory_metadata(self):
        truth_db = (ROOT / "truth_db.js").read_text(encoding="utf-8")

        self.assertIn('"displayName"', truth_db)
        self.assertIn('"records"', truth_db)
        self.assertIn('"reviewedOn"', truth_db)
        self.assertIn('"sourceTier"', truth_db)

    def test_referenced_logo_assets_exist_and_are_png(self):
        truth_db = (ROOT / "truth_db.js").read_text(encoding="utf-8")
        logo_names = set(re.findall(r'"logo": "([^"]+\.png)"', truth_db))

        self.assertGreater(len(logo_names), 0)
        for logo_name in logo_names:
            asset_path = ROOT / "assets" / logo_name
            self.assertTrue(asset_path.exists(), f"Missing asset: {logo_name}")
            self.assertEqual(
                asset_path.read_bytes()[:8],
                PNG_SIGNATURE,
                f"Asset is not a PNG: {logo_name}",
            )

    def test_content_script_avoids_html_string_injection(self):
        content = (ROOT / "content.js").read_text(encoding="utf-8")
        self.assertNotIn("innerHTML", content)


if __name__ == "__main__":
    unittest.main()
