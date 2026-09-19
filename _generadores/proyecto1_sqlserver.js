const { el, pack } = require("./lib-leccion.js");
const { Paragraph, TextRun, BorderStyle } = require("docx");
const out = process.argv[2];
const NAVY = "1F3864", STEEL = "2E5496", GREY = "595959";
const b = [];

// Portada / cabecera
b.push(new Paragraph({ spacing: { before: 120, after: 0 }, children: [new TextRun({ text: "PROYECTO INTEGRADOR · UNIDAD 1 · DISEÑO DE BASES DE DATOS · VERSIÓN SQL SERVER", bold: true, size: 18, color: STEEL, characterSpacing: 30 })] }));
b.push(new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: "Clínica Vitalis", bold: true, size: 44, color: NAVY })] }));
b.push(new Paragraph({ spacing: { after: 100 }, border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: STEEL, space: 6 } }, children: [new TextRun({ text: "Diseñar e implementar una base de datos en SQL Server Express", italics: true, size: 22, color: GREY })] }));

// 1. Presentación
b.push(el.h1("1. Presentación del proyecto"));
b.push(el.p("La **Clínica Vitalis** es un consultorio médico que hasta hoy lleva sus citas en una hoja de cálculo, con datos repetidos y errores frecuentes. Te contratan para **diseñar e implementar su base de datos** en **SQL Server**, aplicando todo lo aprendido en la Unidad 1: entidades y atributos, claves, tipos de datos, relaciones, normalización y protección de datos."));
b.push(el.p("Es el mismo escenario y los mismos objetivos del proyecto integrador de la Unidad 1 — lo único que cambia es el **motor de base de datos**: en vez de MySQL, esta vez lo construyes en **SQL Server Express** (la edición gratuita de SQL Server), usando T-SQL en lugar de la sintaxis específica de MySQL. Escribirás tu propio script `.sql` de principio a fin (a diferencia del proyecto en MySQL, aquí no partes de un archivo con bloques `TODO` ya armados) — puedes pedir ayuda en cualquier paso."));
b.push(el.callout("Antes de empezar", "Lee el **Apéndice A** de este documento: explica cómo instalar y usar SQL Server Express y SQL Server Management Studio (SSMS), y las diferencias de sintaxis frente a MySQL/ANSI SQL que vas a necesitar. El escenario sigue siendo **nuevo** (una clínica), distinto de la concesionaria AutoPrisma de las clases: aquí aplicas lo aprendido, no lo copias."));

// 2. Objetivos
b.push(el.h1("2. Objetivos del proyecto"));
b.push(el.p("Al completar este proyecto habrás demostrado que sabes:"));
b.push(el.li("Identificar **entidades, registros y atributos** de un escenario real (OD 1.1)."));
b.push(el.li("Elegir la **clave primaria** adecuada de cada tabla (OD 1.2)."));
b.push(el.li("Asignar los **tipos de datos** correctos a cada columna, en su forma T-SQL (OD 1.3)."));
b.push(el.li("Diseñar **relaciones** con claves foráneas, un ERD y resolver una relación muchos-a-muchos (OD 1.4)."));
b.push(el.li("**Normalizar** un diseño hasta la tercera forma normal (OD 1.5)."));
b.push(el.li("Definir **medidas de protección**: mínimo privilegio, respaldo, hashing, cifrado, enmascaramiento y auditoría — con la sintaxis real de SQL Server (OD 1.6)."));

// 3. Tareas
b.push(el.h1("3. Tareas"));
b.push(el.h2("Tarea 1 — Entidades y atributos (OD 1.1)"));
b.push(el.p("A partir del escenario, elabora la **lista de entidades** de la clínica (pacientes, médicos, especialidades, citas y usuarios del sistema) y, para cada una, sus **atributos**. Entrega la lista."));
b.push(el.h2("Tarea 2 — Claves primarias (OD 1.2)"));
b.push(el.p("Elige la **clave primaria** de cada tabla. Indica si es **natural** o **sustituta** y **por qué**. En SQL Server, una clave sustituta se implementa con `IDENTITY(1,1)` (ver Apéndice A.6). Presta atención a la tabla puente de la Tarea 4: su clave será **compuesta**."));
b.push(el.h2("Tarea 3 — Tipos de datos (OD 1.3)"));
b.push(el.p("Asigna a **cada columna** el tipo de dato de SQL Server más adecuado (texto, número, fecha/hora o booleano). **Justifica** en particular el tipo de `costo` (dinero: `DECIMAL(10,2)`, no `FLOAT`, para evitar errores de redondeo) y el de `fecha_hora` (momento de la cita: usa `DATETIME2`, el tipo recomendado en SQL Server moderno frente al clásico `DATETIME`)."));
b.push(el.h2("Tarea 4 — Relaciones y ERD (OD 1.4)"));
b.push(el.p("Define las **relaciones** entre las tablas y **dibuja el ERD** (a mano o con una herramienta). Un médico puede tener **varias especialidades** y una especialidad la tienen **varios médicos**: es una relación **muchos-a-muchos**. Resuélvela creando la **tabla puente** `medico_especialidad`, con clave primaria compuesta por las dos claves foráneas que conecta."));
b.push(el.h2("Tarea 5 — Normalización a 3FN (OD 1.5)"));
b.push(el.p("En el **Apéndice B** encontrarás la tabla desnormalizada `citas_todo`. **Normalízala hasta 3FN** y explica, en pocas líneas, qué corrigió cada forma normal (1FN, 2FN y 3FN)."));
b.push(el.h2("Tarea 6 — Protección de datos (OD 1.6)"));
b.push(el.p("Diseña e implementa el **plan de protección**, con sintaxis T-SQL real (ver Apéndice A.4):"));
b.push(el.num("**Mínimo privilegio:** crea el rol `rol_recepcion` con `CREATE ROLE` (recepción solo agenda/consulta citas y consulta datos básicos; no borra ni ve el diagnóstico), otórgale permisos con `GRANT`, y crea un login/usuario que se agregue a ese rol con `ALTER ROLE ... ADD MEMBER`.", 1));
b.push(el.num("**Hashing:** crea la tabla `usuarios_sistema`, donde la contraseña se guarda como **hash** (por ejemplo con `HASHBYTES('SHA2_256', @password)`), nunca en texto claro.", 2));
b.push(el.num("**Respaldo:** escribe la sentencia `BACKUP DATABASE` (ver Apéndice A.5) y genera el archivo de respaldo.", 3));
b.push(el.num("**Cifrado, enmascaramiento y auditoría:** indica **qué dato cifrarías**, **cuál enmascararías** y **qué acciones auditarías**, y por qué.", 4));
b.push(el.h2("Tarea 7 — Implementación y verificación"));
b.push(el.p("Ejecuta tu script `.sql` **completo** en SQL Server Express, desde SSMS. Verifica con `SELECT * FROM sys.tables;` (o el panel de Object Explorer) y `EXEC sp_help 'citas';` que todo se creó bien, y genera tu **respaldo**."));

// 4. Entregables
b.push(el.h1("4. Entregables"));
b.push(el.li("**Documento de diseño:** lista de entidades/atributos, **diccionario de datos** (columna, tipo, clave) y la **normalización** justificada."));
b.push(el.li("**Diagrama entidad-relación (ERD)** de la clínica."));
b.push(el.li("**Script `.sql` completo**, escrito por ti, que se ejecuta sin errores en SQL Server Express."));
b.push(el.li("**Plan de protección** (media página) con las instrucciones `CREATE ROLE`/`GRANT`/`ALTER ROLE` utilizadas."));
b.push(el.li("**Archivo de respaldo** (`respaldo_clinica.bak`) generado con `BACKUP DATABASE`."));

// 5. Rúbrica
b.push(el.h1("5. Rúbrica de evaluación"));
b.push(el.table(
  ["Criterio", "Objetivo", "Puntos"],
  [
    ["Entidades y atributos correctos", "1.1", "10"],
    ["Claves primarias adecuadas y justificadas", "1.2", "10"],
    ["Tipos de datos correctos (en su forma T-SQL)", "1.3", "15"],
    ["Relaciones, ERD y N:M con tabla puente", "1.4", "20"],
    ["Normalización a 3FN justificada", "1.5", "20"],
    ["Protección (rol/mínimo privilegio, hashing, respaldo, cifrado/enmascaramiento/auditoría)", "1.6", "20"],
    ["El script se ejecuta sin errores en SQL Server Express", "Implementación", "5"],
    ["TOTAL", "", "100"],
  ],
  { widths: [5600, 1800, 1960] }
));

// Apéndice A
b.push(el.h1("Apéndice A — Cómo usar SQL Server Express"));
b.push(el.h2("A.1 Instalar"));
b.push(el.p("Descarga e instala **SQL Server Express** (edición gratuita, desde el sitio de Microsoft) y **SQL Server Management Studio (SSMS)** — es una herramienta gráfica aparte, no viene incluida con el motor. Alternativa multiplataforma más ligera: **Azure Data Studio**."));
b.push(el.callout("Importante durante la instalación", "Si vas a crear logins con contraseña (necesario para la Tarea 6, no solo iniciar sesión con tu usuario de Windows), elige el **modo de autenticación mixto** (\"Mixed Mode\" / \"Modo mixto: autenticación de SQL Server y de Windows\") durante la instalación, y define una contraseña para la cuenta `sa`. Si ya instalaste SQL Server solo con autenticación de Windows, puedes cambiarlo después en Propiedades del servidor ▸ Seguridad, en SSMS."));
b.push(el.h2("A.2 Conectarse"));
b.push(el.li("Abre SSMS ▸ Connect to Server. **Server type:** Database Engine. **Server name:** `.\\SQLEXPRESS` (o `localhost\\SQLEXPRESS`)."));
b.push(el.li("**Authentication:** Windows Authentication (usa tu sesión de Windows) o SQL Server Authentication con el usuario `sa` y la contraseña que definiste, si necesitas crear logins con contraseña."));
b.push(el.h2("A.3 Ejecutar el script"));
b.push(el.li("File ▸ Open ▸ File... y selecciona tu `.sql`."));
b.push(el.li("Pulsa **Execute** (▶) o la tecla **F5** para correr todo el script, o selecciona un bloque de sentencias y pulsa Execute para correr solo esa parte mientras depuras."));
b.push(el.h2("A.4 Crear roles, logins y usuarios (T-SQL)"));
b.push(el.p("A diferencia de MySQL (donde `CREATE USER` crea directamente un usuario con contraseña), en SQL Server hay **dos niveles**: el **login** (a nivel de servidor, quién se puede conectar) y el **usuario** (a nivel de base de datos, qué puede hacer dentro de ella). Un rol agrupa permisos y se le asignan usuarios como miembros:"));
b.push(el.code([
  "-- 1) Login a nivel de servidor (requiere modo de autenticación mixto)",
  "CREATE LOGIN recepcion1 WITH PASSWORD = 'CambiaEstaClave!';",
  "",
  "-- 2) Dentro de la base de datos: usuario ligado a ese login",
  "USE clinica_vitalis;",
  "CREATE USER recepcion1 FOR LOGIN recepcion1;",
  "",
  "-- 3) Rol con los permisos mínimos que necesita recepción",
  "CREATE ROLE rol_recepcion;",
  "GRANT SELECT, INSERT ON dbo.citas TO rol_recepcion;",
  "",
  "-- 4) Agregar el usuario como miembro del rol",
  "ALTER ROLE rol_recepcion ADD MEMBER recepcion1;",
]));
b.push(el.h2("A.5 Respaldar y restaurar"));
b.push(el.p("A diferencia de `mysqldump` (un comando de terminal aparte), en SQL Server el respaldo es una sentencia T-SQL más, que se ejecuta dentro de SSMS:"));
b.push(el.code([
  "-- Respaldo:",
  "BACKUP DATABASE clinica_vitalis",
  "TO DISK = 'C:\\respaldo_clinica.bak';",
  "",
  "-- Restauración:",
  "RESTORE DATABASE clinica_vitalis",
  "FROM DISK = 'C:\\respaldo_clinica.bak';",
]));
b.push(el.h2("A.6 Diferencias de SQL Server frente a ANSI SQL / frente a MySQL"));
b.push(el.p("Si ya viste el proyecto de la Unidad 1 hecho en MySQL, esta tabla resume lo que cambia:"));
b.push(el.table(
  ["En MySQL", "En SQL Server", "Para qué"],
  [
    ["`AUTO_INCREMENT`", "`IDENTITY(1,1)`", "Clave primaria sustituta autogenerada (1, 2, 3…)."],
    ["`ENGINE=InnoDB`", "(no existe / no hace falta)", "En SQL Server las claves foráneas siempre se hacen cumplir; no se elige motor de almacenamiento por tabla."],
    ["`BOOLEAN` / `TINYINT(1)`", "`BIT`", "Valor 0/1 (falso/verdadero)."],
    ["`VARCHAR(n)` con `utf8mb4`", "`NVARCHAR(n)`, literales con prefijo `N'...'`", "Texto Unicode (acentos, ñ) garantizado."],
    ["`DATETIME`", "`DATETIME2`", "Fecha y hora; `DATETIME2` es el tipo recomendado en SQL Server moderno, más preciso que el `DATETIME` clásico."],
    ["`NOW()`", "`GETDATE()`", "Fecha y hora actuales."],
    ["`mysqldump` (terminal)", "`BACKUP DATABASE` (sentencia T-SQL)", "Generar un respaldo."],
  ],
  { widths: [3200, 3200, 2960] }
));
b.push(el.p("El resto — `SELECT`, `JOIN`, `WHERE`, `GROUP BY`, `ORDER BY`, `INSERT`, `UPDATE`, `DELETE`, `CREATE`/`ALTER`/`DROP TABLE`, `CREATE VIEW`, `TOP` — es prácticamente idéntico a lo que ya conoces del curso; de hecho `TOP` es sintaxis nativa de SQL Server, no una adaptación."));

// Apéndice B
b.push(el.h1("Apéndice B — Tabla desnormalizada para la Tarea 5"));
b.push(el.p("Esta tabla `citas_todo` mezcla toda la información en una sola tabla, con datos repetidos y una celda con varias especialidades. **Normalízala hasta 3FN.**"));
b.push(el.table(
  ["fecha_hora", "paciente", "tel_pac", "medico", "especialidades", "costo"],
  [
    ["2025-09-10 09:00", "María Gómez", "5552-1111", "Dra. Ana López", "Cardiología, Pediatría", "350.00"],
    ["2025-09-11 08:15", "Sara Cano", "5552-3333", "Dra. Ana López", "Cardiología, Pediatría", "200.00"],
    ["2025-09-10 10:30", "Luis Toc", "5552-2222", "Dr. Bruno Díaz", "Dermatología", "250.00"],
  ]
));
b.push(el.sp(80));
b.push(el.p("Pistas: la celda `especialidades` viola la **1FN** (varios valores); los datos del médico se repiten y dependen del médico, no de la cita (**2FN/3FN**); el teléfono del paciente depende del paciente, no de la cita (**3FN**)."));

pack({
  title: "Proyecto Unidad 1 — Clínica Vitalis (SQL Server Express)",
  runningHead: "Proyecto Unidad 1 · Clínica Vitalis · SQL Server Express",
}, b, out);
