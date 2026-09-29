const { el, build } = require("./lib-leccion.js");
const out = process.argv[2];
const b = [];

/* ===== 1.6.1 ===== */
b.push(el.h1("1.6.1  Respaldos (backup) y restauración (restore)"));
b.push(el.p("Los datos son, muchas veces, el activo más valioso de una organización. Un fallo de hardware, un error humano o un ataque pueden destruirlos en segundos. La primera medida de protección es siempre la misma: tener **copias**."));
b.push(el.h2("¿Qué es un respaldo?"));
b.push(el.p("Un **respaldo** (o *backup*) es una **copia** de la base de datos guardada aparte, que permite recuperar la información si el original se daña o se pierde. La **restauración** (o *restore*) es el proceso inverso: **volver a poner** los datos a partir de un respaldo."));
b.push(el.callout("Ejemplo cotidiano", "Es como hacer una copia de las fotos del teléfono en la nube. Si pierdes el teléfono, no pierdes las fotos: las restauras desde la copia. Sin respaldo, la pérdida es definitiva."));
b.push(el.h2("Tipos de respaldo"));
b.push(el.p("No todos los respaldos copian lo mismo. El examen de certificación distingue con precisión estos tres tipos, y confundirlos es un error frecuente:"));
b.push(el.table(
  ["Tipo", "Qué copia exactamente", "Costo / velocidad"],
  [
    ["Respaldo completo (full)", "TODOS los datos de la base de datos en ese momento.", "El más lento y pesado; es la base de la que parten los demás."],
    ["Respaldo diferencial", "Solo lo que cambió DESPUÉS del último respaldo completo (no desde el último respaldo de cualquier tipo).", "Más rápido que el completo; crece con el tiempo hasta el siguiente completo."],
    ["Respaldo del registro de transacciones (transaction log)", "Únicamente las transacciones ocurridas desde el último respaldo del registro — NO todos los datos.", "El más ligero y frecuente; permite restaurar hasta un punto exacto en el tiempo."],
  ]
));
b.push(el.p("Una variante cercana a la diferencial es el **respaldo incremental**, que copia lo que cambió desde el último respaldo de **cualquier** tipo (no siempre desde el último completo) — por eso un diferencial y un incremental no son sinónimos exactos, aunque ambos sean 'más chicos que un completo'."));
b.push(el.li("**Frecuencia:** cuanto más críticos los datos, más seguido se respalda."));
b.push(el.li("**Regla 3-2-1:** al menos 3 copias, en 2 medios distintos, con 1 fuera del sitio."));
b.push(el.callout("Error común", "Pensar que el respaldo del registro de transacciones cubre 'todos los datos' (como el completo) o que el diferencial copia lo cambiado desde el último respaldo de CUALQUIER tipo. En realidad: el registro de transacciones solo guarda las transacciones desde el último respaldo del registro, y el diferencial se mide siempre contra el último respaldo COMPLETO, no contra el último respaldo de cualquier tipo. Además, nunca probar la restauración es igual de riesgoso: un respaldo que no se puede restaurar no sirve de nada."));
b.push(el.callout("Listo para la certificación", "El objetivo ITS 1.6 pide **identificar medidas de protección de datos**: respaldo y restauración, mínimo privilegio, GRANT/REVOKE, roles, cifrado/hashing/enmascaramiento y auditoría. Sobre respaldos en particular, el examen suele plantear afirmaciones Verdadero/Falso que solo se resuelven distinguiendo bien completo, diferencial y registro de transacciones — no basta con saber que 'existen los respaldos'."));

/* ===== 1.6.2 ===== */
b.push(el.h1("1.6.2  Principio de mínimo privilegio"));
b.push(el.p("No todas las personas que usan una base de datos necesitan poder hacer de todo. La segunda medida de protección consiste en **limitar lo que cada quien puede hacer**."));
b.push(el.h2("¿Qué es el principio de mínimo privilegio?"));
b.push(el.p("El **principio de mínimo privilegio** establece que cada usuario o aplicación debe recibir **únicamente los permisos que necesita** para cumplir su tarea, ni uno más. Así se reduce el daño posible ante un error, un descuido o un ataque."));
b.push(el.callout("Ejemplo cotidiano", "En un edificio, no le das a cada empleado la llave maestra de todo: le das solo la llave de las puertas que necesita. Si pierde su llavero, el riesgo es limitado."));
b.push(el.p("En AutoPrisma, un **vendedor** podría necesitar **leer** vehículos y **registrar** ventas, pero **no** debería poder **borrar tablas** ni cambiar sueldos. Darle solo esos permisos aplica el mínimo privilegio."));
b.push(el.callout("Buena práctica", "Empieza otorgando **nada** y ve agregando permisos según se necesiten, en lugar de dar acceso total y quitar después. Es más seguro conceder de menos que de más."));

/* ===== 1.6.3 ===== */
b.push(el.h1("1.6.3  Control de acceso: GRANT, WITH GRANT OPTION y REVOKE"));
b.push(el.p("El principio de mínimo privilegio se aplica, en la práctica, **otorgando y quitando permisos** con instrucciones SQL. Estas instrucciones forman la familia **DCL** (Data Control Language)."));
b.push(el.h2("GRANT: otorgar un permiso"));
b.push(el.p("`GRANT` concede un **permiso** (o privilegio) sobre un objeto a un usuario o rol. Los permisos típicos son `SELECT`, `INSERT`, `UPDATE` y `DELETE`."));
b.push(el.code([
  "GRANT SELECT, INSERT ON ventas TO vendedor1;",
]));
b.push(el.p("Esto permite a `vendedor1` **consultar** e **insertar** en la tabla `ventas`, pero nada más."));
b.push(el.h2("WITH GRANT OPTION: permitir re-otorgar"));
b.push(el.p("Si se añade `WITH GRANT OPTION`, el usuario no solo recibe el permiso, sino que además puede **otorgárselo a otros**. Se usa con cuidado, porque delega el control de los permisos."));
b.push(el.code([
  "GRANT SELECT ON ventas TO gerente1 WITH GRANT OPTION;",
]));
b.push(el.h2("REVOKE: quitar un permiso"));
b.push(el.p("`REVOKE` **retira** un permiso previamente otorgado."));
b.push(el.code([
  "REVOKE INSERT ON ventas FROM vendedor1;",
]));
b.push(el.callout("Regla práctica", "`GRANT` da, `REVOKE` quita, y `WITH GRANT OPTION` permite que quien recibe el permiso lo reparta. Para aplicar mínimo privilegio, otorga lo justo con GRANT y revoca con REVOKE lo que ya no haga falta."));

/* ===== 1.6.4 ===== */
b.push(el.h1("1.6.4  Roles: para qué sirven"));
b.push(el.p("Otorgar permisos uno por uno a decenas de usuarios es tedioso y propenso a errores. Los **roles** resuelven ese problema."));
b.push(el.h2("¿Qué es un rol?"));
b.push(el.p("Un **rol** es un **conjunto de permisos con un nombre**. En lugar de otorgar cada permiso a cada usuario, se otorgan los permisos **al rol** una sola vez y luego se **asigna el rol** a los usuarios que lo necesiten."));
b.push(el.callout("Ejemplo cotidiano", "Un rol es como un **puesto de trabajo**. En vez de decidir permiso por permiso para cada persona, defines el puesto \"vendedor\" con ciertos accesos y se los das a todos los vendedores de golpe. Si cambian los accesos del puesto, los cambias una vez."));
b.push(el.code([
  "-- 1. Crear el rol",
  "CREATE ROLE rol_vendedor;",
  "-- 2. Darle permisos una sola vez",
  "GRANT SELECT, INSERT ON ventas TO rol_vendedor;",
  "-- 3. Asignar el rol a cada usuario (una sentencia por usuario)",
  "ALTER ROLE rol_vendedor ADD MEMBER ana;",
  "ALTER ROLE rol_vendedor ADD MEMBER bruno;",
  "ALTER ROLE rol_vendedor ADD MEMBER elsa;",
]));
b.push(el.callout("Error común", "En SQL Server, un rol no existe hasta que lo creas con `CREATE ROLE`, y asignarlo a un usuario se hace con `ALTER ROLE ... ADD MEMBER usuario` — **una sentencia por usuario, sin lista separada por comas**. La forma `GRANT rol TO usuario1, usuario2;` es sintaxis de MySQL, no de T-SQL: escribirla en SQL Server produce un error de sintaxis."));
b.push(el.h2("Ventajas de usar roles"));
b.push(el.li("**Consistencia:** todos los del mismo puesto tienen exactamente los mismos permisos."));
b.push(el.li("**Mantenimiento fácil:** cambiar los permisos del rol los cambia para todos a la vez."));
b.push(el.li("**Menos errores:** no hay que recordar la lista de permisos para cada persona."));

/* ===== 1.6.5 ===== */
b.push(el.h1("1.6.5  Cifrado, hashing y enmascaramiento"));
b.push(el.p("A veces no basta con controlar **quién** accede: hay que proteger el **contenido** de los datos sensibles. Existen tres técnicas que se confunden con frecuencia, pero sirven para cosas distintas."));
b.push(el.h2("Cifrado (encryption)"));
b.push(el.p("El **cifrado** transforma los datos con una **clave** para que solo quien tenga esa clave pueda leerlos. Es **reversible**: con la clave correcta, se recupera el dato original. Se usa para proteger datos confidenciales que **necesitas poder volver a leer** (por ejemplo, información almacenada o transmitida por la red)."));
b.push(el.h2("Hashing"));
b.push(el.p("El **hashing** transforma un dato en una huella de longitud fija mediante una función de **un solo sentido**: **no se puede revertir**. Se usa sobre todo para **contraseñas**: la base guarda el *hash*, no la contraseña. Para verificar el acceso, se compara el hash de lo que el usuario escribe con el hash guardado."));
b.push(el.h2("Enmascaramiento (masking)"));
b.push(el.p("El **enmascaramiento** **oculta parte** del dato al mostrarlo, dejando visible solo lo necesario. El dato original sigue almacenado; lo que cambia es **cómo se muestra**. Por ejemplo, una tarjeta se muestra como `**** **** **** 1234`. Se usa para proteger la privacidad frente a quienes no deben ver el dato completo."));
b.push(el.table(
  ["Técnica", "¿Reversible?", "Cuándo usarla"],
  [
    ["Cifrado", "Sí, con la clave", "Datos confidenciales que necesitas poder leer de nuevo"],
    ["Hashing", "No (un solo sentido)", "Contraseñas: guardar la huella, no el dato"],
    ["Enmascaramiento", "El original se conserva; se oculta al mostrar", "Mostrar datos parcialmente por privacidad"],
  ]
));
b.push(el.sp(80));
b.push(el.callout("Error común", "Guardar contraseñas cifradas (reversibles) en lugar de con **hashing**. Las contraseñas nunca deberían poder recuperarse en texto claro: se guardan como hash."));

/* ===== 1.6.6 ===== */
b.push(el.h1("1.6.6  Auditoría"));
b.push(el.p("La última medida no evita los problemas, pero permite **saber qué pasó**: la auditoría."));
b.push(el.h2("¿Qué es la auditoría?"));
b.push(el.p("La **auditoría** consiste en **registrar quién hizo qué y cuándo** en la base de datos: accesos, consultas, cambios y borrados. Genera un **registro** (log) que se puede revisar después."));
b.push(el.callout("Ejemplo cotidiano", "Es como las **cámaras de seguridad** o el libro de registro de entradas de un edificio: no impiden que alguien entre, pero dejan constancia de quién entró, cuándo y qué hizo."));
b.push(el.h2("¿Para qué sirve?"));
b.push(el.li("**Responsabilidad:** saber quién realizó cada acción."));
b.push(el.li("**Detección:** identificar accesos o cambios sospechosos."));
b.push(el.li("**Cumplimiento:** muchas normativas exigen llevar estos registros."));
b.push(el.li("**Investigación:** reconstruir qué ocurrió tras un incidente."));
b.push(el.p("Por ejemplo, si desaparece una fila de `ventas`, el registro de auditoría permite saber **qué usuario** la borró y **cuándo**."));
b.push(el.callout("Actividad interactiva", "Tema 1.6.6 — el alumno reconoce el propósito de la auditoría y qué preguntas responde un registro de auditoría."));

/* ===== Resumen ===== */
b.push(el.h1("Resumen de la lección"));
b.push(el.li("**Respaldo y restauración:** copias que permiten recuperar los datos; hay que **probar** la restauración."));
b.push(el.li("**Mínimo privilegio:** dar a cada quien solo los permisos que necesita."));
b.push(el.li("**GRANT** otorga, **REVOKE** quita, **WITH GRANT OPTION** permite re-otorgar."));
b.push(el.li("Un **rol** agrupa permisos con un nombre y se asigna a varios usuarios a la vez."));
b.push(el.li("**Cifrado** (reversible con clave), **hashing** (un solo sentido, para contraseñas), **enmascaramiento** (oculta al mostrar)."));
b.push(el.li("**Auditoría:** registrar quién hizo qué y cuándo, para responsabilidad y detección."));

build({
  unit: "Unidad 1 · Diseño de Bases de Datos",
  title: "Lección 1.6 — Medidas de protección de datos",
  objective: "Objetivo ITS 1.6 · Identificar medidas de protección de datos",
  runningHead: "Unidad 1 · Lección 1.6 — Protección de datos",
  intro: "Diseñar bien las tablas no basta: los datos también hay que protegerlos frente a pérdidas, accesos indebidos y filtraciones. Esta lección recorre las principales medidas de protección: respaldos y restauración, el principio de mínimo privilegio, el control de acceso con GRANT/REVOKE, los roles, las técnicas de cifrado, hashing y enmascaramiento, y la auditoría. Todos los ejemplos usan la concesionaria **AutoPrisma**, y cada tema cuenta con una **actividad interactiva** y con preguntas de evaluación (en el documento de preguntas de la lección).",
  objectives: [
    "Explicar el propósito de los respaldos y de la restauración, y las buenas prácticas asociadas.",
    "Aplicar el principio de mínimo privilegio al asignar permisos.",
    "Otorgar, delegar y revocar permisos con GRANT, WITH GRANT OPTION y REVOKE.",
    "Explicar el propósito de los roles como conjuntos de permisos.",
    "Distinguir cuándo usar cifrado, hashing y enmascaramiento.",
    "Explicar el propósito de la auditoría.",
  ],
  keywords: [
    { t: "Respaldo (backup)", d: "Copia de la base de datos guardada aparte para poder recuperarla." },
    { t: "Restauración (restore)", d: "Proceso de volver a poner los datos a partir de un respaldo." },
    { t: "Principio de mínimo privilegio", d: "Dar a cada usuario únicamente los permisos que necesita, ni uno más." },
    { t: "Permiso / privilegio", d: "Autorización para realizar una acción (SELECT, INSERT, UPDATE, DELETE…) sobre un objeto." },
    { t: "GRANT", d: "Instrucción que otorga un permiso a un usuario o rol." },
    { t: "WITH GRANT OPTION", d: "Añadido que permite a quien recibe el permiso otorgárselo a otros." },
    { t: "REVOKE", d: "Instrucción que retira un permiso previamente otorgado." },
    { t: "Rol", d: "Conjunto de permisos con un nombre, que se asigna a varios usuarios." },
    { t: "Cifrado (encryption)", d: "Transformación reversible con clave para que solo quien la tenga pueda leer el dato." },
    { t: "Hashing", d: "Transformación de un solo sentido (no reversible); se usa para guardar contraseñas." },
    { t: "Enmascaramiento (masking)", d: "Ocultar parte del dato al mostrarlo, conservando el original." },
    { t: "Auditoría", d: "Registro de quién hizo qué y cuándo en la base de datos." },
  ],
}, b, out);
