"""Trích tiêu đề, ảnh đại diện và khối nguyên liệu/cách làm từ một trang công thức.

Dùng: python3 -I scripts/research/extract.py <url> [số dòng tối đa]
"""
import html
import re
import sys
import time
import urllib.request
import urllib.parse

url = sys.argv[1]
limit = int(sys.argv[2]) if len(sys.argv) > 2 else 70
req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
for attempt in range(4):
    try:
        raw = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", errors="ignore")
        break
    except OSError:
        if attempt == 3:
            raise
        time.sleep(2 * (attempt + 1))


def meta(prop: str) -> str:
    m = re.search(rf'<meta[^>]+(?:property|name)="{prop}"[^>]+content="([^"]+)"', raw) or re.search(
        rf'<meta[^>]+content="([^"]+)"[^>]+(?:property|name)="{prop}"', raw
    )
    return html.unescape(m.group(1)) if m else ""


body = re.sub(r"(?is)<(script|style|noscript|svg)[^>]*>.*?</\1>", "", raw)
text = html.unescape(re.sub(r"<[^>]+>", "\n", body))
lines = [re.sub(r"\s+", " ", l).strip() for l in text.split("\n")]
lines = [l for l in lines if len(l) >= 3]
low = [l.lower() for l in lines]


def find(pred, start=0):
    return next((i for i in range(start, len(lines)) if pred(low[i])), None)


def join_short(block):
    """Nối các mảnh câu bị cắt bởi thẻ inline (vd: "Bắc", "chảo", "lên bếp")."""
    out = []
    for l in block:
        if out and (len(l) < 18 or out[-1][-1:] not in ".:!?)") and not l[:1].isupper():
            out[-1] += " " + l
        else:
            out.append(l)
    return out


ing = find(lambda l: l.startswith("nguyên liệu") and len(l) < 120)
ing_end = find(lambda l: l.startswith(("dụng cụ", "cách chọn", "cách chế biến", "hướng dẫn", "cách làm", "cách nấu")), (ing or 0) + 1)
steps = find(lambda l: l.startswith("cách chế biến") and len(l) < 120, ing_end or 0)
if steps is None:
    steps = find(lambda l: l.startswith(( "cách làm", "cách nấu", "hướng dẫn cách", "các bước")) and len(l) < 120, ing_end or 0)
steps_end = find(lambda l: l.startswith(("thành phẩm", "click", "xem thêm", "mời bạn", "bài viết", "trên đây")), (steps or 0) + 1)

print("TITLE", meta("og:title") or (re.search(r"<title>(.*?)</title>", raw, re.S) or [None, ""])[1].strip())
print("IMAGE", urllib.parse.quote(meta("og:image"), safe=":/?&=%~+,;@"))
if ing is None and steps is None:
    print("--- (không nhận ra cấu trúc, in đầu trang)")
    print("\n".join(lines[:limit]))
else:
    print("--- NGUYÊN LIỆU")
    print(" | ".join(lines[ing : (ing_end or ing + 40)][:60]) if ing is not None else "(không thấy)")
    print("--- CÁC BƯỚC")
    if steps is not None:
        print("\n".join(join_short(lines[steps : (steps_end or steps + limit)])[:limit]))
