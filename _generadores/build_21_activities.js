/* Ensambla las 5 actividades HTML de la Lección 2.1 (Unidad 2) como archivo único
   autocontenido, siguiendo el contrato Xperienceed (CLAUDE.md §7). Reutiliza los
   bloques compartidos de _fuente-assets/ (ya incluyen la extensión DDL de motor-sql.js
   y sql-ui.js) y añade, por cada tema, su propio markup y script de configuración. */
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
    <span class="crumb">Unidad 2 · <b>Lección 2.1</b> › Tema ${t.code}</span>
    <span class="badge practica">● Práctica con datos</span>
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

/* ===== 2.1.1 CREATE TABLE con sintaxis ANSI SQL ===== */
topics.push({
  code: "2.1.1", file: "2.1.1 CREATE TABLE con sintaxis ANSI SQL.html",
  title: "CREATE TABLE con sintaxis ANSI SQL", titleShort: "CREATE TABLE",
  steps: [
`      <span class="kicker">DDL · Creación de tablas</span>
      <h2>De la hoja de diseño a la tabla real</h2>
      <p>En la Unidad 1 diseñaste tablas <b>en papel</b>: entidades, columnas, tipos y clave primaria. Ahora conviertes ese diseño en un objeto real dentro del motor, con la sentencia <code>CREATE TABLE</code>.</p>
      <div class="callout"><div class="ic">🏗️</div><div>Un <code>CREATE TABLE</code> es como construir según el plano: primero se levanta la <b>estructura</b> (columnas y tipos); ocuparla con datos (<code>INSERT</code>) viene después, en la Unidad 4.</div></div>`,
`      <span class="kicker">Referencia</span>
      <h2>Así se ve un CREATE TABLE completo</h2>
      <p>AutoPrisma quiere lanzar promociones sobre ciertos vehículos. Antes de guardar cualquier dato, hace falta crear la tabla:</p>
      <pre><code>CREATE TABLE promociones (
    id_promocion   INTEGER      PRIMARY KEY,
    descripcion    VARCHAR(100) NOT NULL,
    descuento_pct  DECIMAL(5,2) NOT NULL,
    id_vehiculo    INTEGER,
    FOREIGN KEY (id_vehiculo) REFERENCES vehiculos(id_vehiculo)
);</code></pre>
      <p class="muted">Pruébala en el panel: puedes ejecutar CREATE TABLE, ALTER TABLE y DROP TABLE (además de SELECT) sobre una copia de la base de AutoPrisma.</p>
      <div id="pg"></div>`,
`      <span class="kicker">Compruébalo tú</span>
      <h2>Crea la tabla <code>descuentos</code></h2>
      <p>Escribe el <code>CREATE TABLE</code> para una tabla llamada <code>descuentos</code> con: <code>id_descuento</code> (INTEGER, clave primaria), <code>codigo</code> (VARCHAR(20), obligatorio) y <code>porcentaje</code> (DECIMAL(5,2), obligatorio).</p>
      <div id="ex1"></div>`,
`      <span class="kicker">Lo esencial</span>
      <h2>Para recordar</h2>
      <ul class="clean">
        <li><code>CREATE TABLE</code> crea una tabla nueva y vacía: nombre, columnas, tipos y restricciones.</li>
        <li>Las columnas se separan con comas; la sentencia termina en punto y coma.</li>
        <li>Las restricciones que involucran varias columnas (como <code>FOREIGN KEY</code>) suelen ir al final, después de la última columna.</li>
        <li>Insertar datos en la tabla ya creada es tarea de <code>INSERT</code> (Unidad 4).</li>
      </ul>
      <div class="callout"><div class="ic">🎯</div><div><b>Siguiente:</b> Tema 2.1.2 — NULL frente a NOT NULL.</div></div>`,
  ],
  config: `makePlayground("#pg", "CREATE TABLE promociones (\\n    id_promocion   INTEGER      PRIMARY KEY,\\n    descripcion    VARCHAR(100) NOT NULL,\\n    descuento_pct  DECIMAL(5,2) NOT NULL,\\n    id_vehiculo    INTEGER,\\n    FOREIGN KEY (id_vehiculo) REFERENCES vehiculos(id_vehiculo)\\n);");
makeExerciseDDL("#ex1", {
  table: "descuentos",
  starter: "CREATE TABLE descuentos (\\n    -- escribe aquí las columnas\\n);",
  solution: "CREATE TABLE descuentos (\\n    id_descuento INTEGER PRIMARY KEY,\\n    codigo VARCHAR(20) NOT NULL,\\n    porcentaje DECIMAL(5,2) NOT NULL\\n);",
  hint: "Recuerda: nombre de columna, luego su tipo, y NOT NULL donde el dato sea obligatorio."
});`,
});

/* ===== 2.1.2 NULL vs NOT NULL ===== */
topics.push({
  code: "2.1.2", file: "2.1.2 NULL frente a NOT NULL.html",
  title: "NULL frente a NOT NULL", titleShort: "NULL vs NOT NULL",
  steps: [
`      <span class="kicker">DDL · Restricciones</span>
      <h2>¿Es obligatorio, o puede quedar en blanco?</h2>
      <p><b>NULL</b> representa la ausencia de valor: no es cero, ni una cadena vacía. <b>NOT NULL</b> obliga a que la columna siempre reciba un dato.</p>
      <div class="callout"><div class="ic">📝</div><div>En un formulario de papel, un campo en blanco no es lo mismo que escribir "0" o "ninguno": nadie lo llenó. Así es <code>NULL</code> en la base de datos.</div></div>`,
`      <span class="kicker">Explóralo</span>
      <h2>Un cliente sin correo</h2>
      <p>En AutoPrisma, <code>clientes.email</code> admite <code>NULL</code>: no todos los clientes lo proporcionan. Ejecuta la consulta y ubica la fila con <code>NULL</code>.</p>
      <div id="pg"></div>`,
`      <span class="kicker">Compruébalo tú</span>
      <h2>Crea la tabla <code>resenas</code></h2>
      <p>Crea la tabla <code>resenas</code> con: <code>id_resena</code> (INTEGER, clave primaria), <code>comentario</code> (VARCHAR(200), obligatorio) y <code>calificacion</code> (INTEGER, obligatorio). Deja el diseño lo más ajustado posible a lo que realmente es obligatorio.</p>
      <div id="ex1"></div>
      <h3 style="margin-top:6px">¿Cuál de estas columnas de AutoPrisma NO debería ser NOT NULL?</h3>
      <div id="q1"></div>`,
`      <span class="kicker">Lo esencial</span>
      <h2>Para recordar</h2>
      <ul class="clean">
        <li><code>NULL</code> = ausencia de valor conocido; no equivale a cero ni a texto vacío.</li>
        <li><code>NOT NULL</code> obliga a que la columna siempre tenga dato; si falta, el motor rechaza la operación.</li>
        <li>Una clave primaria es siempre, de forma implícita, <code>NOT NULL</code>.</li>
        <li>Pregunta clave: ¿puede existir una fila válida donde este dato todavía no se conozca?</li>
      </ul>
      <div class="callout"><div class="ic">🎯</div><div><b>Siguiente:</b> Tema 2.1.3 — ALTER TABLE.</div></div>`,
  ],
  config: `makePlayground("#pg", "SELECT nombre, email FROM clientes;");
makeExerciseDDL("#ex1", {
  table: "resenas",
  starter: "CREATE TABLE resenas (\\n    -- escribe aquí las columnas\\n);",
  solution: "CREATE TABLE resenas (\\n    id_resena INTEGER PRIMARY KEY,\\n    comentario VARCHAR(200) NOT NULL,\\n    calificacion INTEGER NOT NULL\\n);",
  hint: "Los tres datos son obligatorios en esta reseña: usa NOT NULL en comentario y calificacion."
});
QuizChoice('#q1', { options: [
  {label:'clientes.email', ok:true, fb:'Correcto: no todos los clientes registran correo, así que admite NULL.'},
  {label:'clientes.nombre', ok:false, fb:'El nombre siempre debería conocerse: debería ser NOT NULL.'},
  {label:'ventas.fecha', ok:false, fb:'Toda venta ocurre en una fecha conocida: debería ser NOT NULL.'}
]});`,
});

/* ===== 2.1.3 ALTER TABLE ===== */
topics.push({
  code: "2.1.3", file: "2.1.3 ALTER TABLE- agregar, modificar y eliminar columnas.html",
  title: "ALTER TABLE: agregar, modificar y eliminar columnas", titleShort: "ALTER TABLE",
  steps: [
`      <span class="kicker">DDL · Modificar estructura</span>
      <h2>Remodelar sin demoler</h2>
      <p><code>ALTER TABLE</code> cambia la estructura de una tabla que ya existe, sin perder los datos que contiene.</p>
      <div class="callout"><div class="ic">🧱</div><div>Es como remodelar una casa habitada: se agrega un cuarto, se amplía una ventana o se tapia una puerta, sin demoler el edificio ni desalojar lo que ya vive adentro (los datos).</div></div>
      <pre><code>ALTER TABLE vehiculos ADD COLUMN color VARCHAR(30);
ALTER TABLE vehiculos DROP COLUMN color;
ALTER TABLE vehiculos ALTER COLUMN modelo VARCHAR(60);</code></pre>`,
`      <span class="kicker">Explóralo</span>
      <h2>Agrega y quita una columna</h2>
      <p>Prueba tú: agrega <code>color VARCHAR(30)</code> a <code>vehiculos</code> y observa cómo las filas existentes reciben <code>NULL</code>.</p>
      <div id="pg"></div>`,
`      <span class="kicker">Compruébalo tú</span>
      <h2>Agrega una columna a <code>clientes</code></h2>
      <p>Agrega a la tabla <code>clientes</code> una columna <code>telefono</code> de tipo <code>VARCHAR(15)</code> (no obligatoria).</p>
      <div id="ex1"></div>`,
`      <span class="kicker">Lo esencial</span>
      <h2>Para recordar</h2>
      <ul class="clean">
        <li><code>ADD COLUMN</code> agrega una columna; las filas existentes reciben <code>NULL</code> si no hay <code>DEFAULT</code>.</li>
        <li><code>DROP COLUMN</code> elimina la columna y todos sus valores, de forma permanente.</li>
        <li>Modificar el tipo de una columna existente varía por motor: <code>ALTER COLUMN</code> (ANSI/SQL Server) o <code>MODIFY COLUMN</code> (MySQL).</li>
        <li>No se puede eliminar una columna de la que dependan otros objetos (vistas, claves foráneas).</li>
      </ul>
      <div class="callout"><div class="ic">🎯</div><div><b>Siguiente:</b> Tema 2.1.4 — DROP TABLE, TRUNCATE y DELETE.</div></div>`,
  ],
  config: `makePlayground("#pg", "ALTER TABLE vehiculos ADD COLUMN color VARCHAR(30);");
makeExerciseDDL("#ex1", {
  table: "clientes",
  starter: "ALTER TABLE clientes\\n-- completa aquí",
  solution: "ALTER TABLE clientes ADD COLUMN telefono VARCHAR(15);",
  hint: "Usa ALTER TABLE clientes ADD COLUMN telefono VARCHAR(15);"
});`,
});

/* ===== 2.1.4 DROP TABLE vs TRUNCATE vs DELETE ===== */
topics.push({
  code: "2.1.4", file: "2.1.4 DROP TABLE, TRUNCATE y DELETE.html",
  title: "DROP TABLE, y su diferencia con TRUNCATE y DELETE", titleShort: "DROP vs TRUNCATE vs DELETE",
  steps: [
`      <span class="kicker">DDL · Eliminar</span>
      <h2>Tres comandos que no son lo mismo</h2>
      <p><code>DROP TABLE</code>, <code>TRUNCATE TABLE</code> y <code>DELETE</code> pueden dejar una tabla sin datos, pero su alcance es muy distinto.</p>
      <div class="callout warn"><div class="ic">⚠️</div><div><code>DROP TABLE</code> es demoler el archivero completo, mueble incluido. <code>TRUNCATE</code> es vaciar todas las carpetas pero dejar el mueble. <code>DELETE</code> es sacar solo algunas carpetas, una a una.</div></div>`,
`      <span class="kicker">Clasifícalos</span>
      <h2>¿Qué comando es cada afirmación?</h2>
      <p>Relaciona cada descripción con el comando correcto.</p>
      <div id="sort1"></div>`,
`      <span class="kicker">Compruébalo tú</span>
      <h2>Elimina la tabla <code>descuentos_temp</code></h2>
      <p>Ya existe una tabla temporal <code>descuentos_temp</code> que ya no se usa. Escribe la sentencia para eliminarla por completo.</p>
      <div id="ex1"></div>`,
`      <span class="kicker">Lo esencial</span>
      <h2>Para recordar</h2>
      <ul class="clean">
        <li><code>DROP TABLE</code>: elimina la tabla completa (estructura + datos). No admite WHERE.</li>
        <li><code>TRUNCATE TABLE</code>: vacía todas las filas, la tabla sigue existiendo. No admite WHERE.</li>
        <li><code>DELETE</code> (DML, Unidad 4): borra filas de forma selectiva, con o sin WHERE.</li>
        <li>DROP y TRUNCATE no piden confirmación: sin respaldo, no se pueden deshacer.</li>
      </ul>
      <div class="callout"><div class="ic">🎯</div><div><b>Siguiente:</b> Tema 2.1.5 — Claves y restricciones al crear la tabla.</div></div>`,
  ],
  config: `QuizSort('#sort1', {
  items: [
    {label:'Elimina la tabla completa: estructura y datos.', cat:'drop'},
    {label:'Vacía todas las filas, pero la tabla sigue existiendo.', cat:'truncate'},
    {label:'Borra solo las filas que cumplen una condición (WHERE).', cat:'delete'},
    {label:'Es un comando de DML, no de DDL.', cat:'delete'},
  ],
  cats: [ {id:'drop', label:'DROP TABLE'}, {id:'truncate', label:'TRUNCATE TABLE'}, {id:'delete', label:'DELETE'} ],
  hint: 'Repasa la tabla comparativa de la teoría 2.1.4.'
});
var baseConTemp = SQLMini.cloneDB(AUTOPRISMA);
SQLMini.execute("CREATE TABLE descuentos_temp (id INTEGER PRIMARY KEY, nota VARCHAR(50));", baseConTemp);
makeExerciseDDL("#ex1", {
  table: "descuentos_temp",
  baseDB: baseConTemp,
  starter: "-- escribe la sentencia para eliminar la tabla\\n",
  solution: "DROP TABLE descuentos_temp;",
  hint: "Usa DROP TABLE descuentos_temp;"
});`,
});

/* ===== 2.1.5 PK / FK / UNIQUE ===== */
topics.push({
  code: "2.1.5", file: "2.1.5 Claves y restricciones al crear la tabla.html",
  title: "Definir claves y restricciones al crear la tabla", titleShort: "PK, FK y UNIQUE",
  steps: [
`      <span class="kicker">DDL · Restricciones</span>
      <h2>PRIMARY KEY, FOREIGN KEY y UNIQUE juntas</h2>
      <p>Ya conoces la clave primaria (Lección 1.2) y la clave foránea (Lección 1.4). <code>UNIQUE</code> es nueva: impide valores repetidos sin convertir la columna en clave primaria.</p>
      <pre><code>CREATE TABLE clientes (
    id_cliente  INTEGER      PRIMARY KEY,
    nombre      VARCHAR(80)  NOT NULL,
    email       VARCHAR(100) UNIQUE
);</code></pre>`,
`      <span class="kicker">Compáralas</span>
      <h2>¿PRIMARY KEY o UNIQUE?</h2>
      <p>Una tabla solo puede tener <b>una</b> clave primaria (nunca admite NULL); puede tener <b>varias</b> columnas UNIQUE (que sí suelen admitir un NULL).</p>
      <h3>¿Cuál de estas afirmaciones es correcta?</h3>
      <div id="q1"></div>`,
`      <span class="kicker">Compruébalo tú</span>
      <h2>Crea la tabla <code>promociones</code> con sus tres restricciones</h2>
      <p>Crea <code>promociones</code> con: <code>id_promocion</code> (INTEGER, clave primaria), <code>descripcion</code> (VARCHAR(100), obligatoria y única) y <code>id_vehiculo</code> (INTEGER, clave foránea hacia <code>vehiculos(id_vehiculo)</code>).</p>
      <div id="ex1"></div>`,
`      <span class="kicker">Lo esencial</span>
      <h2>Para recordar</h2>
      <ul class="clean">
        <li><code>PRIMARY KEY</code>: identifica de forma única cada fila; una por tabla; nunca admite NULL.</li>
        <li><code>UNIQUE</code>: evita valores repetidos en una columna que no es la clave primaria; puede haber varias.</li>
        <li><code>FOREIGN KEY ... REFERENCES</code>: enlaza una columna con la clave primaria de otra tabla.</li>
      </ul>
      <div class="callout"><div class="ic">🎯</div><div>Con esto cierra la Lección 2.1. Siguiente: Lección 2.2 — Vistas.</div></div>`,
  ],
  config: `QuizChoice('#q1', { options: [
  {label:'Una tabla puede tener varias PRIMARY KEY', ok:false, fb:'No: solo puede existir una clave primaria por tabla (aunque sea compuesta).'},
  {label:'UNIQUE puede repetirse en varias columnas y admitir un NULL cada una', ok:true, fb:'Correcto: a diferencia de PRIMARY KEY, puede haber varias columnas UNIQUE.'},
  {label:'PRIMARY KEY admite NULL si la columna lo permite', ok:false, fb:'No: la clave primaria nunca admite NULL, sin excepción.'}
]});
makeExerciseDDL("#ex1", {
  table: "promociones",
  starter: "CREATE TABLE promociones (\\n    -- escribe aquí las columnas y restricciones\\n);",
  solution: "CREATE TABLE promociones (\\n    id_promocion INTEGER PRIMARY KEY,\\n    descripcion VARCHAR(100) NOT NULL UNIQUE,\\n    id_vehiculo INTEGER,\\n    FOREIGN KEY (id_vehiculo) REFERENCES vehiculos(id_vehiculo)\\n);",
  hint: "No olvides UNIQUE en descripcion y el FOREIGN KEY ... REFERENCES al final."
});`,
});

fs.mkdirSync(OUTDIR, { recursive: true });
topics.forEach(t => {
  const html = page(t);
  fs.writeFileSync(path.join(OUTDIR, t.file), html, "utf8");
  console.log("OK", t.file, html.length, "bytes");
});
