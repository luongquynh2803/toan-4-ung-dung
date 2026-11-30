#!/usr/bin/env python3
"""Kiểm tra tự động cú pháp JavaScript của toàn bộ các trang HTML Toán Lớp 1 3D."""
import pathlib
import re
import subprocess
import sys
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent
HTML_FILES = [
    ROOT / "index.html",
    ROOT / "bai-10-cong-pham-vi-10-nika-mario" / "index.html",
    ROOT / "bai-11-12-tru-pham-vi-10-banh-kem-ten-lua" / "index.html",
    ROOT / "hinh-hoc-que-tinh-khoi-3d" / "index.html",
]

SCRIPT_RE = re.compile(r"<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>", re.DOTALL | re.IGNORECASE)


def main() -> int:
    kit_js = ROOT / "vendor" / "bg3d-lop1-kit.js"
    res = subprocess.run(["node", "--check", str(kit_js)], capture_output=True, text=True)
    if res.returncode != 0:
        print(f"[FAIL] {kit_js}:\n{res.stderr}")
        return 1
    print(f"[OK] {kit_js.relative_to(ROOT)}")

    for html_path in HTML_FILES:
        if not html_path.exists():
            print(f"[MISSING] {html_path}")
            return 1
        content = html_path.read_text(encoding="utf-8")
        scripts = SCRIPT_RE.findall(content)
        if not scripts:
            print(f"[WARN] No inline script found in {html_path}")
            continue
        for idx, code in enumerate(scripts):
            with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as tmp:
                tmp.write(code)
                tmp_path = tmp.name
            chk = subprocess.run(["node", "--check", tmp_path], capture_output=True, text=True)
            pathlib.Path(tmp_path).unlink(missing_ok=True)
            if chk.returncode != 0:
                print(f"[FAIL] {html_path.relative_to(ROOT)} (script #{idx + 1}):\n{chk.stderr}")
                return 1
        print(f"[OK] {html_path.relative_to(ROOT)} ({len(scripts)} inline script block)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
