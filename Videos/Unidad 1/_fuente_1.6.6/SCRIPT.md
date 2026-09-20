[curious] Ya tienes respaldos, permisos, roles y datos protegidos. Aun así, en algún momento algo puede salir mal: una fila de ventas desaparece, y nadie sabe quién la borró. La última medida de protección no evita los problemas, pero sí permite saber qué pasó. Se llama auditoría.

[warmly] La auditoría consiste en registrar quién hizo qué, y cuándo, en la base de datos: los accesos, las consultas, los cambios y los borrados. Todo eso genera un registro, en inglés log, que se puede revisar después.

Piensa en las cámaras de seguridad de un edificio, o en el libro donde los visitantes anotan su entrada. No impiden que alguien entre, pero dejan constancia de quién entró, a qué hora, y qué hizo.

[warmly] ¿Para qué sirve? Para cuatro cosas. Primera: responsabilidad. Saber quién realizó cada acción. Segunda: detección. Identificar accesos o cambios sospechosos, por ejemplo, alguien que consulta miles de clientes fuera de horario. Tercera: cumplimiento. Muchas normativas y regulaciones exigen llevar estos registros. Y cuarta: investigación. Reconstruir qué ocurrió después de un incidente.

Volvamos a nuestro ejemplo. Si desaparece una fila de ventas, el registro de auditoría permite saber qué usuario la borró, y en qué momento. Y con esa información, puedes corregir el problema, restaurar el dato desde un respaldo, y ajustar los permisos para que no vuelva a ocurrir. Fíjate cómo todas las medidas de esta lección se complementan.

Los tres motores principales incluyen funciones de auditoría: SQL Server tiene su propio componente de auditoría, Oracle ofrece la auditoría unificada, y MySQL tiene opciones de registro y, en su edición empresarial, un módulo especializado. Los nombres cambian, pero el propósito es el mismo: dejar constancia.

[warmly] Y con esto, cerramos la unidad de diseño de bases de datos. Aprendiste qué es una tabla y cómo se identifican sus filas con claves primarias. Elegiste tipos de datos adecuados. Conectaste tablas con claves foráneas. Normalizaste para no repetir datos. Y ahora sabes cómo proteger todo el trabajo: con respaldos, mínimo privilegio, roles, cifrado y auditoría.

[softly] En la siguiente unidad pasaremos de diseñar a construir: crearemos, modificaremos y eliminaremos tablas con el lenguaje SQL.
