> **Vigente · 2026-12-15 · Sustituye a la versión del mismo día anterior a las legales.** Framework hecho de nuevo en T4 (skill `crear-framework-ui`) y ajustado en T5 al maquetar la [Home](../07-maquetacion/home.md): `.t-cos-gran@d`, alto de la ilustración del hero en móvil, cinco espacios medidos en el Figma y, en T7, las cuatro correcciones de la revisión de fidelidad: logos que llenan su caja, divisor del visor a sangre, aire de las cifras y `--seccio-cos-gap` (detalle en [home.md](../07-maquetacion/home.md), «Evolución del framework»). Ampliado en el plan sin parar, T1 · Maqueta del Artículo: `.lectura`, `.compartir`, `.media`, `.cita`, `.llista-numerada--lectura`, `.carrusel--media`, `.reixa--parella`, `.capcalera--superficie@d`, «Copiar enllaç» en el JS, títulos que parten una palabra larga y F33–F40 (detalle en [article.md](../07-maquetacion/article.md), «Evolución del framework»). Ampliado en T2 · Legales y 404: negrita a 500, lateral opcional del cuaderno, `.lectura--text`, hover de los enlaces del texto y relleno bajo el pie (detalle en [legal.md](../07-maquetacion/legal.md), «Evolución del framework»).

# Cómo se maqueta con el framework de Raons

Este framework es la única fuente de estilos del sitio (D11 · Autoridad de estilos). Traslada el Figma sin cambiarlo (D09 · Nada se añade al diseño).

**Archivos:**
- [framework.css](framework.css): fuentes, tokens, base, tipografía, tinta, layout, componentes, estados y accesibilidad, en ese orden.
- [assets/js/framework.js](assets/js/framework.js): menú móvil, pestañas y visor.
- [assets/svg/icones.svg](assets/svg/icones.svg): sprite de iconos y logo.
- [assets/fonts/](assets/fonts/Inter-LICENSE.txt): Inter 400 y 500, con licencia OFL.
- [demo-guia-estilo.html](demo-guia-estilo.html): demo de todo lo que existe.

**Cómo ver la demo y las maquetas:** las rutas son absolutas desde la raíz del proyecto, así que abiertas como archivo (`file://`) no cargan estilos ni imágenes. Desde la raíz: `python3 -m http.server 8000`, y en el navegador http://localhost:8000/06-framework/demo-guia-estilo.html o http://localhost:8000/07-maquetacion/home.html. Tras un cambio, recargar con Cmd+Shift+R.

- [mapeo-componentes-datos.md](mapeo-componentes-datos.md): de dónde sale cada dato.
- [Brief visual de la Home](../05-diseno/contexto-visual/home.md) y [QA](qa/framework/informe.md).

**Contrato:** [DESIGN.md](../05-diseno/DESIGN.md), [dirección de arte](../05-diseno/direccion-arte.md) y [decisiones](../00-proyecto/decisiones.md). Si algo choca con el Figma, manda el Figma.

## 1. Las cinco reglas

1. **Un estilo se escribe una vez** (R01 · Framework de verdad). Se usa una clase base y sus variantes BEM: `.boto` y `.boto--blanc`. Nunca se copia un bloque para cambiar un color.
2. **Nombres genéricos.** Ninguna clase lleva el nombre de una página o de una sección de la Home: `.reixa--persones`, no `.equip-home`.
3. **Todo texto lleva un estilo `.t-*`.** Los componentes nunca declaran `font-size`, `line-height` ni `letter-spacing`. Para cambiar la letra, se cambia la clase `.t-*` en el HTML.
4. **Medidas solo con tokens.** Ningún px suelto fuera de `:root`. Más de 48 se escribe como suma de tokens (`calc(var(--space-48) + var(--space-32))`).
5. **Fluido solo en 4 tamaños** (R02 · clamp() solo en los 4 de la agencia): Portada, Títol, Subtítol y Entradeta. Todo lo demás usa:
   - el valor móvil hasta 1023;
   - el valor desktop desde 1024;
   - 1200 solo para la columna lateral de 240 → 300.

Nada de estilos en línea (`style=""`) ni CSS por plantilla. Si falta algo, se añade aquí como componente, variante o token, con OK de Misha (regla 15).

## 2. Tokens (`:root`)

| Grupo | Tokens | Notas |
| --- | --- | --- |
| Color | Los 20 de [tokens.css](../00-proyecto/raons-figma-ia/tokens/tokens.css): `--bg-*`, `--text-*`, `--border-*` | No hay color fuera de estos 20 (D09) |
| Derivados | `--border-tinta-20`, `--border-tinta-12` | Tinta con transparencia (`color-mix`), de la agencia: no son colores nuevos |
| Espacio | `--space-4/8/12/16/20/24/28/32/48` | Escala del Figma |
| Sección | `--seccio-pt` 56→80, `--seccio-pb` 64→96, `--seccio-pb-gran` 64→120, `--seccio-gap` 32→48, `--seccio-intro-gap` 16→24 | F07 · Ritmo de sección |
| Pie | `--peu-pt/pb` 48→64, `--peu-padding-inline` marge→64, `--peu-enllacos-amplada` 762 | |
| Radios y líneas | `--radius-16`, `--radius-32`, `--radius-pill`; `--linia` 1px, `--linia-cita` 3px | Sin sombras ni degradados |
| Foco | `--focus-amplada` 2px, `--focus-separacio` 2px, `--focus-color` | F02 · Foco claro sobre oscuro: las zonas oscuras cambian `--focus-color` |
| Zona | `--zona-contrari`, `--zona-revers`, `--zona-fosc`, `--zona-clar`, `--zona-clar-tinta` (y `--zona-fosc-tinta` en las oscuras) | H03 · lo que cada fondo dice a la inversión del hover; clara por defecto |
| Letra | `--fs-*`, `--lh-*`, `--ls-*`, `--pes-regular` 400, `--pes-mitja` 500 | Solo los usa la sección 4 del CSS |
| Layout | `--contingut-max` 1344, `--marge` 20→48, `--marge-nav` 20→52, `--col-quadern` 300 (240 de 1024 a 1199), `--gap-quadern` 48, `--mesura-text` 804 | |
| Piezas | `--nav-alcada`, `--logo-*`, `--boto-*`, `--cercle-*`, `--icona-*`, `--franja-*`, `--portada-*`, `--carrusel-*` (y `--carrusel-media` 260), `--logotip-*`, `--visor-*`, `--lectura-pt` 28→48, `--llista-index` 52 | Medidas de componente, móvil → desktop |
| Capas | `--capa-nav` 10, `--capa-lateral` 1 | Orden de apilado: la navegación y la columna sticky del artículo |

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
- **Variantes `@d`:** `.t-entradeta@d`, `.t-cos-gran@d`, `.t-cos@d` y `.t-etiqueta@d` cambian de estilo desde 1024.
  - Ejemplo: `class="t-cos-gran t-entradeta@d"` es Cos Gran en móvil y Entradeta en desktop.
  - En el CSS se escribe `.t-entradeta\@d`.
- **Palabras largas:** `.t-portada`, `.t-titol` y `.t-subtitol` llevan `overflow-wrap: break-word`. Solo parte una palabra que no cabe en la línea (por ejemplo, «interdepartamentalment» a 320); no cambia ningún corte normal (F13).
- **Negrita:** `strong` y `b` van a 500 (`--pes-mitja`): Inter solo tiene 400 y 500 (DESIGN §3).
- **Color del texto:** `.tinta-secundaria`, `.tinta-accent` y `.tinta-ocre`. La variante `.tinta-ocre--atenuada` es el ocre al 50 % desde 1024 (F04 · «Què fem» atenuado).

## 4. Layout

- **`.contenidor`:** ancho máximo y márgenes laterales. Va dentro de cada sección.
- **`.seccio`:** una franja de página con su ritmo vertical.
  - Fondo: `--pagina`, `--superficie` o `--fosca`. `--fosca` ya pone el foco claro y los círculos claros.
  - Espacio: `--pb-gran` para los 120 de abajo.
  - Partes: `__capcalera` (título + acción a los lados), `__intro` (entradilla a 804), `__cos` y `__peu`.
- **`.quadern`:** columna lateral de 240/300 y panel (`__lateral`, `__panell`). Una sola columna por debajo de 1024. El lateral es opcional: el panel siempre va en su columna (páginas legales).
- **`.reixa`:** rejilla de columnas iguales. Se maneja con variables:
  - `--reixa-columnes`, `--reixa-gap`, `--reixa-gap-fila`.
  - Variantes: `--xifres` (2 → 4), `--persones` (2 → 5), `--logotips` (3 → 6) y `--parella` (1 → 2, para dos piezas a medias; apiladas en móvil a la distancia de bloque).

## 5. Componentes y variantes

| Componente | Clases | Para qué |
| --- | --- | --- |
| Icono | `.icona` (+ `--esquerra`) + `<use href="…/icones.svg#nombre">` | `fletxa`, `fletxa-diagonal`, `tancar`, `descarrega`, `mes`, `menys`, `linkedin`, `logo`. Color por `currentColor` |
| Círculo | `.cercle` + `--md` (30), `--sm` (20), `--groc`, `--invers` | Flecha o icono en círculo de 44 |
| Botón | `.boto` + `--fosc`, `--groc`, `--contorn`, `--clar`, `--blanc` | Pill de 44 que se ajusta al texto. Lleva `.t-cos` |
| Botón con flecha | `.boto-fletxa` > `.boto` + `.cercle` | Pill y círculo a 2 px, un solo enlace |
| Navegación | `.capcalera` (`__interior`, `__marca`, `__logo`, `__accions`, `__menu`) + `--superficie@d` | Sticky; «Menú» por debajo de 1024. `--superficie@d`: fondo superficie desde 1024, para seguir una cabecera de página en superficie (Artículo) |
| Menú móvil | `dialog.menu-mobil` (`__capcalera`, `__llista`, `__enllac`, `__peu`) | Pantalla completa, sin divisores (F03) |
| Franja | `.franja` (+ `--fosca`) | Aviso con enlace; en móvil solo la primera (A09) |
| Portada | `.portada` (`__interior`, `__text`, `__titol`, `__intro`, `__accio`, `__il-lustracio`) | Hero de texto + ilustración |
| Pestañas | `.pestanyes` + `.pestanyes__element` (+ `--actiu`, `--obert`) | Pestañas en desktop, acordeón en móvil. `[data-pestanyes]` activa el JS |
| Lista numerada | `.llista-numerada` > `__element` (+ `--lectura`) | 01., 02.… con divisores; dos columnas automáticas en desktop (A16). `--lectura`: una columna, 32 arriba y abajo, texto a 52 del número y línea solo entre elementos (lista «Claus» del artículo) |
| Carrusel | `ul.carrusel` (+ `--media`) | F11 · Carrusel móvil: 280, gap 16, scroll-snap, sin barra ni flechas. En desktop, 3 columnas. `--media`: medios en 3 columnas del artículo, 260 con gap 12 en móvil y gap 16 en desktop |
| Tarjeta | `a.targeta` (`__imatge`, `__fletxa`, `__etiqueta`, `__titol`) | Proyecto. Foto en cover (F12) |
| Cifra | `.xifra` (`__text`, `__enllac`) | Dato grande con texto y flecha |
| Persona | `.persona` (`__foto`, `__peu`, `__xarxa`) | Foto 230 × 269, nombre y LinkedIn con la flecha ↗ (`cercle--sm` + `fletxa-diagonal`) en el mismo enlace, a `--persona-xarxa-gap` (F09, F09b) |
| Logotipo | `.logotip` | Logo en gris y fundido con el fondo |
| Pie | `.peu` (`__interior`, `__superior`, `__contacte`, `__enllacos`, `__grup`, `__marca`) | Pie oscuro. En una página corta (404), su fondo sigue hasta el final de la pantalla |
| Visor | `dialog.visor` (ver la [demo](demo-guia-estilo.html)) | Proyecto: hoja en móvil, ventana de 1208 × 804 en desktop |
| Lectura | `article.lectura` sobre `.quadern` (`__lateral`, `__compartir`, `__capcalera`, `__meta`, `__entradeta`, `__imatge`, `__cos`, `__encapcalament`) | Página de texto largo (Artículo). Móvil: todo en papel, «Compartir» arriba. Desktop: cabecera en superficie a todo el ancho, cuerpo en blanco y «Compartir» sticky. Bloques del cuerpo a `--seccio-gap`; tras un encabezado, 24. `--text`: sin lateral ni imagen (páginas legales): título a `--lectura-pt` y franja de superficie con `--seccio-gap` debajo en desktop. En el cuerpo nativo, `strong`, `em`, `a` (subrayado en hover) y `ul` sin clase con `li.t-entradeta` |
| Compartir | `.compartir` > `__llista` | Etiqueta y botones de contorno (LinkedIn, Copiar enllaç): fila en móvil, columna en desktop |
| Media | `figure.media` > `__marc` > `img` + `__peu` (+ `--destacada`, `--video`, `--mitja`, `--terc`) | Imagen o vídeo con pie, en la proporción del Figma con la foto en cover (F12). Base 350 × 210 → 996 × 520; `--destacada` a sangre 390 × 220 → 996 × 560; `--video` → 996 × 560; `--mitja` → 490 × 300; `--terc` 260 × 160 → 321 × 220. Sin foto, la caja queda en `--bg-muted` |
| Cita | `figure.cita` > `blockquote` + `__autoria` | Cita destacada entre dos líneas, texto en Subtítol y atribución en etiqueta |
| Accesibilidad | `.visualment-amagat` | Texto solo para lectores de pantalla |

**Estados** (DESIGN §6, provisionales):
- **Hover** (H03), solo con ratón, una sola regla en §8 del CSS:
  - El icono se invierte: su fondo y su dibujo se intercambian. Amarillo con flecha negra → negro con flecha amarilla; contorno o blanco → negro con flecha blanca.
  - Si el fondo nuevo coincide con la zona, va sin relleno, con borde y dibujo del color contrario (sobre oscuro, blancos).
  - Botón con texto e icono (`.boto-fletxa`, franjas): solo cambia el icono. Botón sin icono (`a.boto`, `button.boto`): se invierte él mismo. LinkedIn también (el sprite recibe `--icona-fons/vora/tinta`).
  - La zona la declara su fondo con los tokens `--zona-*` (2.13): clara por defecto; `.zona-groga` y la franja amarilla; `.zona-fosca`, `.seccio--fosca`, `.peu` y `.franja--fosca`, oscuras. Cada pieza dice qué hace con `--invers-*`. Casos: sección «Hover» de la [demo](demo-guia-estilo.html).
  - Enlaces de texto: subrayado (pie, tarjetas, franjas y enlaces del cuerpo de lectura, `.lectura__cos a`). En reposo, un enlace dentro de un párrafo no se distingue: pendiente de decisión ([legal.md](../07-maquetacion/legal.md) §7).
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
  - Recorre la lista en círculo (F05).
- **Copiar enllaç:** `[data-copiar-enllac]` copia la URL de la página (o la del valor del atributo). Sin aviso visible: el «Copiat» del artículo está pendiente de decisión.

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

- **Construido solo lo que usan la Home, el visor, el Artículo, las legales y la 404.** No están:
  - la navegación de Monogràfics;
  - los radios 8 y 12;
  - los componentes de Transparència, Memòria y Monogràfic;
  - del Artículo: «03 Final» (categoría y compartir al pie), el reproductor de vídeo y su icono, y el aviso «Copiat» (pendientes de decisión, ver [article.md](../07-maquetacion/article.md));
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
