/* Ensambla las 4 actividades HTML de la Lección 2.2 (Unidad 2, Vistas) como archivo
   único autocontenido, siguiendo el contrato Xperienceed (CLAUDE.md §7). Reutiliza los
   bloques compartidos de _fuente-assets/ (motor-sql.js ya con soporte de VIEW y
   sql-ui.js con makeExerciseView) y añade, por cada tema, su propio markup y script. */
const fs = require("fs");
const path = require("path");
const ASSETS = path.join(__dirname, "..", "_fuente-assets");
const OUTDIR = path.join(__dirname, "..", "Unidad 2 - Gestión de Objetos con DDL", "Actividades");

const css = fs.readFileSync(path.join(ASSETS, "estilos.css"), "utf8");
const xp = fs.readFileSync(path.join(ASSETS, "xperienceed.js"), "utf8");
const motor = fs.readFileSync(path.join(ASSETS, "motor-sql.js"), "utf8");
const datos = fs.readFileSync(path.join(ASSETS, "datos.js"), "utf8");
const sqlui = fs.readFileSync(path.join(ASSETS, "sql-ui.js"), "utf8");
const quiz = fs.readFileSync(path.join(ASSETS, "quiz.js"), "utf8");
const deck = fs.readFileSync(path.join(ASSETS, "deck.js"), "utf8");

function page(t) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<title>${t.title}</title>
<style>
${css}
</style>
</head>
<body>
<div class="app"><div class="frame">

  <div class="head">
    <span class="crumb">Unidad 2 · <b>Lección 2.2</b> › Tema ${t.code}</span>
    <span class="badge ${t.badge}">● ${t.badgeLabel}</span>
    <span class="spacer"></span>
    <span class="steplabel" data-steplabel></span>
    <div class="dots" data-dots></div>
  </div>

  <div class="deck">
${t.steps.map(s => `    <section class="step"><div class="step-body">\n${s}\n    </div></section>`).join("\n")}
  </div>

  <div class="nav">
    <button class="btn soft" data-prev type="button">← Anterior</button>
    <span class="count" data-count></span>
    <span class="spacer"></span>
    <button class="btn" data-next type="button">Siguiente →</button>
  </div>

</div></div>
<script>
${xp}
</script>
<script>
${motor}
</script>
<script>
${datos}
</script>
<script>
${sqlui}
</script>
<script>
${quiz}
</script>
<script>
${deck}
</script>
<script>
window.Xp.init({id:"its-bd-${t.code}", title:"${t.titleShort}"});
${t.config}
Deck.init(".frame");
</script>
</body>
</html>
`;
}

const topics = [];

/* ===== 2.2.1 ¿Qué es una vista y para qué sirve? ===== */
topics.push({
  code: "2.2.1", file: "2.2.1 ¿Qué es una vista y para qué sirve.html",
  title: "¿Qué es una vista y para qué sirve?", titleShort: "Qué es una vista",
  badge: "analogia", badgeLabel: "Analogía",
  steps: [
`      <span class="kicker">Vistas · Concepto</span>
      <h2>Un plato ya preparado del menú</h2>
      <p>Una <b>vista</b> es una <b>tabla virtual</b>: se consulta igual que una tabla, pero no guarda filas propias. Lo que guarda es la definición: un <code>SELECT</code> que se ejecuta cada vez que alguien consulta la vista.</p>
      <div class="callout"><div class="ic">🍽️</div><div>Pedir "ensalada de la casa" es como consultar una vista: no necesitas conocer la receta (el SELECT) ni combinar los ingredientes tú mismo. La cocina (la base de datos) resuelve todo cada vez que la pides.</div></div>`,
`      <span class="kicker">Explóralo</span>
      <h2>Vehículos disponibles por sucursal</h2>
      <p>Ya existe una vista de ejemplo, <code>vw_vehiculos_disponibles</code>, creada así:</p>
      <pre><code>CREATE VIEW vw_vehiculos_disponibles AS
    SELECT v.marca, v.modelo, v.precio, s.nombre AS sucursal
    FROM vehiculos v
    INNER JOIN sucursales s ON v.id_sucursal = s.id_sucursal
    WHERE v.disponible = 1;</code></pre>
      <p class="muted">Consúltala como si fuera una tabla. Prueba también <code>SELECT * FROM vehiculos;</code> para comparar: la vista no tiene más filas que las que devuelve su SELECT.</p>
      <div id="pg"></div>`,
`      <span class="kicker">¿Por qué usar una vista?</span>
      <h2>Elige la razón correcta</h2>
      <div id="q1"></div>`,
`      <span class="kicker">Lo esencial</span>
      <h2>Para recordar</h2>
      <ul class="clean">
        <li>Una vista es una <b>tabla virtual</b>: no almacena filas, guarda un <code>SELECT</code>.</li>
        <li>Se consulta, se filtra y se combina en JOIN exactamente igual que una tabla real.</li>
        <li>Se usa por dos razones: <b>seguridad</b> (limitar columnas/filas) y <b>simplificación</b> (reutilizar una consulta compleja).</li>
        <li>Si los datos de las tablas base cambian, la vista refleja el cambio de inmediato.</li>
      </ul>
      <div class="callout"><div class="ic">🎯</div><div><b>Siguiente:</b> Tema 2.2.2 — CREATE VIEW.</div></div>`,
  ],
  config: `SQLMini.execute("CREATE VIEW vw_vehiculos_disponibles AS SELECT v.marca, v.modelo, v.precio, s.nombre AS sucursal FROM vehiculos v INNER JOIN sucursales s ON v.id_sucursal = s.id_sucursal WHERE v.disponible = 1;", AUTOPRISMA);
makePlayground("#pg", "SELECT * FROM vw_vehiculos_disponibles;");
QuizChoice('#q1', { options: [
  {label:'Una vista guarda una copia de los datos para que las consultas sean más rápidas', ok:false, fb:'No: una vista no almacena filas propias, ejecuta su SELECT cada vez que se consulta.'},
  {label:'Una vista permite limitar lo que alguien ve y reutilizar una consulta compleja sin reescribirla', ok:true, fb:'Correcto: seguridad (limitar columnas/filas) y simplificación son las dos razones principales.'},
  {label:'Una vista reemplaza por completo a las tablas: ya no hacen falta las tablas originales', ok:false, fb:'No: la vista depende siempre de las tablas base; si estas se eliminan, la vista deja de funcionar.'}
]});`,
});

/* ===== 2.2.2 CREATE VIEW ===== */
topics.push({
  code: "2.2.2", file: "2.2.2 CREATE VIEW.html",
  title: "CREATE VIEW", titleShort: "CREATE VIEW",
  badge: "practica", badgeLabel: "Práctica con datos",
  steps: [
`      <span class="kicker">Vistas · Creación</span>
      <h2>Ponerle nombre a un SELECT</h2>
      <p><code>CREATE VIEW nombre AS SELECT ...</code> crea una vista a partir de cualquier consulta válida. El motor no ejecuta el SELECT en ese momento: solo valida la sintaxis y memoriza la definición.</p>
      <pre><code>CREATE VIEW vw_vehiculos_disponibles AS
    SELECT v.marca, v.modelo, v.precio, s.nombre AS sucursal
    FROM vehiculos v
    INNER JOIN sucursales s ON v.id_sucursal = s.id_sucursal
    WHERE v.disponible = 1;</code></pre>`,
`      <span class="kicker">Explóralo</span>
      <h2>Crea tu propia vista en el panel</h2>
      <p>Prueba a crear una vista y luego consultarla, todo en el mismo panel: escribe el <code>CREATE VIEW</code> y, en otra ejecución, un <code>SELECT * FROM</code> tu vista.</p>
      <div id="pg"></div>`,
`      <span class="kicker">Compruébalo tú</span>
      <h2>Crea la vista <code>vw_clientes_guatemala</code></h2>
      <p>Escribe una vista llamada <code>vw_clientes_guatemala</code> que muestre <code>nombre</code> y <code>email</code> de los clientes cuya <code>ciudad</code> sea <code>'Guatemala'</code>.</p>
      <div id="ex1"></div>`,
`      <span class="kicker">Lo esencial</span>
      <h2>Para recordar</h2>
      <ul class="clean">
        <li><code>CREATE VIEW nombre AS</code> + cualquier <code>SELECT</code> válido (con JOIN, WHERE, alias).</li>
        <li>El SELECT no se ejecuta al crear la vista: se ejecuta cada vez que alguien la consulta.</li>
        <li>Convención de nombres usada en este curso: prefijo <code>vw_</code>.</li>
        <li>No se puede crear una vista con el mismo nombre que una tabla, ni repetir el nombre de una vista ya existente.</li>
      </ul>
      <div class="callout"><div class="ic">🎯</div><div><b>Siguiente:</b> Tema 2.2.3 — ALTER VIEW y DROP VIEW.</div></div>`,
  ],
  config: `makePlayground("#pg", "CREATE VIEW vw_ejemplo AS\\n    SELECT nombre, ciudad FROM clientes WHERE ciudad = 'Guatemala';");
makeExerciseView("#ex1", {
  viewName: "vw_clientes_guatemala",
  starter: "CREATE VIEW vw_clientes_guatemala AS\\n    -- escribe aquí el SELECT\\n;",
  solution: "CREATE VIEW vw_clientes_guatemala AS SELECT nombre, email FROM clientes WHERE ciudad = 'Guatemala';",
  hint: "Recuerda: CREATE VIEW nombre AS, y luego un SELECT con WHERE ciudad = 'Guatemala'."
});`,
});

/* ===== 2.2.3 ALTER VIEW y DROP VIEW ===== */
topics.push({
  code: "2.2.3", file: "2.2.3 ALTER VIEW y DROP VIEW.html",
  title: "ALTER VIEW y DROP VIEW", titleShort: "ALTER/DROP VIEW",
  badge: "practica", badgeLabel: "Práctica con datos",
  steps: [
`      <span class="kicker">Vistas · Modificar y eliminar</span>
      <h2>Redefinir o retirar una vista</h2>
      <p><code>ALTER VIEW</code> reemplaza por completo el SELECT de una vista existente. <code>DROP VIEW</code> la elimina; como la vista nunca almacenó datos, ningún dato de las tablas base se pierde.</p>
      <pre><code>ALTER VIEW vw_empleados_sucursal1 AS
    SELECT nombre, puesto, comision_pct
    FROM empleados WHERE id_sucursal = 1;

DROP VIEW vw_obsoleta;</code></pre>`,
`      <span class="kicker">Compruébalo tú</span>
      <h2>Amplía <code>vw_empleados_sucursal1</code></h2>
      <p>La vista <code>vw_empleados_sucursal1</code> ya existe y muestra <code>nombre</code> y <code>puesto</code> de los empleados de la sucursal 1. Redefínela con <code>ALTER VIEW</code> para que también incluya <code>comision_pct</code>.</p>
      <div id="ex1"></div>`,
`      <span class="kicker">Compruébalo tú</span>
      <h2>Elimina la vista <code>vw_obsoleta</code></h2>
      <p>La vista <code>vw_obsoleta</code> ya no la usa nadie. Escribe la sentencia para eliminarla.</p>
      <div id="ex2"></div>`,
`      <span class="kicker">Lo esencial</span>
      <h2>Para recordar</h2>
      <ul class="clean">
        <li><code>ALTER VIEW nombre AS SELECT ...</code> reemplaza toda la definición anterior.</li>
        <li><code>DROP VIEW nombre;</code> elimina la vista; admite <code>IF EXISTS</code> en muchos motores.</li>
        <li>Eliminar una vista nunca borra datos de las tablas base, pero puede romper reportes que dependían de ella.</li>
      </ul>
      <div class="callout"><div class="ic">🎯</div><div><b>Siguiente:</b> Tema 2.2.4 — Casos de uso: seguridad y simplificación.</div></div>`,
  ],
  config: `var baseConVistas = SQLMini.cloneDB(AUTOPRISMA);
SQLMini.execute("CREATE VIEW vw_empleados_sucursal1 AS SELECT nombre, puesto FROM empleados WHERE id_sucursal = 1;", baseConVistas);
SQLMini.execute("CREATE VIEW vw_obsoleta AS SELECT * FROM clientes;", baseConVistas);
makeExerciseView("#ex1", {
  baseDB: baseConVistas,
  viewName: "vw_empleados_sucursal1",
  starter: "ALTER VIEW vw_empleados_sucursal1 AS\\n    -- completa aquí\\n;",
  solution: "ALTER VIEW vw_empleados_sucursal1 AS SELECT nombre, puesto, comision_pct FROM empleados WHERE id_sucursal = 1;",
  hint: "Repite el SELECT original y agrega comision_pct a la lista de columnas."
});
makeExerciseView("#ex2", {
  baseDB: baseConVistas,
  viewName: "vw_obsoleta",
  expectDropped: true,
  starter: "-- escribe la sentencia para eliminar la vista\\n",
  solution: "DROP VIEW vw_obsoleta;",
  hint: "Usa DROP VIEW vw_obsoleta;"
});`,
});

/* ===== 2.2.4 Casos de uso: seguridad y simplificación ===== */
topics.push({
  code: "2.2.4", file: "2.2.4 Casos de uso- seguridad y simplificación.html",
  title: "Casos de uso: seguridad y simplificación", titleShort: "Casos de uso",
  badge: "analogia", badgeLabel: "Taller",
  steps: [
`      <span class="kicker">Vistas · Aplicación</span>
      <h2>Reconocer cuándo conviene una vista</h2>
      <p>Toda vista sirve, en el fondo, por una de dos razones: <b>seguridad</b> (limitar columnas o filas) o <b>simplificación</b> (reutilizar una consulta compleja).</p>`,
`      <span class="kicker">Clasifícalos</span>
      <h2>¿Qué resuelve cada vista?</h2>
      <p>Relaciona cada vista de AutoPrisma con lo que realmente está resolviendo.</p>
      <div id="sort1"></div>`,
`      <span class="kicker">Decide tú</span>
      <h2>Un caso nuevo</h2>
      <p>El área de marketing de AutoPrisma necesita, cada semana, el mismo reporte: marca, modelo y precio de los vehículos junto con el nombre de su sucursal. Ya lo piden así desde hace meses. ¿Qué harías?</p>
      <div id="q1"></div>`,
`      <span class="kicker">Lo esencial</span>
      <h2>Para recordar</h2>
      <ul class="clean">
        <li>Vista que oculta columnas (p. ej. comisiones) → <b>seguridad</b>.</li>
        <li>Vista que oculta filas (p. ej. solo una sucursal) → <b>seguridad</b>.</li>
        <li>Vista que evita repetir un JOIN usado en varios reportes → <b>simplificación</b>.</li>
        <li>Antes de dar acceso directo a una tabla completa, pregúntate si esa persona necesita ver TODO.</li>
      </ul>
      <div class="callout"><div class="ic">🎯</div><div>Con esto cierra la Lección 2.2. Siguiente: Lección 2.3 — Procedimientos almacenados y funciones.</div></div>`,
  ],
  config: `QuizSort('#sort1', {
  items: [
    {label:'vw_historial_ventas oculta id_empleado y comision_pct.', cat:'seg_col'},
    {label:'vw_ventas_centro solo muestra las ventas de la sucursal Centro.', cat:'seg_fila'},
    {label:'vw_resumen_sucursal evita repetir el JOIN entre vehiculos y sucursales en cada reporte.', cat:'simple'},
    {label:'vw_vehiculos_disponibles evita que cada persona reescriba el mismo INNER JOIN y WHERE.', cat:'simple'},
  ],
  cats: [ {id:'seg_col', label:'Seguridad: columnas'}, {id:'seg_fila', label:'Seguridad: filas'}, {id:'simple', label:'Simplificación'} ],
  hint: 'Repasa los tres casos de uso de la teoría 2.2.4.'
});
QuizChoice('#q1', { options: [
  {label:'Pedir que cada persona escriba su propio JOIN cada semana', ok:false, fb:'Funciona, pero desperdicia tiempo y es fácil que alguien lo escriba distinto (o mal).'},
  {label:'Crear una vista con ese SELECT y que todos consulten SELECT * FROM la vista', ok:true, fb:'Correcto: es una consulta que se repite siempre igual, el caso de uso clásico de simplificación.'},
  {label:'Borrar las tablas vehiculos y sucursales y dejar solo el reporte', ok:false, fb:'No: se perdería la información base y la posibilidad de hacer otras consultas.'}
]});`,
});

fs.mkdirSync(OUTDIR, { recursive: true });
topics.forEach(t => {
  const html = page(t);
  fs.writeFileSync(path.join(OUTDIR, t.file), html, "utf8");
  console.log("OK", t.file, html.length, "bytes");
});
