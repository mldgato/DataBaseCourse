#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import re
import subprocess
import os
import json

ROOT = "/Users/mldgato/Library/CloudStorage/OneDrive-Personal/DataBaseCourse"
GEN = os.path.join(ROOT, "_generadores")
DML_TEMPLATE = os.path.join(ROOT, "Unidad 3 - Recuperación de Datos/Actividades/3.3.1 COUNT, SUM, AVG, MIN, MAX.html")
QUIZ_TEMPLATE = os.path.join(ROOT, "Unidad 2 - Gestión de Objetos con DDL/Actividades/2.1.4 DROP TABLE, TRUNCATE y DELETE.html")
DEST_DIR = os.path.join(ROOT, "Unidad 4 - Manipulación de Datos con DML/Actividades")

os.makedirs(DEST_DIR, exist_ok=True)


# ============================================================
# 4.3.1 y 4.3.3: patrón DML (playground + makeExerciseDML), igual que 4.1/4.2
# ============================================================
DML_TOPICS = [
    {
        "file": "4.3.1 DELETE con WHERE.html",
        "id": "its-bd-4.3.1",
        "title": "DELETE con WHERE",
        "crumb": 'Unidad 4 · <b>Lección 4.3</b> › Tema 4.3.1',
        "badge": ("practica", "● Práctica con datos"),
        "step1": {
            "kicker": "DML · Eliminar filas que ya existen",
            "h2": "DELETE quita filas por completo",
            "p": 'DELETE elimina filas que ya existen (no las modifica, como UPDATE, ni las agrega, como INSERT). WHERE decide cuáles — el mismo WHERE que ya conoces de SELECT y UPDATE.',
            "code": "DELETE FROM ventas\nWHERE id_venta = 4;",
            "callout_icon": "🗑️",
            "callout": "Es como depurar un archivero: se revisa cada carpeta contra un criterio y se retiran del archivero solo las que cumplen — las demás se quedan donde están.",
        },
        "step2": {
            "kicker": "Explóralo",
            "h2": "Ejecuta el DELETE",
            "p": "Ejecuta la sentencia (elimina las ventas con precio_venta menor a 145000). Después, prueba cambiar la condición del WHERE y vuelve a ejecutar.",
        },
        "step3": {
            "kicker": "Compruébalo tú",
            "h2": "Elimina una venta",
            "p": 'Elimina de <code>ventas</code> la venta con <code>id_venta = 4</code>.',
            "table": "ventas",
            "starter": "-- escribe aquí tu DELETE",
            "solution": "DELETE FROM ventas WHERE id_venta = 4;",
            "hint": "DELETE FROM ventas WHERE id_venta = 4",
        },
        "step4": {
            "kicker": "Lo esencial",
            "h2": "Para recordar",
            "items": [
                "DELETE FROM tabla WHERE condición: elimina filas, sin SET (no hay valores que cambiar).",
                "El WHERE de DELETE admite las mismas condiciones que el de SELECT y UPDATE.",
                "DELETE puede eliminar varias filas en una sola sentencia.",
                "Un WHERE que no coincide con ninguna fila no es un error: solo elimina 0 filas.",
            ],
            "next": "Tema 4.3.2 — DELETE vs. TRUNCATE vs. DROP.",
        },
        "playground_sql": "DELETE FROM ventas\nWHERE precio_venta < 145000;",
    },
    {
        "file": "4.3.3 DELETE e integridad referencial.html",
        "id": "its-bd-4.3.3",
        "title": "DELETE e integridad referencial",
        "crumb": 'Unidad 4 · <b>Lección 4.3</b> › Tema 4.3.3',
        "badge": ("practica", "● Práctica con datos"),
        "step1": {
            "kicker": "DML · Integridad referencial",
            "h2": "No se puede eliminar una fila referenciada",
            "p": 'Si otra tabla todavía referencia una fila por clave foránea, el motor rechaza el DELETE — eliminarla dejaría esa clave foránea apuntando a nada.',
            "code": "-- La sucursal 1 tiene empleados asignados: se rechaza\nDELETE FROM sucursales\nWHERE id_sucursal = 1;",
            "callout_icon": "🔗",
            "callout": "Es como cerrar una sucursal física: no se puede desaparecer el edificio si todavía hay empleados asignados — primero hay que reubicarlos, y solo entonces cerrar la sucursal.",
        },
        "step2": {
            "kicker": "Explóralo",
            "h2": "Elimina en cascada, en el orden correcto",
            "p": "Ejecuta el script (elimina primero las ventas y vehículos de la sucursal 3, después sus empleados, y al final la sucursal). Prueba quitar alguna línea para ver el error de integridad referencial.",
        },
        "step3": {
            "kicker": "Compruébalo tú",
            "h2": "Elimina la sucursal 3 por completo",
            "p": 'Elimina la sucursal <code>id_sucursal = 3</code> de AutoPrisma, junto con sus filas dependientes (ventas de sus vehículos, sus vehículos y sus empleados), en el orden correcto. Escribe todas las sentencias necesarias, separadas por <code>;</code>.',
            "table": "sucursales",
            "starter": "-- escribe aquí las sentencias DELETE necesarias, en orden",
            "solution": "DELETE FROM ventas WHERE id_vehiculo IN (SELECT id_vehiculo FROM vehiculos WHERE id_sucursal = 3);\nDELETE FROM vehiculos WHERE id_sucursal = 3;\nDELETE FROM empleados WHERE id_sucursal = 3;\nDELETE FROM sucursales WHERE id_sucursal = 3;",
            "hint": "Primero ventas, luego vehiculos, luego empleados, y al final sucursales.",
        },
        "step4": {
            "kicker": "Lo esencial",
            "h2": "Para recordar",
            "items": [
                "No se puede eliminar una fila si otra tabla todavía la referencia por clave foránea.",
                "Para eliminarla, hay que resolver primero las filas dependientes (de hijo a padre) — al revés del orden de INSERT.",
                "Un motor real permite ON DELETE CASCADE para automatizar esto; este simulador lo exige explícito.",
                "Antes de un DELETE en una tabla 'padre', conviene revisar con SELECT si hay filas dependientes.",
            ],
            "next": "Fin de la Lección 4.3 y de la Unidad 4 (Manipulación de Datos con DML).",
        },
        "playground_sql": "DELETE FROM ventas WHERE id_vehiculo IN (SELECT id_vehiculo FROM vehiculos WHERE id_sucursal = 3);\nDELETE FROM vehiculos WHERE id_sucursal = 3;\nDELETE FROM empleados WHERE id_sucursal = 3;\nDELETE FROM sucursales WHERE id_sucursal = 3;",
    },
]

for t in DML_TOPICS:
    dest = os.path.join(DEST_DIR, t["file"])
    subprocess.run(["python3", os.path.join(GEN, "refresh_shared_blocks.py"), DML_TEMPLATE, dest], check=True)
    with open(dest, encoding="utf-8") as f:
        html = f.read()

    html = html.replace("<title>COUNT, SUM, AVG, MIN, MAX</title>", "<title>" + t["title"] + "</title>")
    html = re.sub(r'<span class="crumb">.*?</span>', '<span class="crumb">' + t["crumb"] + '</span>', html, count=1)
    html = re.sub(r'<span class="badge practica">.*?</span>', '<span class="badge ' + t["badge"][0] + '">' + t["badge"][1] + '</span>', html, count=1)

    step1_new = (
        '<span class="kicker">' + t["step1"]["kicker"] + '</span>\n'
        '      <h2>' + t["step1"]["h2"] + '</h2>\n'
        '      <p>' + t["step1"]["p"] + '</p>\n'
        '      <pre><code>' + t["step1"]["code"].replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;") + '</code></pre>\n'
        '      <div class="callout"><div class="ic">' + t["step1"]["callout_icon"] + '</div><div>' + t["step1"]["callout"] + '</div></div>'
    )
    html = re.sub(
        r'<span class="kicker">Agregación · Resumir muchas filas en una</span>.*?</div></div>\n      </div></section>',
        step1_new + '\n      </div></section>',
        html, count=1, flags=re.S,
    )

    step2_new = (
        '<span class="kicker">' + t["step2"]["kicker"] + '</span>\n'
        '      <h2>' + t["step2"]["h2"] + '</h2>\n'
        '      <p>' + t["step2"]["p"] + '</p>\n'
        '      <div id="pg"></div>'
    )
    html = re.sub(
        r'<span class="kicker">Explóralo</span>.*?<div id="pg"></div>',
        step2_new,
        html, count=1, flags=re.S,
    )

    step3_new = (
        '<span class="kicker">' + t["step3"]["kicker"] + '</span>\n'
        '      <h2>' + t["step3"]["h2"] + '</h2>\n'
        '      <p>' + t["step3"]["p"] + '</p>\n'
        '      <div id="ex1"></div>'
    )
    html = re.sub(
        r'<span class="kicker">Compruébalo tú</span>.*?<div id="ex1"></div>',
        step3_new,
        html, count=1, flags=re.S,
    )

    items_html = "\n".join("        <li>" + it + "</li>" for it in t["step4"]["items"])
    step4_new = (
        '<span class="kicker">' + t["step4"]["kicker"] + '</span>\n'
        '      <h2>' + t["step4"]["h2"] + '</h2>\n'
        '      <ul class="clean">\n' + items_html + '\n      </ul>\n'
        '      <div class="callout"><div class="ic">\U0001f3af</div><div><b>Siguiente:</b> ' + t["step4"]["next"] + '</div></div>'
    )
    html = re.sub(
        r'<span class="kicker">Lo esencial</span>.*?<b>Siguiente:</b>.*?</div></div>',
        step4_new,
        html, count=1, flags=re.S,
    )

    s3 = t["step3"]
    tail = 'window.Xp.init({id:"' + t["id"] + '", title:"' + t["title"] + '"});\n'
    tail += 'makePlayground("#pg", ' + json.dumps(t["playground_sql"]) + ');\n'
    tail += 'makeExerciseDML("#ex1", {\n'
    tail += '  table: ' + json.dumps(s3["table"]) + ',\n'
    tail += '  starter: ' + json.dumps(s3["starter"]) + ',\n'
    tail += '  solution: ' + json.dumps(s3["solution"]) + ',\n'
    tail += '  hint: ' + json.dumps(s3["hint"]) + '\n'
    tail += '});\n'
    tail += 'Deck.init(".frame");'

    html = re.sub(
        r'window\.Xp\.init\(\{id:"its-bd-3\.3\.1".*?Deck\.init\("\.frame"\);',
        lambda m: tail,
        html, count=1, flags=re.S,
    )

    with open(dest, "w", encoding="utf-8") as f:
        f.write(html)
    print("OK", t["file"])


# ============================================================
# 4.3.2: patrón conceptual (QuizSort + makeExerciseDDL), copiado de 2.1.4
# ============================================================
dest2 = os.path.join(DEST_DIR, "4.3.2 DELETE vs. TRUNCATE vs. DROP.html")
subprocess.run(["python3", os.path.join(GEN, "refresh_shared_blocks.py"), QUIZ_TEMPLATE, dest2], check=True)
with open(dest2, encoding="utf-8") as f:
    html = f.read()

html = re.sub(r"<title>.*?</title>", "<title>DELETE vs. TRUNCATE vs. DROP</title>", html, count=1)
html = re.sub(r'<span class="crumb">.*?</span>', '<span class="crumb">Unidad 4 · <b>Lección 4.3</b> › Tema 4.3.2</span>', html, count=1)

step1_new = (
    '<span class="kicker">DML vs. DDL · Tres formas de eliminar</span>\n'
    '      <h2>Tres comandos que no son lo mismo</h2>\n'
    '      <p><code>DELETE</code>, <code>TRUNCATE TABLE</code> y <code>DROP TABLE</code> pueden dejar una tabla sin datos, pero su alcance es muy distinto: filas específicas, todos los datos, o la tabla entera.</p>\n'
    '      <div class="callout warn"><div class="ic">⚠️</div><div><code>DELETE</code> (DML) saca solo algunas carpetas del archivero, una a una, con WHERE. <code>TRUNCATE</code> (DDL) vacía todas las carpetas de un golpe, pero deja el mueble. <code>DROP</code> (DDL) demuele el archivero completo, mueble incluido.</div></div>'
)
html = re.sub(
    r'<span class="kicker">DDL · Eliminar</span>.*?</div></div>\n    </div></section>',
    step1_new + '\n    </div></section>',
    html, count=1, flags=re.S,
)

step2_new = (
    '<span class="kicker">Clasifícalos</span>\n'
    '      <h2>¿DELETE, TRUNCATE o DROP?</h2>\n'
    '      <p>Relaciona cada situación de AutoPrisma con el comando correcto.</p>\n'
    '      <div id="sort1"></div>'
)
html = re.sub(
    r'<span class="kicker">Clasifícalos</span>.*?<div id="sort1"></div>',
    step2_new,
    html, count=1, flags=re.S,
)

step3_new = (
    '<span class="kicker">Compruébalo tú</span>\n'
    '      <h2>Elimina la tabla <code>reporte_temp</code> por completo</h2>\n'
    '      <p>Ya existe una tabla temporal <code>reporte_temp</code> que ya no se necesita, ni siquiera su estructura. Escribe la sentencia para eliminarla por completo.</p>\n'
    '      <div id="ex1"></div>'
)
html = re.sub(
    r'<span class="kicker">Compruébalo tú</span>.*?<div id="ex1"></div>',
    step3_new,
    html, count=1, flags=re.S,
)

step4_items = "\n".join([
    "        <li><code>DELETE FROM tabla WHERE ...</code>: elimina filas específicas (DML). Admite WHERE.</li>",
    "        <li><code>TRUNCATE TABLE tabla</code>: vacía TODAS las filas de un golpe (DDL). No admite WHERE.</li>",
    "        <li><code>DROP TABLE tabla</code>: elimina la tabla por completo, estructura incluida (DDL). No admite WHERE.</li>",
    "        <li>Las tres pueden verse bloqueadas por integridad referencial, si otra tabla depende de la que se intenta afectar.</li>",
])
step4_new = (
    '<span class="kicker">Lo esencial</span>\n'
    '      <h2>Para recordar</h2>\n'
    '      <ul class="clean">\n' + step4_items + '\n      </ul>\n'
    '      <div class="callout"><div class="ic">\U0001f3af</div><div><b>Siguiente:</b> Tema 4.3.3 — DELETE e integridad referencial.</div></div>'
)
html = re.sub(
    r'<span class="kicker">Lo esencial</span>.*?<b>Siguiente:</b>.*?</div></div>',
    step4_new,
    html, count=1, flags=re.S,
)

tail = 'window.Xp.init({id:"its-bd-4.3.2", title:"DELETE vs. TRUNCATE vs. DROP"});\n'
tail += "QuizSort('#sort1', {\n"
tail += "  items: [\n"
tail += "    {label:'Elimina solo las ventas del mes pasado, dejando las demás intactas.', cat:'delete'},\n"
tail += "    {label:'Vacía por completo la tabla ventas, pero se sigue usando después.', cat:'truncate'},\n"
tail += "    {label:'Elimina la tabla temporal reporte_temp, que ya no se necesita ni siquiera como estructura.', cat:'drop'},\n"
tail += "    {label:'Admite una cláusula WHERE para elegir qué filas se van.', cat:'delete'},\n"
tail += "    {label:'Es un comando de DML, no de DDL.', cat:'delete'},\n"
tail += "  ],\n"
tail += "  cats: [ {id:'delete', label:'DELETE'}, {id:'truncate', label:'TRUNCATE TABLE'}, {id:'drop', label:'DROP TABLE'} ],\n"
tail += "  hint: 'Repasa la tabla comparativa de la teoría 4.3.2.'\n"
tail += "});\n"
tail += 'var baseConTemp43 = SQLMini.cloneDB(AUTOPRISMA);\n'
tail += 'SQLMini.execute("CREATE TABLE reporte_temp (id INTEGER PRIMARY KEY, nota VARCHAR(50));", baseConTemp43);\n'
tail += 'makeExerciseDDL("#ex1", {\n'
tail += '  table: "reporte_temp",\n'
tail += '  baseDB: baseConTemp43,\n'
tail += '  starter: "-- escribe la sentencia para eliminar la tabla\\n",\n'
tail += '  solution: "DROP TABLE reporte_temp;",\n'
tail += '  hint: "Usa DROP TABLE reporte_temp;"\n'
tail += '});\n'
tail += 'Deck.init(".frame");'

html = re.sub(
    r'window\.Xp\.init\(\{id:"its-bd-2\.1\.4".*?Deck\.init\("\.frame"\);',
    lambda m: tail,
    html, count=1, flags=re.S,
)

with open(dest2, "w", encoding="utf-8") as f:
    f.write(html)
print("OK 4.3.2 DELETE vs. TRUNCATE vs. DROP.html")
