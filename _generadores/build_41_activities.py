#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import re
import subprocess
import os
import json

ROOT = "/Users/mldgato/Library/CloudStorage/OneDrive-Personal/DataBaseCourse"
GEN = os.path.join(ROOT, "_generadores")
TEMPLATE = os.path.join(ROOT, "Unidad 3 - Recuperación de Datos/Actividades/3.3.1 COUNT, SUM, AVG, MIN, MAX.html")
DEST_DIR = os.path.join(ROOT, "Unidad 4 - Manipulación de Datos con DML/Actividades")

TOPICS = [
    {
        "file": "4.1.1 INSERT INTO ... VALUES.html",
        "id": "its-bd-4.1.1",
        "title": "INSERT INTO ... VALUES",
        "crumb": 'Unidad 4 · <b>Lección 4.1</b> › Tema 4.1.1',
        "badge": ("practica", "● Práctica con datos"),
        "step1": {
            "kicker": "DML · Agregar filas nuevas",
            "h2": "Insertar una fila con INSERT",
            "p": 'INSERT agrega filas nuevas a una tabla que ya existe. La lista de columnas y la lista de valores se corresponden en el mismo orden: el primer valor va a la primera columna, el segundo al segundo, y así sucesivamente.',
            "code": "INSERT INTO sucursales (id_sucursal, nombre, ciudad)\nVALUES (4, 'AutoPrisma Oriente', 'Zacapa');",
            "callout_icon": "📝",
            "callout": "Es como llenar una ficha nueva en un fichero: cada campo de la ficha (columna) recibe un dato (valor), en el mismo orden en que se listaron los campos.",
        },
        "step2": {
            "kicker": "Explóralo",
            "h2": "Ejecuta el INSERT",
            "p": "Ejecuta la sentencia. Después, prueba insertar una segunda fila usando un solo INSERT con dos grupos de VALUES separados por coma (multi-fila).",
        },
        "step3": {
            "kicker": "Compruébalo tú",
            "h2": "Registra un cliente nuevo",
            "p": 'Inserta en <code>clientes</code> al cliente <code>id_cliente = 6</code>, <code>nombre = \'Pedro Ical\'</code>, <code>ciudad = \'Chiquimula\'</code> (sin indicar <code>email</code>, para que quede en NULL).',
            "table": "clientes",
            "starter": "-- escribe aquí tu INSERT",
            "solution": "INSERT INTO clientes (id_cliente, nombre, ciudad) VALUES (6, 'Pedro Ical', 'Chiquimula');",
            "hint": "INSERT INTO clientes (id_cliente, nombre, ciudad) VALUES (6, 'Pedro Ical', 'Chiquimula')",
        },
        "step4": {
            "kicker": "Lo esencial",
            "h2": "Para recordar",
            "items": [
                "INSERT INTO tabla (columnas) VALUES (valores): cada valor corresponde, en orden, a su columna.",
                "La lista de columnas es opcional, pero si se omite hay que respetar el orden exacto de la tabla.",
                "Un solo INSERT puede agregar varias filas separando cada grupo de valores con coma.",
                "Una columna omitida de la lista queda en NULL, salvo que sea NOT NULL.",
            ],
            "next": "Tema 4.1.2 — INSERT INTO ... SELECT.",
        },
        "playground_sql": "INSERT INTO sucursales (id_sucursal, nombre, ciudad)\nVALUES (4, 'AutoPrisma Oriente', 'Zacapa');",
    },
    {
        "file": "4.1.2 INSERT INTO ... SELECT.html",
        "id": "its-bd-4.1.2",
        "title": "INSERT INTO ... SELECT",
        "crumb": 'Unidad 4 · <b>Lección 4.1</b> › Tema 4.1.2',
        "badge": ("practica", "● Práctica con datos"),
        "step1": {
            "kicker": "DML · Copiar el resultado de un SELECT",
            "h2": "Insertar desde una consulta",
            "p": 'INSERT INTO ... SELECT copia el resultado de un SELECT (con WHERE, JOIN o GROUP BY incluidos) directamente a otra tabla, sin escribir VALUES. El número de columnas del SELECT debe coincidir con el de la tabla destino.',
            "code": "INSERT INTO vehiculos_disponibles\nSELECT id_vehiculo, marca, modelo, precio\nFROM vehiculos\nWHERE disponible = 1;",
            "callout_icon": "🔄",
            "callout": "Es como fotocopiar solo las páginas que cumplen un criterio de un archivador (SELECT ... WHERE ...) y engraparlas dentro de otro archivador ya existente (INSERT INTO).",
        },
        "step2": {
            "kicker": "Explóralo",
            "h2": "Ejecuta el INSERT INTO ... SELECT",
            "p": "Ejecuta la sentencia (ya crea la tabla destino con CREATE TABLE antes del INSERT). Después, prueba cambiar la condición del WHERE y vuelve a ejecutar.",
        },
        "step3": {
            "kicker": "Compruébalo tú",
            "h2": "Guarda un resumen por marca",
            "p": 'La tabla <code>reporte_marca (marca VARCHAR(50), cuantos INT)</code> ya existe. Inserta en ella, con un solo INSERT INTO ... SELECT, la cantidad de vehículos que hay de cada marca (agrupando por <code>marca</code>).',
            "table": "reporte_marca",
            "baseSetup": "CREATE TABLE reporte_marca (marca VARCHAR(50), cuantos INT);",
            "starter": "-- escribe aquí tu INSERT INTO ... SELECT",
            "solution": "INSERT INTO reporte_marca SELECT marca, COUNT(*) FROM vehiculos GROUP BY marca;",
            "hint": "INSERT INTO reporte_marca SELECT marca, COUNT(*) FROM vehiculos GROUP BY marca",
        },
        "step4": {
            "kicker": "Lo esencial",
            "h2": "Para recordar",
            "items": [
                "INSERT INTO tabla SELECT ... copia el resultado de una consulta a otra tabla, sin VALUES.",
                "El SELECT puede incluir WHERE, JOIN o GROUP BY antes de ser insertado.",
                "El número de columnas del SELECT debe coincidir con el de la tabla destino (los nombres no tienen que coincidir).",
                "VALUES es para datos nuevos escritos a mano; SELECT es para datos que ya existen en otra consulta.",
            ],
            "next": "Tema 4.1.3 — Insertar respetando las restricciones.",
        },
        "playground_sql": "CREATE TABLE vehiculos_disponibles (id_vehiculo INT, marca VARCHAR(50), modelo VARCHAR(50), precio DECIMAL(10,2));\nINSERT INTO vehiculos_disponibles\nSELECT id_vehiculo, marca, modelo, precio\nFROM vehiculos\nWHERE disponible = 1;",
    },
    {
        "file": "4.1.3 Insertar respetando las restricciones.html",
        "id": "its-bd-4.1.3",
        "title": "Insertar respetando las restricciones",
        "crumb": 'Unidad 4 · <b>Lección 4.1</b> › Tema 4.1.3',
        "badge": ("practica", "● Práctica con datos"),
        "step1": {
            "kicker": "DML · Restricciones al insertar",
            "h2": "El motor valida cada INSERT",
            "p": 'Antes de aceptar una fila nueva, el motor comprueba NOT NULL, PRIMARY KEY (sin duplicados), UNIQUE y FOREIGN KEY (el valor debe existir en la tabla referenciada). Si alguna falla, el INSERT completo se rechaza — no se inserta nada a medias.',
            "code": "-- id_sucursal = 99 no existe: se rechaza\nINSERT INTO empleados (id_empleado, nombre, puesto, id_sucursal, comision_pct)\nVALUES (9, 'Nuevo', 'Vendedor', 99, 5.0);",
            "callout_icon": "🚧",
            "callout": "Es como intentar registrar a un estudiante en un curso que no existe en el catálogo: el sistema no lo deja hasta que ese curso se dé de alta primero.",
        },
        "step2": {
            "kicker": "Explóralo",
            "h2": "Provoca el error y corrígelo",
            "p": "Ejecuta la sentencia (fallará por la clave foránea). Después, inserta primero la sucursal 4 y vuelve a intentar el INSERT del empleado, ahora referenciándola a ella.",
        },
        "step3": {
            "kicker": "Compruébalo tú",
            "h2": "Registra una venta válida",
            "p": 'Inserta en <code>ventas</code> la venta <code>id_venta = 6</code>: vehículo 2, cliente 3, empleado 1, fecha <code>\'2025-04-02\'</code>, <code>precio_venta = 275000</code> — con las tres claves foráneas apuntando a filas que ya existen.',
            "table": "ventas",
            "starter": "-- escribe aquí tu INSERT",
            "solution": "INSERT INTO ventas (id_venta, id_vehiculo, id_cliente, id_empleado, fecha, precio_venta) VALUES (6, 2, 3, 1, '2025-04-02', 275000);",
            "hint": "INSERT INTO ventas (id_venta, id_vehiculo, id_cliente, id_empleado, fecha, precio_venta) VALUES (6, 2, 3, 1, '2025-04-02', 275000)",
        },
        "step4": {
            "kicker": "Lo esencial",
            "h2": "Para recordar",
            "items": [
                "NOT NULL exige un valor real; PRIMARY KEY y UNIQUE exigen que el valor no se repita.",
                "FOREIGN KEY exige que el valor exista en la tabla referenciada (o sea NULL, si la relación es opcional).",
                "Un INSERT que viola cualquier restricción se rechaza por completo.",
                "Al insertar filas relacionadas, primero la tabla 'padre' (referenciada), después la tabla 'hijo' (que la referencia).",
            ],
            "next": "Fin de la Lección 4.1. Siguiente: Lección 4.2 — UPDATE.",
        },
        "playground_sql": "INSERT INTO empleados (id_empleado, nombre, puesto, id_sucursal, comision_pct)\nVALUES (9, 'Nuevo', 'Vendedor', 99, 5.0);",
    },
]

os.makedirs(DEST_DIR, exist_ok=True)

for t in TOPICS:
    dest = os.path.join(DEST_DIR, t["file"])
    subprocess.run(["python3", os.path.join(GEN, "refresh_shared_blocks.py"), TEMPLATE, dest], check=True)
    with open(dest, encoding="utf-8") as f:
        html = f.read()

    html = html.replace("<title>COUNT, SUM, AVG, MIN, MAX</title>", "<title>" + t["title"] + "</title>")
    html = re.sub(r'<span class="crumb">.*?</span>', '<span class="crumb">' + t["crumb"] + '</span>', html, count=1)
    html = re.sub(r'<span class="badge practica">.*?</span>', '<span class="badge ' + t["badge"][0] + '">' + t["badge"][1] + '</span>', html, count=1)

    # ---- Paso 1 (intro) ----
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

    # ---- Paso 2 (playground) ----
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

    # ---- Paso 3 (ejercicio DML) ----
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

    # ---- Paso 4 (resumen) ----
    items_html = "\n".join("        <li>" + it + "</li>" for it in t["step4"]["items"])
    step4_new = (
        '<span class="kicker">' + t["step4"]["kicker"] + '</span>\n'
        '      <h2>' + t["step4"]["h2"] + '</h2>\n'
        '      <ul class="clean">\n' + items_html + '\n      </ul>\n'
        '      <div class="callout"><div class="ic">🎯</div><div><b>Siguiente:</b> ' + t["step4"]["next"] + '</div></div>'
    )
    html = re.sub(
        r'<span class="kicker">Lo esencial</span>.*?<b>Siguiente:</b>.*?</div></div>',
        step4_new,
        html, count=1, flags=re.S,
    )

    # ---- Script de configuración final (Xp.init + makePlayground + makeExerciseDML) ----
    s3 = t["step3"]
    tail = 'window.Xp.init({id:"' + t["id"] + '", title:"' + t["title"] + '"});\n'
    tail += 'makePlayground("#pg", ' + json.dumps(t["playground_sql"]) + ');\n'
    if s3.get("baseSetup"):
        tail += 'var baseDB41 = SQLMini.cloneDB(AUTOPRISMA);\n'
        tail += 'SQLMini.executeScript(' + json.dumps(s3["baseSetup"]) + ', baseDB41);\n'
        tail += 'makeExerciseDML("#ex1", {\n'
        tail += '  table: ' + json.dumps(s3["table"]) + ',\n'
        tail += '  baseDB: baseDB41,\n'
        tail += '  starter: ' + json.dumps(s3["starter"]) + ',\n'
        tail += '  solution: ' + json.dumps(s3["solution"]) + ',\n'
        tail += '  hint: ' + json.dumps(s3["hint"]) + '\n'
        tail += '});\n'
    else:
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
