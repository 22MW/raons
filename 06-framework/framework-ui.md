> **Vigente · 2026-12-15 · No sustituye a nada.**

# Framework visual · Raons

Primera versión del framework (skill `crear-framework-ui`, ruta trasladada D04). Pasa el Figma al código sin cambiarlo (D09). Contrato: [DESIGN.md](../05-diseno/DESIGN.md) (borrador). Si algo choca con el Figma, manda el Figma: aquí, las [capturas](../00-proyecto/raons-figma-ia/capturas/) medidas píxel a píxel.

## Archivos

| Archivo | Qué es | Pasa al tema |
| --- | --- | --- |
| [framework.css](../web/maquetas/assets/css/framework.css) | Fuentes, tokens, base, tipografía, layout, componentes, foco y hover | Sí, tal cual (`themes/raons/assets/css/`) |
| [framework.js](../web/maquetas/assets/js/framework.js) | Menú móvil (`<dialog>`) | Sí |
| [icones.svg](../web/maquetas/assets/svg/icones.svg) | Sprite de iconos (solo la flecha) | Sí |
| `assets/fonts/inter-400.woff2`, `inter-500.woff2` | Inter 4.1, licencia [OFL](../web/maquetas/assets/fonts/Inter-LICENSE.txt) | Sí |
| [framework-demo.html](../web/maquetas/framework-demo.html) | Demo con tokens, tipografía y componentes | No |
| [demo.css](../web/maquetas/assets/css/demo.css), [demo.js](../web/maquetas/assets/js/demo.js) | Solo para la demo (`.demo-*`, `?menu=obert`) | No |
| `web/maquetas/_capturas/` | Capturas de la demo | No |

Las rutas son relativas (`../fonts/`, `assets/svg/icones.svg#fletxa`), así que la misma estructura vale en las maquetas y en el tema ([stack.md](../03-arquitectura/stack.md), estructura `web/`).

**Fuente Inter:** release oficial v4.1 de [rsms/inter](https://github.com/rsms/inter/releases/tag/v4.1), archivos `web/Inter-Regular.woff2` y `web/Inter-Medium.woff2` (estáticos, sin recortar). SHA-256: 400 `e06f6b1b…ae085`, 500 `0ff3e946…f2a48`. Se usa la versión «texto» (no Display ni variable): es la que coincide con las capturas.

## Tokens

- **Color:** los 20 de [tokens.css](../00-proyecto/raons-figma-ia/tokens/tokens.css), con el mismo nombre y valor. Se añaden dos derivados: `--border-ink-20` y `--border-ink-12` (tinta al 20 % y al 12 %, divisores móviles de la agencia).
- **Espaciado:** 4 · 8 · 16 · 24 · 32 · 48; en móvil, 12 · 20 · 28; y 64 para el pie.
- **Radios:** 8 · 12 · 16 · 32 · 999.
- **Layout:** `--contingut-max` 1344; `--marge` 20/48; `--marge-nav` 20/52; `--col-quadern` 300 (240 entre 1024 y 1199); `--gap-quadern` 48; `--nav-alcada` 72/92; ritmo de sección `--seccio-pt` 48→80 y `--seccio-pb` 56→96.
- **Breakpoints:** solo dos, y solo para cambios de comportamiento: 1024 (móvil → desktop, provisional del Prompt §4) y 1200 (columna de 240 → 300).

### Tipografía (fluida entre 390 y 1440)

| Estilo | Clase | Desktop | Móvil | Tracking usado |
| --- | --- | --- | --- | --- |
| 1 Portada | `.t-portada` | 72/76 | 40/43 | −2px → −0,8px |
| 2 Títol | `.t-titol` | 48/54 | 28/32* | −1,5 % |
| 3 Subtítol | `.t-subtitol` | 32/38 | 22/26* | −1px → −1 % |
| 4 Entradeta | `.t-entradeta` | 24/31 | 18/26 | −1 % |
| 7 Cos Gran | `.t-cos-gran` | 19/28 | 16/24 | 0 |
| 5 Cos | `.t-cos` | 16/24 | 15/22 | 0 |
| 6 Etiqueta | `.t-etiqueta` (+ `--majuscules`) | 12/16, 500 | igual | +2 % |
| Interficie | `.t-interficie` | 16/22, 500 | — | 0 |

\* Interlineado móvil derivado de la proporción desktop: la agencia no lo da. Se confirma en las maquetas.

**El tracking no sigue ni tokens.css ni la agencia en todos los casos.** Se midió el ancho de los textos en las capturas y se comparó con Inter en Chrome. Cada valor elegido coincide con la captura con ±1–3 px:

| Estilo | tokens.css | Agencia | Captura (medido) |
| --- | --- | --- | --- |
| Portada | −2px | −2 % | **−2px** («Transformem entorns»: 696 = 696) |
| Títol | −1,5px | −1,5 % | **−1,5 %** («Urbanisme participatiu»: 491 = 491) |
| Subtítol | −1px | −1 % | **−1px** (menú móvil «Transparència») |
| Entradeta | −0,5px | −0,5 % | **−1 %** (contexto e intro del hero) |
| Etiqueta | +2px | +2 % | **+2 %** («QUÈ OFERIM», «PROJECTES RELACIONATS») |

Los nombres de los tokens no cambian. Solo cambia el valor, con la evidencia anotada en `framework.css`. Queda pendiente de confirmar con Misha.

## Componentes

| Componente | Clases | Notas medidas en las capturas |
| --- | --- | --- |
| Botón pill | `.boto` + `--fosc`, `--groc`, `--contorn`, `--clar` | 44 de alto, 9 × 18, 16 px. Fosc con texto blanco puro. Contorn = botones de la nav. Clar = pie: fondo `bg-page` y texto `--text-legacy` (#171714, lo pide la captura) |
| Botón + flecha | `.boto-fletxa` (+ `--42`) | Pill + círculo a 2 px; todo es un enlace. `--42`: el del pie mide 42 (pill y círculo) |
| Círculo de icono | `.cercle` + `--md`, `--sm`, `--groc`, `--invers` | XL 44, MD 30, SM 20; contorno de 1 px del color del texto |
| Icono | `.icona` + `<use href="assets/svg/icones.svg#…">` | Solo `#fletxa` (trazo del SVG del paquete) |
| Rejilla | `.contenidor`, `.quadern` (`__lateral`, `__panell`), `.seccio` (`--superficie`, `--fosca`) | 300 + 48 + 996 a 1440. Una columna por debajo de 1024 |
| Navegación | `.capcalera` (+ `--monografics`), `__interior`, `__marca`, `__logo`, `__seccio`, `__accions`, `__menu` | Sticky 92/72; hueco del logo 174 × 30 / 139 × 24; «Menú» por debajo de 1024 |
| Menú móvil | `dialog.menu-mobil` (`__capcalera`, `__llista`, `__enllac`, `__peu`, `__etiqueta`) | Divisor de tinta al 20 % bajo la cabecera; sin divisores entre enlaces (así es la captura, aunque la agencia los cita); enlaces 32/38 −1px |
| Franja destacada | `.franja` (+ `--fosca`), `__interior`, `__text`, `__etiqueta`, `__guio`, `__titol`, `__accio`, `__boto` | Desktop 64 en una línea; móvil 82 con la etiqueta encima y solo la flecha. Texto en tinta (no `text-on-accent`). Pill oscura con texto amarillo; en la oscura (`bg-feature`), pill amarilla con texto `#222223` |
| Pie | `.peu`, `__interior`, `__superior`, `__contacte`, `__etiqueta`, `__text`, `__enllacos`, `__grup`, `__enllac`, `__marca` | Texto blanco puro; enlaces 12/16 +2 % en desktop y 14/20 en móvil; bloque de enlaces de 759 px con `space-between`; «raons.coop» 72/56 |

Sin transiciones ni animaciones: ninguna está diseñada salvo el visor y los acordeones (pendientes de sus maquetas). `prefers-reduced-motion` anula cualquier animación futura.

## Estados e interacción (provisional, DESIGN.md §6)

- **Hover:** Contorn y Clar pasan a amarillo; el círculo de flecha, a amarillo; los enlaces de texto y del pie, subrayado. Fosc y Groc no cambian.
- **Foco:** contorno de 2 px a 2 px en tinta. **Añadido necesario:** sobre fondos oscuros (pie, franja oscura, `.seccio--fosca`) el contorno es claro (`--text-inverse`), porque la tinta no se vería. En la franja el contorno va hacia dentro (−4 px), porque ocupa todo el ancho. Pendiente de confirmar.
- **Menú móvil:** `showModal()` (foco atrapado por el navegador y Esc nativo), `aria-expanded` en «Menú», cierre con «Tancar», Esc o al elegir un enlace, scroll bloqueado (`.te-menu-obert`) y foco devuelto a «Menú». Se cierra solo si la ventana pasa a desktop.
- Anclas bajo la nav sticky: `scroll-padding-top: var(--nav-alcada)`.

## Comprobación (2026-12-15)

Servidor local y Chrome headless por DevTools con viewport real (390 y 320 incluidos), [capturas](../web/maquetas/_capturas/): `demo-1440`, `demo-1024`, `demo-390`, `demo-320`, `menu-390`, `foco-nav-1440`, `foco-franja-1440`.

- Nav, franjas, pie y menú, comparados con las capturas del Figma por superposición y medida: coinciden con ±1–2 px. Pie: 327 frente a 325 en desktop y 477 frente a 479 en móvil.
- Consola: sin errores, salvo el 404 de `favicon.ico`. No hay favicon en el paquete.
- Sin scroll horizontal a 320, 390, 1024 ni 1440. Inter 400 y 500 cargan desde local.
- Contraste: los textos pasan AA. La excepción es el ocre `--text-accent-muted`: 3,0:1 sobre `bg-page` y 3,3:1 sobre `bg-surface`. Ya era un pendiente del contrato y afecta a la etiqueta del menú móvil.
- No hecho: detector de `tools/design-qa.mjs`, porque su motor no está instalado y no he instalado nada. Tampoco el lector de pantalla ni Safari/Firefox. La revisión de fidelidad independiente se hará sobre el piloto de la Home.
- No he cargado un generador de diseño (Taste/Impeccable): la composición y la dirección están cerradas en el Figma (D09), así que solo se traslada.

## Huecos y pendientes

1. **Logo de Raons:** no hay SVG. Queda un hueco marcado de 174 × 30 / 139 × 24 (Paquete §6).
2. **Iconos:** plus, minus, close, descarga, LinkedIn y enlace no están; no se dibujan. Solo existe la flecha, y las otras direcciones saldrán del frame «v2 · Components».
3. **Tablet (768–1199):** provisional. Móvil hasta 1023, y desktop desde 1024 con una columna de 240 hasta 1199.
4. **Hover y foco:** provisional, más el foco claro sobre oscuro.
5. **Tracking medido distinto de tokens.css** (tabla de arriba): confirmar.
6. **Ocre en etiquetas de 12 px** (3,0:1): sin decidir; se copia el Figma.
7. **Interlineado móvil** de Títol y Subtítol: derivado, sin dato de la agencia.
8. A 320 px, el botón del pie parte su texto en dos líneas. No hay diseño a ese ancho.
9. Enlaces de LinkedIn, WhatsApp y Newsletter: sin URL en el paquete (`#`). La CTA del menú móvil apunta a `mailto:` como el pie: pendiente de confirmar.
10. «Què fem» desktop se ve en ocre al 50 % (`#d2c47b` medido). Se resuelve en la maqueta de la Home, no como token nuevo.
