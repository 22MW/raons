> **Vigente · 2026-12-15 · No sustituye a nada.**

# Framework visual · Raons

Primera versión del framework (skill `crear-framework-ui`, ruta trasladada D04). Pasa el Figma al código sin cambiarlo (D09). Contrato: [DESIGN.md](../05-diseno/DESIGN.md) (borrador). Si algo choca con el Figma, manda el Figma: aquí, las [capturas](../00-proyecto/raons-figma-ia/capturas/) medidas píxel a píxel.

## Archivos

| Archivo | Qué es | Pasa al tema |
| --- | --- | --- |
| [framework.css](../web/maquetas/assets/css/framework.css) | Fuentes, tokens, base, tipografía, layout, componentes, foco y hover | Sí, tal cual (`themes/raons/assets/css/`) |
| [framework.js](../web/maquetas/assets/js/framework.js) | Menú móvil (`<dialog>`), servicios de «Què fem» (pestañas / acordeón) y visor de proyecto | Sí |
| [icones.svg](../web/maquetas/assets/svg/icones.svg) | Sprite de iconos (solo la flecha) | Sí |
| `assets/fonts/inter-400.woff2`, `inter-500.woff2` | Inter 4.1, licencia [OFL](../web/maquetas/assets/fonts/Inter-LICENSE.txt) | Sí |
| [framework-demo.html](../web/maquetas/framework-demo.html) | Demo con tokens, tipografía y componentes | No |
| [demo.css](../web/maquetas/assets/css/demo.css), [demo.js](../web/maquetas/assets/js/demo.js) | Solo para la demo (`.demo-*`, `?menu=obert`) | No |
| [home.html](../web/maquetas/home.html) | Maqueta piloto de la Home con el visor ([home.md](../07-maquetacion/home.md)) | Se traslada a PHP |
| `web/maquetas/_capturas/` | Capturas de la demo y de la Home | No |

Las rutas son relativas (`../fonts/`, `assets/svg/icones.svg#fletxa`), así que la misma estructura vale en las maquetas y en el tema ([stack.md](../03-arquitectura/stack.md), estructura `web/`).

**Fuente Inter:** release oficial v4.1 de [rsms/inter](https://github.com/rsms/inter/releases/tag/v4.1), archivos `web/Inter-Regular.woff2` y `web/Inter-Medium.woff2` (estáticos, sin recortar). SHA-256: 400 `e06f6b1b…ae085`, 500 `0ff3e946…f2a48`. Se usa la versión «texto» (no Display ni variable): es la que coincide con las capturas.

## Tokens

- **Color:** los 20 de [tokens.css](../00-proyecto/raons-figma-ia/tokens/tokens.css), con el mismo nombre y valor. Se añaden dos derivados: `--border-ink-20` y `--border-ink-12` (tinta al 20 % y al 12 %, divisores móviles de la agencia).
- **Espaciado:** 4 · 8 · 16 · 24 · 32 · 48; en móvil, 12 · 20 · 28; y 64 para el pie.
- **Radios:** 8 · 12 · 16 · 32 · 999.
- **Layout:** `--contingut-max` 1344; `--marge` 20/48; `--marge-nav` 20/52; `--col-quadern` 300 (240 entre 1024 y 1199); `--gap-quadern` 48; `--nav-alcada` 72/92; ritmo de sección `--seccio-pt` 56→80 (DESIGN §4; confirmado midiendo la tinta de los títulos en las capturas de la Home, T7) y `--seccio-pb` 64→96. Entre título de sección y entradilla, 18→24.
- **Breakpoints:** solo dos, y solo para cambios de comportamiento: 1024 (móvil → desktop, provisional del Prompt §4) y 1200 (columna de 240 → 300).

### Tipografía (fluida entre 390 y 1440)

| Estilo | Clase | Desktop | Móvil | Tracking usado |
| --- | --- | --- | --- | --- |
| 1 Portada | `.t-portada` | 72/76 | 40/43 | −2px → −0,8px |
| 2 Títol | `.t-titol` | 48/54 | 28/32* | −1,5 % |
| 3 Subtítol | `.t-subtitol` | 32/38 | 22/26* | −0,5px → −1 % |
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
| Subtítol | −1px | −1 % | **−0,5px** a 32 px (T7: menú móvil y cita del visor, ±3 px; con −1px faltaban 5–20 px) |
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
| Menú móvil | `dialog.menu-mobil` (`__capcalera`, `__llista`, `__enllac`, `__peu`, `__etiqueta`) | Divisor de tinta al 20 % bajo la cabecera; sin divisores entre enlaces (así es la captura, aunque la agencia los cita); enlaces 32/38 −0,5px |
| Franja destacada | `.franja` (+ `--fosca`), `__interior`, `__text`, `__etiqueta`, `__guio`, `__titol`, `__accio`, `__boto` | Desktop 64 en una línea; móvil 82 con la etiqueta encima y solo la flecha. Texto en tinta (no `text-on-accent`). Pill oscura con texto amarillo; en la oscura (`bg-feature`), pill amarilla con texto `#222223` |
| Pie | `.peu`, `__interior`, `__superior`, `__contacte`, `__etiqueta`, `__text`, `__enllacos`, `__grup`, `__enllac`, `__marca` | Texto blanco puro; enlaces 12/16 +2 % en desktop y 14/20 en móvil; bloque de enlaces de 759 px con `space-between`; «raons.coop» 72/56 |
| Hueco de recurso | `.hueco` + `--cercle`, `--xl`, `--md`, `--sm` | **Provisional.** Borde discontinuo con una palabra (logo, `desc.`, `més`, `menys`, `cerrar`, `in`) donde falta un SVG. Se retira al llegar los iconos |
| Flecha en espejo | `.icona--esquerra` | **Provisional.** La flecha de «anterior» del visor, reflejada por CSS hasta tener la del frame de iconos |
| Variantes de botón | `.boto--blanc`, `.boto-fletxa--40` | «Transparència» de Trajectòria: pill blanca de 40 + círculo de 44 |
| Título de sección | `.titol-seccio` (+ `--ocre`, `--atenuat`), `.capcalera-seccio`, `.intro-seccio`, `.seccio--pb-gran` | Estilo 1 Portada. `--atenuat` = **F04** (ver abajo). Intro 804 de ancho. `--pb-gran`: 120 abajo en desktop (Un equip plural) |
| Franja solo desktop | `.franja--nomes-desktop` | **[pendiente E02]** La Home móvil enseña una sola franja |
| Hero | `.hero`, `__interior`, `__context`, `__titol`, `__intro`, `__cta`, `__il-lustracio` | 764 + 532 en desktop; la CTA sobresale 25 px del hero, como en la captura |
| Servicios | `.serveis` (+ `--js`), `__pestanyes`, `__il-lustracions`, `__il-lustracio` (+ `--activa`); `.pestanya`; `.servei` (+ `--actiu`, `--obert`), `__capcalera`, `__boto`, `__nom`, `__cos`, `__titol`, `__descripcio`, `__il-lustracio` | Desktop: pestañas de 300 (activa en pill amarilla 19/28) e ilustración en un marco de 300 debajo. Móvil: acordeón, nombre 19/24 en pill de 44, descripción 17/26 (medida) |
| Què oferim | `.oferim`, `__etiqueta`, `__llista`, `__element` (+ `--salt`) | Numeración `01.` por CSS. Desktop: 2 columnas (CSS `columns`) de filas de 61; móvil: filas de 47. `--salt` fuerza el salto de columna |
| Tarjeta de proyecto | `.projectes`, `__etiqueta`, `__llista`; `.projecte-targeta`, `__imatge`, `__fletxa`, `__client`, `__titol` | Imagen de 190 con `cover`, círculo MD amarillo a 9 px; 3 × 311 en desktop, apiladas en móvil |
| Cifras | `.xifres`, `.xifra`, `__valor`, `__text`, `__enllac` | 4 × 300 en desktop, 2 × 2 en móvil; cifra 72/76 → 48/52 amarilla |
| Personas | `.persones`, `.persona`, `__foto`, `__peu`, `__nom`, `__xarxes` | 5 × 230 (foto 230 × 269) en desktop, 2 en móvil; nombre en `text-secondary` |
| Logos de redes | `.xarxes`, `.xarxa`, `__logo` | 6 columnas de 104 de alto en desktop, 3 de 56 en móvil; `mix-blend-mode: multiply` para fundir el blanco del logo con el fondo, como en la captura |
| Visor de proyecto | `dialog.visor`, `__nansa`, `__barra`, `__comptador`, `__dades-capcalera`, `__tancar`, `__cos`, `__projecte`, `__cap`, `__servei`, `__titol`, `__subtitol`, `__imatge`, `__dades`, `__dada`, `__text`, `__cita`, `__peu`, `__navegacio`; `.te-visor-obert` | Desktop: ventana de 1208 × 804, radio 32, 2 columnas (548 + 540; el texto a 524 px, medido en 658:2942) que se estrechan por debajo de 1440. Móvil: hoja a 12 px del borde, radio 16, barras fijas arriba y abajo, subida de 300 ms (nada con movimiento reducido). Indicador de scroll de 8 px (`--border-default`) en la columna de texto desktop: solo aparece si el texto no cabe |
| Marcador de pendiente | `.pendent` | Texto `[pendiente: …]` en gris e itálica en las maquetas; no pasa al tema |
| Encuadre de imagen | `.enquadre` (+ `--apropat`) | **Provisional** (el campo de punto focal está pendiente de Misha). El contenedor recorta y la imagen cubre y se amplía desde un punto (`--enquadre-x`, `--enquadre-y`, `--enquadre-zoom`). `--apropat`: ×1,12 en 32 % 64 %, medido en el visor móvil del POUM |

Sin transiciones ni animaciones salvo la subida de la hoja del visor en móvil (300 ms, ease-out; Prompt §9). Los acordeones no se animan: no hay diseño. `prefers-reduced-motion` anula cualquier animación.

**F04 · «Què fem» en ocre al 50 % (provisional, pendiente de Misha).** El título se ve `#d2c47b` en desktop: es `--text-accent-muted` con `opacity: 0.5`, solo desde 1024 (en móvil va al 100 %). Clase `.titol-seccio--atenuat`; no hay token nuevo.

## Estados e interacción (provisional, DESIGN.md §6)

- **Hover:** Contorn y Clar pasan a amarillo; el círculo de flecha, a amarillo; los enlaces de texto y del pie, subrayado. Fosc y Groc no cambian.
- **Foco:** contorno de 2 px a 2 px en tinta. **Añadido necesario:** sobre fondos oscuros (pie, franja oscura, `.seccio--fosca`) el contorno es claro (`--text-inverse`), porque la tinta no se vería. En la franja el contorno va hacia dentro (−4 px), porque ocupa todo el ancho. Pendiente de confirmar.
- **Menú móvil:** `showModal()` (foco atrapado por el navegador y Esc nativo), `aria-expanded` en «Menú», cierre con «Tancar», Esc o al elegir un enlace, scroll bloqueado (`.te-menu-obert`) y foco devuelto a «Menú». Se cierra solo si la ventana pasa a desktop.
- **Servicios:** sin JS se ve todo. Con JS, en desktop son pestañas (`tablist` vertical, flechas arriba/abajo, Inicio/Fin, activación al mover; el panel es `tabpanel` con foco) y en móvil un acordeón cerrado por defecto y sin autocierre (Prompt §9), con `aria-expanded`.
- **Visor:** cada tarjeta es un enlace real a `/projectes/[slug]/`. Con JS abre el `<dialog>` (`showModal()`, foco en «Tancar»), pone esa URL con `pushState`, y se cierra con «Tancar», Esc o el botón atrás; el foco vuelve a la tarjeta. Anterior / siguiente recorren en círculo los proyectos del servicio desde el que se abrió. «Copiar enllaç» copia la URL sin aviso visible. `?projecte=[slug]` lo abre al cargar.
- Anclas bajo la nav sticky: `scroll-padding-top: var(--nav-alcada)`.

## Comprobación (2026-12-15)

Servidor local y Chrome headless por DevTools con viewport real (390 y 320 incluidos), [capturas](../web/maquetas/_capturas/): `demo-1440`, `demo-1024`, `demo-390`, `demo-320`, `menu-390`, `foco-nav-1440`, `foco-franja-1440`.

- Nav, franjas, pie y menú, comparados con las capturas del Figma por superposición y medida: coinciden con ±1–2 px. Pie: 324 frente a 323/324 en desktop (T7: «raons.coop» a 40 px de los enlaces) y 478 = 478 en móvil.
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
10. **F04** · «Què fem» en ocre al 50 %: resuelto con `.titol-seccio--atenuat` (provisional, pendiente de Misha).
11. **Medidas sin estilo del Figma:** nombre del servicio en móvil (19/24), descripción en móvil (17/26), cita del visor en móvil (24/30 −1 %), título del visor en móvil (32/36 −0,5px). Son medidas de la captura; confirmar si deben ser estilos.
12. **Cortes de línea frente al Figma (T7, sin corregir).** Se midieron 13 líneas de las capturas contra Inter 4.1 (la actual), Inter 3.19 y la variable de Google Fonts (con y sin tamaño óptico). Resultado:
    - La variable de Google Fonts con tamaño óptico automático sale un 5–10 % más estrecha: descartada. Fijada a 14 es igual que la 4.1.
    - La 4.1 y la 3.19 quedan a ±1 %, con signo contrario según el tamaño: a 16–19 px la 4.1 sale 1–3 px más ancha y la 3.19 0–1 px; a 24–72 px la 4.1 sale 3–9 px más estrecha y la 3.19 6–10 px. Ninguna versión ni ningún tracking global lo arregla en todos los tamaños.
    - Conclusión: la versión de Inter no es la causa; es diferencia de render (±1 %). Solo cambian los cortes de líneas que acaban a 1–3 px del borde. Se mantiene la 4.1. Lo único demostrado y corregido es el tracking del Subtítol a 32 px (−0,5px).
    - Detalle de medidas en [home.md](../07-maquetacion/home.md).
