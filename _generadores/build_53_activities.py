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
# 5.3.1: patrón conceptual (QuizSort + makeExerciseDML "corrige el error"), copiado de 2.1.4
# ============================================================
dest1 = os.path.join(DEST_DIR, "5.3.1 Errores de sintaxis en INSERT, UPDATE y DELETE.html")
subprocess.run(["python3", os.path.join(GEN, "refresh_shared_blocks.py"), QUIZ_TEMPLATE, dest1], check=True)
with open(dest1, encoding="utf-8") as f:
    html = f.read()

html = re.sub(r"<title>.*?</title>", "<title>Errores de sintaxis en INSERT, UPDATE y DELETE</title>", html, count=1)
html = re.sub(r'<span class="crumb">.*?</span>', '<span class="crumb">Unidad 5 · <b>Lección 5.3</b> › Tema 5.3.1</span>', html, count=1)

step1_new = (
    '<span class="kicker">Troubleshooting · Sintaxis en DML</span>\n'
    '      <h2>La palabra conectora que casi siempre falta</h2>\n'
    '      <p>Cada sentencia DML tiene una palabra clave obligatoria que conecta con el nombre de la tabla: <code>INTO</code> en INSERT, <code>SET</code> en UPDATE (entre la tabla y las columnas), y <code>FROM</code> en DELETE. Olvidarla es el error de sintaxis más común en DML.</p>\n'
    '      <pre><code>UPDATE vehiculos\n'
    'WHERE id_vehiculo = 1\n'
    'disponible = 0;\n'
    '-- Error: se esperaba SET después de UPDATE vehiculos.</code></pre>\n'
    '      <div class="callout warn"><div class="ic">⚠️</div><div>El orden correcto es siempre <code>UPDATE tabla SET columna = valor WHERE condición</code> — SET antes que WHERE, nunca al revés.</div></div>'
)
html = sub_block(html, '<span class="kicker">DDL · Eliminar</span>', r"</div></div>\n    </div></section>", step1_new + "\n    </div></section>", "5.3.1 step1")

step2_new = (
    '<span class="kicker">Encuéntralo</span>\n'
    '      <h2>¿Correcta o error de sintaxis?</h2>\n'
    '      <p>Clasifica cada sentencia según si el motor la puede leer sin problema.</p>\n'
    '      <div id="sort1"></div>'
)
html = sub_block(html, '<span class="kicker">Clasifícalos</span>', r'<div id="sort1"></div>', step2_new, "5.3.1 step2")

step3_new = (
    '<span class="kicker">Compruébalo tú</span>\n'
    '      <h2>Corrige el UPDATE roto</h2>\n'
    '      <p>La siguiente sentencia intenta marcar como no disponible el vehículo 6, pero tiene un error de sintaxis. Corrígela sin cambiar lo que hace.</p>\n'
    '      <div id="ex1"></div>'
)
html = sub_block(html, '<span class="kicker">Compruébalo tú</span>', r'<div id="ex1"></div>', step3_new, "5.3.1 step3")

step4_items = "\n".join([
    "        <li>INSERT necesita INTO; UPDATE necesita SET (antes que WHERE); DELETE necesita FROM.</li>",
    "        <li>En INSERT, el número de valores debe coincidir exactamente con el número de columnas indicadas.</li>",
    "        <li>Estos errores son de SINTAXIS: el motor no llega a intentar modificar ninguna fila.</li>",
])
step4_new = (
    '<span class="kicker">Lo esencial</span>\n'
    '      <h2>Para recordar</h2>\n'
    '      <ul class="clean">\n' + step4_items + '\n      </ul>\n'
    '      <div class="callout"><div class="ic">\U0001f3af</div><div><b>Siguiente:</b> Tema 5.3.2 — Errores runtime (violación de FK, NOT NULL, tipo de dato).</div></div>'
)
html = sub_block(html, '<span class="kicker">Lo esencial</span>', r"<b>Siguiente:</b>.*?</div></div>", step4_new, "5.3.1 step4")

tail = 'window.Xp.init({id:"its-bd-5.3.1", title:"Errores de sintaxis en INSERT, UPDATE y DELETE"});\n'
tail += "QuizSort('#sort1', {\n"
tail += "  items: [\n"
tail += "    {label:'INSERT INTO clientes (id_cliente, nombre, ciudad) VALUES (6, \\'Diana\\', \\'Antigua\\');', cat:'ok'},\n"
tail += "    {label:'INSERT INTO clientes (id_cliente, nombre, ciudad) (6, \\'Diana\\', \\'Antigua\\');', cat:'error'},\n"
tail += "    {label:'UPDATE vehiculos SET disponible = 0 WHERE id_vehiculo = 1;', cat:'ok'},\n"
tail += "    {label:'UPDATE vehiculos WHERE id_vehiculo = 1 disponible = 0;', cat:'error'},\n"
tail += "    {label:'DELETE ventas WHERE id_venta = 4;', cat:'error'},\n"
tail += "  ],\n"
tail += "  cats: [ {id:'ok', label:'Correcta'}, {id:'error', label:'Error de sintaxis'} ],\n"
tail += "  hint: 'Revisa la palabra conectora de cada sentencia: INTO (INSERT), SET (UPDATE), FROM (DELETE).'\n"
tail += "});\n"
tail += 'makeExerciseDML("#ex1", {\n'
tail += '  table: "vehiculos",\n'
tail += '  starter: ' + json.dumps("UPDATE vehiculos\nWHERE id_vehiculo = 6\ndisponible = 0;") + ',\n'
tail += '  solution: ' + json.dumps("UPDATE vehiculos SET disponible = 0 WHERE id_vehiculo = 6;") + ',\n'
tail += '  hint: "Falta la palabra SET antes de disponible = 0, y debe ir antes que WHERE."\n'
tail += '});\n'
tail += 'Deck.init(".frame");'

html = sub_block(html, 'window.Xp.init({id:"its-bd-2.1.4"', r'Deck\.init\("\.frame"\);', tail, "5.3.1 tail")

with open(dest1, "w", encoding="utf-8") as f:
    f.write(html)
print("OK 5.3.1 Errores de sintaxis en INSERT, UPDATE y DELETE.html")


# ============================================================
# 5.3.2: patrón práctico (makePlayground + makeExerciseDML "corrige el error runtime"), copiado de 3.3.1
# ============================================================
dest2 = os.path.join(DEST_DIR, "5.3.2 Errores runtime (violación de FK, NOT NULL, tipo de dato).html")
subprocess.run(["python3", os.path.join(GEN, "refresh_shared_blocks.py"), DML_TEMPLATE, dest2], check=True)
with open(dest2, encoding="utf-8") as f:
    html = f.read()

html = re.sub(r"<title>.*?</title>", "<title>Errores runtime en DML (FK, NOT NULL, tipo)</title>", html, count=1)
html = re.sub(r'<span class="crumb">.*?</span>', '<span class="crumb">Unidad 5 · <b>Lección 5.3</b> › Tema 5.3.2</span>', html, count=1)

step1_new = (
    '<span class="kicker">Troubleshooting · Runtime en DML</span>\n'
    '      <h2>Sentencias bien escritas que violan una restricción</h2>\n'
    '      <p>Una sentencia DML puede estar perfectamente escrita y aun así fallar: una clave foránea que no existe, una columna obligatoria sin valor, o un tipo de dato incompatible. En SQL Server, la violación de FOREIGN KEY se reporta con el código <b>Msg 547</b>, tanto al insertar como al eliminar.</p>\n'
    '      <pre><code>INSERT INTO empleados (id_empleado, nombre, puesto, id_sucursal, comision_pct)\n'
    'VALUES (7, \'Gaby Ruiz\', \'Vendedor\', 9, 3);\n'
    '-- Error: no existe una sucursal con id_sucursal = 9.\n'
    '-- SQL Server: Msg 547, Level 16: The INSERT statement conflicted with\n'
    '-- the FOREIGN KEY constraint.</code></pre>\n'
    '      <div class="callout"><div class="ic">\U0001f517</div><div>AutoPrisma solo tiene sucursales 1, 2 y 3. Antes de insertar un empleado con id_sucursal = 9, esa sucursal tendría que existir.</div></div>'
)
html = sub_block(html, '<span class="kicker">Agregación · Resumir muchas filas en una</span>', r"</div></div>\n      </div></section>", step1_new + "\n      </div></section>", "5.3.2 step1")

step2_new = (
    '<span class="kicker">Explóralo</span>\n'
    '      <h2>Ejecuta el INSERT bloqueado</h2>\n'
    '      <p>Ejecuta la sentencia: verás el error real de clave foránea. Después, corrígela cambiando el <code>id_sucursal</code> por una sucursal que sí exista (1, 2 o 3).</p>\n'
    '      <div id="pg"></div>'
)
html = sub_block(html, '<span class="kicker">Explóralo</span>', r'<div id="pg"></div>', step2_new, "5.3.2 step2")

step3_new = (
    '<span class="kicker">Compruébalo tú</span>\n'
    '      <h2>Corrige la violación de NOT NULL</h2>\n'
    '      <p>AutoPrisma quiere registrar una nueva sucursal en Chiquimula, pero la siguiente sentencia deja sin valor una columna obligatoria. Corrígela agregando el valor que falta (usa \'Chiquimula\' como ciudad).</p>\n'
    '      <div id="ex1"></div>'
)
html = sub_block(html, '<span class="kicker">Compruébalo tú</span>', r'<div id="ex1"></div>', step3_new, "5.3.2 step3")

step4_items = "\n".join([
    "        <li>Violación de FOREIGN KEY: el valor de la FK no existe en la tabla referenciada (INSERT/UPDATE), o la fila padre todavía tiene dependientes (DELETE). En SQL Server: Msg 547.</li>",
    "        <li>Violación de NOT NULL: una columna obligatoria se queda sin valor. En SQL Server: Msg 515.</li>",
    "        <li>Error de tipo de dato: el valor no coincide con el tipo declarado de la columna.</li>",
    "        <li>Ante cualquiera, el método es: identificar la restricción violada y después la tabla/columna exacta que señala el mensaje.</li>",
])
step4_new = (
    '<span class="kicker">Lo esencial</span>\n'
    '      <h2>Para recordar</h2>\n'
    '      <ul class="clean">\n' + step4_items + '\n      </ul>\n'
    '      <div class="callout"><div class="ic">\U0001f3af</div><div><b>Siguiente:</b> Fin de la Lección 5.3, de la Unidad 5 y del curso.</div></div>'
)
html = sub_block(html, '<span class="kicker">Lo esencial</span>', r"<b>Siguiente:</b>.*?</div></div>", step4_new, "5.3.2 step4")

tail = 'window.Xp.init({id:"its-bd-5.3.2", title:"Errores runtime en DML (FK, NOT NULL, tipo)"});\n'
tail += "makePlayground(\"#pg\", " + json.dumps("INSERT INTO empleados (id_empleado, nombre, puesto, id_sucursal, comision_pct)\nVALUES (7, 'Gaby Ruiz', 'Vendedor', 9, 3);") + ");\n"
tail += 'makeExerciseDML("#ex1", {\n'
tail += '  table: "sucursales",\n'
tail += '  starter: ' + json.dumps("INSERT INTO sucursales (id_sucursal, nombre)\nVALUES (4, 'AutoPrisma Este');") + ',\n'
tail += '  solution: ' + json.dumps("INSERT INTO sucursales (id_sucursal, nombre, ciudad)\nVALUES (4, 'AutoPrisma Este', 'Chiquimula');") + ',\n'
tail += '  hint: "Falta el valor de ciudad, tanto en la lista de columnas como en VALUES."\n'
tail += '});\n'
tail += 'Deck.init(".frame");'

html = sub_block(html, 'window.Xp.init({id:"its-bd-3.3.1"', r'Deck\.init\("\.frame"\);', tail, "5.3.2 tail")

with open(dest2, "w", encoding="utf-8") as f:
    f.write(html)
print("OK 5.3.2 Errores runtime (violación de FK, NOT NULL, tipo de dato).html")
