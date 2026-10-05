const { el, pack } = require("./lib-leccion.js");
const { Paragraph, TextRun, BorderStyle } = require("docx");
const out = process.argv[2];
const NAVY = "1F3864", STEEL = "2E5496", GREY = "595959";
const b = [];

// Portada / cabecera
b.push(new Paragraph({ spacing: { before: 120, after: 0 }, children: [new TextRun({ text: "PROYECTO INTEGRADOR · UNIDAD 1 · DISEÑO DE BASES DE DATOS", bold: true, size: 18, color: STEEL, characterSpacing: 30 })] }));
b.push(new Paragraph({ spacing: { after: 20 }, children: [new TextRun({ text: "Clínica Vitalis", bold: true, size: 44, color: NAVY })] }));
b.push(new Paragraph({ spacing: { after: 100 }, border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: STEEL, space: 6 } }, children: [new TextRun({ text: "Diseñar e implementar una base de datos en MySQL", italics: true, size: 22, color: GREY })] }));

// 1. Presentación
b.push(el.h1("1. Presentación del proyecto"));
b.push(el.p("La **Clínica Vitalis** es un consultorio médico que hasta hoy lleva sus citas en una hoja de cálculo, con datos repetidos y errores frecuentes. Te contratan para **diseñar e implementar su base de datos** en **MySQL**, aplicando todo lo aprendido en la Unidad 1: entidades y atributos, claves, tipos de datos, relaciones, normalización y protección de datos."));
b.push(el.p("Trabajarás con el archivo **`arranque.sql`** (un andamiaje guiado que crea la base y varias tablas de ejemplo) y lo **completarás** resolviendo los bloques marcados como `TODO`. El resultado será una base de datos real, tuya, de principio a fin."));
b.push(el.callout("Antes de empezar", "Lee el **Apéndice A** de este documento: explica cómo instalar y usar MySQL, ejecutar el script y hacer un respaldo. El escenario es **nuevo** (una clínica), distinto de la concesionaria de las clases: aquí aplicas lo aprendido, no lo copias."));

// 2. Objetivos
b.push(el.h1("2. Objetivos del proyecto"));
b.push(el.p("Al completar este proyecto habrás demostrado que sabes:"));
b.push(el.li("Identificar **entidades, registros y atributos** de un escenario real (OD 1.1)."));
b.push(el.li("Elegir la **clave primaria** adecuada de cada tabla (OD 1.2)."));
b.push(el.li("Asignar los **tipos de datos** correctos a cada columna (OD 1.3)."));
b.push(el.li("Diseñar **relaciones** con claves foráneas, un ERD y resolver una relación muchos-a-muchos (OD 1.4)."));
b.push(el.li("**Normalizar** un diseño hasta la tercera forma normal (OD 1.5)."));
b.push(el.li("Definir **medidas de protección**: mínimo privilegio, respaldo, hashing, cifrado, enmascaramiento y auditoría (OD 1.6)."));

// 3. Tareas
b.push(el.h1("3. Tareas"));
b.push(el.h2("Tarea 1 — Entidades y atributos (OD 1.1)"));
b.push(el.p("A partir del escenario, elabora la **lista de entidades** de la clínica (pacientes, médicos, especialidades, citas y usuarios del sistema) y, para cada una, sus **atributos**. Entrega la lista."));
b.push(el.h2("Tarea 2 — Claves primarias (OD 1.2)"));
b.push(el.p("Elige la **clave primaria** de cada tabla. Indica si es **natural** o **sustituta** y **por qué**. Presta atención a la tabla puente de la Tarea 4: su clave será **compuesta**."));
b.push(el.h2("Tarea 3 — Tipos de datos (OD 1.3)"));
b.push(el.p("Asigna a **cada columna** el tipo de dato de MySQL más adecuado (texto, número, fecha/hora o booleano). **Justifica** en particular el tipo de `costo` (dinero) y el de `fecha_hora` (momento de la cita)."));
b.push(el.h2("Tarea 4 — Relaciones y ERD (OD 1.4)"));
b.push(el.p("Define las **relaciones** entre las tablas y **dibuja el ERD** (a mano o con una herramienta). Un médico puede tener **varias especialidades** y una especialidad la tienen **varios médicos**: es una relación **muchos-a-muchos**. Resuélvela creando la **tabla puente** `medico_especialidad` completando el **TODO 1** de `arranque.sql`."));
b.push(el.h2("Tarea 5 — Normalización a 3FN (OD 1.5)"));
b.push(el.p("En el **Apéndice B** encontrarás la tabla desnormalizada `citas_todo`. **Normalízala hasta 3FN** y explica, en pocas líneas, qué corrigió cada forma normal (1FN, 2FN y 3FN)."));
b.push(el.h2("Tarea 6 — Protección de datos (OD 1.6)"));
b.push(el.p("Diseña e implementa el **plan de protección**:"));
b.push(el.num("**Mínimo privilegio:** completa el **TODO 3** creando el rol `rol_recepcion` (recepción solo agenda/consulta citas y consulta datos básicos; no borra ni ve el diagnóstico) y un usuario que lo use.", 1));
b.push(el.num("**Hashing:** completa el **TODO 2** creando la tabla `usuarios_sistema`, donde la contraseña se guarda como **hash**, nunca en texto claro.", 2));
b.push(el.num("**Respaldo:** escribe el comando `mysqldump` para respaldar la base (ver Apéndice A) y genera el archivo de respaldo.", 3));
b.push(el.num("**Cifrado, enmascaramiento y auditoría:** indica **qué dato cifrarías**, **cuál enmascararías** y **qué acciones auditarías**, y por qué.", 4));
b.push(el.h2("Tarea 7 — Implementación y verificación"));
b.push(el.p("Ejecuta el `arranque.sql` **completo** en MySQL. Verifica con `SHOW TABLES;` y `DESCRIBE citas;` que todo se creó bien, y genera tu **respaldo**."));

// 4. Entregables
b.push(el.h1("4. Entregables"));
b.push(el.li("**Documento de diseño:** lista de entidades/atributos, **diccionario de datos** (columna, tipo, clave) y la **normalización** justificada."));
b.push(el.li("**Diagrama entidad-relación (ERD)** de la clínica."));
b.push(el.li("**`arranque.sql` completado** que se ejecuta sin errores en MySQL."));
b.push(el.li("**Plan de protección** (media página) con las instrucciones `GRANT` utilizadas."));
b.push(el.li("**Archivo de respaldo** (`respaldo_clinica.sql`) generado con `mysqldump`."));

// 5. Rúbrica
b.push(el.h1("5. Rúbrica de evaluación"));
b.push(el.table(
  ["Criterio", "Objetivo", "Puntos"],
  [
    ["Entidades y atributos correctos", "1.1", "10"],
    ["Claves primarias adecuadas y justificadas", "1.2", "10"],
    ["Tipos de datos correctos", "1.3", "15"],
    ["Relaciones, ERD y N:M con tabla puente", "1.4", "20"],
    ["Normalización a 3FN justificada", "1.5", "20"],
    ["Protección (rol/mínimo privilegio, hashing, respaldo, cifrado/enmascaramiento/auditoría)", "1.6", "20"],
    ["El script se ejecuta sin errores en MySQL", "Implementación", "5"],
    ["TOTAL", "", "100"],
  ],
  { widths: [5600, 1800, 1960] }
));

// Apéndice A
b.push(el.h1("Apéndice A — Cómo usar MySQL"));
b.push(el.h2("A.1 Instalar"));
b.push(el.p("Instala **MySQL Community Server 8.x** y **MySQL Workbench** (interfaz gráfica). Alternativa sencilla: **XAMPP**, que incluye MySQL/MariaDB y phpMyAdmin. Se recomienda la versión 8 porque soporta **roles** (Lección 1.6)."));
b.push(el.h2("A.2 Conectarse"));
b.push(el.li("**Workbench:** crea una conexión a `localhost`, usuario `root`, y tu contraseña."));
b.push(el.li("**Línea de comandos:** `mysql -u root -p` (te pedirá la contraseña)."));
b.push(el.h2("A.3 Ejecutar el script"));
b.push(el.li("**Workbench:** File ▸ Open SQL Script ▸ `arranque.sql`, y pulsa el **rayo** (Run)."));
b.push(el.li("**Línea de comandos:** `mysql -u root -p < arranque.sql`"));
b.push(el.h2("A.4 Crear roles y usuarios (MySQL 8)"));
b.push(el.code([
  "CREATE ROLE 'rol_recepcion';",
  "GRANT SELECT, INSERT ON clinica_vitalis.citas TO 'rol_recepcion';",
  "CREATE USER 'recepcion1'@'localhost' IDENTIFIED BY 'CambiaEstaClave!';",
  "GRANT 'rol_recepcion' TO 'recepcion1'@'localhost';",
  "SET DEFAULT ROLE ALL TO 'recepcion1'@'localhost';",
]));
b.push(el.h2("A.5 Respaldar y restaurar"));
b.push(el.code([
  "-- Respaldo (desde la terminal del sistema, no dentro de mysql):",
  "mysqldump -u root -p clinica_vitalis > respaldo_clinica.sql",
  "-- Restauración:",
  "mysql -u root -p clinica_vitalis < respaldo_clinica.sql",
]));
b.push(el.h2("A.6 Diferencias de MySQL frente a ANSI SQL"));
b.push(el.li("**`AUTO_INCREMENT`**: genera la clave sustituta automáticamente (1, 2, 3…)."));
b.push(el.li("**`ENGINE=InnoDB`**: necesario para que funcionen las **claves foráneas**."));
b.push(el.li("**Booleano**: `BOOLEAN` es equivalente a `TINYINT(1)` (1 = verdadero, 0 = falso)."));
b.push(el.li("**Unicode**: usa `CHARACTER SET utf8mb4` para acentos y ñ."));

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
  title: "Proyecto Unidad 1 — Clínica Vitalis",
  runningHead: "Proyecto Unidad 1 · Clínica Vitalis · MySQL",
}, b, out);
