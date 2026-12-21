"""Trích tiêu đề, ảnh đại diện và khối nguyên liệu/cách làm từ một trang công thức.

Dùng: python3 -I scripts/research/extract.py <url> [số dòng tối đa]
"""
import html
import re
import sys
import urllib.request

url = sys.argv[1]
limit = int(sys.argv[2]) if len(sys.argv) > 2 else 70
req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
raw = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", errors="ignore")


def meta(prop: str) -> str:
    m = re.search(rf'<meta[^>]+(?:property|name)="{prop}"[^>]+content="([^"]+)"', raw) or re.search(
        rf'<meta[^>]+content="([^"]+)"[^>]+(?:property|name)="{prop}"', raw
    )
    return html.unescape(m.group(1)) if m else ""


body = re.sub(r"(?is)<(script|style|noscript|svg)[^>]*>.*?</\1>", "", raw)
text = html.unescape(re.sub(r"<[^>]+>", "\n", body))
lines = [re.sub(r"\s+", " ", l).strip() for l in text.split("\n")]
lines = [l for l in lines if len(l) >= 3]
start = next((i for i, l in enumerate(lines) if "nguyên liệu" in l.lower()), 0)

print("TITLE", meta("og:title") or (re.search(r"<title>(.*?)</title>", raw, re.S) or [None, ""])[1].strip())
print("IMAGE", meta("og:image"))
print("---")
print("\n".join(lines[start : start + limit]))
