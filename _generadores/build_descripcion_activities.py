#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Genera la actividad de repaso 'X.Y Descripción.html' para cada lección ya
construida (Unidades 1-4): 3 pasos (intro+objetivos, QuizMatch de palabras
clave, cierre). Reutiliza el runtime compartido vía refresh_shared_blocks.py
sobre la plantilla 3.3.1 (playground+ejercicio), pero elimina el paso de
ejercicio y sustituye los otros tres por contenido de repaso."""
import re
import subprocess
import os
import json

ROOT = "/Users/mldgato/Library/CloudStorage/OneDrive-Personal/DataBaseCourse"
GEN = os.path.join(ROOT, "_generadores")
TEMPLATE = os.path.join(ROOT, "Unidad 3 - Recuperación de Datos/Actividades/3.3.1 COUNT, SUM, AVG, MIN, MAX.html")

DATA_PATH = os.path.join(GEN, "intro_data.json")
with open(DATA_PATH, encoding="utf-8") as f:
    DATA = json.load(f)

MAX_KEYWORDS = 6


def esc_html(s):
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


for code, d in DATA.items():
    unit_num = code.split(".")[0]
    dest_dir = os.path.join(ROOT, d["unit_folder"], "Actividades")
    dest = os.path.join(dest_dir, f"{code} Descripción.html")

    subprocess.run(["python3", os.path.join(GEN, "refresh_shared_blocks.py"), TEMPLATE, dest], check=True)
    with open(dest, encoding="utf-8") as f:
        html = f.read()

    title = d["title"]
    crumb = f'Unidad {unit_num} · <b>Lección {code}</b> › Descripción'

    html = re.sub(r"<title>.*?</title>", "<title>" + esc_html(title) + "</title>", html, count=1)
    html = re.sub(r'<span class="crumb">.*?</span>', '<span class="crumb">' + crumb + '</span>', html, count=1)

    # ---- Paso 1: Descripción + Objetivos generales ----
    objectives_html = "\n".join("        <li>" + esc_html(o) + "</li>" for o in d["objectives"])
    step1_new = (
        '<span class="kicker">Repaso · Antes de empezar</span>\n'
        '      <h2>' + esc_html(title) + '</h2>\n'
        '      <p>' + esc_html(d["intro"]) + '</p>\n'
        '      <ul class="clean">\n' + objectives_html + '\n      </ul>'
    )
    html = re.sub(
        r'<span class="kicker">Agregación · Resumir muchas filas en una</span>.*?</div></div>\n      </div></section>',
        step1_new + '\n      </div></section>',
        html, count=1, flags=re.S,
    )

    # ---- Paso 2 (antes playground): QuizMatch de palabras clave ----
    pairs = d["keywords"][:MAX_KEYWORDS]
    step2_new = (
        '<span class="kicker">Palabras clave</span>\n'
        '      <h2>Empareja cada término con su significado</h2>\n'
        '      <p>Antes de comenzar la lección, repasa el vocabulario clave: relaciona cada término con su significado.</p>\n'
        '      <div id="match1"></div>'
    )
    html = re.sub(
        r'<span class="kicker">Explóralo</span>.*?<div id="pg"></div>',
        step2_new,
        html, count=1, flags=re.S,
    )

    # ---- Eliminar el paso 3 (ejercicio #ex1) por completo ----
    html = re.sub(
        r'\n?\s*<section class="step"><div class="step-body">\s*<span class="kicker">Compruébalo tú</span>.*?<div id="ex1"></div>\s*</div></section>',
        '',
        html, count=1, flags=re.S,
    )

    # ---- Paso 4 (antes resumen): cierre ----
    step4_new = (
        '<span class="kicker">Listo para empezar</span>\n'
        '      <h2>¡A trabajar!</h2>\n'
        '      <p>Ya repasaste lo esencial de esta lección. Continúa con el primer tema para poner en práctica lo que acabas de ver.</p>\n'
        '      <div class="callout"><div class="ic">🎯</div><div>Cada tema de esta lección tiene su propia actividad interactiva y sus preguntas de evaluación.</div></div>'
    )
    html = re.sub(
        r'<span class="kicker">Lo esencial</span>.*?<b>Siguiente:</b>.*?</div></div>',
        step4_new,
        html, count=1, flags=re.S,
    )

    # ---- Script de configuración final ----
    pairs_js = ", ".join(
        "{l:" + json.dumps(p["t"], ensure_ascii=False) + ", r:" + json.dumps(p["d"], ensure_ascii=False) + "}"
        for p in pairs
    )
    tail = 'window.Xp.init({id:"its-bd-' + code + '", title:' + json.dumps(title, ensure_ascii=False) + '});\n'
    tail += "QuizMatch('#match1', { pairs: [" + pairs_js + "], hint: 'Repasa la tabla de Palabras clave de la Introducción de esta lección.' });\n"
    tail += 'Deck.init(".frame");'

    html = re.sub(
        r'window\.Xp\.init\(\{id:"its-bd-3\.3\.1".*?Deck\.init\("\.frame"\);',
        lambda m: tail,
        html, count=1, flags=re.S,
    )

    with open(dest, "w", encoding="utf-8") as f:
        f.write(html)
    print("OK", code, "->", dest)
