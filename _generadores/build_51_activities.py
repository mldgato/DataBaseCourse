#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import re
import subprocess
import os
import json

ROOT = "/Users/mldgato/Library/CloudStorage/OneDrive-Personal/DataBaseCourse"
GEN = os.path.join(ROOT, "_generadores")
QUIZ_TEMPLATE = os.path.join(ROOT, "Unidad 2 - Gestión de Objetos con DDL/Actividades/2.1.4 DROP TABLE, TRUNCATE y DELETE.html")
DDL_TEMPLATE = os.path.join(ROOT, "Unidad 2 - Gestión de Objetos con DDL/Actividades/2.1.1 CREATE TABLE con sintaxis ANSI SQL.html")
DEST_DIR = os.path.join(ROOT, "Unidad 5 - Solución de Problemas/Actividades")
os.makedirs(DEST_DIR, exist_ok=True)


def sub_block(html, start_marker, end_marker_regex, replacement, label):
    pattern = re.escape(start_marker) + r".*?" + end_marker_regex
    new_html, n = re.subn(pattern, lambda m: replacement, html, count=1, flags=re.S)
    if n != 1:
        raise RuntimeError("No se pudo sustituir el bloque: " + label)
    return new_html


# ============================================================
# 5.1.1: patrón conceptual (QuizSort + makeExerciseDDL "corrige el error"), copiado de 2.1.4
# ============================================================
dest1 = os.path.join(DEST_DIR, "5.1.1 Errores de sintaxis comunes en DDL.html")
subprocess.run(["python3", os.path.join(GEN, "refresh_shared_blocks.py"), QUIZ_TEMPLATE, dest1], check=True)
with open(dest1, encoding="utf-8") as f:
    html = f.read()

html = re.sub(r"<title>.*?</title>", "<title>Errores de sintaxis comunes en DDL</title>", html, count=1)
html = re.sub(r'<span class="crumb">.*?</span>', '<span class="crumb">Unidad 5 · <b>Lección 5.1</b> › Tema 5.1.1</span>', html, count=1)

step1_new = (
    '<span class="kicker">Troubleshooting · Sintaxis en DDL</span>\n'
    '      <h2>Cuando el motor no logra leer la sentencia</h2>\n'
    '      <p>Un <b>error de sintaxis</b> ocurre antes de tocar la base de datos: el motor no entiende la estructura del texto. Los tres sospechosos más comunes en DDL: falta una coma, una palabra clave está mal escrita, o falta un paréntesis de cierre.</p>\n'
    '      <pre><code>CREATE TABLE promociones (\n'
    '  id_promocion INTEGER PRIMARY KEY\n'
    '  descripcion  VARCHAR(80) NOT NULL,\n'
    '  descuento_pct DECIMAL(5,2)\n'
    ');\n'
    '-- Falta una coma después de PRIMARY KEY.</code></pre>\n'
    '      <div class="callout warn"><div class="ic">⚠️</div><div>En SQL Server este mismo error se ve como <b>Msg 102, Level 15: Incorrect syntax near \'descripcion\'.</b> — el motor señala dónde se dio cuenta del problema, no siempre exactamente dónde está.</div></div>'
)
html = sub_block(html, '<span class="kicker">DDL · Eliminar</span>', r"</div></div>\n    </div></section>", step1_new + "\n    </div></section>", "5.1.1 step1")

step2_new = (
    '<span class="kicker">Encuéntralo</span>\n'
    '      <h2>¿Correcta o error de sintaxis?</h2>\n'
    '      <p>Clasifica cada sentencia según si el motor la puede leer sin problema.</p>\n'
    '      <div id="sort1"></div>'
)
html = sub_block(html, '<span class="kicker">Clasifícalos</span>', r'<div id="sort1"></div>', step2_new, "5.1.1 step2")

step3_new = (
    '<span class="kicker">Compruébalo tú</span>\n'
    '      <h2>Corrige el CREATE TABLE roto</h2>\n'
    '      <p>La siguiente sentencia para crear la tabla <code>promociones</code> tiene un error de sintaxis. Corrígela sin cambiar las columnas que describe.</p>\n'
    '      <div id="ex1"></div>'
)
html = sub_block(html, '<span class="kicker">Compruébalo tú</span>', r'<div id="ex1"></div>', step3_new, "5.1.1 step3")

step4_items = "\n".join([
    "        <li>Un error de SINTAXIS ocurre antes de ejecutar: el motor no entiende la estructura de la sentencia.</li>",
    "        <li>Los sospechosos más comunes: coma faltante entre columnas, palabra clave mal escrita, paréntesis sin cerrar.</li>",
    "        <li>El motor real (SQL Server) reporta un código (Msg NNNN) y un texto que señala dónde se dio cuenta del error.</li>",
])
step4_new = (
    '<span class="kicker">Lo esencial</span>\n'
    '      <h2>Para recordar</h2>\n'
    '      <ul class="clean">\n' + step4_items + '\n      </ul>\n'
    '      <div class="callout"><div class="ic">\U0001f3af</div><div><b>Siguiente:</b> Tema 5.1.2 — Errores en tiempo de ejecución (objeto ya existe, dependencias).</div></div>'
)
html = sub_block(html, '<span class="kicker">Lo esencial</span>', r"<b>Siguiente:</b>.*?</div></div>", step4_new, "5.1.1 step4")

tail = 'window.Xp.init({id:"its-bd-5.1.1", title:"Errores de sintaxis comunes en DDL"});\n'
tail += "QuizSort('#sort1', {\n"
tail += "  items: [\n"
tail += "    {label:'CREATE TABLE promos (id INTEGER PRIMARY KEY, nombre VARCHAR(50));', cat:'ok'},\n"
tail += "    {label:'CREATE TABLE promos (id INTEGER PRIMARY KEY nombre VARCHAR(50));', cat:'error'},\n"
tail += "    {label:'ALTER TABLE vehiculos ADD COLUMN garantia_meses INTEGER;', cat:'ok'},\n"
tail += "    {label:'ALTER TABLA vehiculos ADD COLUMN garantia_meses INTEGER;', cat:'error'},\n"
tail += "    {label:'DROP TABLE reporte_temp;', cat:'ok'},\n"
tail += "  ],\n"
tail += "  cats: [ {id:'ok', label:'Correcta'}, {id:'error', label:'Error de sintaxis'} ],\n"
tail += "  hint: 'Revisa comas entre columnas y que las palabras clave (TABLE, ALTER, ADD...) estén bien escritas.'\n"
tail += "});\n"
tail += 'makeExerciseDDL("#ex1", {\n'
tail += '  table: "promociones",\n'
tail += '  starter: ' + json.dumps("CREATE TABLE promociones (\n  id_promocion INTEGER PRIMARY KEY\n  descripcion  VARCHAR(80) NOT NULL,\n  descuento_pct DECIMAL(5,2)\n);") + ',\n'
tail += '  solution: ' + json.dumps("CREATE TABLE promociones (\n  id_promocion INTEGER PRIMARY KEY,\n  descripcion  VARCHAR(80) NOT NULL,\n  descuento_pct DECIMAL(5,2)\n);") + ',\n'
tail += '  hint: "Falta una coma justo después de PRIMARY KEY."\n'
tail += '});\n'
tail += 'Deck.init(".frame");'

html = sub_block(html, 'window.Xp.init({id:"its-bd-2.1.4"', r'Deck\.init\("\.frame"\);', tail, "5.1.1 tail")

with open(dest1, "w", encoding="utf-8") as f:
    f.write(html)
print("OK 5.1.1 Errores de sintaxis comunes en DDL.html")


# ============================================================
# 5.1.2: patrón práctico (makePlayground + makeExerciseDDL "orden correcto"), copiado de 2.1.1
# ============================================================
dest2 = os.path.join(DEST_DIR, "5.1.2 Errores en tiempo de ejecución (objeto ya existe, dependencias).html")
subprocess.run(["python3", os.path.join(GEN, "refresh_shared_blocks.py"), DDL_TEMPLATE, dest2], check=True)
with open(dest2, encoding="utf-8") as f:
    html = f.read()

html = re.sub(r"<title>.*?</title>", "<title>Errores en tiempo de ejecución (DDL)</title>", html, count=1)
html = re.sub(r'<span class="crumb">.*?</span>', '<span class="crumb">Unidad 5 · <b>Lección 5.1</b> › Tema 5.1.2</span>', html, count=1)

step1_new = (
    '<span class="kicker">Troubleshooting · Runtime en DDL</span>\n'
    '      <h2>Cuando la sentencia es válida, pero no se puede aplicar</h2>\n'
    '      <p>Un <b>error en tiempo de ejecución</b> ocurre con una sentencia perfectamente escrita: el motor la entiende, pero no puede aplicarla por el estado actual de la base de datos. Las tres causas más comunes en DDL: el objeto ya existe, el objeto no existe, o hay una dependencia que lo impide.</p>\n'
    '      <div class="callout"><div class="ic">🔗</div><div><code>sucursales</code> es la tabla \'abuela\' de AutoPrisma: <code>empleados</code> y <code>vehiculos</code> la referencian, y <code>ventas</code> referencia a ambas. Eliminarla directamente siempre se rechaza, tenga o no filas.</div></div>'
)
html = sub_block(html, '<span class="kicker">DDL · Creación de tablas</span>', r"</div></div>\n    </div></section>", step1_new + "\n    </div></section>", "5.1.2 step1")

step2_new = (
    '<span class="kicker">Explóralo</span>\n'
    '      <h2>Ejecuta el DROP bloqueado</h2>\n'
    '      <p>Ejecuta la sentencia: verás el error real que produce la dependencia. Después, en el mismo panel, escribe las cuatro sentencias necesarias (en el orden correcto) para eliminar <code>sucursales</code> por completo.</p>\n'
    '      <div id="pg"></div>'
)
html = sub_block(html, '<span class="kicker">Referencia</span>', r'<div id="pg"></div>', step2_new, "5.1.2 step2")

step3_new = (
    '<span class="kicker">Compruébalo tú</span>\n'
    '      <h2>Elimina <code>sucursales</code> sin errores</h2>\n'
    '      <p>Escribe todas las sentencias <code>DROP TABLE</code> necesarias, en el orden correcto, para que <code>sucursales</code> quede eliminada sin que ninguna dependencia lo bloquee. Separa cada sentencia con <code>;</code>.</p>\n'
    '      <div id="ex1"></div>'
)
html = sub_block(html, '<span class="kicker">Compruébalo tú</span>', r'<div id="ex1"></div>', step3_new, "5.1.2 step3")

step4_items = "\n".join([
    "        <li>Un error de RUNTIME ocurre con una sentencia bien escrita que el motor no puede aplicar por el estado de la base de datos.</li>",
    "        <li>No se puede eliminar una tabla mientras otra tenga una FK que la referencie, tenga o no filas.</li>",
    "        <li>El orden correcto para eliminar tablas relacionadas va de 'nieta' a 'abuela'.</li>",
])
step4_new = (
    '<span class="kicker">Lo esencial</span>\n'
    '      <h2>Para recordar</h2>\n'
    '      <ul class="clean">\n' + step4_items + '\n      </ul>\n'
    '      <div class="callout"><div class="ic">\U0001f3af</div><div><b>Siguiente:</b> Fin de la Lección 5.1. Tema 5.2.1 — Errores de sintaxis en SELECT / JOIN.</div></div>'
)
html = sub_block(html, '<span class="kicker">Lo esencial</span>', r"<b>Siguiente:</b>.*?</div></div>", step4_new, "5.1.2 step4")

tail = 'window.Xp.init({id:"its-bd-5.1.2", title:"Errores en tiempo de ejecución (DDL)"});\n'
tail += 'makePlayground("#pg", ' + json.dumps("DROP TABLE sucursales;") + ');\n'
tail += 'makeExerciseDDL("#ex1", {\n'
tail += '  table: "sucursales",\n'
tail += '  starter: ' + json.dumps("DROP TABLE sucursales;") + ',\n'
tail += '  solution: ' + json.dumps("DROP TABLE ventas;\nDROP TABLE vehiculos;\nDROP TABLE empleados;\nDROP TABLE sucursales;") + ',\n'
tail += '  hint: "Primero ventas, luego vehiculos y empleados, y al final sucursales."\n'
tail += '});\n'
tail += 'Deck.init(".frame");'

html = sub_block(html, 'window.Xp.init({id:"its-bd-2.1.1"', r'Deck\.init\("\.frame"\);', tail, "5.1.2 tail")

with open(dest2, "w", encoding="utf-8") as f:
    f.write(html)
print("OK 5.1.2 Errores en tiempo de ejecución (objeto ya existe, dependencias).html")
