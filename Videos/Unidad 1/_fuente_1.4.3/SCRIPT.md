[curious] Imagina intentar describir con palabras un diseño de cinco tablas, todas conectadas entre sí. Se vuelve confuso muy rápido. Para eso existe una herramienta que lo muestra de un solo vistazo: el diagrama entidad-relación.

[warmly] Un diagrama entidad-relación es un dibujo que representa las entidades como cajas, y las relaciones entre ellas como líneas. Es el plano de la base de datos: te deja ver qué tablas existen y cómo se conectan, antes de escribir una sola línea de código SQL. Igual que un arquitecto dibuja el plano antes de levantar la primera pared.

Veamos cómo se lee. Cada caja es una entidad, es decir, una tabla. Su nombre va arriba, y sus atributos, o sea sus columnas, van debajo. La clave primaria suele estar marcada, subrayada o con las letras PK. Una línea entre dos cajas representa una relación. Y en los extremos de la línea hay símbolos que indican la cardinalidad: cuántas filas participan.

En la notación llamada pata de gallo, una barra vertical significa uno, y una pata ramificada, con tres puntas, significa muchos. Por ejemplo, entre sucursales y empleados, la línea lleva una barra del lado de la sucursal y una pata de gallo del lado del empleado. Se lee así: una sucursal tiene muchos empleados. Puedes leer cualquier relación del diagrama con esa misma frase.

[warmly] ¿Y cómo se dibuja uno? Con cinco pasos. Uno: dibuja una caja por cada entidad. Dos: escribe dentro sus atributos y marca la clave primaria. Tres: traza una línea por cada relación entre entidades. Cuatro: anota la cardinalidad en los extremos, uno a uno, uno a muchos, o muchos a muchos. Y cinco: coloca las claves foráneas en el lado que corresponda, recuerda, en el lado de los muchos.

Apliquémoslo a AutoPrisma. El diagrama tiene cinco cajas: sucursales, empleados, clientes, vehículos y ventas. Ventas queda en el centro, conectada con líneas de uno a muchos hacia vehículos, clientes y empleados. Y empleados y vehículos se conectan también, de uno a muchos, con sucursales. Con solo mirarlo entiendes cómo fluye la información de toda la concesionaria.

Y una buena práctica: dibuja el diagrama antes de crear las tablas. Es mucho más barato descubrir un error de diseño en un dibujo, que cuando la base de datos ya tiene datos cargados. Además, funciona muy bien como lenguaje común: es más fácil discutir un diseño con tu equipo, o con el cliente, sobre un diagrama que sobre un script de código.

[softly] En el siguiente tema veremos qué garantiza que estas relaciones no se rompan: la integridad referencial.
