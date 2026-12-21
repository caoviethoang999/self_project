"""Chép cuisine của từng món trong file dữ liệu sang snippet (theo id) trước khi thay."""
import re
import sys

data, snip = sys.argv[1], sys.argv[2]
cuisine = dict(re.findall(r"id: '([^']+)', name: '[^']*', cuisine: '([^']+)'", open(data, encoding="utf-8").read()))
s = open(snip, encoding="utf-8").read()
s = re.sub(r"(id: '([^']+)', name: '[^']*', cuisine: ')[^']+'", lambda m: m.group(1) + cuisine.get(m.group(2), "?") + "'", s)
open(snip, "w", encoding="utf-8").write(s)
print(re.findall(r"id: '([^']+)', name: '[^']*', cuisine: '([^']+)'", s))
