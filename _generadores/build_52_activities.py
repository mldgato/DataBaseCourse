#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import re
import subprocess
import os
import json

ROOT = "/Users/mldgato/Library/CloudStorage/OneDrive-Personal/DataBaseCourse"
GEN = os.path.join(ROOT, "_generadores")
QUIZ_TEMPLATE = os.path.join(ROOT, "Unidad 2 - Gestión de Objetos con DDL/Actividades/2.1.4 DROP TABLE, TRUNCATE y DELETE.html")
DML_TEMPLATE = os.path.join(ROOT, "Unidad 3 - Recuperación de Datos/Actividades/3.3.1 COUNT, SUM, AVG, MIN, MAX.html")
DEST_DIR = os.path.join(ROOT, "Unidad 5 - Solución de Problemas/Actividades")
os.makedirs(DEST_DIR, exist_ok=True)


def sub_block(html, start_marker, end_marker_regex, replacement, label):
    pattern = re.escape(start_marker) + r".*?" + end_marker_regex
    new_html, n = re.subn(pattern, lambda m: replacement, html, count=1, flags=re.S)
    if n != 1:
        raise RuntimeError("No se pudo sustituir el bloque: " + label)
    return new_html


# ============================================================
# 5.2.1: patrón conceptual (QuizSort + makeExercise "corrige el SELECT"), copiado de 2.1.4
# ============================================================
dest1 = os.path.join(DEST_DIR, "5.2.1 Errores de sintaxis en SELECT y JOIN.html")
subprocess.run(["python3", os.path.join(GEN, "refresh_shared_blocks.py"), QUIZ_TEMPLATE, dest1], check=True)
with open(dest1, encoding="utf-8") as f:
    html = f.read()

html = re.sub(r"<title>.*?</title>", "<title>Errores de sintaxis en SELECT y JOIN</title>", html, count=1)
html = re.sub(r'<span class="crumb">.*?</span>', '<span class="crumb">Unidad 5 · <b>Lección 5.2</b> › Tema 5.2.1</span>', html, count=1)

step1_new = (
    '<span class="kicker">Troubleshooting · Sintaxis en SELECT</span>\n'
    '      <h2>El orden de las cláusulas es fijo</h2>\n'
    '      <p>SQL exige que las cláusulas de un SELECT aparezcan siempre en este orden: <code>SELECT-FROM-WHERE-GROUP BY-HAVING-ORDER BY</code>. Escribirlas fuera de orden es un error de sintaxis, aunque todas las palabras estén bien escritas.</p>\n'
    '      <pre><code>SELECT id_sucursal, COUNT(*) AS n\n'
    'FROM empleados\n'
    'ORDER BY id_sucursal\n'
    'GROUP BY id_sucursal;\n'
    '-- Error: GROUP BY nunca puede ir después de ORDER BY.</code></pre>\n'
    '      <div class="callout warn"><div class="ic">⚠️</div><div>En SQL Server: <b>Msg 156, Level 15: Incorrect syntax near the keyword \'GROUP\'.</b> — es uno de los errores más comunes en consultas con agregación (Lección 3.3).</div></div>'
)
html = sub_block(html, '<span class="kicker">DDL · Eliminar</span>', r"</div></div>\n    </div></section>", step1_new + "\n    </div></section>", "5.2.1 step1")

step2_new = (
    '<span class="kicker">Encuéntralo</span>\n'
    '      <h2>¿Correcta o error de sintaxis?</h2>\n'
    '      <p>Clasifica cada consulta según si el motor la puede leer sin problema.</p>\n'
    '      <div id="sort1"></div>'
)
html = sub_block(html, '<span class="kicker">Clasifícalos</span>', r'<div id="sort1"></div>', step2_new, "5.2.1 step2")

step3_new = (
    '<span class="kicker">Compruébalo tú</span>\n'
    '      <h2>Corrige el orden de las cláusulas</h2>\n'
    '      <p>La siguiente consulta tiene sus cláusulas en el orden equivocado. Corrígela sin cambiar lo que calcula.</p>\n'
    '      <div id="ex1"></div>'
)
html = sub_block(html, '<span class="kicker">Compruébalo tú</span>', r'<div id="ex1"></div>', step3_new, "5.2.1 step3")

step4_items = "\n".join([
    "        <li>El orden fijo de las cláusulas es SELECT-FROM-WHERE-GROUP BY-HAVING-ORDER BY.</li>",
    "        <li>Un JOIN explícito (INNER/LEFT/RIGHT/FULL) siempre exige su cláusula ON.</li>",
    "        <li>El error de cláusulas fuera de orden es de SINTAXIS: el motor no llega a ejecutar nada.</li>",
])
step4_new = (
    '<span class="kicker">Lo esencial</span>\n'
    '      <h2>Para recordar</h2>\n'
    '      <ul class="clean">\n' + step4_items + '\n      </ul>\n'
    '      <div class="callout"><div class="ic">\U0001f3af</div><div><b>Siguiente:</b> Tema 5.2.2 — Errores lógicos / runtime (columna ambigua, GROUP BY inválido).</div></div>'
)
html = sub_block(html, '<span class="kicker">Lo esencial</span>', r"<b>Siguiente:</b>.*?</div></div>", step4_new, "5.2.1 step4")

tail = 'window.Xp.init({id:"its-bd-5.2.1", title:"Errores de sintaxis en SELECT y JOIN"});\n'
tail += "QuizSort('#sort1', {\n"
tail += "  items: [\n"
tail += "    {label:'SELECT marca FROM vehiculos GROUP BY marca ORDER BY marca;', cat:'ok'},\n"
tail += "    {label:'SELECT marca FROM vehiculos ORDER BY marca GROUP BY marca;', cat:'error'},\n"
tail += "    {label:'SELECT e.nombre FROM empleados e INNER JOIN sucursales s ON e.id_sucursal = s.id_sucursal;', cat:'ok'},\n"
tail += "    {label:'SELECT e.nombre FROM empleados e INNER JOIN sucursales s;', cat:'error'},\n"
tail += "    {label:'SELECT marca, modelo FROM vehiculos WHERE precio > 200000;', cat:'ok'},\n"
tail += "  ],\n"
tail += "  cats: [ {id:'ok', label:'Correcta'}, {id:'error', label:'Error de sintaxis'} ],\n"
tail += "  hint: 'Revisa el orden SELECT-FROM-WHERE-GROUP BY-HAVING-ORDER BY, y que todo JOIN explícito tenga su ON.'\n"
tail += "});\n"
tail += 'makeExercise("#ex1", {\n'
tail += '  starter: ' + json.dumps("SELECT id_sucursal, COUNT(*) AS n\nFROM empleados\nORDER BY id_sucursal\nGROUP BY id_sucursal;") + ',\n'
tail += '  solution: ' + json.dumps("SELECT id_sucursal, COUNT(*) AS n\nFROM empleados\nGROUP BY id_sucursal\nORDER BY id_sucursal;") + ',\n'
tail += '  hint: "GROUP BY siempre va antes que ORDER BY."\n'
tail += '});\n'
tail += 'Deck.init(".frame");'

html = sub_block(html, 'window.Xp.init({id:"its-bd-2.1.4"', r'Deck\.init\("\.frame"\);', tail, "5.2.1 tail")

with open(dest1, "w", encoding="utf-8") as f:
    f.write(html)
print("OK 5.2.1 Errores de sintaxis en SELECT y JOIN.html")


# ============================================================
# 5.2.2: patrón práctico (makePlayground + makeExercise "corrige el error runtime"), copiado de 3.3.1
# ============================================================
dest2 = os.path.join(DEST_DIR, "5.2.2 Errores lógicos y runtime (columna ambigua, GROUP BY inválido).html")
subprocess.run(["python3", os.path.join(GEN, "refresh_shared_blocks.py"), DML_TEMPLATE, dest2], check=True)
with open(dest2, encoding="utf-8") as f:
    html = f.read()

html = re.sub(r"<title>.*?</title>", "<title>Errores lógicos y runtime en SELECT</title>", html, count=1)
html = re.sub(r'<span class="crumb">.*?</span>', '<span class="crumb">Unidad 5 · <b>Lección 5.2</b> › Tema 5.2.2</span>', html, count=1)

step1_new = (
    '<span class="kicker">Troubleshooting · Runtime en SELECT</span>\n'
    '      <h2>Consultas bien escritas que igual fallan</h2>\n'
    '      <p>Una consulta puede estar perfectamente escrita y aun así fallar al ejecutarse: una <b>columna ambigua</b> (el mismo nombre existe en varias tablas del JOIN) o una violación de las reglas de <b>GROUP BY</b> (una columna que no está agrupada ni agregada).</p>\n'
    '      <pre><code>SELECT nombre\n'
    'FROM empleados e JOIN sucursales s ON e.id_sucursal = s.id_sucursal;\n'
    '-- Error: la columna \'nombre\' es ambigua (existe en varias tablas).\n'
    '-- Usa alias.columna, p. ej. e.nombre.</code></pre>\n'
    '      <div class="callout"><div class="ic">\U0001f3af</div><div>Tanto <code>empleados</code> como <code>sucursales</code> tienen una columna <code>nombre</code>. Calificarla con su alias (<code>e.nombre</code> o <code>s.nombre</code>) resuelve la ambigüedad.</div></div>'
)
html = sub_block(html, '<span class="kicker">Agregación · Resumir muchas filas en una</span>', r"</div></div>\n      </div></section>", step1_new + "\n      </div></section>", "5.2.2 step1")

step2_new = (
    '<span class="kicker">Explóralo</span>\n'
    '      <h2>Ejecuta la consulta ambigua</h2>\n'
    '      <p>Ejecuta la consulta: verás el error real de columna ambigua. Después, corrígela calificando <code>nombre</code> con el alias que necesitas (<code>e.nombre</code>, el nombre del empleado).</p>\n'
    '      <div id="pg"></div>'
)
html = sub_block(html, '<span class="kicker">Explóralo</span>', r'<div id="pg"></div>', step2_new, "5.2.2 step2")

step3_new = (
    '<span class="kicker">Compruébalo tú</span>\n'
    '      <h2>Corrige el GROUP BY inválido</h2>\n'
    '      <p>La siguiente consulta intenta mostrar el <code>puesto</code> de cada grupo de empleados por sucursal, pero <code>puesto</code> no está agrupada ni agregada. Corrígela agregándola al GROUP BY, sin quitar ninguna columna del SELECT.</p>\n'
    '      <div id="ex1"></div>'
)
html = sub_block(html, '<span class="kicker">Compruébalo tú</span>', r'<div id="ex1"></div>', step3_new, "5.2.2 step3")

step4_items = "\n".join([
    "        <li>Una columna es AMBIGUA cuando su nombre existe en dos o más tablas del JOIN; se corrige calificándola con su alias.</li>",
    "        <li>Con GROUP BY, toda columna del SELECT que no esté agrupada debe estar dentro de una función de agregación.</li>",
    "        <li>Ambos son errores de RUNTIME: la consulta está bien escrita, pero el motor no puede resolverla.</li>",
])
step4_new = (
    '<span class="kicker">Lo esencial</span>\n'
    '      <h2>Para recordar</h2>\n'
    '      <ul class="clean">\n' + step4_items + '\n      </ul>\n'
    '      <div class="callout"><div class="ic">\U0001f3af</div><div><b>Siguiente:</b> Fin de la Lección 5.2. Tema 5.3.1 — Errores de sintaxis en INSERT / UPDATE / DELETE.</div></div>'
)
html = sub_block(html, '<span class="kicker">Lo esencial</span>', r"<b>Siguiente:</b>.*?</div></div>", step4_new, "5.2.2 step4")

tail = 'window.Xp.init({id:"its-bd-5.2.2", title:"Errores lógicos y runtime en SELECT"});\n'
tail += 'makePlayground("#pg", ' + json.dumps("SELECT nombre\nFROM empleados e JOIN sucursales s ON e.id_sucursal = s.id_sucursal;") + ');\n'
tail += 'makeExercise("#ex1", {\n'
tail += '  starter: ' + json.dumps("SELECT id_sucursal, puesto, COUNT(*) AS n\nFROM empleados\nGROUP BY id_sucursal;") + ',\n'
tail += '  solution: ' + json.dumps("SELECT id_sucursal, puesto, COUNT(*) AS n\nFROM empleados\nGROUP BY id_sucursal, puesto;") + ',\n'
tail += '  hint: "Agrega puesto también al GROUP BY."\n'
tail += '});\n'
tail += 'Deck.init(".frame");'

html = sub_block(html, 'window.Xp.init({id:"its-bd-3.3.1"', r'Deck\.init\("\.frame"\);', tail, "5.2.2 tail")

with open(dest2, "w", encoding="utf-8") as f:
    f.write(html)
print("OK 5.2.2 Errores lógicos y runtime (columna ambigua, GROUP BY inválido).html")
