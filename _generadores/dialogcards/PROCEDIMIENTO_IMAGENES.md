# Procedimiento: imágenes en las Dialog Cards (Smart C3)

Fuente de verdad: los JSON de este mismo directorio (`dialogcards_X.Y.Z.json`). Cada tarjeta puede llevar:

- `imagen`: ruta relativa al PNG, por ejemplo `img/2.4.2-clustered.png`.
- `imagen_alt`: texto alternativo que se escribe en el campo "Texto alternativo para la imagen".

Solo las tarjetas que lo necesitan llevan imagen (regla del curso: "solo algunas, no todas").

## Estado actual (2026-10-12)

| Tema | Tarjeta con imagen | PNG | En la plataforma |
|---|---|---|---|
| 1.6.1 | "¿Qué copia un respaldo diferencial?" | `img/1.6.1-respaldos.png` | Sí (recreado con imagen) |
| 2.4.2 | "¿Qué determina un índice clustered?" | `img/2.4.2-clustered.png` | Sí (recreado con imagen) |
| 2.2.2 | "¿Cómo se consulta una vista?" | `img/2.2.2-vista.png` | Sí (recreado con imagen; `imagen_alt` añadido después con el lápiz) |
| 2.1.4 | "¿Cuál de los tres comandos elimina la tabla misma?" | `img/2.1.4-niveles.png` | Sí (recreado con imagen) |
| 3.1.7 | "¿Qué conserva LEFT JOIN?" | `img/3.1.7-left-right.png` | Sí (recreado con imagen) |
| 3.1.10 | "¿Por qué suele excluirse una fila consigo misma...?" | `img/3.1.10-self.png` | Sí (recreado con imagen) |
| 3.3.2 | "¿Qué hace GROUP BY?" | `img/3.3.2-groupby.png` | Sí (recreado con imagen) |
| 4.3.3 | "¿Qué orden se sigue al eliminar en cascada...?" | `img/4.3.3-cascada.png` | Sí (recreado con imagen) |
| 5.3.2 | "¿Cómo se distingue el sentido de una violación de FOREIGN KEY?" | `img/5.3.2-fk.png` | Sí (imagen subida 2026-10-12 con el lápiz, con `imagen_alt`) |

## Procedimiento en la plataforma

1. Elegir producto **Databases**, "Select an option to start" = **Product: Databases** y la unidad en "Assessment or Unit".
2. Expandir la lección y el tema. Si el tema ya tiene un Dialog Cards, borrarlo con la papelera de **esa fila** (no la del Interactive Video) y confirmar con OK. Solo con autorización explícita del usuario: es irreversible.
3. Pulsar "+" del tema → **Create a new one** → **H5P** → buscar **Dialog Cards**.
4. Título = `X.Y.Z título — Repaso` (el del JSON, `titulo_recurso`). Encabezado = título corto del tema.
5. Desplazar la modal 5 ticks hacia abajo (`scroll`) antes de tocar Diálogos. Llenar cada tarjeta con el orden: **primero Texto**, luego **Respuesta**, y **después** "AÑADIR DIÁLOGO". Con la tarjeta de imagen seleccionada, desplazar 2 ticks más y revisar con screenshot antes de pulsar "Añadir" de Imagen.
6. **Imagen (método validado 2026-10-12):**
   a. En el `javascript_tool`, parchear el `click` del iframe del editor para que los inputs de archivo se adjunten a la página principal:
      ```js
      const w=document.querySelector('iframe').contentWindow;
      const p=w.HTMLInputElement.prototype; const orig=p.__orig||p.click; p.__orig=orig;
      p.click=function(){ if(this.type==='file'){ this.id='capturedImageInput'; this.setAttribute('aria-label','captured-image');
        this.style.cssText='position:fixed;left:0;top:0;width:10px;height:10px;opacity:0;z-index:99999';
        document.body.appendChild(this); return; } return orig.call(this); };
      ```
      Esto no abre ningún selector nativo. Si el script devuelve un error de filtro, repetirlo: el parche suele quedar aplicado igual.
   b. Pulsar **Añadir** de Imagen con un clic real (coordenadas del botón en la captura).
   c. `find` "file input with aria-label captured-image". Puede haber varios refs de ejecuciones anteriores: usar **el último** (el más reciente). Si no aparece ninguno nuevo, volver a parchear y repetir b.
   d. `file_upload` con la ruta absoluta del PNG (`.../_generadores/dialogcards/img/<archivo>.png`) al ref del paso c.
   e. Esperar 3 s y comprobar la miniatura en la captura.
7. Texto alternativo: escribir `imagen_alt` en el campo debajo de la miniatura (opcional, recomendado).
8. SAVE → toast "The information was successfully saved" → CLOSE. Verificar que la fila del tema muestra el Interactive Video y el Dialog Cards.

## Diagramas (PNG)

- Se dibujan con PIL (`python3`, no `python3 -I`: PIL no se encuentra en modo aislado). Tamaño 900x500, paleta navy `#123a5c` / azul `#1a6fa3` / fondo `#eaf4fb`.
- Antes de usarlos, revisar cada PNG con `Read`: el texto no puede salir de su caja ni chocar con flechas. Varios diagramas se corrigieron por eso (1.6.1, 2.2.2, 3.1.10).
- Los scripts de dibujo no están guardados en el proyecto. Si hay que regenerar un PNG, redibujarlo siguiendo el mismo estilo y guardar el script en este directorio.

## Lecciones aprendidas

- El click en "Añadir" de Imagen no siempre crea un input nuevo: confirmar con `find` antes de subir.
- `javascript_tool` puede devolver "[BLOCKED: Cookie/query string data]" aunque el parche se haya aplicado. Comprobar el resultado con el `find` del paso 6c.
- Clicar un poco fuera del botón "Añadir diálogo" selecciona un diálogo de la lista. Revisar la captura antes de cada clic.
- Editar un Dialog Cards existente sí muestra su contenido guardado (verificado 2026-10-12 con 2.2.2): el lápiz abre el formulario con las tarjetas, y se puede añadir solo el `imagen_alt` sin borrar nada. El Encabezado puede aparecer vacío en el formulario de edición; comprobarlo en el paso de tarjetas antes de guardar.
- Las coordenadas de Texto/Respuesta cambian: cuando Texto se convierte en editor enriquecido, Respuesta baja de y≈525 a y≈592. Por eso conviene escribir primero Respuesta (con Texto todavía plano) y después Texto. En la primera tarjeta, un clic en y≈560 cae entre los dos campos y el texto se pierde; hay que revisar con captura tras cada tarjeta.
- Si una tarjeta queda mal (texto mezclado o campo vacío) y no se ha guardado, cerrar la modal con Close (no se crea nada) y recrear el recurso. No intentar corregirla dentro de la modal.
- `find` no ve los campos del iframe del editor: usar coordenadas de la captura.
- Verificar el Encabezado y el título antes de SAVE.
- El `imagen_alt` se escribe siempre que el JSON lo tenga, salvo que el usuario indique lo contrario (el 4.3.3 quedó sin él por decisión del usuario).
