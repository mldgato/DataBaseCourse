#!/usr/bin/env python3
"""Auditoría anti-MySQL (CLAUDE.md §0). Uso: python3 audit_mysql.py [--lines] [--mentions] [ruta ...]
Busca sintaxis/vocabulario de MySQL fuera de contrastes. Ignora los <script> enormes
(motor SQL embebido en cada actividad). Con --mentions lista los archivos que nombran 'MySQL'
(para revisar que sean solo contrastes)."""
import os, re, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
BAD = [
 (r"\bCALL\s+[A-Za-z_]", "CALL"), (r"\bLIMIT\s+\d", "LIMIT n"), (r"ADD COLUMN", "ADD COLUMN"),
 (r"MODIFY( COLUMN)?\b(?! de)", "MODIFY"), (r"AUTO_INCREMENT", "AUTO_INCREMENT"), (r"\bBOOLEAN\b", "BOOLEAN"),
 (r"IFNULL\s*\(", "IFNULL"), (r"\bNOW\s*\(\)", "NOW()"), (r"\bIN p_\w+", "IN p_x"), (r"\bOUT p_\w+", "OUT p_x"),
 (r"\bINOUT\b", "INOUT"), (r"DELIMITER", "DELIMITER"), (r"ENGINE\s*=", "ENGINE="), (r"utf8mb4", "utf8mb4"),
 (r"mysqldump", "mysqldump"), (r"\bDESCRIBE\s+\w", "DESCRIBE"), (r"SHOW TABLES", "SHOW TABLES"), (r"DROP FOREIGN KEY", "DROP FOREIGN KEY"), (r"variante MySQL|en MySQL|de MySQL|estilo MySQL|estilo de MySQL", "contraste MySQL (revisar)"),
 (r"par[aá]metros?\s+(IN|OUT)\b", "parámetro IN/OUT"), (r"\bIN\s*/\s*OUT\b|\bIN y OUT\b", "IN/OUT"),
 (r"con CALL|se invoca con CALL|el CALL\b", "prosa CALL"), (r"\bCALL\b(?=[ ,;.)])", "CALL(palabra)"),
]
EXTS = {".js", ".py", ".html", ".md", ".txt", ".sql"}
SKIPDIR = {"_obsoleto_mysql", "node_modules", ".git", "entorno", "__pycache__", "_fuente-assets", "Nueva documentación", "Nueva Documentación"}
def strip_engine(txt):
    return re.sub(r"<script[^>]*>(.{30000,}?)</script>", "<script>[motor omitido]</script>", txt, flags=re.S)
def scan(paths, show):
    total = 0; mysql_mentions = {}
    for base in paths:
        for dp, dn, fn in os.walk(base):
            dn[:] = [d for d in dn if d not in SKIPDIR]
            for f in fn:
                if os.path.splitext(f)[1] not in EXTS or f.startswith("audit_mysql") or f.startswith("test_"): continue
                p = os.path.join(dp, f)
                try: txt = open(p, encoding="utf-8").read()
                except Exception: continue
                if p.endswith(".html"): txt = strip_engine(txt)
                hits = []
                for i, line in enumerate(txt.split("\n"), 1):
                    for rx, name in BAD:
                        if re.search(rx, line): hits.append((i, name, line.strip()[:140])); break
                if re.search(r"MySQL", txt): mysql_mentions[p] = len(re.findall(r"MySQL", txt))
                if hits:
                    total += len(hits); print("%3d  %s" % (len(hits), os.path.relpath(p, ROOT)))
                    if show:
                        for h in hits[:40]: print("       L%d [%s] %s" % h)
    print("\nTOTAL hits MySQL-only: %d" % total)
    return mysql_mentions
if __name__ == "__main__":
    a = sys.argv[1:]; show = "--lines" in a; ment = "--mentions" in a
    a = [x for x in a if not x.startswith("--")]
    paths = [os.path.join(ROOT, x) for x in a] if a else [ROOT]
    m = scan(paths, show)
    if ment:
        print("\nArchivos que mencionan 'MySQL' (revisar contrastes):")
        for k, v in sorted(m.items()): print(" ", os.path.relpath(k, ROOT), v)
