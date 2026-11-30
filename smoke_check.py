#!/usr/bin/env python3
"""Kiểm tra nhanh cú pháp HTML & JavaScript của toàn bộ các bài học trong toan-4-ung-dung."""
import pathlib
import re
import subprocess
import tempfile
import sys

ROOT = pathlib.Path(__file__).resolve().parent
HTML_FILES = sorted(ROOT.glob("**/index.html"))

def main():
    ok = True
    for html_path in HTML_FILES:
        rel = html_path.relative_to(ROOT)
        content = html_path.read_text(encoding="utf-8")
        scripts = re.findall(r"<script>(.*?)</script>", content, flags=re.DOTALL)
        if not scripts:
            print(f"[WARN] {rel}: Không tìm thấy thẻ <script>")
            continue
        for idx, js in enumerate(scripts):
            with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as tmp:
                tmp.write(js)
                tmp_path = tmp.name
            res = subprocess.run(["node", "--check", tmp_path], capture_output=True, text=True)
            pathlib.Path(tmp_path).unlink(missing_ok=True)
            if res.returncode != 0:
                print(f"[FAIL] {rel} (script #{idx}):\n{res.stderr}")
                ok = False
            else:
                print(f"[OK]   {rel} (script #{idx} hợp lệ)")
    if not ok:
        sys.exit(1)
    print("\nTất cả các trang bài giảng đều đạt kiểm tra cú pháp!")

if __name__ == "__main__":
    main()
