> **Vigente · 2026-12-15 · No sustituye a nada (primera versión).** Listado de Monogràfics y plantilla de Monogràfic (con y sin contenido destacado) maquetados sobre el framework en el plan sin parar, T3 · Monogràfics (skills `preparar-contexto-visual`, `crear-maqueta-template` con Taste y `auditar-ui`). Corregido en T8 · Correcciones de fidelidad (2026-12-16): ver §8 y el [informe](qa/monografics/informe.md), «T8».

# Maqueta · Monogràfics

- **Archivos:** [monografics.html](monografics.html) (listado), [monografic.html](monografic.html) (sin destacado) y [monografic-destacat.html](monografic-destacat.html) (con destacado). Solo clases de [framework.css](../06-framework/framework.css) y el JS de [framework.js](../06-framework/assets/js/framework.js) (C4, R01, D11): 0 `style=`, 0 `<style>`, sin CSS ni JS propio.
- **Cómo se abren:** por http desde la raíz del proyecto, en `/07-maquetacion/[archivo].html`. Rutas absolutas, como la Home.
- **QA:** [informe](qa/monografics/informe.md) con capturas y JSON del detector. La revisión de fidelidad independiente es T7 del plan (sesión nueva): no está hecha.

## 1. Objetivo y fuentes

**Objetivo:** listado, «mostrar el pensamiento de Raons por temas»; monogràfic, «reunir artículos y recursos de un tema» (filas `/monografics/` y `/monografics/[nom]/` de [planificacion-urls.csv](../02-estrategia/planificacion-urls.csv)).

**Fuentes:**
- **Figma:** listado `658:5245` (desktop) y `715:1597` (móvil); sin destacado `658:5387` (solo desktop); con destacado `658:5579` y `715:1680` ([pantallas.md](../00-proyecto/raons-figma-ia/pantallas.md)).
- **Wireframe:** [wireframes.md](../03-arquitectura/wireframes.md), «Monogràfics», «Monogràfic» y «Piezas comunes».
- **Brief visual:** [contexto-visual/monografics.md](../05-diseno/contexto-visual/monografics.md), con Taste.
- **Contrato:** [DESIGN.md](../05-diseno/DESIGN.md) v3, validado (§4 contenidos 2 × 474, §5 navegación de Monogràfics).
- **Decisiones:** Paquete §9 Monogràfics, A11, A13, A17, D09, D11, R01, R02, C3, F11, F12, F13, H03.
- **Texto:** [textos-completos](../00-proyecto/raons-figma-ia/textos-completos/) de las cinco pantallas, tal cual (comprobado por script: no falta ninguna línea).

## 2. Modo e intención de superficie

**Listado · EXPERIENCE.** Las fotos y los títulos llevan; la interfaz es una fila por monogràfic con una flecha. Primer pantallazo: nav amarilla «/ monogràfics», banda amarilla con la presentación en Títol (en desktop, la etiqueta «Una col·lecció editorial de Raons» a la izquierda) y la primera fila.

**Monogràfic · READ.** Cuaderno: etiqueta a la izquierda, bloque a la derecha, uno detrás de otro. Primer pantallazo: título en Portada, subtítulo y la imagen cortada por el amarillo de la edición.
- **Recurso firma:** ese corte a media imagen (352 de 560 en desktop, la mitad en móvil), con el amarillo a todo el ancho.
- **Interacción:** solo enlaces (pieza de Continguts, recurso, «Llegir l’article», anterior · siguiente). Hover y foco del framework.

Tesis y tokens en DESIGN §1–5; aquí no se repiten.

## 3. Componentes del framework usados

| Pieza | Clases |
| --- | --- |
| Navegación | `.capcalera.zona-groga` con `__identitat` (logo + `a.capcalera__seccio` «/ monogràfics», enlace al listado, A30) y botones Transparència y Home |
| Cabecera del listado | `section.obertura.zona-groga` > `.quadern` con `__lateral--desktop` (etiqueta) y panel en `.t-titol` |
| Lista del listado | `.seccio--compacta` > `ul.reixa--apilada` de `a.targeta.targeta--llista` (`__imatge`, `__cos`, `__titol`, `__text`, `__accio`) |
| Cabecera del monogràfic | `section.obertura.obertura--imatge.zona-groga` (`__entradeta`, `__imatge`) |
| Sobre aquest monogràfic | `.seccio--blocs-inici` > `.quadern--etiquetat`, texto en `.t-subtitol` |
| Contingut destacat | `.seccio--fosca.seccio--blocs-gran` > `.quadern__panell.destacat` (`__imatge`, `__text`, `__etiqueta`, `__titol`, `__entradeta`, `__accio`); botón `.boto--groc` + `.cercle--accent` |
| Continguts y Recursos | `.seccio--blocs` con dos `.quadern--etiquetat`: `ul.reixa--files` de `a.targeta.targeta--fila`; `ul` de `a.recurs` con `.pastilla` y `.cercle--md` |
| Altres monogràfics | `nav.anterior-seguent.zona-groga` > `__llista`, `.boto-fletxa` con `.cercle` y `.boto--fosc-accent` |
| Pie y menú móvil | `.peu` y `dialog.menu-mobil.zona-groga` (el menú, en amarillo, A31, con Transparència y Home) |
| Texto y color | `.t-portada`, `.t-titol`, `.t-subtitol(@d)`, `.t-entradeta(@d)`, `.t-cos-gran`, `.t-cos`, `.t-etiqueta(--majuscules)`; `.tinta-ocre(@d)`, `.tinta-sobre-accent(@d)`, `.tinta-accent`, `.tinta-secundaria` |

**Monogràfic sin destacado:** la misma plantilla sin la sección oscura. Entre «Sobre» y Continguts quedan 48 + 72 = 120 en desktop, como `658:5387`. **Móvil derivado** (no hay captura): el de `715:1680` quitando el bloque oscuro; entre «Sobre» y Continguts, 32 + 40 = 72.

## 4. Contenido y editabilidad

**Texto del paquete tal cual,** con sus erratas de relleno: «Lora què significa…», «l'habitate» y la «I» de «Contingut destacat I» (no se corrigen sin preguntar).

**Editabilidad** ([arquitectura-datos.md](../03-arquitectura/arquitectura-datos.md), E17 Monogràfics y E18 Listado; `data-camp` en el HTML):

| Bloque | Origen |
| --- | --- |
| Color de edición (nav, cabecera, franja) | `monografic.color_edicio`; solo amarillo en el paquete |
| Título, subtítulo, imagen | `post_title`, `subtitol`, imagen destacada |
| Sobre aquest monogràfic | `presentacio`; la etiqueta es fija |
| Contingut destacat | `destacat_article` (título, extracto, imagen y enlace del artículo) y `destacat_etiqueta`. Sin artículo, el bloque no se pinta |
| Continguts | repeater `continguts` (`article`, `tipus`); autoría del artículo |
| Recursos per continuar | repeater `recursos` (máx. 8): `titol`, `descripcio`, `fitxer` o `url`, `format`. Archivo → pastilla + descarga; URL → ↗ |
| Listado | opciones `monografics_etiqueta` y `monografics_presentacio`; cada fila, imagen, título y subtítulo del monogràfic |
| Menú | menú nativo «Monogràfics»: Transparència y Home (Paquete §9, desktop y menú móvil) |

Cantidades probadas: las del Figma (6 monogràfics, 6 contenidos, 4 recursos). Títulos de 3 líneas a 320 y 1024 sin desborde. Vacíos: sin destacado (plantilla propia); el resto, §7.

## 5. Decisiones aplicadas

| Decisión | Cómo se ve |
| --- | --- |
| Paquete §9 · Monogràfics | Botones Transparència y Home en desktop y en el menú móvil |
| DESIGN §5 | Nav amarilla con «/ monogràfics» |
| DESIGN §4 | Continguts en 2 × 474 con gap 48 en desktop |
| A13 · Orden manual | Listado y anterior · siguiente siguen el orden del Figma; el real lo da WordPress |
| A17 · Anterior · siguiente en círculo | Dos vecinos; con un solo monogràfic la banda no se pinta |
| F11, F12 | Fotos en cover, sin punto focal |
| F13 | Sin saltos forzados |
| H03 · Hover | Títulos subrayados; círculos invertidos (`--accent` sobre oscuro: relleno amarillo) |
| D09, D11, R01, R02 | Solo tokens y clases del framework; sin clamp nuevos |

## 6. Desviaciones

- **Medidas sin estilo propio:** al estilo o token más cercano, F41–F53 en [framework-ui.md](../06-framework/framework-ui.md) §10 (tamaños móviles de 17, 20, 24 y 26; espacios de 12, 25, 43 y 52; pastilla; flecha).
- **Listado sin título visible:** el Figma no pinta ninguno; hay un `h1` «Monogràfics» solo para lectores de pantalla.
- **Etiqueta del listado en móvil:** el Figma no la pinta; se oculta por debajo de 1024 (`__lateral--desktop`).
- **T8 · Correcciones de fidelidad:** títulos de las tarjetas del listado en móvil en Títol 28 frente a ~26 (F79); foto del destacado en móvil entera, recortada por el centro, donde el Figma la amplía (F80, aceptada por F12 · sin punto focal).
- **Diferencias de alto frente al Figma:** monogràfic desktop 3747 frente a 3743; sin destacado 2987 frente a 2983; listado desktop 2646 frente a 2638 (el pie). En móvil, más alto por F43, F46 y F49 (listado 3484 frente a 3400; con destacado 3759 frente a 3846, por los títulos de Continguts más bajos).

## 7. Pendientes y supuestos

- **Decisiones nuevas para Misha** (no resueltas, también en el informe del Desarrollador):
  - **«/ monogràfics» como enlace al listado:** resuelto (A30): enlaza a `monografics.html`, subrayado en hover.
  - **Menú móvil en Monogràfics:** resuelto (A31): `dialog.menu-mobil.zona-groga`, en amarillo como la cabecera; la etiqueta del pie del menú va en `.tinta-sobre-accent`.
  - **Colores de edición distintos del amarillo:** solo hay `.zona-groga` ([pendiente] Prompt §10).
- **Contenido `[pendiente]`:** URLs de los artículos de Continguts y del destacado, archivos de los recursos y URL de «Directori de projectes» (no están en el paquete; `href="#"`).
- **Revisión de fidelidad (T7) y correcciones (T8):** informes [listado](qa/monografics/fidelidad-listado.md), [monogràfic](qa/monografics/fidelidad-monografic.md) y [con destacado](qa/monografics/fidelidad-monografic-destacat.md); corregido o registrado en T8 lo encargado (nav a 48, F79, F80). Quedan para Misha, sin tocar: pie común en móvil (A43), color de las pastillas de anterior · siguiente (A44), título de página a 36 en móvil (A45) y la ele geminada (A46).
- **Páginas del recurso (`pagines`):** el Figma no las pinta; no se pintan.
- **Anterior · siguiente:** el Figma da «La ciutat que cuida» y «Deliberar» para «Habitar en comú», que no cuadra con el orden del listado. Se copia el Figma.
- **Vacíos:** sin contenidos o sin recursos, su bloque no se pinta (regla general de [mapeo-componentes-datos.md](../06-framework/mapeo-componentes-datos.md), que ahora tiene las filas de Monogràfics).
- **Supuesto:** las imágenes llevan `alt=""` porque el título va en el mismo enlace (como las tarjetas de la Home).
- **Enlaces entre maquetas (T6):** En la maqueta, los enlaces internos llevan a las otras maquetas; en WordPress serán las URLs reales de la fila de [planificacion-urls.csv](../02-estrategia/planificacion-urls.csv). Índice: [index.html](index.html) ([index.md](index.md)).

## 8. Evolución del framework

Todo lo nuevo va al framework (OK previo de Misha para piezas nuevas, plan sin parar). Esta plantilla no tiene decisiones locales.

| Detección | Cambio en [framework.css](../06-framework/framework.css) |
| --- | --- |
| Nav sobre amarillo con nombre de sección; logo 125 × 22 en móvil; cubos del logo invisibles sobre amarillo | `.capcalera__identitat`, tokens `--logo-compacte-*`; `.zona-groga .capcalera__marca { --logo-cubs: currentColor }` y el sprite lee `--logo-cubs` (sin valor, sigue amarillo: Home y Artículo iguales) |
| Cabecera de página en color, con imagen cortada | `.obertura` (+ `--imatge`), tokens `--obertura-pt`, `--obertura-tall` |
| Ritmos del monogràfic y del listado | `.seccio--compacta`, `--blocs`, `--blocs-gran`, `--blocs-inici` y sus tokens (`--compacta-*`, `--blocs-*`) |
| Etiqueta del cuaderno encima en móvil; lateral solo desktop | `.quadern--etiquetat`, `.quadern__lateral--desktop` |
| Continguts en filas con divisor; listado apilado | `.reixa--files`, `.reixa--apilada`; `.targeta--fila` (la miniatura encoge si el texto no cabe en 160: `--targeta-fila-text`), `.targeta--llista`, partes `__cos`, `__text`, `__autoria`, `__accio` |
| Bloque destacado | `.destacat` (imagen como mucho al 45 % del panel: `--destacat-imatge-max`, para 1024) |
| Recursos y formato | `.recurs`, `.pastilla` |
| Banda anterior · siguiente | `.anterior-seguent`, `.boto--fosc-accent` |
| T8 (M1): el Figma de Monogràfics dibuja la nav a 48 de cada lado; la común (Home) va a 52 | `.capcalera--seccio`: `--marge-nav: var(--marge)` (20 → 48). Solo en las tres páginas de Monogràfics; Home y demás iguales |
| Círculo y tintas sobre oscuro y amarillo | `.cercle--accent`, `.tinta-sobre-accent(@d)`, `.tinta-ocre@d`, `.t-subtitol@d`; hover en §8 del CSS |

**JS:** sin cambios. **Demo:** sección «Monogràfics» en [demo-guia-estilo.html](../06-framework/demo-guia-estilo.html). **Guía:** [framework-ui.md](../06-framework/framework-ui.md) cabecera, §2–§5, §9 y §10 (F41–F53; T8: F79 y F80). **Datos:** filas de Monogràfics en [mapeo-componentes-datos.md](../06-framework/mapeo-componentes-datos.md). **Sprite:** [icones.svg](../06-framework/assets/svg/icones.svg), símbolo `logo`, lee `--logo-cubs`.

**Home y Artículo:** sin cambios a 1440 y 390 (detalle en el [informe](qa/monografics/informe.md), §6).

## 9. Motion

No aplica. Hover y foco (H03, F02) y el menú móvil del framework. Con `prefers-reduced-motion: reduce`, 0 animaciones y 0 transiciones (verificado). Sin JS, todo el contenido se ve; el menú móvil no abre (los mismos enlaces están en el pie).

## 10. Comprobaciones

**Cuentas del CSS:** todos los px nuevos están en `:root`; propiedades de letra solo en §4; sin clamp nuevos.

**QA:** pruebas, detector y preflight de Taste en el [informe](qa/monografics/informe.md). **Capturas** en [qa/monografics/](qa/monografics/).
