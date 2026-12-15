# Cómo es cada captura

> **Vigente · 2026-12-14 · Nuevo.** Sale de las capturas de AI Knowledge 2.3.0 (proyecto `plugins`, decisión K43). Vale para todos los caminos de [screen-doc](../SKILL.md).

## Herramienta

- Playwright con Chrome, sin ventana. El lanzador base está en `~/.claude/tools/playwright/`; la plantilla del proyecto, en [scripts/lanzador.mjs](../scripts/lanzador.mjs).
- El usuario de pruebas está en el `.env` del lanzador: **nunca** se enseña ni se copia.
- Una lista ordenada de pantallas en `config.json`. Cada entrada dice la dirección o pestaña, la zona que entra (arriba y abajo, en coordenadas de la página) y dónde cortar.

## Tamaño

- **Se pregunta siempre** (paso 2 de la skill). El de referencia, el de escritorio: ventana de **1500 × 810 px a doble resolución**; el archivo sale de 3000 px de ancho.
- Siempre a doble resolución: las de resolución normal se ven borrosas al lado de las de doble.
- **Todas las capturas de un mismo tamaño, a pantalla completa y con el mismo alto.** Si sobra sitio, se ve el principio del apartado siguiente; un trozo más corto que la pantalla queda desigual (y en WordPress corta el menú antes de llegar al producto).
- Opcional: si se eligen varios tamaños, cada uno va en su subcarpeta (`escritorio/`, `movil/`, `redes/`).

## Medir antes de cortar

- Antes de fijar los cortes, se mide cada pantalla: alto total, alto de la barra y de la cabecera fija, y cada apartado con su posición (`arriba`), su `alto`, su contenedor y su título.
- Se guarda en `temp/capturas-<tarea>/medidas.txt`. Ejemplo:
  ```
  == resumen · barra 32 · cabecera 71 · alto 4041
    arriba   alto  contenedor  título
     562    473  h3.vf-card  Comprobaciones
    1055    220  h3.vf-card  Documentos
  ```
- Con eso se decide qué apartado cabe entero y dónde cortar los que no.

## Trozos

- Si un apartado no cabe, varios trozos: `id-1`, `id-2`…, cortados por un punto con sentido (por ejemplo, justo antes de un gráfico).
- Un resto de menos de 120 px no se captura.
- Al bajar se tiene en cuenta la cabecera que se queda fija: se desplaza la página hasta que el apartado queda justo debajo de ella, y se recorta la ventana. La cabecera fija sale arriba en todos los trozos, y eso da contexto.

## Zonas

- Se buscan por la estructura de la página (por ejemplo, la tarjeta que contiene el `canvas` del gráfico), no por el texto, para que valgan en cualquier idioma.
- Por texto, solo los botones, y en la lengua de la captura.

## Día y noche

- Solo si el producto los tiene.
- Un modo por captura, alternando de una a la siguiente según el orden de la lista.
- Los trozos de un mismo apartado, todos en el mismo modo.
- El tema se pone **antes** de cargar la página (en el 22MW Admin Kit, ver [wordpress.md](wordpress.md#22mw-admin-kit)).

## Gráficos

- Con datos del último año (si la pantalla lo admite por la dirección, por ahí).
- Esperar unos 2 s a que acabe la animación antes de capturar.

## Nombres y carpeta

- `id[-n]-dia.png` o `id[-n]-noche.png`. Sin día y noche: `id[-n].png`.
- Se guardan en `temp/capturas-<tarea>/` del proyecto y se enlazan. **Nunca en rutas temporales del sistema.**
- Las de prueba, en `temp/capturas-<tarea>/prueba/`.

## Limpieza, solo en el navegador y antes de cada captura

- Quitar el pie de la aplicación (en WordPress, «Gracias por crear con WordPress» y la versión).
- Cambiar el nombre del usuario de pruebas por uno genérico, por ejemplo «Alex».
- Tapar **entera** cualquier clave de licencia (si no, se ven sus últimos caracteres).
- Difuminar lo de terceros, como las tarjetas de otros plugins.
- Subir arriba del todo las ventanas que se desplazan (guías laterales, paneles) y quitar el foco de cualquier enlace.

## Ventanas, asistentes y vistas

- Las ventanas que solo enseñan (guía lateral, ajustes avanzados) se abren con su botón.
- Los pasos de un asistente, por la dirección, si así no se guarda nada. Aun así, la opción que podría cambiar se copia antes y se devuelve después.
- Las vistas o pestañas que tienen dirección propia, por la dirección.

## Paso a paso

- Una captura por paso: `paso-<tarea>-<n>`. Van **al final de la lista**, para no cambiar el modo de las otras.
- El botón que hay que pulsar se marca solo en el navegador: borde naranja `#ff5a1f` de 3 px, separado 4 px, y un círculo con el número del paso arriba a la izquierda. Se ve igual de día y de noche.
- La pantalla se coloca con el botón marcado hacia la mitad.
- Lo que guarda no se pulsa nunca. Si el paso es una ventana de confirmar, se abre, se captura y se va a la pantalla siguiente sin aceptar; después se comprueba en la base de datos que no cambió nada.
- El script bloquea cualquier envío (POST, PUT, PATCH, DELETE) y las navegaciones con `_wpnonce`, y cancela las ventanas de confirmar del navegador. Por sí solo, comprueba en la base de datos solo las opciones de `opcionesQueSeDevuelven`; el resto se mira a mano.
- Hay pasos que necesitan un sitio limpio (sin el producto activado, sin licencia): se dicen antes y se preparan en local, nunca en producción.

## Idioma

- El navegador, con el mismo idioma que la captura (`locale` del contexto de Playwright, que cambia también el formato de las fechas de los campos).
- El botón «Elegir archivo» lo dibuja Chrome en el idioma del ordenador: mejor no capturarlo (por ejemplo, el paso de instalar empieza en el botón «Subir plugin», no en el formulario).
- Cambiar el idioma del usuario en la aplicación: ver [wordpress.md](wordpress.md#idioma).

## Animación o vídeo (opcional)

Camino B. Propuestas, no normas: al ejecutar la skill se pregunta cuáles se usan.

- Todas del mismo tamaño y en el mismo modo (día o noche, el que se elija); no se alterna.
- Numeradas en orden de la secuencia: `01-id.png`, `02-id.png`…
- Sin trozos: cada fotograma, una pantalla entera.
- Lo que no deba moverse (desplazamiento, menú, cabecera) queda igual de una a la siguiente; solo cambia lo que cuenta la animación.
- El marcado del paso a paso, solo si se pide: la animación puede llevar su propio puntero.

## Comprobar en cada captura

- Avisos de PHP en el texto de la página.
- Errores de JavaScript.
- Que se encontró lo que había que marcar o recortar.

Si algo falla, se para y se dice. Antes de usar las capturas, el usuario las ve y da su OK (regla 7).
