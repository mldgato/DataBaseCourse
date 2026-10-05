#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Regenera fragmentos de Contenido HTML YA RETROFITEADOS (tarjetas) tras corregir el Word (CLAUDE.md §0).
Flujo por archivo: docx2html --split -> carpeta temporal; si el original tenía tarjetas, se reaplica
add_flashcards.py con el mismo índice de tabla / título / texto; se compara el texto visible viejo vs nuevo
(diff) y se escribe. Uso: python3 regen_html_tsql.py [--write]"""
import os, re, subprocess, sys, shutil, tempfile, glob, difflib, html
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
G = os.path.join(ROOT, "_generadores")
WRITE = "--write" in sys.argv
# (carpeta unidad, docx teoría, código lección, [prefijos de archivos a regenerar])
JOBS = [
 ("Unidad 2 - Gestión de Objetos con DDL", "Lección 2.1 - CREATE, ALTER y DROP de tablas.docx", "2.1", ["2.1.3", "Lección 2.1 - Introducción", "Lección 2.1 - Resumen"]),
 ("Unidad 2 - Gestión de Objetos con DDL", "Lección 2.3 - Procedimientos almacenados y funciones.docx", "2.3", ["2.3.1", "2.3.2", "2.3.3", "2.3.4", "Lección 2.3 - Introducción", "Lección 2.3 - Resumen"]),
 ("Unidad 3 - Recuperación de Datos", "Lección 3.2 - Ordenar y filtrar datos.docx", "3.2", ["3.2.7", "Lección 3.2 - Introducción", "Lección 3.2 - Resumen"]),
 ("Unidad 4 - Manipulación de Datos con DML", "Lección 4.3 - Eliminar datos (DELETE).docx", "4.3", ["4.3.3"]),
 ("Unidad 5 - Solución de Problemas", "Lección 5.1 - Errores en gestión de objetos (DDL).docx", "5.1", ["5.1.1", "5.1.2", "Lección 5.1 - Introducción", "Lección 5.1 - Resumen"]),
]
def vis(t):
    t = re.sub(r"<style>.*?</style>", "", t, flags=re.S); t = re.sub(r"<script>.*?</script>", "", t, flags=re.S)
    t = re.sub(r"<[^>]+>", "\n", t); t = html.unescape(t)
    return [re.sub(r"\s+", " ", l).strip() for l in t.split("\n") if l.strip()]
def cfg_from_old(t):
    m = re.search(r'class="(p\w+)-cards"', t)
    if not m: return None
    pre = re.sub(r"<div\s*$", "", t[:m.start()])
    tabs = len(re.findall(r"<table", pre))
    hs = re.findall(r"<h3[^>]*>(.*?)</h3>\s*<p[^>]*>(.*?)</p>\s*(?:<div[^>]*>\s*)?$", pre, flags=re.S)
    # heading + intro justo antes de las tarjetas
    mm = re.search(r"<h3[^>]*>([^<]*)</h3>\s*<p[^>]*>([^<]*)</p>\s*$", pre, flags=re.S)
    heading, intro = (mm.group(1), mm.group(2)) if mm else (None, None)
    back = t[m.start():]; cb = back.split("-card-back")[1][:200] if "-card-back" in back else ""
    plain = "<strong>" not in cb
    return {"tabs_before": tabs, "heading": html.unescape(heading) if heading else None, "intro": html.unescape(intro) if intro else None, "plain": plain}
def custom_231(old, new_path):
    """2.3.1: las tarjetas vienen de la lista numerada de 5 razones (no de una tabla): se conservan
    del archivo viejo, parcheando CALL -> EXEC, y se reinsertan tras la razón 5."""
    S = re.match(r"\s*(<style>.*?</style>)", old, flags=re.S).group(1)
    C = re.search(r"(<script>(?:(?!<script>).)*</script>)\s*$", old, flags=re.S).group(1)
    ks = old.index('<h3', old.rindex('<h3', 0, old.index('p231-cards"')) ) if False else old.rindex("<h3", 0, old.index('class="p231-cards"'))
    ds = old.index('<div class="p231-cards"'); depth = 0; i = ds
    for m in re.finditer(r"<div\b|</div>", old[ds:]):
        depth += 1 if m.group(0) == "<div" else -1
        if depth == 0: de = ds + m.end(); break
    K = old[ks:de].replace("(CALL)", "(EXEC)")
    new = open(new_path, encoding="utf-8").read()
    om = re.search(r'<div\s+style="width:100%;box-sizing:border-box;background-color:#fbfdff[^>]*>', new)
    new = new.replace(om.group(0), re.sub(r"^<div\s+", '<div id="p231" ', om.group(0), count=1), 1)
    a = new.index("Rendimiento"); a = new.index("</p>", a) + 4
    new = S + new[:a] + "\n" + K + new[a:] + C
    open(new_path, "w", encoding="utf-8").write(new)

tot_changes = 0
for unit, docx, code, names in JOBS:
    udir = os.path.join(ROOT, unit); cdir = os.path.join(udir, "Contenido HTML")
    base = tempfile.mkdtemp(); tmp = os.path.join(base, "Contenido HTML"); os.makedirs(tmp)
    os.symlink(os.path.join(udir, "Actividades"), os.path.join(base, "Actividades"))  # docx2html nombra los temas como las actividades
    r = subprocess.run(["python3", os.path.join(G, "docx2html.py"), "--split", os.path.join(udir, "Teoría", docx), tmp, code], capture_output=True, text=True)
    if "AVISO" in r.stdout + r.stderr: print("AVISO docx2html:", (r.stdout + r.stderr)[-300:])
    for n in names:
        old_path = [p for p in sorted(glob.glob(os.path.join(cdir, n + "*")))][0]
        cand = [f for f in os.listdir(tmp) if f.startswith(n)]
        assert len(cand) == 1, ("no generado / ambiguo", n, os.listdir(tmp))
        new_tmp = os.path.join(tmp, cand[0])
        old = open(old_path, encoding="utf-8").read(); cfg = cfg_from_old(old)
        if cfg:
            ti = max(cfg["tabs_before"] - 1, 0)
            cmd = ["python3", os.path.join(G, "add_flashcards.py"), new_tmp, "--table-index", str(ti)]
            if cfg["plain"]: cmd.append("--plain")
            if cfg["heading"] and cfg["heading"] != "Repaso interactivo: toca cada tarjeta": cmd += ["--heading", cfg["heading"]]
            if cfg["intro"] and not cfg["intro"].startswith("Toca (o pulsa Enter)"): cmd += ["--intro-text", cfg["intro"]]
            if n == "2.3.1":
                custom_231(old, new_tmp)
            else:
                r2 = subprocess.run(cmd, capture_output=True, text=True)
                if r2.returncode: print("   (sin tarjetas: la tabla de origen ya no existe) ->", n)
        new = open(new_tmp, encoding="utf-8").read()
        d = [l for l in difflib.unified_diff(vis(old), vis(new), lineterm="", n=0) if not l.startswith(("---", "+++", "@@"))]
        print("=== %s  (tarjetas: %s)  líneas de texto distintas: %d" % (os.path.basename(old_path), cfg is not None, len(d)))
        for l in d[:60]: print("   " + l[:210])
        tot_changes += len(d)
        if WRITE: open(old_path, "w", encoding="utf-8").write(new)
    shutil.rmtree(base)
print("\nTOTAL líneas distintas:", tot_changes, "| escrito:" , WRITE)
