> **Vigente · 2026-12-16 · Sustituye a la versión del 2026-12-15 (tras Transparència).** Plan sin parar, T1 (2026-12-16): F83 · piezas repetidas unificadas (foto en cover, reseteos, foco, radio de pastilla, barras del visor, `dialog`, acordeón de «Què fem» como lista de pestañas, botón del índice como `.cercle--groc.cercle--lg` y parte común de `.fila` y `.taula__fila`), A22 · sin «03 Final» (el compartir solo está en el panel lateral), A24 · «Copiat» en el propio botón, A30 · «/ monogràfics» como enlace, A31 · menú móvil amarillo en Monogràfics, A33 · `valors` separados por «;» y estados de la lista de pestañas en la guía de estilo. F82 · El framework es la ley: pestañas de servicios e índice de página unificados en `.llista-pestanyes` (medidas del índice). Revisión de diseño de Misha (2026-12-16): pestañas e índices sin subrayado y pintados como el activo (G1), tarjeta de persona clicable entera con enlace estirado y variante sin LinkedIn (H1) e índice lateral en crema sin borde, visible sobre Memòries (T1); el círculo sigue invirtiéndose (H03, G2 deshecho); amplía H03 (la decisión la confirma Misha al cerrar la revisión). Corregido en T8 · Correcciones de fidelidad: `.capcalera--seccio` (nav de Monogràfics a 48), `.fila__dibuix--fos` (dibujos con fondo blanco fundidos), tabla a `--files-espai` de la entradilla, títulos de `.text-centrat` sin palabra sola al final (`text-wrap: pretty`) y F78–F81 en §10. Framework hecho de nuevo en T4 (skill `crear-framework-ui`) y ajustado en T5 al maquetar la [Home](../07-maquetacion/home.md): `.t-cos-gran@d`, alto de la ilustración del hero en móvil, cinco espacios medidos en el Figma y, en T7, las cuatro correcciones de la revisión de fidelidad: logos que llenan su caja, divisor del visor a sangre, aire de las cifras y `--seccio-cos-gap` (detalle en [home.md](../07-maquetacion/home.md), «Evolución del framework»). Ampliado en el plan sin parar, T1 · Maqueta del Artículo: `.lectura`, `.compartir`, `.media`, `.cita`, `.llista-numerada--lectura`, `.carrusel--media`, `.reixa--parella`, `.capcalera--superficie@d`, «Copiar enllaç» en el JS, títulos que parten una palabra larga y F33–F40 (detalle en [article.md](../07-maquetacion/article.md), «Evolución del framework»). Ampliado en T2 · Legales y 404: negrita a 500, lateral opcional del cuaderno, `.lectura--text`, hover de los enlaces del texto y relleno bajo el pie (detalle en [legal.md](../07-maquetacion/legal.md), «Evolución del framework»). Ampliado en T3 · Monogràfics: navegación con nombre de sección sobre amarillo, `.obertura`, `.destacat`, `.recurs`, `.pastilla`, `.anterior-seguent`, tarjetas `--fila` y `--llista`, ritmos de sección propios, `.quadern--etiquetat`, `.cercle--accent`, `.boto--fosc-accent`, tintas sobre amarillo y F41–F53 (detalle en [monografics.md](../07-maquetacion/monografics.md), «Evolución del framework»). Ampliado en T4 · Memòria anual: `.imatge-banda`, `.barra`, `.text-centrat`, `.grafic` con su JS, `.reixa--dades` y `--tres`, `.targeta--gran`, `.destacat--ample`, `--alta` e `--imatge-esquerra`, `.llista-numerada--detall`, `.anterior-seguent--compacta`, `.contenidor--estret`, `.seccio--arrencada` y `--banda`, `.t-portada@d` y F54–F64 (detalle en [memoria.md](../07-maquetacion/memoria.md), «Evolución del framework»). Ampliado en T5 · Transparència: `.presentacio`, `.linia-temps`, `.index` (lateral sticky y flotante móvil), `.apartat` y `.subapartat` plegables, `.fila`, `.taula`, `.rajoles`/`.rajola`, `--radius-12`, `.boto--actual`, `.cercle--ocre` y `--fosc`, `.pastilla--ocre`, `.recurs--compacte`, `.llista-numerada--fila`, `.tinta-secundaria@d`, el Acordió y el Índex en el JS y F65–F77 (detalle en [transparencia.md](../07-maquetacion/transparencia.md), «Evolución del framework»).

# Cómo se maqueta con el framework de Raons

Este framework es la única fuente de estilos del sitio (D11 · Autoridad de estilos). Traslada el Figma sin cambiarlo (D09 · Nada se añade al diseño).

**Archivos:**
- [framework.css](framework.css): fuentes, tokens, base, tipografía, tinta, layout, componentes, estados y accesibilidad, en ese orden.
- [assets/js/framework.js](assets/js/framework.js): menú móvil, pestañas, visor, «Copiar enllaç» y gráfico de datos.
- [assets/svg/icones.svg](assets/svg/icones.svg): sprite de iconos y logo. El símbolo `logo` es el logo original de Raons (marca y «raons», sin el lema; viewBox 244,59 × 43,63; 24 de alto en móvil y 30 en desktop), F84: sustituye al exportado del Figma, que tenía las letras con bordes ondulados y otra marca amarilla.
- [assets/fonts/](assets/fonts/Inter-LICENSE.txt): Inter 400 y 500, con licencia OFL.
- [demo-guia-estilo.html](demo-guia-estilo.html): demo de todo lo que existe.

**Cómo ver la demo y las maquetas:** las rutas son absolutas desde la raíz del proyecto, así que abiertas como archivo (`file://`) no cargan estilos ni imágenes. Desde la raíz: `python3 -m http.server 8000`, y en el navegador http://localhost:8000/06-framework/demo-guia-estilo.html o http://localhost:8000/07-maquetacion/home.html. Tras un cambio, recargar con Cmd+Shift+R.

- [mapeo-componentes-datos.md](mapeo-componentes-datos.md): de dónde sale cada dato.
- [Brief visual de la Home](../05-diseno/contexto-visual/home.md) y [QA](qa/framework/informe.md).

**Contrato:** [DESIGN.md](../05-diseno/DESIGN.md), [dirección de arte](../05-diseno/direccion-arte.md) y [decisiones](../00-proyecto/decisiones.md). Si algo choca con el Figma, manda el Figma.

## 1. Las seis reglas

1. **Un estilo se escribe una vez** (R01 · Framework de verdad). Se usa una clase base y sus variantes BEM: `.boto` y `.boto--blanc`. Nunca se copia un bloque para cambiar un color.
2. **Nombres genéricos.** Ninguna clase lleva el nombre de una página o de una sección de la Home: `.reixa--persones`, no `.equip-home`.
3. **Todo texto lleva un estilo `.t-*`.** Los componentes nunca declaran `font-size`, `line-height` ni `letter-spacing`. Para cambiar la letra, se cambia la clase `.t-*` en el HTML.
4. **Medidas solo con tokens.** Ningún px suelto fuera de `:root`. Más de 48 se escribe como suma de tokens (`calc(var(--space-48) + var(--space-32))`).
5. **Fluido solo en 4 tamaños** (R02 · clamp() solo en los 4 de la agencia): Portada, Títol, Subtítol y Entradeta. Todo lo demás usa:
   - el valor móvil hasta 1023;
   - el valor desktop desde 1024;
   - 1200 solo para la columna lateral de 240 → 300.

6. **F82 · El framework es la ley.** Siempre se usa el framework; antes de crear o ajustar una pieza se busca una parecida y se reutiliza; nunca dos componentes ni dos estilos para lo mismo. Ejemplo: las pestañas de servicios y el índice de página son la misma lista de pestañas (`.llista-pestanyes`). F83 · Piezas repetidas (2026-12-16): la foto en cover de las siete cajas (`.targeta__imatge`, `.persona__foto`, `.visor__imatge`, `.media__marc`, `.obertura__imatge`, `.destacat__imatge`, `.imatge-banda`) es una sola regla (7.0); el reseteo de `dialog`, el radio de pastilla del foco, el contorno de foco de `.persona__xarxa::after`, la fila de `.visor__barra` y `.visor__peu`, y la parte común de `.fila` y `.taula__fila` también se escriben una vez. Sin cambio visible, salvo el acordeón de «Què fem» en móvil (relleno 12 en lugar de 16, alto de la lista de pestañas) y el botón del índice (40, como el Figma). Quedan sin unificar, por decisión de Misha: `.fila__etiqueta` y `.fila--any .fila__text` (7), `.pastilla` frente a la pestaña (C), `.boto--actual` frente a la pestaña activa (D) y `.taula__capcalera` frente a `.visualment-amagat` (F).

Nada de estilos en línea (`style=""`) ni CSS por plantilla. Si falta algo, se añade aquí como componente, variante o token, con OK de Misha (regla 15).

## 2. Tokens (`:root`)

| Grupo | Tokens | Notas |
| --- | --- | --- |
| Color | Los 20 de [tokens.css](../00-proyecto/raons-figma-ia/tokens/tokens.css): `--bg-*`, `--text-*`, `--border-*` | No hay color fuera de estos 20 (D09) |
| Derivados | `--border-tinta-20`, `--border-tinta-12` | Tinta con transparencia (`color-mix`), de la agencia: no son colores nuevos |
| Espacio | `--space-4/8/12/16/20/24/28/32/48` | Escala del Figma |
| Sección | `--seccio-pt` 56→80, `--seccio-pb` 64→96, `--seccio-pb-gran` 64→120, `--seccio-gap` 32→48, `--seccio-intro-gap` 16→24 | F07 · Ritmo de sección |
| Ritmos propios | `--compacta-pt/pb` 32/48→40/56, `--blocs-espai` 40→72, `--blocs-entre` 48→96, `--blocs-fi` 48→72, `--blocs-espai-gran` 48→120, `--blocs-inici` 40→96, `--obertura-pt` 28→80, `--obertura-tall` 50 %→62,86 %; `--arrencada-pt` 20→36, `--banda-pt` 40→80, `--banda-pb` 48→80, `--dades-espai` 40→80 | Monogràfics (658:5245, 658:5579, 715:1680) y Memòria (658:4886, 715:1786): los usan los modificadores de `.seccio`, `.obertura` y `.reixa--dades` |
| Transparència | `--presentacio-*` (pt 32→40, pb 48→32, intro, etiqueta, texto y línea de tiempo), `--linia-temps-punt` 16, `--apartat-*` (pt/pb 28→48, entradilla 8→12 plegado y 20→24 abierto, cuerpo 16→24, imagen 24→48, `--apartat-fix-*` 48→80/120), `--subapartat-*` (pt 16→40, pb 16→24, entradilla 12→16, filas 16→24), `--files-espai` 16→32, `--fila-dibuix` 72→124, `--fila-dibuix-pb` 32→16, `--fila-any-pb` 40→48, `--rajoles-espai` 24→64 | 658:3592, 658:2989, 658:4492, 715:946, 686:9993 y 682:8229 |
| Pie | `--peu-pt/pb` 48→64, `--peu-padding-inline` marge→64, `--peu-enllacos-amplada` 762 | |
| Radios y líneas | `--radius-12` (tarjeta de año), `--radius-16`, `--radius-32`, `--radius-pill`; `--linia` 1px, `--linia-cita` 3px | Sin sombras ni degradados |
| Foco | `--focus-amplada` 2px, `--focus-separacio` 2px, `--focus-color` | F02 · Foco claro sobre oscuro: las zonas oscuras cambian `--focus-color` |
| Zona | `--zona-contrari`, `--zona-revers`, `--zona-fosc`, `--zona-clar`, `--zona-clar-tinta` (y `--zona-fosc-tinta` en las oscuras) | H03 · lo que cada fondo dice a la inversión del hover del botón sin icono y del círculo; clara por defecto |
| Letra | `--fs-*`, `--lh-*`, `--ls-*`, `--pes-regular` 400, `--pes-mitja` 500 | Solo los usa la sección 4 del CSS |
| Layout | `--contingut-max` 1344, `--marge` 20→48, `--marge-nav` 20→52, `--col-quadern` 300 (240 de 1024 a 1199), `--gap-quadern` 48, `--mesura-text` 804, `--mesura-ampla` 880 (texto centrado ancho), `--contingut-estret` 1280 (dos columnas de 616 + 48) | |
| Piezas | `--nav-alcada`, `--logo-*` (y `--logo-compacte-*` 22 → 30 de alto), `--boto-*`, `--cercle-*`, `--icona-*`, `--franja-*`, `--portada-*`, `--carrusel-*` (y `--carrusel-media` 260), `--logotip-*`, `--visor-*`, `--lectura-pt` 28→48, `--llista-index` 52, `--targeta-fila-imatge` 150, `--targeta-fila-text` 10rem, `--targeta-llista-imatge` 300, `--destacat-imatge` 420 (como mucho `--destacat-imatge-max` 45 %), `--grafic-donut` 120→161, `--grafic-barres` 76→138 | Medidas de componente, móvil → desktop. `--logo-cubs` (sin valor por defecto) pinta los cubos del logo: sobre `.zona-groga`, en la tinta de la palabra |
| Capas | `--capa-nav` 10, `--capa-barra` 5, `--capa-index` 5, `--capa-lateral` 1 | Orden de apilado: la navegación, la barra sticky de la Memòria, el índice flotante de Transparència en móvil y la columna sticky del artículo |

## 3. Estilos de texto

| Clase | Móvil → desktop | Uso |
| --- | --- | --- |
| `.t-portada` | 40/43 → 72/76, −1 % → −2 % (fluido) | Titular de la portada y títulos de sección |
| `.t-titol` | 28 → 48/54, −1 % → −1,5 % (fluido) | Título de un servicio o proyecto, menú móvil |
| `.t-subtitol` | 22 → 32/38, −1 % (fluido) | Citas |
| `.t-entradeta` | 18/26 → 24/31, −0,5 % (fluido) | Entradillas y descripciones |
| `.t-cos-gran` | 16/24 → 19/28 | Listas, nombres, pestañas |
| `.t-cos` | 15/22 → 16/24 | Texto corrido, botones, títulos de tarjeta |
| `.t-etiqueta` (+ `--majuscules`) | 12/16, 500, +2 % | Etiquetas; en mayúsculas sobre títulos |
| `.t-interficie` | 16/22, 500 | Texto de interfaz |
| `.t-marca` | 56 → 72 | «raons.coop» del pie |

- **Interlineado de los fluidos:** es una proporción (1,0556 en Portada desktop), no un clamp. Así las líneas nunca se pisan entre 390 y 1023.
- **Letter-spacing en em** (F01 · Tracking en %), así que escala con el tamaño.
- **Variantes `@d`:** `.t-portada@d` (Títol en móvil, Portada desde 1024: títulos de los bloques de la Memòria), `.t-subtitol@d`, `.t-entradeta@d`, `.t-cos-gran@d`, `.t-cos@d` y `.t-etiqueta@d` cambian de estilo desde 1024.
  - Ejemplo: `class="t-cos-gran t-entradeta@d"` es Cos Gran en móvil y Entradeta en desktop.
  - En el CSS se escribe `.t-entradeta\@d`.
- **Palabras largas:** `.t-portada`, `.t-titol` y `.t-subtitol` llevan `overflow-wrap: break-word`. Solo parte una palabra que no cabe en la línea (por ejemplo, «interdepartamentalment» a 320); no cambia ningún corte normal (F13).
- **Negrita:** `strong` y `b` van a 500 (`--pes-mitja`): Inter solo tiene 400 y 500 (DESIGN §3).
- **Color del texto:** `.tinta-secundaria`, `.tinta-accent`, `.tinta-ocre` y `.tinta-sobre-accent` (`--text-on-accent`, el de las etiquetas sobre amarillo). La variante `.tinta-ocre--atenuada` es el ocre al 50 % desde 1024 (F04 · «Què fem» atenuado). `.tinta-ocre@d`, `.tinta-sobre-accent@d` y `.tinta-secundaria@d` cambian el color desde 1024 (etiquetas del monogràfic: ocre en móvil, tinta sobre amarillo en desktop; entradillas de los apartados de Transparència: tinta en móvil, secundaria en desktop).

## 4. Layout

- **`.contenidor`:** ancho máximo y márgenes laterales. Va dentro de cada sección. `--estret`: 1280 de contenido (dos columnas de 616 + 48, márgenes de 80 a 1440).
- **`.seccio`:** una franja de página con su ritmo vertical.
  - Fondo: `--pagina`, `--superficie` o `--fosca`. `--fosca` ya pone el foco claro y los círculos claros.
  - Espacio: `--pb-gran` para los 120 de abajo.
  - Ritmos propios: `--compacta` (lista bajo una cabecera de color), `--blocs` (bloques con etiqueta seguidos: arriba, entre ellos y abajo), `--blocs-gran` (bloque oscuro destacado) y `--blocs-inici` (primer bloque tras una cabecera con imagen), `--arrencada` (primer bloque bajo una barra sticky, 20 → 36 arriba) y `--banda` (bloque texto + imagen, 40/48 → 80/80). Solo cambian `--seccio-pt/pb`.
  - Partes: `__capcalera` (título + acción a los lados), `__intro` (entradilla a 804), `__cos` y `__peu`.
- **`.quadern`:** columna lateral de 240/300 y panel (`__lateral`, `__panell`). Una sola columna por debajo de 1024. El lateral es opcional: el panel siempre va en su columna (páginas legales).
  - `--etiquetat`: la etiqueta del lateral queda encima del bloque en móvil, a 16. `__lateral--desktop`: lateral que el móvil no pinta.
- **`.reixa`:** rejilla de columnas iguales. Se maneja con variables:
  - `--reixa-columnes`, `--reixa-gap`, `--reixa-gap-fila`.
  - Variantes: `--xifres` (2 → 4), `--persones` (2 → 5), `--logotips` (3 → 6), `--parella` (1 → 2, para dos piezas a medias; apiladas en móvil a la distancia de bloque), `--files` (1 → 2 × 474, gap 48, sin hueco entre filas: cada pieza lleva su divisor), `--apilada` (una debajo de otra, 24 → 96), `--dades` (2 → 4, gap 20 → 48, filas 32 → 48; queda a `--dades-espai` del texto de encima) y `--tres` (1 → 3, gap 32).

## 5. Componentes y variantes

| Componente | Clases | Para qué |
| --- | --- | --- |
| Icono | `.icona` (+ `--esquerra`) + `<use href="…/icones.svg#nombre">` | `fletxa`, `fletxa-diagonal`, `tancar`, `descarrega`, `mes`, `menys`, `linkedin`, `logo`. Color por `currentColor` |
| Círculo | `.cercle` + `--lg` (40, botón flotante del índice), `--md` (30), `--sm` (20), `--groc`, `--invers`, `--accent`, `--ocre`, `--fosc` | Flecha o icono en círculo de 44. Hover: se invierte según su zona (H03). `--accent`: contorno y flecha amarillos sobre oscuro (bloque destacado). `--ocre`: contorno e icono ocres (+/− de los apartados, descarga de documentos). `--fosc`: relleno oscuro con flecha amarilla (tarjeta de año) |
| Botón | `.boto` + `--fosc`, `--groc`, `--contorn`, `--clar`, `--blanc`, `--fosc-accent`, `--actual` | Pill de 44 que se ajusta al texto. Lleva `.t-cos`. `--fosc-accent`: oscuro con texto amarillo (anterior · siguiente). `--actual`: fondo superficie y borde suave, la página en la que estás en la navegación (con `aria-current="page"`) |
| Botón con flecha | `.boto-fletxa` > `.boto` + `.cercle` | Pill y círculo a 2 px, un solo enlace |
| Navegación | `.capcalera` (`__interior`, `__marca`, `__logo`, `__identitat`, `__seccio`, `__accions`, `__menu`) + `--superficie@d` | Sticky; «Menú» por debajo de 1024. `--superficie@d`: fondo superficie desde 1024, para seguir una cabecera de página en superficie (Artículo). Con `.zona-groga`, fondo amarillo y cubos del logo en tinta. `__identitat` agrupa logo (22 → 30 de alto) y nombre de sección `__seccio` («/ monogràfics», Entradeta → Subtítol; es un enlace al listado, subrayado al pasar el ratón, A30); a 320 el nombre pasa bajo el logo. `--seccio`: navegación de sección con los márgenes del contenido (`--marge`, 48 en desktop, como el Figma de Monogràfics); la común va a 52 |
| Menú móvil | `dialog.menu-mobil` (`__capcalera`, `__llista`, `__enllac`, `__peu`) | Pantalla completa, sin divisores (F03). Con `.zona-groga` va en amarillo, como la cabecera de Monogràfics (A31); la etiqueta del pie del menú lleva `.tinta-sobre-accent` |
| Franja | `.franja` (+ `--fosca`) | Aviso con enlace; en móvil solo la primera (A09) |
| Portada | `.portada` (`__interior`, `__text`, `__titol`, `__intro`, `__accio`, `__il-lustracio`) | Hero de texto + ilustración |
| Lista de pestañas | `.llista-pestanyes` > `__pestanya` (+ `--clara`) | **Una sola pieza (F82)** para elegir un apartado: la usan las pestañas de servicios (`button[role=tab]` + `aria-selected`) y el índice de página (enlaces + `aria-current`). Lista vertical de pastillas que se ajustan a su texto, sin bordes: 30 de alto, 4 × 12 y 12 entre pestañas en móvil; 44, 8 × 12 y 4 en desktop (`--pestanya-*`). Activa: amarilla (`--bg-accent`). Hover: como la activa, sin subrayado (G1). Foco: el contorno general. La letra la pone la clase `.t-*` del HTML. También es el nombre de cada servicio en el acordeón de móvil (`.pestanyes__nom.llista-pestanyes__pestanya`, 12 de relleno; abierto = activa; F83 · A). Estados en la demo: sección «Lista de pestañas: reposo, hover, activa y foco». `--clara`: reposo en crema (`--bg-page`), para una lista que flota o va sticky sobre apartados de otro color (índice, T1); sin ella, reposo sin fondo |
| Pestañas | `.pestanyes` + `.pestanyes__element` (+ `--actiu`, `--obert`) | Pestañas en desktop, acordeón en móvil. `[data-pestanyes]` activa el JS. La lista (`.pestanyes__llista`) es una `.llista-pestanyes`; el nombre del acordeón (`.pestanyes__nom`) es una `.llista-pestanyes__pestanya`. En el acordeón, el número del servicio es su posición en la lista (A55: sin campo `ordre`) |
| Lista numerada | `.llista-numerada` > `__element` (+ `--lectura`) | 01., 02.… con divisores; dos columnas automáticas en desktop (A16). `--lectura`: una columna, 32 arriba y abajo, texto a 52 del número y línea solo entre elementos (lista «Claus» del artículo). `--detall`: una columna; cada elemento con título (`__titol`) y texto (`__text`, 4 → 8 debajo) a la derecha del número, 16 arriba y abajo y divisor bajo todos (Fites de la Memòria). `--fila`: lista dentro de una fila de datos; en móvil, número y texto a 8 sin divisores; en desktop, número a 52, 16 arriba y abajo y divisor entre elementos (forma 4 de Transparència) |
| Carrusel | `ul.carrusel` (+ `--media`) | F11 · Carrusel móvil: 280, gap 16, scroll-snap, sin barra ni flechas. En desktop, 3 columnas. `--media`: medios en 3 columnas del artículo, 260 con gap 12 en móvil y gap 16 en desktop |
| Tarjeta | `a.targeta` (`__imatge`, `__fletxa`, `__etiqueta`, `__titol`, `__cos`, `__text`, `__autoria`, `__accio`) + `--fila`, `--llista` | Proyecto. Foto en cover (F12). `--fila`: miniatura 150 × 104 y texto a 24, divisor ocre encima (Continguts); si el texto no cabe en 160, encoge la miniatura. `--llista`: foto 350 × 210 arriba y divisor debajo en móvil, fila con foto 300 × 200 y texto a 48 en desktop (listado de monogràfics). `--gran`: foto 350 × 210 → 427 × 320 con flecha de 44, título a 12 → 24 y texto debajo (proyectos de la Memòria) |
| Cifra | `.xifra` (`__text`, `__enllac`) | Dato grande con texto y flecha |
| Persona | `.persona` (`__foto`, `__peu`, `__xarxa`) | Foto 230 × 269, nombre y LinkedIn con la flecha ↗ (`cercle--sm` + `fletxa-diagonal`) en el mismo enlace, a `--persona-xarxa-gap` (F09, F09b). **Tarjeta clicable entera (H1):** `.persona__xarxa` es el único enlace (aria-label «LinkedIn de [nombre]») y su `::after` se estira a toda la tarjeta (`.persona` es `position: relative`); no se envuelve en un `<a>`. Al pasar el ratón por cualquier parte solo cambia el círculo de la flecha (se invierte, H03); el «in» no cambia. El foco con teclado rodea toda la tarjeta. **Variante sin LinkedIn:** se omite `.persona__xarxa` entero; la tarjeta no es clicable y no lleva ni «in» ni flecha (demo, última persona) |
| Logotipo | `.logotip` | Logo en gris y fundido con el fondo |
| Pie | `.peu` (`__interior`, `__superior`, `__contacte`, `__enllacos`, `__grup`, `__marca`) | Pie oscuro. En una página corta (404), su fondo sigue hasta el final de la pantalla |
| Visor | `dialog.visor` (ver la [demo](demo-guia-estilo.html)) | Proyecto: hoja en móvil, ventana de 1208 × 804 en desktop. Entrada directa: `?projecte=[slug]` o, en el tema, `data-visor-obert="[slug]"` + `data-visor-inici` en el `dialog` que el servidor pinta abierto; el JS lo reabre como modal y al cerrar la URL pasa a `data-visor-inici` (A79, 2026-12-16) |
| Lectura | `article.lectura` sobre `.quadern` (`__lateral`, `__compartir`, `__capcalera`, `__meta`, `__entradeta`, `__imatge`, `__cos`, `__encapcalament`) | Página de texto largo (Artículo). Móvil: todo en papel, «Compartir» arriba. Desktop: cabecera en superficie a todo el ancho, cuerpo en blanco y «Compartir» sticky. Bloques del cuerpo a `--seccio-gap`; tras un encabezado, 24. `--text`: sin lateral ni imagen (páginas legales): título a `--lectura-pt` y franja de superficie con `--seccio-gap` debajo en desktop. En el cuerpo nativo, `strong`, `em`, `a` (subrayado en hover) y `ul` sin clase con `li.t-entradeta` |
| Compartir | `.compartir` > `__llista` | Etiqueta y botones de contorno (LinkedIn, Copiar enllaç): fila en móvil, columna en desktop. «Copiar enllaç» dice «Copiat» un momento (A24) |
| Media | `figure.media` > `__marc` > `img` + `__peu` (+ `--destacada`, `--video`, `--mitja`, `--terc`) | Imagen o vídeo con pie, en la proporción del Figma con la foto en cover (F12). Base 350 × 210 → 996 × 520; `--destacada` a sangre 390 × 220 → 996 × 560; `--video` → 996 × 560; `--mitja` → 490 × 300; `--terc` 260 × 160 → 321 × 220. Sin foto, la caja queda en `--bg-muted`. Un `video` o `iframe` (vídeo propio o inserción desde Gutenberg) llena la caja sin recortar (paso 20, sin parar T2) |
| Cita | `figure.cita` > `blockquote` + `__autoria` | Cita destacada entre dos líneas, texto en Subtítol y atribución en etiqueta |
| Obertura | `section.obertura` (+ `--imatge`; `__entradeta`, `__imatge`) | Cabecera de página en el color de su zona (`.zona-groga`). `--imatge`: título, subtítulo e imagen; el color corta la imagen a media altura (50 % → 62,86 %) y sigue a todo el ancho (monogràfic) |
| Destacat | `.destacat` (`__imatge`, `__text`, `__etiqueta`, `__titol`, `__entradeta`, `__accio`) | Contenido destacado dentro de una `.seccio--fosca`: imagen arriba en móvil; texto e imagen vertical 420 × 520 a la derecha en desktop. `--ample`: dos columnas iguales en `.contenidor--estret` e imagen 350 × 240 → 616 × 480; `--alta`: imagen 616 × 694; `--imatge-esquerra`: imagen a la izquierda en desktop; `__llista`: lista a todo el ancho del texto (bloques y Fites de la Memòria) |
| Recurso | `a.recurs` (`__titol`, `__accio`, `__text`) + `--compacte` | Fila de recurso descargable o enlace: título, formato + icono a la derecha y descripción debajo; divisor tinta 20 en móvil y ocre en desktop. `--compacte`: sin descripción, centrado, 16 arriba y abajo y divisor suave (documentos de Transparència; el último sin línea en desktop) |
| Pastilla | `.pastilla` + `--ocre` | Formato del archivo (PDF, ZIP): pill oscura de 30 de alto. `--ocre`: fondo ocre (documentos de Transparència; contraste 3,0:1, ver §9) |
| Anterior · siguiente | `nav.anterior-seguent` > `__llista` (+ `--compacta`) | Banda con los dos vecinos (círculo + botón `--fosc-accent`); centrada en desktop. `--compacta`: sin fondo propio, sigue al bloque de encima, 64 arriba y abajo en desktop (memòries, con `boto--fosc`) |
| Imagen a sangre | `figure.imatge-banda` > `img` | Foto de cabecera de borde a borde, 390 × 260 → 1440 × 600, en cover (F12) |
| Barra | `nav.barra` > `.contenidor.barra__interior` | Barra secundaria sticky bajo la navegación, fondo superficie, una acción a cada lado y 24 arriba y abajo; a 320 la segunda acción baja de línea |
| Texto centrado | `.text-centrat` (`__titol`, `__text`; + `--ample`) | Etiqueta, título y texto centrados a 804 (`--ample`: 880). Bienvenida y «Gràcies» de la Memòria. El título lleva `text-wrap: pretty`: nunca una palabra sola en la última línea, sin cortes forzados (F13) |
| Gráfico | `li.grafic` + `--donut` o `--barres` (`__figura`, `__valor`, `__text`) | Un dato con etiqueta, dibujo, cifra y texto. El dibujo lo pinta el JS (ver abajo); sin JS o con valores ilegibles, queda la cifra en texto (A20). Desktop: divisor encima y 20 de aire. Colores por orden, solo tokens; sin animación |
| Presentació | `header.presentacio` (`__intro`, `__etiqueta`, `__text`, `__temps`) | Cabecera de una página institucional: título, entradilla, etiqueta, texto en dos columnas desde 1024 y línea de tiempo (Transparència) |
| Línea de tiempo | `ol.linia-temps` > `li` con fecha y texto | Punto ocre de 16 sobre una línea oscura: vertical en móvil (texto a 36), en columnas iguales con la línea a la altura del punto en desktop |
| Índice de página | `nav.index[data-index]` (`__llista`, `__boto`) + `--js`, `--obert` | Desktop: lateral sticky del `.quadern`. Móvil: botón amarillo flotante abajo a la izquierda que abre los apartados (`.index__boto.cercle.cercle--groc.cercle--lg`, 40; `.index__boto` solo lo oculta en desktop, F83 · B); sin JS no se pinta en móvil. La lista es una `.llista-pestanyes--clara` (F82): no activos en crema, sin borde (T1); el actual, amarillo; el hover, como el actual (G1) |
| Apartat | `section.apartat[data-acordio]` (`__boto`, `__intro`, `__cos`, `__imatge`, `__peu`) + `--pagina` (fondo papel desde 1024), `--fosc`, `--fix` | Bloque plegable: título con círculo +/− (`.cercle--ocre`) y entradilla siempre a la vista; fondo a todo el ancho con `--apartat-fons` y, en móvil, línea suave entre apartados. `--fosc`: fondo oscuro (Memòries); `--fix`: no se pliega y lleva más aire (80 → 120 abajo en desktop) |
| Subapartat | `.subapartat[data-acordio]` (`__boto`, `__intro`, `__cos`) + `--sense-capcalera` | Dentro de un apartado: título con círculo MD, se pliega entero. `--sense-capcalera`: las filas van sueltas en el apartado, sin título ni línea |
| Fila | `ul.llista-files` > `li.fila` (`__nom`, `__etiqueta`, `__text`, `__llista-titol`, `__dibuix`, `__vinyetes`) + `--dues`, `--dibuix`, `--dibuix-ample`, `--any`, `--grup` | Una fila de datos de las formas del Prompt §5.3. Móvil: apilada, línea encima. Desktop: tres columnas (298/136/resto) con línea debajo; `--dues` nombre + texto; `--dibuix` y `--dibuix-ample` con dibujo de 124 a la izquierda; `--any` año + viñetas; `--grup` grupo de documentos. `__dibuix--fos`: dibujo con fondo blanco en el archivo, fundido con el fondo (multiply, como `.logotip`). Una `.taula` tras la entradilla va a `--files-espai`, como las filas |
| Tabla | `table.taula` (`__capcalera`; filas con `role`) | Datos en columnas (any · administració · concepte · import). Móvil: cada fila en dos líneas, cabecera solo para lectores; desktop: cabecera en etiquetas y cuatro columnas |
| Tarjetas de año | `ul.rajoles` > `a.rajola.zona-groga` (`__peu`) | Tarjeta amarilla de radio 12 con «Memòria» (`t-cos t-cos-gran@d`), año y círculo `--fosc`; 2 columnas en móvil, fila que se ajusta en desktop |
| Accesibilidad | `.visualment-amagat` | Texto solo para lectores de pantalla |

**Estados** (DESIGN §6, provisionales):
- **Hover** (H03), solo con ratón, una sola regla en §8 del CSS:
  - **Círculo de icono** (`.cercle`, también el de `.boto-fletxa`, la tarjeta de persona, el +/− de los apartados): se invierte (su fondo y su dibujo se intercambian) según su zona; si el fondo nuevo coincide con la zona, va sin relleno, con borde y dibujo del color contrario.
  - Botón con texto e icono (`.boto-fletxa`, franjas, persona): solo cambia el círculo. El «in» de LinkedIn no cambia.
  - Botón sin icono (`a.boto`, `button.boto`): se invierte él mismo. Su zona (también la del círculo) la declaran los tokens `--zona-*` (2.13): clara por defecto; `.zona-groga` y la franja amarilla; `.zona-fosca`, `.seccio--fosca`, `.peu` y `.franja--fosca`, oscuras. Cada botón dice qué hace con `--invers-*`. Casos: sección «Hover» de la [demo](demo-guia-estilo.html).
  - **Lista de pestañas** (`.llista-pestanyes__pestanya`: pestañas, índice y nombre del acordeón de móvil): sin subrayado; el hover se pinta como el estado activo (fondo `--bg-accent`). Ampliación de H03 del 2026-12-16 (G1). En el acordeón de móvil, el círculo +/− sigue como era.
  - Enlaces de texto: subrayado (pie, tarjetas, recursos, franjas y enlaces del cuerpo de lectura, `.lectura__cos a`). En reposo, un enlace dentro de un párrafo no se distingue: pendiente de decisión ([legal.md](../07-maquetacion/legal.md) §7).
- **Foco:** contorno de 2 a 2 px con `--focus-color`.
- **Estado de página:** `.te-menu-obert` y `.te-visor-obert` bloquean el scroll. Las pone el JS.

**JavaScript** (atributos `data-*`; sin JS todo el contenido se ve):
- **Menú:** `[data-menu-obrir]` con `aria-controls`, y `[data-menu-tancar]`.
- **Pestañas:** `[data-pestanyes]`.
  - Cada pestaña lleva `[role=tab]`; cada ilustración, `[data-pestanya-il-lustracio]`.
  - El primer servicio lleva `pestanyes__element--actiu`: activo en desktop.
  - En móvil, el acordeón va cerrado por defecto y sin autocierre (Prompt §9). Para abrir uno de inicio se usarían `--obert` y `aria-expanded="true"`.
- **Visor:** `[data-visor-dialog]` y `[data-visor-projecte="slug"]`.
  - Las tarjetas `a[data-visor="slug"]` van dentro de `[data-visor-llista="Nom del servei"]`.
  - Controles: `[data-visor-comptador]`, `[data-visor-dades]`, `[data-visor-anterior]`, `[data-visor-seguent]`, `[data-visor-copiar]` y `[data-visor-tancar]`.
  - Recorre la lista en círculo (F05). Con `data-visor-llista=""` (proyectos de la Memòria), el contador dice solo «Projecte N de M».
- **Copiar enllaç:** `[data-copiar-enllac]` copia la URL de la página (o la del valor del atributo); también el botón del visor, al que el módulo 3 le pone la URL del proyecto. Aviso (A24): el propio botón dice «Copiat» dos segundos y vuelve a su texto; el JS le pone `aria-live="polite"`, así que el lector de pantalla lo anuncia. Sin pieza nueva.
- **Acordió:** `[data-acordio-boto]` con `aria-controls` al panel y `aria-expanded`. El JS pliega todo al cargar (el panel queda en `hidden="until-found"`: la búsqueda del navegador lo abre), pone `data-acordio="obert|tancat"` en el contenedor y abre el destino de un enlace `#id` y sus antecesores (también al cargar con `#id`). Sin JS, todo abierto.
- **Índice:** `[data-index]` con `[data-index-boto]`. Añade `index--js`, abre y cierra el flotante (`index--obert`; Esc, clic fuera o en un enlace lo cierran) y marca con `aria-current="true"` el apartado que está en pantalla.
- **Gráfico** (A10, A20, A33): `[data-grafic="donut|barres"]` con `[data-grafic-valors="52; 38; 27"]`: números separados por «;», decimal con coma o punto («12,5; 30» son 12,5 y 30). Base 100 si la cifra lleva «%».
  - Donut: si la cifra (`.grafic__valor`) lleva «%», la base es 100 y el resto queda en el anillo de fondo; si no, la base es la suma. Barras: altura proporcional a la mayor.
  - Si un valor no es un número, la suma es 0 o pasa de 100 con «%», no se dibuja (A20). El SVG es decorativo (`aria-hidden`); el dato está en el texto.

## 6. Cómo se monta una sección

```html
<section class="seccio seccio--superficie" aria-labelledby="x-titol">
  <div class="contenidor">
    <h2 class="t-portada" id="x-titol">Formem part</h2>
    <p class="seccio__intro t-entradeta">…</p>
    <ul class="seccio__cos reixa reixa--logotips">…</ul>
    <div class="seccio__peu"><a class="boto-fletxa" href="…"><span class="boto boto--fosc t-cos">…</span><span class="cercle" aria-hidden="true"><svg class="icona" aria-hidden="true"><use href="…#fletxa"></use></svg></span></a></div>
  </div>
</section>
```

1. Elige la sección por su fondo (`--pagina`, `--superficie` o `--fosca`).
2. Pon el título con su estilo `.t-*`. La jerarquía `h1`–`h6` la decide el contenido, no el tamaño.
3. Monta el cuerpo con un componente existente. Si no existe, para y pide el componente.
   - La distancia cabecera → cuerpo es `--seccio-gap`. Un componente que en el Figma va a otra distancia la fija con `--seccio-cos-gap` (el cuaderno de pestañas, 32 en desktop) o con su propio aire (las cifras, 16 arriba y abajo en desktop).
4. Comprueba a 320, 390, 1024 y 1440: sin scroll horizontal y con foco visible.

## 7. Cómo se crea una variante

1. Mira si ya existe un componente que lo haga. Si es el mismo con otra pinta, es una **variante** (`--nombre`), no un componente nuevo.
2. La variante solo cambia variables del componente (`--boto-fons`, `--cercle-mida`, `--reixa-columnes`…) o, si no hay variable, la propiedad mínima.
3. Nombre genérico, por lo que es, no por dónde sale: `--blanc`, `--logotips`. Nunca `--home` o `--equip`.
4. Valores solo con tokens. Si hace falta un token nuevo, se añade a `:root` con su fuente (captura o agencia) en un comentario.
5. Añádela a la demo y a la tabla de la sección 5, y comprueba el contraste si cambia el color.
6. Con OK de Misha antes (regla 15).

## 8. Lo que nunca se hace

- Tamaños, interlineados o tracking dentro de un componente, o `clamp()` fuera de los 4 tamaños fluidos.
- Colores que no sean los 20 tokens; sombras, degradados o animaciones de entrada (D09).
- Saltos de línea forzados (`<br>` o anchos medidos para que el texto corte como en el Figma). F13 · Sin cortes forzados. La única excepción es la dirección del pie, que son dos líneas de verdad.
- Encuadre o punto focal en fotos (F12) y deformar la foto del visor (F14).
- Clases con nombre de página o sección, `style=""` o CSS por plantilla.
- Ocultar un desbordamiento con `overflow: hidden` en la página: se busca el elemento que desborda.

## 9. Límites

- **Construido solo lo que usan la Home, el visor, el Artículo, las legales, la 404, Monogràfics, la Memòria y Transparència.** No están:
  - el radio 8;
  - de Transparència: el icono del botón del índice flotante (el sprite no tiene «menú»; el botón va vacío con su nombre accesible, ver [transparencia.md](../07-maquetacion/transparencia.md)) y la banda blanca bajo la cabecera del Figma;
  - de la Memòria: el vídeo del bloque B y el PDF automático (pendientes, ver [memoria.md](../07-maquetacion/memoria.md));
  - de Monogràfics: colores de edición distintos del amarillo (solo hay `.zona-groga`; los demás, [pendiente] Prompt §10), las páginas del recurso (`pagines`, el Figma no las pinta) y la cabecera del menú móvil en el color de la edición (no está dibujada);
  - del Artículo: el reproductor de vídeo y su icono (pendientes de decisión, ver [article.md](../07-maquetacion/article.md));
  - de las legales: tabla (las de la política de cookies no se copian, ver [legal.md](../07-maquetacion/legal.md) §4) y lista con viñetas propia (usa la del navegador).
  - Se añadirán al maquetar esas plantillas, con esta misma guía.
- Un solo tema, claro (D09).
- Sin JS, el menú móvil no abre. Los mismos enlaces están en el pie.
- El ocre `--text-accent-muted` en etiquetas de 12 px da 3,0–3,3:1. No llega a AA; es un pendiente abierto del contrato.
- «Què fem» al 50 % (F04) da 1,7:1. Es decisión vigente, anotada como riesgo en el [QA](qa/framework/informe.md).

## 10. Pendientes para Misha (medidas del Figma sin estilo propio)

Se usa el estilo más cercano (R01). Cada uno se resuelve con «vale el estilo» o «hace falta un estilo nuevo».

| Código | Título | Figma | Usado |
| --- | --- | --- | --- |
| F15 | Cifras de Trajectòria en móvil | 48/52 | Portada 40 |
| F16 | Nombre del servicio en el acordeón móvil | 19/24 | Entradeta 18 |
| F17 | Descripción del servicio en móvil | 17/26 | Entradeta 18/26 |
| F18 | Cita del visor en móvil | 24/30 | Subtítol 22 |
| F19 | Título del visor en móvil | 32/36 | Títol 28 |
| F20 | Enlaces del menú móvil | 32/38 | Títol 28 |
| F21 | Enlaces del pie en móvil | 14/20 | Cos 15/22 |
| F22 | Texto de los botones en móvil | 16 | Cos 15 |
| F23 | Interlineado móvil de Títol y Subtítol | sin dato de la agencia | proporción del desktop (1,125 y 1,1875) |
| F24 | Interlineado de «raons.coop» | sin dato | 76/72 (como Portada) |
| F25 | Altura de la pill de Trajectòria (40) y del pie (42) | 40 y 42 | 44, la estándar |
| F26 | Espacios fuera de escala | hero 167 y 86, «Què oferim» 40 | tokens más cercanos (48, 80 = 48 + 32, 48) |
| F27 | Peso del texto de los botones | 400 en capturas, 500 en DESIGN | 400, el del Figma |
| F29 | Espacios de «Formem part» | entradilla → logos ~98, entre filas ~61 (móvil ~39), abajo ~162 | `--seccio-gap` 48, filas 48 (móvil 16), `--seccio-pb` 96: banda de 704 frente a 832 |
| F30 | Cifras de Trajectòria (texto) y nombres del equipo en móvil | 14/20 | Cos 15/22 (Cos Gran desde 1024) |
| F31 | Botón del hero en el primer pantallazo de escritorio | en 1440 × 900 queda a 884–928 (como el Figma, F06) | sin cambio: medio botón queda bajo el pliegue; en 1366 × 768 no se ve |
| F32 | Logo de XES en alta resolución | caja de 104 × 104 | el archivo es de 68 × 68 y al ampliarlo se ve borroso: hace falta XES en alta resolución o SVG (doc de la agencia, línea 760) |
| F33 | Espacio superior del artículo en desktop | nav → «Compartir» y título, 40 | `--space-48` (8 más) |
| F34 | Título del artículo en móvil | 34/37 | Portada 40/43 |
| F35 | Entradilla del artículo en móvil | 20/28 | Subtítol 22 |
| F36 | Texto del artículo en móvil (párrafos y lista «Claus») | 17/26 | Entradeta 18/26 (como F17) |
| F37 | Título de sección del artículo en móvil («Claus…») | 26/31 | Títol 28 |
| F38 | Cita del artículo en móvil | 24/30 | Subtítol 22 (como F18) |
| F39 | Cabecera → cuerpo del artículo en desktop | 40 | `--seccio-gap` 48 |
| F40 | Espacio final del artículo en móvil | 78 | `--seccio-pb-gran` 64 + 32 del último elemento = 96 |
| F41 | Nombre de sección de la navegación en móvil («/ monogràfics») | 17 | Entradeta 18 |
| F42 | Logo → «/ monogràfics» | 14 y dos espacios antes del texto (desktop) | `--space-12` y un espacio |
| F43 | Presentación del listado de monogràfics en móvil | 26/32 | Títol 28/31,5 (una línea más) |
| F44 | Cabecera del listado en móvil | arriba 31, abajo 52 | `--obertura-pt` 28 y `--seccio-pb` 64 |
| F45 | Subtítulo del monogràfic en móvil | 17 | Entradeta 18 |
| F46 | Texto de «Sobre aquest monogràfic» en móvil | 20/28 | Subtítol 22 (como F35) |
| F47 | Espacios de «Sobre aquest monogràfic» en móvil | etiqueta → texto 12, abajo 43 | 16 (`.quadern--etiquetat`) y `--seccio-gap` 32 |
| F48 | Bloque destacado en móvil | arriba 40, etiqueta → imagen 20 | `--blocs-espai-gran` 48 y 16 |
| F49 | Títulos de Continguts en móvil | 24/31 | Subtítol 22/26 |
| F50 | Títulos de Recursos en móvil | 20 | Entradeta 18 |
| F51 | Etiqueta → primer recurso en móvil | 25 | 16 (`.quadern--etiquetat`) |
| F52 | Relleno lateral de la pastilla de formato | 14 | `--space-12` |
| F53 | Flecha sobre la miniatura de Continguts | a 10 de la esquina | 8, como la tarjeta de la Home |
| F54 | Título de la bienvenida de la Memòria en móvil | 36/41 | Portada 40/43 |
| F55 | Títulos de los bloques A, B y Fites de la Memòria en móvil | ≈ 30/35 | Títol 28 |
| F56 | Título «Projectes destacats de l'any» en móvil | 32/36 | Títol 28 |
| F57 | Aire de «Projectes destacats» | arriba 57 desktop y 46 móvil; abajo 48 móvil | `--seccio-pt` 80 y 56; `--seccio-pb-gran` 64 |
| F58 | Imagen → etiqueta de los bloques de la Memòria en móvil | 20 | 16 (como F48) |
| F59 | Título de cada fita en móvil | ≈ 19/25 | Entradeta 18/26 |
| F60 | Texto de los datos de la Memòria en móvil | 14/20 | Cos 15/22 (como F30) |
| F61 | Datos → bloque A | 130 desktop, 44 móvil | `--seccio-pb-gran` 120 y 64 |
| F62 | «Gràcies» en móvil | arriba 46, título → texto 22 | `--seccio-pt` 56 y `--seccio-intro-gap` 16 |
| F63 | Navegación entre memorias en móvil | arriba 73, abajo 32 | 48 del bloque + 24, y 24 |
| F65 | Navegación → título de Transparència en desktop | 38 | 40 |
| F66 | Título → entradilla del apartado plegado en móvil | ≈ 9 | 8 |
| F67 | Aire bajo las filas con dibujo en móvil | 35 | 32 |
| F68 | Índice de Transparència | chips móvil 32 de alto y 14 de lado; desktop, un enlace cada 47 | 30 (`--cercle-md`) y 12; 48 (44 + 4) |
| F69 | Ancho de la entradilla del apartado | 996 en unos apartados y ≈ 760 en otros | 804 (`--mesura-text`) en todos: Metodologia y Memòries tienen una línea más |
| F70 | Título de Transparència en móvil | 36 | Portada 40 |
| F71 | Años de la línea de tiempo en móvil | ≈ 34 | Títol 28 |
| F72 | Texto de «Origen i història» en móvil | 16/25 | Cos Gran 16/24 |
| F73 | Relleno de las filas en móvil | 14 | 16 |
| F74 | Final de los apartados sin cabecera | Finances → Subvencions 97; final de Documentació 72 | 88 y 96 (tokens del apartado) |
| F75 | Tarjeta de año de Memòries en móvil | año ≈ 38, tarjeta 96 de alto | Títol 28, tarjeta 94 |
| F76 | Foto del equipo en móvil | 350 × 200, 20 debajo | `.media` 350 × 210, 16 |
| F77 | Espacios de la línea de tiempo en móvil | 10 | 8 |
| F78 | Pie de la foto de cabecera del artículo en móvil | ≈ 9–10 | Etiqueta 12 (`.media__peu`, el de todos los pies) |
| F79 | Títulos de las tarjetas del listado de monogràfics en móvil | ≈ 26 | Títol 28 |
| F80 | Encuadre de la foto del destacado en móvil | ampliada sobre las dos niñas | foto entera recortada por el centro: diferencia aceptada por F12 · sin punto focal |
| F81 | Texto de bienvenida de la Memòria en móvil | ≈ 17/24 | Entradeta 18/26 (como F17 y F36), una línea más |
| F64 | Foto de cabecera de la Memòria | caja de 1440 × 600 | el archivo es de 640 × 853: a 1440 se ve blanda; hace falta en alta resolución |
