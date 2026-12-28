#!/usr/bin/env python3
"""Ghép nội dung soạn sẵn vào index.html (chạy một lần cho mỗi file, rồi xóa file đó).

Dùng: python3 tools/merge-content.py tools/content/bai-3.js [...]

Trong file nội dung, mỗi mục mở bằng một dòng `//@ten`:
  //@more+  //@qz+  //@err+  //@dif+  //@keys+   thêm phần tử vào cuối mảng có sẵn của bài
  //@ex2  //@exs  //@ch  //@ext  //@sig  //@cx     thêm (hoặc thay) một trường của bài
  //@lesson                                       cả một bài mới, chèn vào cuối mảng L
  //@P                                            câu luyện tập, chèn vào cuối mảng P
  //@CHEAT                                        dòng tra cứu, chèn vào cuối mảng CHEAT
  //@FIG                                          hình mới, chèn vào cuối đối tượng FIG
Dòng đầu `//@id bai-N` cho biết bài nào (với các mục của bài).
"""
import re, sys

def skip_str(s, i):
    q = s[i]
    i += 1
    while s[i] != q:
        if s[i] == "\\":
            i += 1
        elif q == "`" and s.startswith("${", i):
            i = match(s, i + 1)
        i += 1
    return i

def match(s, i):
    """i trỏ vào [ hoặc { ; trả về vị trí dấu đóng tương ứng."""
    d = 0
    while True:
        c = s[i]
        if c in "\"'`":
            i = skip_str(s, i)
        elif c in "[{(":
            d += 1
        elif c in "]})":
            d -= 1
            if d == 0:
                return i
        i += 1

def lesson_range(s, lid):
    a = s.index('{id:"%s",' % lid)
    return a, match(s, a)

def top_close(s, name):
    a = s.index("const %s=" % name)
    a = s.index("[" if name != "FIG" else "{", a)
    return match(s, a)

def merge(path, s):
    txt = open(path, encoding="utf-8").read()
    lid = re.search(r"^//@id (\S+)", txt, re.M)
    lid = lid.group(1) if lid else None
    parts = re.split(r"^//@(\S+)[^\n]*\n", txt, flags=re.M)[1:]
    for k, body in zip(parts[0::2], parts[1::2]):
        body = body.strip().rstrip(",")
        if k == "id" or not body:
            continue
        if k in ("lesson", "P", "CHEAT", "FIG"):
            name = "L" if k == "lesson" else k
            e = top_close(s, name)
            j = e - 1
            while s[j] in " \n":
                j -= 1
            sep = "" if s[j] in "[{" else ","
            s = s[: j + 1] + sep + "\n" + body + s[j + 1 :]
            continue
        a, e = lesson_range(s, lid)
        obj = s[a : e + 1]
        if k.endswith("+"):
            f = k[:-1]
            m = re.search(r"[{,\n]%s:\[" % f, obj)
            assert m, (lid, f)
            o = a + m.end() - 1
            c = match(s, o)
            s = s[:c] + "," + body + s[c:]
        else:
            m = re.search(r"[{,\n]%s:" % k, obj)
            assert not m, f"{lid} đã có trường {k}"
            s = s[:e] + ",\n%s:%s" % (k, body) + s[e:]
    return s

s = open("index.html", encoding="utf-8").read()
for p in sys.argv[1:]:
    s = merge(p, s)
    print("đã ghép", p)
open("index.html", "w", encoding="utf-8").write(s)
