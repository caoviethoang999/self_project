"""Thay (hoặc thêm) các món trong một file dữ liệu theo id; xoá món theo id.

Dùng: python3 -I scripts/research/replace_dishes.py <file.ts> <snippet.ts> [--delete id1,id2]
snippet.ts chứa các phần tử mảng ở mức trên cùng, mỗi phần tử bắt đầu bằng dòng "  {".
"""
import re
import sys

target, snippet = sys.argv[1], sys.argv[2]
delete = sys.argv[4].split(",") if len(sys.argv) > 4 and sys.argv[3] == "--delete" else []
src = open(target, encoding="utf-8").read()
new = open(snippet, encoding="utf-8").read()

starts = [m.start() for m in re.finditer(r"^  \{", src, re.M)]
end_arr = src.rindex("];")


def spans(text, starts, end):
    out = {}
    for i, s in enumerate(starts):
        e = starts[i + 1] if i + 1 < len(starts) else end
        m = re.search(r"id: '([^']+)'", text[s:e])
        out[m.group(1)] = (s, e)
    return out


old = spans(src, starts, end_arr)
nstarts = [m.start() for m in re.finditer(r"^  \{", new, re.M)]
entries = spans(new, nstarts, len(new))

pieces = []
for did, (s, e) in sorted(old.items(), key=lambda kv: kv[1][0]):
    if did in delete:
        continue
    pieces.append(new[entries[did][0] : entries[did][1]].rstrip() + "\n" if did in entries else src[s:e])
for did, (s, e) in entries.items():
    if did not in old:
        pieces.append(new[s:e].rstrip() + "\n")
head = src[: starts[0]] if starts else src[:end_arr]
open(target, "w", encoding="utf-8").write(head + "".join(pieces) + src[end_arr:])
missing = [d for d in delete if d not in old]
print(f"replaced={sum(1 for d in entries if d in old)} added={sum(1 for d in entries if d not in old)} deleted={len(delete) - len(missing)} missing-delete={missing}")
