> **DERIVADO / regenerable / no editar como fuente primaria** · 2026-12-15 · `contract_version: 3` (DESIGN.md validado) · Skill `preparar-contexto-visual`, preparada por el Desarrollador para T3 del plan sin parar del 2026-12-15 (cerrado; detalle en los commits T0–T8) (maquetas de Monogràfics).

# Brief visual derivado: Monogràfics (listado y monogràfic con y sin destacado)

**Fuentes y estado de sus decisiones:**
- [DESIGN.md](../DESIGN.md): v3, validado (2026-12-15). §4 (contenidos de monogràfic 2 × 474, gap 48) y §5 (navegación variante monogràfics: fondo amarillo y «/ monogràfics»).
- [decisiones.md](../../00-proyecto/decisiones.md), vigentes: Paquete §9 Monogràfics, A11, A13, A17, D09, D11, R01, R02, C3, F11, F12, F13, H03.
- [wireframes.md](../../03-arquitectura/wireframes.md): «Monogràfics», «Monogràfic» y «Piezas comunes».
- [planificacion-urls.csv](../../02-estrategia/planificacion-urls.csv): filas `/monografics/` y `/monografics/[nom]/`.
- [arquitectura-datos.md](../../03-arquitectura/arquitectura-datos.md): campos de Monogràfic, opciones `monografics_etiqueta` y `monografics_presentacio` (E17, E18), menú «Monogràfics» (Transparència, Home).
- Paquete: [pantallas.md](../../00-proyecto/raons-figma-ia/pantallas.md) (`658:5245`, `715:1597`, `658:5387`, `658:5579`, `715:1680`), [PROMPT](../../00-proyecto/raons-figma-ia/PROMPT-agente-desarrollo.md) §5.2 y §9 (línea «Monogràfics: … desktop y menú mobile»), [documentación de la agencia](../../00-proyecto/raons-figma-ia/documentacion-agencia/raons-web-documentacion-desarrollo.txt) («Navegación», «Monogràfics (listado)», «Monogràfic», «Imágenes»), [textos-completos](../../00-proyecto/raons-figma-ia/textos-completos/) y [capturas](../../00-proyecto/raons-figma-ia/capturas/).

Este brief no introduce decisiones. Si una fuente cambia, se regenera.

- **Producto y audiencia:** ciudadanía, red cooperativa y administraciones (CSV). Listado: «mostrar el pensamiento de Raons por temas». Monogràfic: «reunir artículos y recursos de un tema».
- **Medio y superficies:** web pública. `/monografics/` (archive) y `/monografics/[nom]/` (single, con y sin «Contingut destacat»). Viewports 1440 y 390; comprobación a 320 y 1024. Sin captura móvil del monogràfic sin destacado: se deriva quitando el bloque (pantallas.md, decisión de Misha).
- **Modo funcional:**
  - Listado: **EXPERIENCE** (wireframe). Las fotos y los títulos llevan; la interfaz es una fila por monogràfic con una flecha.
  - Monogràfic: **READ** (wireframe). Cuaderno: etiqueta a la izquierda y bloque a la derecha, uno detrás de otro.
- **Éxito:** entrar en un monogràfic (listado); abrir un contenido o un recurso, o pasar a otro monogràfic (plantilla).
- **Design Read:** «Reading this as: colección editorial de una cooperativa, con el cuaderno de trabajo de la Home teñido del color de edición (amarillo), leaning toward CSS nativo + BEM sobre los tokens del Figma, sin librerías».
- **Tesis y vibe:** DESIGN §1. El amarillo deja de ser solo señal: es el color de edición de la colección (nav, cabecera y franja «Altres monogràfics»).
- **Primer viewport:**
  - Listado desktop: nav amarilla «/ monogràfics», banda amarilla con la etiqueta a la izquierda y la presentación en Títol; asoma la primera fila (foto 300 × 200 + título).
  - Listado móvil: nav amarilla, presentación en Títol sin etiqueta (no está en `715:1597`) y la primera tarjeta.
  - Monogràfic desktop: título en Portada, subtítulo en Subtítol y la imagen 996 × 560; el amarillo corta la imagen a 352 de 560.
  - Monogràfic móvil: título, subtítulo e imagen 350 × 230 cortada por la mitad.
- **Secuencia:**
  - Listado: nav → 01 Capçalera (amarilla) → 04 Llista (6 filas) → pie.
  - Monogràfic: nav → 01 Capçalera → 02 Sobre aquest monogràfic → [04 Contingut destacat, oscuro, opcional] → Continguts (2 columnas) → Recursos per continuar → Altres monogràfics (franja amarilla) → pie.
- **Recurso firma:** el corte amarillo a media imagen de la cabecera del monogràfic.
- **Densidad y variación:** media; una sola rejilla de cuaderno. Variación solo la del Figma (D09).
- **DESIGN_VARIANCE: 1.** D09: Figma cerrado.
- **MOTION_INTENSITY: 1.** Sin animaciones; hover y foco (H03, F02) y el menú móvil del framework.
- **VISUAL_DENSITY: 4.** Listas de piezas con miniatura (Continguts) y filas de recursos, más densas que el Artículo.
- **Motion e interacción:** ninguna nueva. Todo son enlaces: fila del listado, pieza de Continguts, recurso (descarga o enlace ↗) y anterior · siguiente (A17, en círculo; con un solo monogràfic no se pinta).
- **Contenido, estados y pendientes:**
  - Textos de `textos-completos/` tal cual, incluidas las erratas del texto de relleno («Lora què significa…», «habitate») y la «I» de «Contingut destacat I» (Paquete: otra errata, no se corrige sin preguntar).
  - Recursos: el Figma solo pinta el formato («PDF», «ZIP»); las páginas (`pagines`) no salen en la captura y no se pintan.
  - Anterior · siguiente: el Figma da «La ciutat que cuida» y «Deliberar» para «Habitar en comú»; en el listado el orden es otro. Se copia el Figma; el orden real lo da WordPress (A13).
  - Archivos de los recursos, URL de «Directori de projectes» y URLs de los artículos de Continguts: no están en el paquete → `[pendiente]`.
- **Activos:** fotos de `imagenes/fotos-proyectos/` que lista cada ficha. Recorte por el centro (F12). Iconos del sprite (`fletxa`, `fletxa-diagonal`, `descarrega`).
- **Restricciones:** 20 colores, tema claro, Inter 400/500, sin sombras ni degradados (D09); estilos solo de `framework.css` (D11, R01); `clamp()` solo en los 4 fluidos (R02); sin cortes forzados (F13); hover único (H03); foco F02.
- **Defaults rechazados:** filtros, buscador, paginación o contador en el listado; migas; «leer más» en el destacado distinto de «Llegir l’article»; las páginas del recurso; la capa «06 · Arxiu visual · eliminat».
- **Libertad de ejecución:** solo técnica (BEM, tokens, semántica). Medidas fuera de escala al token más cercano y a [framework-ui.md](../../06-framework/framework-ui.md) §10 (F41 en adelante).
- **Autoridad de estilos:** [`06-framework/framework.css`](../../06-framework/framework.css) (D11). Objetivo local, `07-maquetacion/` (C4).
- **Generador y QA:**
  - Taste (`vendor/design-skills/taste-skill/skills/taste-skill/SKILL.md`, leído entero) como generador, por debajo de D09 (C3).
  - QA con `auditar-ui` (Impeccable `audit.md`, `craft-floor.md` y detector) en `07-maquetacion/qa/monografics/`.
  - Fidelidad independiente: T7 del plan, en sesión nueva.
- **Primera pieza a construir:** el monogràfic con destacado (contiene todas las piezas); después, sin destacado (quitando el bloque) y el listado.
