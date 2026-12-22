"""Đọc công thức schema.org/Recipe (JSON-LD) từ một trang nấu ăn: tên, ảnh, khẩu phần, thời gian, nguyên liệu, các bước.

Dùng: python3 -I scripts/research/extract_ld.py <url> [số ký tự tối đa mỗi bước]
"""
import html
import json
import re
import sys
import time
import urllib.error
import urllib.request

url = sys.argv[1]
limit = int(sys.argv[2]) if len(sys.argv) > 2 else 320
req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0", "Accept": "text/html"})
for attempt in range(3):
    try:
        raw = urllib.request.urlopen(req, timeout=20).read().decode("utf-8", errors="ignore")
        break
    except urllib.error.HTTPError as e:
        sys.exit(f"HTTP {e.code}")
    except OSError as e:
        if attempt == 2:
            sys.exit(f"ERR {e}")
        time.sleep(2 * (attempt + 1))


def walk(node):
    if isinstance(node, dict):
        kind = node.get("@type")
        if kind == "Recipe" or (isinstance(kind, list) and "Recipe" in kind):
            yield node
        for value in node.values():
            yield from walk(value)
    elif isinstance(node, list):
        for value in node:
            yield from walk(value)


def clean(text):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", html.unescape(html.unescape(str(text))))).strip()


def steps(node):
    if isinstance(node, str):
        yield clean(node)
    elif isinstance(node, list):
        for value in node:
            yield from steps(value)
    elif isinstance(node, dict):
        if "itemListElement" in node:
            yield from steps(node["itemListElement"])
        elif "text" in node:
            yield clean(node["text"])


def first_url(node):
    if isinstance(node, list):
        return first_url(node[0]) if node else ""
    return node.get("url", "") if isinstance(node, dict) else str(node or "")


recipe = None
for block in re.findall(r'(?is)<script[^>]+application/ld\+json[^>]*>(.*?)</script>', raw):
    try:
        recipe = next(walk(json.loads(block, strict=False)), None)
    except ValueError:
        continue
    if recipe:
        break
if not recipe:
    sys.exit("NO-RECIPE")

print("NAME", clean(recipe.get("name", "")), "| YIELD", recipe.get("recipeYield"), "| TIME", recipe.get("totalTime"))
print("IMAGE", first_url(recipe.get("image")))
print("ING", " | ".join(clean(x) for x in recipe.get("recipeIngredient", [])))
for i, step in enumerate(steps(recipe.get("recipeInstructions", [])), 1):
    print(f"{i}. {step[:limit]}")
