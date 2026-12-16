> **Vigente · 2026-12-15 · No sustituye a nada (primera versión).** Plantilla de Transparència (Page `/transparencia/`) maquetada sobre el framework en el plan sin parar, T5 · Transparència (skills `preparar-contexto-visual`, `crear-maqueta-template` con Taste, `definir-editabilidad` y `auditar-ui`). Corregido en T8 · Correcciones de fidelidad (2026-12-16): ver §8 y el [informe](qa/transparencia/informe.md), «T8».

# Maqueta · Transparència

- **Archivo:** [transparencia.html](transparencia.html). Solo clases de [framework.css](../06-framework/framework.css) y el JS de [framework.js](../06-framework/assets/js/framework.js) (C4, R01, D11): 0 `style=`, 0 `<style>`, sin CSS ni JS propio.
- **Cómo se abre:** por http desde la raíz del proyecto, en `/07-maquetacion/transparencia.html`. Rutas absolutas, como la Home.
- **Un solo HTML para los seis estados del Figma:** con JS todo carga plegado (`658:4492`, `686:9993`); abriendo los apartados se ve `658:2989`, y abriendo también los subapartados, `658:3592` y `715:946`. El índice flotante es `682:8229`. La captura móvil `__DESCARTADA` no se usa.
- **QA:** [informe](qa/transparencia/informe.md) con capturas y JSON del detector. La revisión de fidelidad independiente es T7 del plan (sesión nueva): no está hecha.

## 1. Objetivo y fuentes

**Objetivo:** «que la transparencia sea fácil de consultar y genere confianza» para quien evalúa a la cooperativa (fila `/transparencia/` de [planificacion-urls.csv](../02-estrategia/planificacion-urls.csv)).

**Fuentes:**
- **Figma:** desktop `658:4492` (plegado), `658:2989` (apartados abiertos), `658:3592` (todo abierto); móvil `686:9993` (plegado), `715:946` (todo abierto), `682:8229` (índice).
- **Wireframe:** [wireframes.md](../03-arquitectura/wireframes.md), «Transparència».
- **Brief visual:** [contexto-visual/transparencia.md](../05-diseno/contexto-visual/transparencia.md), con Taste (diales 1 / 1 / 6).
- **Contrato:** [DESIGN.md](../05-diseno/DESIGN.md) v3, validado (§7: acordeones sin animación).
- **Datos:** [arquitectura-datos.md](../03-arquitectura/arquitectura-datos.md), Apartat, Subapartat y sus 11 formas, Persona, Document, Memòria y Page Transparència; Prompt §5.3 y §9.
- **Texto:** [textos-completos](../00-proyecto/raons-figma-ia/textos-completos/) de Transparència, desktop y móvil, tal cual.

## 2. Modo e intención de superficie

**OPERATE** (wireframe): quien llega busca un dato o un documento concreto. Dentro de cada apartado se lee (READ).
- **Primer pantallazo:** índice a la izquierda (desktop) y cabecera con título, entradilla, «Origen i història» y línea de tiempo.
- **Secuencia:** ocho apartados plegados, con título y entradilla a la vista; fondos alternos crema y beix en desktop y Memòries en oscuro, sin plegar.
- **Recurso firma:** los dibujos de Missió, Visió, Valors y los eixos; y las tarjetas amarillas de año.
- **Interacción:** acordeón por apartado y subapartado, varios abiertos a la vez; índice que marca el apartado visible; un enlace `#ancla` abre su apartado (Prompt §9).

Tesis y tokens en DESIGN §1–5; aquí no se repiten.

## 3. Componentes del framework usados

| Pieza | Clases |
| --- | --- |
| Navegación | `.capcalera`; Transparència con `.boto--contorn.boto--actual` y `aria-current="page"` |
| Índice | `nav.quadern__lateral.index[data-index]` con `__boto`, `__llista`, `__enllac` |
| Cabecera | `header.presentacio` + `ol.presentacio__temps.linia-temps` |
| Apartados | `section.apartat[data-acordio]` (+ `--pagina`, `--fosc`, `--fix`), `__boto` + `.cercle--ocre` con `mes`/`menys`, `__intro`, `__cos`, `__imatge` (`figure.media`), `__peu` |
| Subapartados | `.subapartat[data-acordio]` (+ `--sense-capcalera`), `__boto` + `.cercle--md.cercle--ocre`, `__intro`, `__cos` |
| Filas | `ul.llista-files` > `li.fila` (+ `--dues`, `--dibuix`, `--dibuix-ample`, `--any`, `--grup`), `ol.llista-numerada--fila`, `ul.fila__vinyetes` |
| Subvencions | `table.taula` |
| Memòries | `ul.rajoles` > `a.rajola.zona-groga` + `.cercle--fosc`; `.boto-fletxa` con `.boto--clar` y `.cercle--invers` |
| Documentació | `a.recurs.recurs--compacte` + `.pastilla--ocre` y `.cercle--md.cercle--ocre` |
| Pie y menú móvil | `.peu` y `dialog.menu-mobil` |
| Texto y color | `.t-portada`, `.t-titol`, `.t-subtitol`, `.t-entradeta(@d)`, `.t-cos-gran(@d)`, `.t-cos(@d)`, `.t-etiqueta--majuscules`; `.tinta-ocre`, `.tinta-accent`, `.tinta-secundaria(@d)` |

## 4. Contenido y editabilidad

**Dibujos de los eixos (2026-12-16):** los seis son los PNG de 521 px de [material-raons/eixos-metodologics/](../00-proyecto/material-raons/eixos-metodologics/) (`eix-01` a `eix-06`, el mismo orden que antes tenían `04` a `09`), mostrados a 165 y con `.fila__dibuix--fos` (siguen siendo RGB). El título repetido del sexto eje se deja (A66, espera a la agencia).

**Texto del paquete tal cual,** con sus rarezas: «Algo mes» en 2019, el sexto eje repetido, «Contingut temporal…» en los eixos, personas repetidas en Equip y la última fila de Consell Rector igual a «Quan ens reunim».

**Editabilidad** ([arquitectura-datos.md](../03-arquitectura/arquitectura-datos.md), «Editabilidad del contenido»; `data-camp` en el HTML; filas en [mapeo-componentes-datos.md](../06-framework/mapeo-componentes-datos.md)). Las piezas nuevas encajan en las filas acordadas; no hace falta ningún campo nuevo.

| ID | Bloque | Origen |
| --- | --- | --- |
| E10 | Cabecera | Page Transparència: `hero_titol`, `hero_intro`, `origen_titol`, `origen_col_1/2`, repeater `linia_temps` (`any`, `text`) |
| E11 | Apartados e índice | Apartat: título, `etiqueta_index` (A06), `intro`, `fons` (crema, beix, fosc), `imatge_capcalera`, `no_es_plega`; ancla = slug |
| E12 | Subapartados y filas | Subapartat: título, `intro`, `sense_capcalera` (A07), `forma` y su repeater (formas 1–8) |
| E13 | Personas | Persona por `persones_tipus` (forma 9): título, `etiqueta`, `perfil` |
| E14 | Documentos | Document por `grup_document` (forma 11): título, `fitxer` |
| E15 | Memorias | Memòria por `any` (forma 10); botón CV de Opciones · Arxius `curriculum_visual` |

Cantidades: las del Figma (8 apartados, 4 años, 4 memorias, 9 documentos). Contenido largo, vacíos y listas variables: los tolera el diseño (filas en rejilla sin alturas fijas); los vacíos siguen la regla general del mapeo. No se ha probado con más o menos elementos que el ejemplo.

## 5. Decisiones aplicadas

| Decisión | Cómo se ve |
| --- | --- |
| Prompt §5.3 y §9 · Acordeón | Todo plegado al cargar; varios abiertos a la vez; sin autocierre; un enlace `#ancla` (o la URL con `#equip`) abre su apartado y sus antecesores |
| Prompt §5.3 · Orden | Fonaments, Metodologia, Memòries… (orden de `658:3592`; en WordPress, el orden nativo y el arrastre, A55) |
| A06 · Etiqueta del índice | Índice con las 8 etiquetas cortas |
| A07 · Sense capçalera | Filas sueltas en Fonaments, Metodologia, Premis, Finances y Documentació |
| A08 · Hero en su página | Campos de la Page en E10 |
| DESIGN §7 | Acordeón e índice sin animación |
| H03, F02 | Hover y foco del framework (el hover de las piezas nuevas no se ha probado con ratón) |
| T1 · Índice visible sobre Memòries (2026-12-16) | Pastillas no activas en crema (`--bg-page`), sin borde, en desktop y móvil (lista de pestañas común `.llista-pestanyes--clara`, F82); la activa, amarilla; el hover (G1), amarillo, sin subrayado. Sin cambios en el HTML |
| D09, D11, R01, R02 | Solo tokens y clases del framework; sin clamp nuevos |

## 6. Desviaciones

- **Medidas sin estilo propio:** al estilo o token más cercano, F65–F77 en [framework-ui.md](../06-framework/framework-ui.md) §10.
- **Franja blanca de 70 bajo la cabecera** (`658:3592`): no se copia, como F06. Propuesta A39 (§7).
- **Índice del Figma:** `658:4492` repite «Fonaments» y pone Metodologia primero; se usa la lista y el orden de `658:3592`.
- **Entradilla del apartado a 804** (F69): Metodologia y Memòries tienen una línea más que en el Figma. Alto plegado desktop 3525 frente a 3457 (3527 sin la franja).
- **Fondos en móvil:** todos los apartados en superficie con una línea suave entre ellos, como `715:946`; los fondos alternos son solo desktop.
- **Líneas de las filas:** encima en móvil y debajo en desktop, como cada captura.
- **Subvencions:** el Figma pinta 1 fila en desktop y 3 iguales en móvil; se pone 1.
- **Premis:** viñetas solo en desktop, como el Figma (viñetas `[pendiente]` en la arquitectura).
- **Etiquetas «.» de Equip:** relleno del Figma; se dejan vacías.
- **Alto frente al Figma** (sin la franja): todo abierto desktop 15076 frente a 15131; apartados abiertos 9460 frente a 9314; móvil plegado 3522 frente a 3593 y todo abierto 15278 frente a 15524 (F70–F77).

## 7. Pendientes y supuestos

- **Decisiones nuevas para Misha** (no resueltas, también en el informe del Desarrollador):
  - **A39 · Franja blanca bajo la cabecera:** ¿se pinta? Hoy no (como F06).
  - **A40 · Icono del botón del índice flotante:** el Figma lleva tres líneas; el sprite no tiene «menú» y no se dibuja (Prompt §6). Hoy el botón es amarillo y vacío, con nombre accesible «Índex de la pàgina».
  - **Ancho de la entradilla del apartado** (F69): 804 en todos o el ancho de cada captura.
  - **Filas de Subvencions:** 1 (desktop) o 3 (móvil).
  - **Estado «página actual» en la navegación:** `.boto--actual` sale de `658:3592`; ¿vale para el resto de páginas?
- **Contenido `[pendiente]`:** los PDF de Documentació y el CV (`href="#"`); título del sexto eje y textos de los eixos; texto de 2019; memorias 2018–2021 (solo está maquetada la de 2025).
- **Revisión de fidelidad (T7) y correcciones (T8):** [fidelidad.md](qa/transparencia/fidelidad.md); hechos en T8 los dibujos fundidos, el aire de la tabla, la etiqueta de las tarjetas y la captura del primer pantallazo (el índice marca «Fonaments» al cargar a 1440 y 1024). La ele geminada queda para Misha (A46).
- **Supuesto:** imágenes con `alt=""` (dibujos decorativos junto a su título y foto de grupo sin pie en el paquete).
- **Enlaces entre maquetas (T6):** En la maqueta, los enlaces internos llevan a las otras maquetas; en WordPress serán las URLs reales de la fila de [planificacion-urls.csv](../02-estrategia/planificacion-urls.csv). Índice: [index.html](index.html) ([index.md](index.md)).

## 8. Evolución del framework

Todo lo nuevo va al framework (OK previo de Misha para piezas nuevas, plan sin parar). Esta plantilla no tiene decisiones locales.

| Detección | Cambio en [framework.css](../06-framework/framework.css) |
| --- | --- |
| Cabecera de página institucional | `.presentacio` (7.30), tokens `--presentacio-*` |
| Línea de tiempo | `.linia-temps` (7.31), token `--linia-temps-punt` |
| Índice sticky y flotante | `.index` (7.32), tokens `--index-boto`, `--capa-index` |
| Bloques plegables | `.apartat` (7.33) y `.subapartat` (7.34), tokens `--apartat-*`, `--subapartat-*` |
| Filas de datos de las formas 1–9 y 11 | `.fila` (7.35), `.llista-files`, tokens `--files-espai`, `--fila-*`; `.llista-numerada--fila` |
| Forma Taula | `.taula` (7.36) |
| Tarjetas de año | `.rajoles`/`.rajola` (7.37), `--radius-12`, `--rajoles-espai`; `.cercle--fosc` |
| Iconos y formato en ocre | `.cercle--ocre`, `.pastilla--ocre` |
| Documento sin descripción | `.recurs--compacte` |
| Página actual en la navegación | `.boto--actual` |
| Entradilla en tinta solo en móvil | `.tinta-secundaria@d` |
| T8 (T1): los dibujos de los eixos son RGB con fondo blanco y se veían como cuadrados blancos sobre la banda superficie de Metodologia | `.fila__dibuix--fos`: `mix-blend-mode: multiply` en la imagen, como `.logotip`. Los archivos del paquete no se tocan |
| T8 (T2): tabla de Subvencions pegada a la entradilla (Figma: ~35 de tinta a tinta en desktop, ~22 en móvil) | `.subapartat__intro + .taula` a `--files-espai` (16 → 32), la misma distancia que las filas: ~37 y ~19 |
| T8 (T3): «Memòria» de la tarjeta de año más pequeña que el Figma en desktop (67 frente a 78 de ancho) | En el HTML, `t-cos t-cos-gran@d` (19 desde 1024: 79 de ancho). La tarjeta crece 4 en desktop |

**JS:** módulos 6 «Acordió» y 7 «Índex» (atributos `data-*` y `aria-expanded`; sin JS todo abierto y el índice móvil no se pinta). **Demo:** sección «Transparència» en [demo-guia-estilo.html](../06-framework/demo-guia-estilo.html), radio 12 y nuevas variantes en «Botones, círculos e iconos». **Guía:** [framework-ui.md](../06-framework/framework-ui.md) cabecera, §2–§5, §9 y §10 (F65–F77). **Datos:** filas de Transparència en [mapeo-componentes-datos.md](../06-framework/mapeo-componentes-datos.md).

**Home, Artículo, Monogràfic y Memòria:** sin cambios a 1440 y 390 (detalle en el [informe](qa/transparencia/informe.md), §6).

## 9. Motion

No aplica. Acordeón e índice sin animación (DESIGN §7): no hay `transition` ni `animation` nuevos. Hover y foco del framework (H03, F02). Sin JS, todo el contenido se ve abierto y el índice móvil no se pinta; en desktop el índice sigue enlazando a las anclas.

## 10. Comprobaciones

**Cuentas del CSS:** todos los px nuevos están en `:root` (fuera solo los `@media`); propiedades de letra solo en §4; sin clamp nuevos.

**QA:** pruebas, detector y preflight de Taste en el [informe](qa/transparencia/informe.md). **Capturas** en [qa/transparencia/](qa/transparencia/).
