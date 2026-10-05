#!/usr/bin/env python3
"""Muestra cada hit MySQL con ~70 caracteres de contexto, por archivo. Uso: python3 ctx_mysql.py archivo..."""
import re, sys
sys.path.insert(0, __import__("os").path.dirname(__import__("os").path.abspath(__file__)))
from audit_mysql import BAD, strip_engine
for p in sys.argv[1:]:
    t = open(p, encoding="utf-8").read()
    if p.endswith(".html"): t = strip_engine(t)
    print("=====", p.split("/")[-1])
    seen = set()
    for rx, name in BAD:
        for m in re.finditer(rx, t):
            a, b = max(0, m.start() - 70), min(len(t), m.end() + 70)
            snip = re.sub(r"\s+", " ", t[a:b]); key = (a // 60, name)
            if key in seen: continue
            seen.add(key); print("  [%s] ...%s..." % (name, snip))
