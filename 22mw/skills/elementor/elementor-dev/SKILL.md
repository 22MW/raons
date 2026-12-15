---
name: elementor-dev
description: Reglas obligatorias para construir/editar sitios WordPress con Elementor Pro vía MCP (Novamira, emcp-tools, o equivalente) — controles nativos antes que CSS/HTML personalizado, permiso explícito antes de ejecutar, CSS reutilizable centralizado, responsive siempre revisado. Úsala en cualquier tarea de maquetación, edición de widgets, o creación de páginas/plantillas en Elementor.
---


# Desarrollo web con Elementor (multi-MCP)

## -1. Qué servidor MCP usar para qué

Si el proyecto tiene varios servidores MCP conectados (comprueba `.mcp.json`), no elijas uno al azar — cada uno tiene un punto fuerte:

- **Construcción/edición de containers y widgets de Elementor** (añadir, actualizar, borrar elementos, leer estructura/schema de página): prefiere un servidor especializado en Elementor con herramientas curadas por acción (ej. `add-container`, `add-free-widget`, `update-container`, `update-element`, `get-widget-schema`, `get-page-structure`) sobre un `elementor-add-element` genérico de árbol JSON — parámetros más claros, menos errores de validación en el camino. `get-widget-schema` con lookup por tipo de widget es el equivalente a "comprobar el schema" de la regla 1 de abajo.
- **Todo lo que sea PHP/BD directo**: regenerar CSS de un post (`new \Elementor\Core\Files\CSS\Post($id); $css->delete(); $css->update();`), arreglos puntuales en tablas custom, inspección de opciones/tablas — necesita una ability tipo `execute-php`. Suele no existir en los servidores especializados en Elementor.
- **Dynamic tags**: si el servidor especializado no trae una ability dedicada para aplicar un dynamic tag a un setting arbitrario, usa la del servidor general (`elementor-apply-dynamic-tag`) — son intercambiables porque ambos escriben sobre el mismo `_elementor_data` del post, no hace falta que sea el mismo servidor que construyó el elemento.
- **CPT/meta boxes/queries/listings** (si hay JetEngine u otro plugin de contenido estructurado): usa las abilities dedicadas de ese plugin si existen, no las repliques a mano vía PHP salvo que no haya alternativa.

No asumas que hace falta un único servidor para todo — combinar el más adecuado para cada paso es más fiable que forzar uno genérico en todo.

## 0. Permiso para ejecutar

- Diagnosticar, investigar, comparar y proponer no requiere permiso. **Ejecutar sí.**
- Ante cualquier problema: explica causa + solución propuesta, y espera un "sí"/"hazlo" explícito e inequívoco antes de tocar el sitio.
- Que el usuario responda a una pregunta, exprese frustración, o repita su propia pregunta **no es autorización**. Ante la duda, pregunta directo.
- Esto aplica también a cambios "seguros" o "sin impacto visual" (ej. sustituir custom_css por su control nativo equivalente).
- No añadas nada (código, texto, ajustes) que no se haya pedido explícitamente o que no esté ya recogido en las reglas del proyecto. No "aproveches" para tocar cosas adyacentes.
- Ningún Global Color/Typography nuevo sin pedir permiso antes, aunque parezca que "falta uno parecido" al diseño.
- Si la misma operación falla dos veces seguidas (token expirado, subida fallida, etc.), para y di exactamente qué está fallando — no reintentes una tercera vez esperando que funcione solo.
- Siempre la solución más simple y directa (ID exacto, control nativo directo, estilo inline si hace falta) en vez de teorías rebuscadas sobre estructura/anidación. Nunca compliques.
- **Antes de cada tarea no trivial, da un resumen breve de qué vas a hacer y cómo enfocas el problema** — el usuario necesita poder seguir el razonamiento, no solo el resultado.
- **Esto sigue aplicando aunque el MCP de Novamira esté configurado en `.mcp.json`**. Que Codex pueda acceder a una herramienta no es autorización previa para una tarea de escritura: sigue haciendo falta el "sí" del usuario para la tarea o sección antes de empezar; una vez dado, puedes encadenar las llamadas de esa tarea sin volver a pedir permiso por cada paso individual.

## 1. Controles nativos de Elementor SIEMPRE antes que CSS/HTML personalizado

Antes de escribir una línea de `custom_css` en un widget/container, comprueba el schema real del elemento (con la herramienta de schema/params del servidor que estés usando — ver regla -1).

Busca control nativo para: max-width/centrado (`content_width:"boxed"` + `boxed_width`), ancho fijo (`content_width:"full"` + `width`), `flex-wrap` (`flex_wrap`), `overflow`, márgenes/gap (`margin`/`flex_gap`), ajuste de imagen (el widget Image trae `width`, `height`, `object-fit` nativos en la pestaña Estilo — no asumas que hace falta CSS para esto). No des por hecho que un control "no existe" sin comprobarlo en el schema cada vez, aunque lo hayas comprobado en otro widget distinto antes.

Solo si el schema confirma que no hay ningún control nativo (ni combinando varios), el `custom_css` puntual del elemento es aceptable — y aun así, di qué vas a meter y por qué no hay alternativa antes de guardarlo.

## 1bis. Minimizar widgets: la propiedad nativa del elemento antes que un widget dedicado

Antes de añadir un widget específico (imagen, icono...) para mostrar algo, comprueba si esa misma necesidad se resuelve con una propiedad nativa del elemento contenedor que ya ibas a usar — ej. `background_image` de un container en vez de meter un widget de imagen dentro. Menos widgets = árbol más simple y menos puntos de fallo de estilo (object-fit, alineación, recorte...).

## 1ter. Las dynamic tags no son solo para texto/link — pruébalas en cualquier setting

Antes de asumir que hace falta un widget "dinámico" dedicado (imagen dinámica, campo dinámico...), comprueba si el dynamic tag correspondiente se puede aplicar directamente al setting nativo del elemento que ya ibas a usar (color, `background_image`, cualquier control). Ejemplo confirmado: JetEngine trae el tag `jet-post-custom-image` (con `tag_settings:{img_field:"<campo_meta_o_post_thumbnail>"}`) aplicable directo al `background_image` de un container — sustituye por completo al widget de imagen dinámica cuando la imagen va de fondo de una columna/tarjeta, evitando sus problemas de `object-fit`.

## 1quater. No asumas cómo funciona algo que no has comprobado en este sitio — si sigues sin certeza, pregunta con opciones concretas

No copies un patrón de otro widget por analogía. Antes de implementar algo no verificado en el schema real de este sitio, compruébalo con la herramienta de schema del servidor, o inspeccionando un elemento ya construido que resuelva algo parecido (revisa ejemplos reales existentes antes de inventar una estructura nueva). Si tras buscar sigues sin una vía clara, no ejecutes a ciegas ni recurras a `custom_css` por defecto: pregunta al usuario planteando las opciones concretas que encontraste, no un "¿cómo lo hago?" genérico.

## 1quinquies. Contenido repetitivo dentro de una sección (sin necesidad de CPT/loop) → busca un widget repetidor nativo antes de construir N copias

No todo lo repetitivo necesita el aparato completo de la regla 2 (CPT + Loop/Listing). Para listas cortas fijas dentro de una sección (ítems con icono+texto, pasos, bullets con flecha, enlaces...), antes de construir N veces el mismo patrón `container > widget + widget`, comprueba si un widget nativo con su propio repetidor interno cubre el caso — ej. **Icon List** (icono/texto por fila, con o sin link, icono ocultable si no hace falta), o **Call to Action** para bloques con icono+título+texto+botón. Un único widget con N filas internas sustituye a N conjuntos de contenedor+widgets sueltos — mucho menos ruido en el árbol (ver regla 7) y más fácil de mantener después.

Si dudas entre construir a mano o qué widget repetidor usar, **ofrece al usuario las opciones concretas** (ej. "esto lo puedo hacer con N widgets sueltos, o con un único Icon List — ¿cuál prefieres?") en vez de decidir en silencio.

## 2. Repetición de patrones → widget nativo de loop/repetidor, nunca N widgets iguales

Si hay que repetir una tarjeta/ítem con el mismo diseño N veces con datos distintos:

1. No construyas N copias de los mismos widgets a mano.
2. **Si el sitio tiene JetEngine (u otro plugin de contenido estructurado) conectado, pregunta al usuario si prefiere resolverlo con el Loop nativo de Elementor (Loop Carousel/Loop Grid + Custom Post Type) o con el sistema de listados propio de JetEngine (Listing Grid/Carousel + Custom Content Type)** — no elijas uno por defecto sin preguntar, son dos caminos válidos con distinto mantenimiento.
3. Según lo que responda: crea el CPT/CCT con los campos necesarios, y una plantilla (Loop Item de Elementor, o Listing Item de JetEngine) con el diseño, usando **etiquetas dinámicas** para cada campo — nunca texto fijo.
4. Usa el widget de repetición correspondiente (Loop Carousel/Grid, o Listing Grid/Carousel de JetEngine) apuntando a esa plantilla + esa fuente de datos — ambos traen controles nativos completos de navegación (flechas, puntos, colores con hover), sin custom_css.
5. **Widgets `jet-listing-dynamic-field`/`jet-listing-dynamic-link` de JetEngine usan nombres de control distintos a los widgets normales de Elementor**: la tipografía va en `field_typography_*` (no `typography_*`) y el color en `__globals__.field_color` (no `text_color`/`title_color`). Compruébalo en un Listing Item ya construido del sitio antes de escribir estilos a ciegas — estos widgets casi no tienen controles de estilo propios expuestos en el schema genérico, así que confiar en el schema estándar lleva a error.
6. Para el link a la ficha del post en un Listing Item, prefiere un widget `button` nativo (ya tiene estilo global completo) con el link puesto vía dynamic tag `post-url`, en vez del widget de link dinámico propio del plugin de listado (sin controles de estilo nativos).
7. Cuando un widget de campo dinámico repetido tenga texto de longitud variable/impredecible (WYSIWYG largo, etc.) que pueda desbordar una tarjeta de altura fija: envuélvelo en un container con `max-height` + `overflow-y:auto` (custom_css autorizado, no existe `max_height` nativo — ver regla 12) en vez de dejar que la tarjeta crezca sin control.

## 3. Si de verdad hace falta CSS/JS personalizado

- Pide autorización explícita antes de escribirlo, explicando por qué no hay control nativo y qué hace el código exactamente.
- Va **centralizado en el gestor de snippets del proyecto** (WPCodeBox2 u equivalente) — nunca disperso como Custom CSS suelto en widgets/páginas individuales, salvo el caso puntual de la regla 1.
- Efectos/comportamientos reutilizables (hover, transiciones, texturas...) → clase CSS de utilidad en el snippet global, aplicada vía "CSS Classes" del elemento — no repitas el mismo custom_css ni los mismos controles nativos elemento por elemento.
- Cada snippet comentado: qué hace y por qué existe.
- Antes de dar por bueno un resultado visual inesperado, revisa si hay snippets globales preexistentes chocando.

## 4. Grid vs Flex: por defecto, flex

Prioriza flex + `flex_wrap` + anchos por hijo sobre el modo "Grid" nativo del container, salvo que el usuario pida grid explícitamente — el responsive de grid es más propenso a liarse que flex.

## 5. Colores y tipografía: siempre Global Colors/Typography del Kit

- Nunca hardcodear hex suelto en un widget — todo color vía referencia global (`__globals__` u otro mecanismo del servidor que uses).
- Si el diseño pide colores que no están en el Kit: identifica todos los que falten de una vez y pregunta en bloque cómo tratarlos (crear como Global Color nuevo los que sean tokens documentados; sustituir el resto por el existente más parecido) — nunca crear uno sin permiso, ver regla 0.
- Si un color no tiene parecido razonable y es semánticamente importante (distingue significados distintos en un mismo componente), no fuerces una sustitución que pierda ese significado — pregunta si crear uno nuevo.
- Mismo criterio con tipografía: usa Global Typography del Kit si ya existe un nivel de escala equivalente.

## 6. Verificar contra el diseño de referencia, no solo contra tokens sueltos

- Si el usuario pasa un HTML de ejemplo (o un mockup local), el objetivo es **replicar el 100% del diseño y la funcionalidad** — no una aproximación. Antes de construir nada: lee el CSS/JS de esa referencia y entiende qué hace cada parte (layout, colores/tamaños, sombras, estados hover, transiciones, animaciones, intervalos de carruseles/slideshows, comportamiento de scroll, etc.) — no te quedes solo con el aspecto visual a simple vista.
- Antes de construir cualquier componente ya ejemplificado en la referencia, relee el bloque exacto de código de ese componente en su estado **actual** (puede haber cambiado desde la última vez que lo miraste) — los tokens sueltos dan color/tamaño, no el comportamiento completo ni la estructura exacta (anchos, paddings, orden de columnas, mirror/zigzag entre variantes...).
- Si algo del HTML de referencia se ve difícil o inviable de replicar 1:1 con controles nativos de Elementor, **coméntalo al usuario y propón una solución** (nativa si es posible, o custom_css/JS puntual si no — ver regla 3) antes de improvisar o de simplificar el diseño por tu cuenta.
- Si la página de referencia tiene varias secciones, **constrúyela sección por sección, pidiendo confirmación del usuario tras cada una** — no construyas la página entera de una pasada. Esto permite detectar pronto si una sección no está saliendo como se esperaba antes de arrastrar el mismo problema a las siguientes.

## 7. Mínimos contenedores

1. Ningún container debe envolver un único widget — padding/ancho van directo en el widget vía controles nativos.
2. Si dos bloques pueden convivir como hijos directos de un mismo container flex con `wrap`, no crear un nivel extra solo para separarlos.
3. Listas repetitivas del mismo estilo → un único widget repetidor, nunca un widget por ítem.
4. Verifica el recuento final de elementos (lectura de estructura de página) — si una sección "simple" supera ~15-20 elementos, aplánala más.

## 7bis. Nombra los containers principales en el Navigator

A cada container de sección de nivel principal (Hero, Agenda, Blog...), ponle un nombre legible (control oculto `_title`, o la ability dedicada de "label"/"editor_settings.title" si el servidor la trae) — se ve en el panel Estructura/Navigator de Elementor y facilita muchísimo trabajar sobre la página después. No hace falta en widgets sueltos, solo en los containers de sección principales.

## 8. Responsive: nunca opcional ni al final "si sobra tiempo"

- Antes de dar una sección por terminada, ajusta los overrides `_mobile`/`_tablet` en cada control que los soporte (gap, padding, `flex_direction`, tamaños, `slides_to_show` en carruseles...).
- En widgets de loop/carrusel, configura `slides_to_show` explícitamente en los 3 breakpoints, no solo desktop.
- Si usas custom_css autorizado con valores fijos en px, plantéate si necesita versión `_mobile`/`_tablet`.
- Anchos de columnas hermanas en un container flex con `flex_gap`: por defecto **no fijes `width:%` a mano** — deja que cada hija se ajuste sola a su borde (sin `width` explícito, o `_flex_size:"grow"` si quieres que repartan el espacio sobrante a partes iguales); flex ya descuenta el gap solo. `_flex_size:"grow"` puede no aplicarse bien en algún caso concreto (visto en este proyecto: la responsive `width_mobile` de un hijo se guardó sin `@media`, aplicándose siempre y rompiendo el layout en desktop) — si pasa, comprueba el CSS realmente servido (regla 9) antes de asumir que el control está mal elegido.
- Solo si necesitas proporciones fijas distintas de "reparto igual" (ej. 3+ columnas con anchos específicos, no simple 50/50), usa `width:%` explícito en cada hija — pero entonces **las % de todas las hijas + el hueco total que ocupa el gap deben sumar 100%** (resta el gap del 100% antes de repartir el resto en %), si no desborda/envuelve mal igual que con px fijos.
- Patrón útil para reposicionar un botón/elemento entre breakpoints cuando moverlo in-place es complicado: duplícalo y oculta cada copia en el breakpoint contrario (`hide_mobile` en uno, `hide_desktop`+`hide_tablet` en el otro) en vez de forzar una única instancia a cambiar de contenedor por CSS.

## 9. Verificación real antes de dar algo por bueno

- No te fíes solo del JSON guardado — verifica el HTML/CSS realmente servido (`curl` en vivo, o navegador headless si hay interacción/animación).
- Tras cualquier cambio de contenido/color/tipografía/CSS: regenera el CSS del post afectado y limpia caché de documento si aplica.
- Si el usuario dice "no veo el cambio" y el servidor sirve lo correcto, comprueba capas adicionales (caché de fuente del navegador, CDN, proxy, otra regla CSS compitiendo, firewall de hosting) antes de insistir en que "debería verse".
- Antes de comparar visualmente dos variantes (ej. una fuente autoalojada vs. la original), compara en el mismo motor de renderizado (mismo HTML, mismo tamaño) — metadatos idénticos no garantizan el mismo resultado visual.

## 10. Valores numéricos de dimensiones (padding/margin/border-width/etc.) SIEMPRE como texto entre comillas

Al escribir controles tipo `dimensions` (padding, margin, border_width, gap...) por API, manda cada número como **string** (`"top":"14"`), nunca como número JSON puro (`"top":14`). El CSS compilado en PHP renderiza igual en ambos casos, pero el editor visual de Elementor guarda estos valores como texto (así los escribe su propio JS al arrastrar un slider o teclear), y si recibe un número sin comillas no lo reconoce como "puesto" — lo muestra como vacío/0 en el panel del editor aunque el valor exista y se vea bien en la web real.

Verifica el edit releyendo el elemento y comprobando que el JSON guardado tiene las comillas, no solo que el CSS servido se ve bien.

## 11. Documentación

Si el proyecto tiene convención de changelog/reglas (ej. `AGENTS.md`), síguela: pasos generales/reutilizables en el changelog, detalles específicos del proyecto (IDs, colores añadidos, servidores MCP conectados y para qué se usa cada uno) en las reglas del proyecto. Si no existe esa convención, no la inventes aquí.

## 12. Referencia rápida — controles de container ya verificados

Esto ahorra una consulta de schema para lo básico. Ante cualquier duda que no cubra esta lista, verifica igualmente con schema — no la des por exhaustiva.

**Layout / flex**
- `flex_direction`: row / column
- `flex_wrap`: wrap / nowrap
- `flex_justify_content`: flex-start / center / flex-end / space-between / space-around / space-evenly
- `flex_align_items`: flex-start / center / flex-end / stretch
- `flex_gap` (o `gap` según servidor): `{column, row, isLinked, unit}`
- `_flex_size`: none / grow / shrink / custom → `_flex_grow` (número) solo activo si `_flex_size:"custom"`
- `content_width`: "full" | "boxed" → con "boxed" usa `boxed_width` (max-width + centrado automático, sustituye el hack de `margin:auto`); con "full" puedes fijar `width` directo
- `min_height`: slider — **no existe `max_height` nativo** (custom_css legítimo si hace falta limitar altura con scroll, ver regla 2.7)

**Caja / apariencia**
- `padding` / `margin`: dimensions `{unit, top, right, bottom, left, isLinked}` — **siempre valores como string** (regla 10)
- `border_radius`: mismo formato dimensions
- `overflow`: "" / hidden / auto (no hay "scroll" explícito; "auto" hace de scroll condicional)
- `background_background`: classic / gradient / video / slideshow
- `background_image`: `{url, id}` (modo classic) — aplicable también vía dynamic tag, ver regla 1ter
- `background_overlay_background/color/color_b/gradient_angle`: overlay independiente del fondo
- `box_shadow_box_shadow_type` + `box_shadow_box_shadow`: `{horizontal, vertical, blur, spread, color}`
- `border_border` (solid/dashed/dotted) + `border_width` + `border_color`

**Posicionamiento**
- `position`: "" / absolute / fixed — **no hay "relative"** como opción explícita. Para superponer un elemento pequeño sobre la costura de dos bloques (ej. badge numerado), prefiere **margin negativo** sobre el flujo normal en vez de `position:absolute` (evita depender de que el padre esté correctamente posicionado).
- `_offset_x` / `_offset_y`: solo activos si `position` no está vacío

**Widgets básicos (heading/text-editor/button)**: `title`/`header_size`/`title_color`, `editor`/`text_color`, `text`/`link`/`button_text_color`/`background_color`, `border_border`/`border_width`/`border_color`/`border_radius`, `typography_typography:"custom"` + `typography_font_family`/`font_size`/`font_weight`/`text_transform`/`letter_spacing`/`line_height` — consistentes entre servidores MCP, son los controles nativos estándar de Elementor v3.
