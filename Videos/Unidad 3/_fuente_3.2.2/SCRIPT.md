[curious] Una sola condición en WHERE rara vez alcanza. En el lenguaje natural decimos: Toyota y disponible, o ciudad Guatemala o ciudad Mixco. En SQL, eso se hace con tres operadores: AND, OR y NOT.

[warmly] Cada condición simple se evalúa, para cada fila, como verdadera o falsa. Estos operadores combinan esos resultados con reglas exactas.

Con AND se deben cumplir todas las condiciones. SELECT marca, modelo, precio. FROM vehículos. WHERE marca igual a Toyota, AND disponible igual a uno. Un Toyota que no está disponible se descarta, y un Honda disponible también, porque no es Toyota. Puedes encadenar tantas condiciones como necesites, y todas deben cumplirse.

Con OR basta con que se cumpla una. WHERE ciudad igual a Guatemala, OR ciudad igual a Mixco. Un cliente de Guatemala aparece, uno de Mixco también, y uno de Escuintla no, porque no cumple ninguna de las dos.

Con NOT se invierte una condición: lo verdadero se vuelve falso y lo falso, verdadero. Si quieres negar una condición compuesta completa, necesitas paréntesis. Por ejemplo, NOT, abre paréntesis, marca igual a Toyota AND disponible igual a uno, cierra paréntesis, devuelve todo lo que no sea un Toyota disponible.

[warmly] Ahora lo más importante de este tema: la precedencia. Cuando mezclas AND y OR sin paréntesis, SQL evalúa primero AND, igual que en matemáticas la multiplicación va antes que la suma.

Mira este caso: marca igual a Kia, OR marca igual a Honda, AND disponible igual a uno. Se lee como: todos los Kia, estén o no disponibles, más los Honda que sí lo estén. Probablemente no era lo que querías.

Para decir otra cosa, usa paréntesis: abre paréntesis, marca igual a Kia OR marca igual a Honda, cierra paréntesis, AND disponible igual a uno. Ahora sí: los Kia o Honda que además están disponibles.

Es como la frase: quiero pastel o helado y refresco. Sin contexto, no sabes si el refresco va con las dos opciones o solo con el helado. Los paréntesis cumplen el mismo papel: dejan la frase sin ambigüedad.

Un error común es confiar en la precedencia de memoria. Aunque el resultado sea correcto, una consulta con paréntesis explícitos es más fácil de leer y de mantener. Y recuerda: ante cualquier condición mezclada, primero identifica los bloques unidos por AND, y luego mira cómo esos bloques se combinan con OR.

[softly] En resumen, AND exige todas, OR acepta cualquiera, NOT invierte, y los paréntesis aclaran la intención. En el siguiente tema veremos cómo ordenar los resultados con ORDER BY.
