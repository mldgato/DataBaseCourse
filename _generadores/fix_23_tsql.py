#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Migra las 4 actividades de la Lección 2.3 a T-SQL (CLAUDE.md §0). Edita el contenido propio de
cada paso, y luego refresh_shared_blocks.py (llamado aparte) trae el motor nuevo y quita la
Evaluación inyectada (se vuelve a inyectar con inject_preguntas.py)."""
import re, sys, os
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "Unidad 2 - Gestión de Objetos con DDL", "Actividades")

def load(n): 
    f=[x for x in os.listdir(D) if x.startswith(n)][0]; return os.path.join(D,f), open(os.path.join(D,f),encoding="utf-8").read()
def sub(t, old, new, minc=1):
    c=t.count(old); assert c>=minc,("NO ENCONTRADO",old[:80],c); return t.replace(old,new)
def rx(t, pat, repl, minc=1, flags=0):
    t2,c=re.subn(pat,repl,t,flags=flags); assert c>=minc,("RX SIN HITS",pat[:80],c); return t2

def proc_sucursal(t):
    # CREATE PROCEDURE ... (IN p_id_sucursal INT) BEGIN  (multilínea en <pre> o una línea en el script)
    t=rx(t,r"\(IN p_id_sucursal INT\)(\s*)BEGIN",lambda m:"@id_sucursal INT\nAS\nBEGIN" if "\n" in m.group(1) else "@id_sucursal INT AS BEGIN")
    return sub(t,"p_id_sucursal","@id_sucursal")

# ------------------------------------------------------------------ 2.3.1
p,t=load("2.3.1")
t=proc_sucursal(t)
t=sub(t,"que se ejecuta con la sentencia <code>CALL</code>.","que se ejecuta con la sentencia <code>EXEC</code> (o <code>EXECUTE</code>).")
t=sub(t,"<code>CALL sp_vehiculos_disponibles_por_sucursal(1);</code>","<code>EXEC sp_vehiculos_disponibles_por_sucursal @id_sucursal = 1;</code>")
t=sub(t,'makePlayground("#pg", "CALL sp_vehiculos_disponibles_por_sucursal(1);")','makePlayground("#pg", "EXEC sp_vehiculos_disponibles_por_sucursal @id_sucursal = 1;")')
t=sub(t,"una sola instrucción (<code>CALL</code>)","una sola instrucción (<code>EXEC</code>)")
t=sub(t,"se ejecuta con <code>CALL</code>.</li>","se ejecuta con <code>EXEC</code>.</li>")
t=sub(t,"una sola llamada CALL reduce","una sola llamada EXEC reduce")
t=sub(t,"se invoca aparte, con CALL.</li>","se invoca aparte, con EXEC.</li>")
t=sub(t,"Llamar a un procedimiento es como presionar","Ejecutar un procedimiento es como presionar")
open(p,"w",encoding="utf-8").write(t); print("2.3.1 ok")

# ------------------------------------------------------------------ 2.3.2
p,t=load("2.3.2")
t=sub(t,"<h2>IN entra, OUT sale</h2>","<h2>La entrada entra, OUTPUT sale</h2>")
t=sub(t,"<p>Un parámetro <code>IN</code> (por defecto, si no se indica nada) recibe un valor de quien hace el <code>CALL</code> y se usa dentro del cuerpo del procedimiento. Un parámetro <code>OUT</code> es al revés: el procedimiento le asigna un valor con <code>SET</code>, y ese valor queda disponible después de que el CALL termina.</p>",
 "<p>En SQL Server todo parámetro empieza con <code>@</code>. Uno de <b>entrada</b> (por defecto, si no se escribe nada después del tipo) recibe un valor de quien hace el <code>EXEC</code> y se usa dentro del cuerpo. Uno de <code>OUTPUT</code> es al revés: el procedimiento le asigna un valor con <code>SET</code>, y ese valor queda disponible, en una variable declarada con <code>DECLARE</code>, después de que el EXEC termina.</p>")
t=rx(t,r"\(IN p_id_vehiculo INT, OUT p_precio DECIMAL\(10,2\)\)(\s*)BEGIN\s*SET p_precio = \(SELECT precio FROM vehiculos WHERE id_vehiculo = p_id_vehiculo\);\s*END;",
 lambda m: ("\n    @id_vehiculo INT,\n    @precio DECIMAL(10,2) OUTPUT\nAS\nBEGIN\n    SET @precio = (SELECT precio FROM vehiculos WHERE id_vehiculo = @id_vehiculo);\nEND;") if "\n" in m.group(1) else " @id_vehiculo INT, @precio DECIMAL(10,2) OUTPUT AS BEGIN SET @precio = (SELECT precio FROM vehiculos WHERE id_vehiculo = @id_vehiculo); END;",minc=2)
t=sub(t,"<p>Ya existe <code>sp_precio_vehiculo</code> (arriba). Ejecútalo con <code>CALL sp_precio_vehiculo(3, @precio);</code> y prueba cambiando el id del vehículo (del 1 al 8) para ver cómo cambia el valor del parámetro OUT en cada llamada.</p>",
 "<p>Ya existe <code>sp_precio_vehiculo</code> (arriba). Ejecuta el bloque del panel — declara una variable, llama al procedimiento con <code>OUTPUT</code> y la lee con <code>SELECT</code> — y prueba cambiando el id del vehículo (del 1 al 8) para ver cómo cambia el valor de salida.</p>")
t=sub(t,'makePlayground("#pg", "CALL sp_precio_vehiculo(3, @precio);");','makePlayground("#pg", "DECLARE @resultado DECIMAL(10,2);\\nEXEC sp_precio_vehiculo 3, @resultado OUTPUT;\\nSELECT @resultado AS precio;");')
t=sub(t,"con un parámetro <code>IN p_id_vehiculo INT</code> y un parámetro <code>OUT p_marca VARCHAR(40)</code>, que asigne a <code>p_marca</code> la marca del vehículo indicado. Pruébalo llamándolo con el vehículo 5.",
 "con un parámetro de entrada <code>@id_vehiculo INT</code> y un parámetro de salida <code>@marca VARCHAR(40) OUTPUT</code>, que asigne a <code>@marca</code> la marca del vehículo indicado. Después declara una variable, llámalo con el vehículo 5 y lee el resultado con <code>SELECT</code>.")
OLDS='starter: "CREATE PROCEDURE sp_marca_vehiculo (IN p_id_vehiculo INT, OUT p_marca VARCHAR(40))\\nBEGIN\\n    -- TODO: asigna a p_marca la marca del vehículo p_id_vehiculo\\nEND;\\n\\nCALL sp_marca_vehiculo(5, @marca);",'
NEWS='starter: "CREATE PROCEDURE sp_marca_vehiculo\\n    @id_vehiculo INT,\\n    @marca VARCHAR(40) OUTPUT\\nAS\\nBEGIN\\n    -- TODO: asigna a @marca la marca del vehículo @id_vehiculo\\nEND;\\n\\nDECLARE @resultado VARCHAR(40);\\nEXEC sp_marca_vehiculo 5, @resultado OUTPUT;\\nSELECT @resultado AS marca;",'
t=sub(t,OLDS,NEWS)
OLDL='solution: "CREATE PROCEDURE sp_marca_vehiculo (IN p_id_vehiculo INT, OUT p_marca VARCHAR(40))\\nBEGIN\\n    SET p_marca = (SELECT marca FROM vehiculos WHERE id_vehiculo = p_id_vehiculo);\\nEND;\\n\\nCALL sp_marca_vehiculo(5, @marca);",'
NEWL='solution: "CREATE PROCEDURE sp_marca_vehiculo\\n    @id_vehiculo INT,\\n    @marca VARCHAR(40) OUTPUT\\nAS\\nBEGIN\\n    SET @marca = (SELECT marca FROM vehiculos WHERE id_vehiculo = @id_vehiculo);\\nEND;\\n\\nDECLARE @resultado VARCHAR(40);\\nEXEC sp_marca_vehiculo 5, @resultado OUTPUT;\\nSELECT @resultado AS marca;",'
t=sub(t,OLDL,NEWL)
t=sub(t,'hint: "Dentro del BEGIN...END usa SET p_marca = (SELECT marca FROM vehiculos WHERE id_vehiculo = p_id_vehiculo);"','hint: "Dentro del BEGIN...END usa SET @marca = (SELECT marca FROM vehiculos WHERE id_vehiculo = @id_vehiculo); y recuerda escribir OUTPUT en la llamada."')
a=t.index("<li><code>IN</code> es la dirección por defecto"); b=t.index("</ul>",a)
t=t[:a]+"""<li>Un parámetro de <b>entrada</b> es la dirección por defecto: el valor entra desde el EXEC y se usa dentro del procedimiento.</li>
        <li><code>OUTPUT</code> se escribe después del tipo (al crear <b>y</b> al llamar); se asigna con <code>SET @parametro = ...</code> y se recupera después del EXEC en una variable declarada con <code>DECLARE</code>.</li>
        <li>Todo parámetro empieza con <code>@</code> (por ejemplo <code>@id_vehiculo</code>), así no se confunde con una columna.</li>
      """+t[b:]
open(p,"w",encoding="utf-8").write(t); print("2.3.2 ok")

# ------------------------------------------------------------------ 2.3.3
p,t=load("2.3.3")
t=rx(t,r"CREATE FUNCTION fn_precio_con_descuento \(p_precio DECIMAL\(10,2\), p_pct DECIMAL\(5,2\)\)(\s*)RETURNS DECIMAL\(10,2\)(\s*)BEGIN(\s*)RETURN p_precio - \(p_precio \* p_pct / 100\);(\s*)END;",
 lambda m: ("CREATE FUNCTION dbo.fn_precio_con_descuento (@precio DECIMAL(10,2), @pct DECIMAL(5,2))\nRETURNS DECIMAL(10,2)\nAS\nBEGIN\n    RETURN @precio - (@precio * @pct / 100);\nEND;") if "\n" in m.group(1) else "CREATE FUNCTION dbo.fn_precio_con_descuento (@precio DECIMAL(10,2), @pct DECIMAL(5,2)) RETURNS DECIMAL(10,2) AS BEGIN RETURN @precio - (@precio * @pct / 100); END;",minc=2)
t=sub(t,"A diferencia de un procedimiento, una función se usa <b>dentro</b> de una consulta.</p>","A diferencia de un procedimiento, una función se usa <b>dentro</b> de una consulta. En SQL Server su nombre se escribe con el esquema delante (<code>dbo.</code>).</p>")
t=sub(t,"<p>Ya existe <code>fn_precio_con_descuento</code> (arriba).","<p>Ya existe <code>dbo.fn_precio_con_descuento</code> (arriba).")
t=sub(t,"fn_precio_con_descuento(precio, 10) AS precio_oferta","dbo.fn_precio_con_descuento(precio, 10) AS precio_oferta")
t=sub(t,"<p>Escribe una función llamada <code>fn_puesto_empleado</code> que reciba <code>p_id_empleado INT</code> y <code>RETURNS VARCHAR(40)</code>, devolviendo el <code>puesto</code> del empleado con ese id (tabla <code>empleados</code>). Pruébala con <code>SELECT fn_puesto_empleado(2);</code></p>",
 "<p>Escribe una función llamada <code>dbo.fn_puesto_empleado</code> que reciba <code>@id_empleado INT</code> y <code>RETURNS VARCHAR(40)</code>, devolviendo el <code>puesto</code> del empleado con ese id (tabla <code>empleados</code>). Pruébala con <code>SELECT dbo.fn_puesto_empleado(2);</code></p>")
t=sub(t,'starter: "CREATE FUNCTION fn_puesto_empleado (p_id_empleado INT)\\nRETURNS VARCHAR(40)\\nBEGIN\\n    -- TODO: RETURN el puesto del empleado p_id_empleado\\nEND;\\n\\nSELECT fn_puesto_empleado(2);",',
 'starter: "CREATE FUNCTION dbo.fn_puesto_empleado (@id_empleado INT)\\nRETURNS VARCHAR(40)\\nAS\\nBEGIN\\n    -- TODO: RETURN el puesto del empleado @id_empleado\\nEND;\\n\\nSELECT dbo.fn_puesto_empleado(2);",')
t=sub(t,'solution: "CREATE FUNCTION fn_puesto_empleado (p_id_empleado INT)\\nRETURNS VARCHAR(40)\\nBEGIN\\n    RETURN (SELECT puesto FROM empleados WHERE id_empleado = p_id_empleado);\\nEND;\\n\\nSELECT fn_puesto_empleado(2);",',
 'solution: "CREATE FUNCTION dbo.fn_puesto_empleado (@id_empleado INT)\\nRETURNS VARCHAR(40)\\nAS\\nBEGIN\\n    RETURN (SELECT puesto FROM empleados WHERE id_empleado = @id_empleado);\\nEND;\\n\\nSELECT dbo.fn_puesto_empleado(2);",')
t=sub(t,"hint: \"Dentro del BEGIN...END usa RETURN (SELECT puesto FROM empleados WHERE id_empleado = p_id_empleado);\"","hint: \"Dentro del BEGIN...END usa RETURN (SELECT puesto FROM empleados WHERE id_empleado = @id_empleado);\"")
t=sub(t,"como si fuera un valor — nunca con CALL.</li>","como si fuera un valor — nunca con EXEC.</li>")
open(p,"w",encoding="utf-8").write(t); print("2.3.3 ok")

# ------------------------------------------------------------------ 2.3.4
p,t=load("2.3.4")
t=sub(t,"se invoca con <code>CALL</code>, como una acción independiente, y puede tener parámetros OUT.","se invoca con <code>EXEC</code>, como una acción independiente, y puede tener parámetros <code>OUTPUT</code>.")
t=sub(t,"(se invoca a mano con CALL)","(se invoca a mano con EXEC)")
t=sub(t,"Se invoca con CALL, aparte de cualquier consulta","Se invoca con EXEC, aparte de cualquier consulta")
t=sub(t,"Puede tener parámetros OUT → <b>procedimiento</b>.","Puede tener parámetros OUTPUT → <b>procedimiento</b>.")
t=sub(t,"Se invoca con CALL, como sentencia independiente.","Se invoca con EXEC, como sentencia independiente.")
t=sub(t,"Puede declarar parámetros OUT.","Puede declarar parámetros OUTPUT.")
t=sub(t,"ejecutarlo aparte con CALL para cada vehículo","ejecutarlo aparte con EXEC para cada vehículo")
open(p,"w",encoding="utf-8").write(t); print("2.3.4 ok")
