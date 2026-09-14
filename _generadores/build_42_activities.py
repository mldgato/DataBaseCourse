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
        "file": "4.2.1 UPDATE de una tabla con WHERE.html",
        "id": "its-bd-4.2.1",
        "title": "UPDATE de una tabla con WHERE",
        "crumb": 'Unidad 4 · <b>Lección 4.2</b> › Tema 4.2.1',
        "badge": ("practica", "● Práctica con datos"),
        "step1": {
            "kicker": "DML · Modificar filas que ya existen",
            "h2": "SET cambia, WHERE decide dónde",
            "p": 'UPDATE modifica los valores de filas que ya existen (no crea filas nuevas). SET indica qué columnas cambian y a qué valor; WHERE indica en cuáles filas — el mismo WHERE que ya conoces de SELECT.',
            "code": "UPDATE vehiculos\nSET precio = 270000\nWHERE id_vehiculo = 2;",
            "callout_icon": "✏️",
            "callout": "Es como corregir con marcador una lista de precios: se tacha el precio viejo de un artículo específico y se escribe el nuevo encima — los demás artículos no se tocan.",
        },
        "step2": {
            "kicker": "Explóralo",
            "h2": "Ejecuta el UPDATE",
            "p": "Ejecuta la sentencia (da un aumento de comisión a todos los vendedores, usando comision_pct + 0.5). Después, prueba cambiar el WHERE para que afecte solo a una sucursal.",
        },
        "step3": {
            "kicker": "Compruébalo tú",
            "h2": "Actualiza un vehículo",
            "p": 'Actualiza el vehículo <code>id_vehiculo = 7</code>: pon su <code>precio</code> en <code>130000</code> y márcalo como <code>disponible = 1</code>, en un solo UPDATE.',
            "table": "vehiculos",
            "starter": "-- escribe aquí tu UPDATE",
            "solution": "UPDATE vehiculos SET precio = 130000, disponible = 1 WHERE id_vehiculo = 7;",
            "hint": "UPDATE vehiculos SET precio = 130000, disponible = 1 WHERE id_vehiculo = 7",
        },
        "step4": {
            "kicker": "Lo esencial",
            "h2": "Para recordar",
            "items": [
                "UPDATE tabla SET col = valor [, col2 = valor2...] WHERE condición.",
                "El WHERE de UPDATE admite las mismas condiciones que el de SELECT.",
                "El lado derecho de SET puede leer el valor actual de la fila (p. ej. comision_pct + 0.5).",
                "Un WHERE que no coincide con ninguna fila no es un error: solo actualiza 0 filas.",
            ],
            "next": "Tema 4.2.2 — El peligro del UPDATE sin WHERE.",
        },
        "playground_sql": "UPDATE empleados\nSET comision_pct = comision_pct + 0.5\nWHERE puesto = 'Vendedor';",
    },
    {
        "file": "4.2.2 El peligro del UPDATE sin WHERE.html",
        "id": "its-bd-4.2.2",
        "title": "El peligro del UPDATE sin WHERE",
        "crumb": 'Unidad 4 · <b>Lección 4.2</b> › Tema 4.2.2',
        "badge": ("practica", "● Práctica con datos"),
        "step1": {
            "kicker": "DML · El riesgo más costoso de DML",
            "h2": "WHERE es opcional... y eso es peligroso",
            "p": 'El motor acepta un UPDATE sin WHERE perfectamente: no es un error de sintaxis. Pero sin WHERE, SET se aplica a TODAS las filas de la tabla, sin excepción — sin previo aviso ni confirmación.',
            "code": "-- Esto cambia 'disponible' en LOS 8 vehículos de AutoPrisma, no solo en uno\nUPDATE vehiculos\nSET disponible = 0;",
            "callout_icon": "⚠️",
            "callout": "Es como pasar el marcador por TODA la lista de precios en vez de solo la fila que se quería corregir: se sobrescribe todo, incluso lo que ya estaba bien.",
        },
        "step2": {
            "kicker": "Explóralo",
            "h2": "Observa el alcance total",
            "p": "Ejecuta la sentencia (sin WHERE) y observa cómo TODOS los vehículos quedan con disponible = 0. Después, agrégale un WHERE para limitar el cambio a un solo vehículo y vuelve a ejecutar.",
        },
        "step3": {
            "kicker": "Compruébalo tú",
            "h2": "Corrige el UPDATE peligroso",
            "p": 'La sentencia <code>UPDATE vehiculos SET disponible = 0;</code> iba a marcar TODO el inventario como no disponible por error. Corrígela agregando un WHERE para que solo afecte al vehículo <code>id_vehiculo = 2</code>.',
            "table": "vehiculos",
            "starter": "UPDATE vehiculos SET disponible = 0;",
            "solution": "UPDATE vehiculos SET disponible = 0 WHERE id_vehiculo = 2;",
            "hint": "UPDATE vehiculos SET disponible = 0 WHERE id_vehiculo = 2",
        },
        "step4": {
            "kicker": "Lo esencial",
            "h2": "Para recordar",
            "items": [
                "Sin WHERE, un UPDATE afecta TODAS las filas de la tabla, sin excepción.",
                "El motor no lo rechaza ni advierte: sintácticamente es una sentencia válida.",
                "Antes de ejecutar, conviene correr primero el SELECT equivalente con el mismo WHERE.",
                "En un motor real, BEGIN TRAN/COMMIT/ROLLBACK permiten revisar el resultado antes de confirmarlo.",
            ],
            "next": "Fin de la Lección 4.2. Siguiente: Lección 4.3 — DELETE.",
        },
        "playground_sql": "UPDATE vehiculos\nSET disponible = 0;",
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
        '      <div class="callout"><div class="ic">\U0001f3af</div><div><b>Siguiente:</b> ' + t["step4"]["next"] + '</div></div>'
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
        tail += 'var baseDB42 = SQLMini.cloneDB(AUTOPRISMA);\n'
        tail += 'SQLMini.executeScript(' + json.dumps(s3["baseSetup"]) + ', baseDB42);\n'
        tail += 'makeExerciseDML("#ex1", {\n'
        tail += '  table: ' + json.dumps(s3["table"]) + ',\n'
        tail += '  baseDB: baseDB42,\n'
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
