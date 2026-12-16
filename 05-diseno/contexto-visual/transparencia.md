> **DERIVADO / regenerable / no editar como fuente primaria** · 2026-12-15 · `contract_version: 3` (DESIGN.md validado) · Skill `preparar-contexto-visual`, preparada por el Desarrollador para T5 del plan sin parar del 2026-12-15 (cerrado; detalle en los commits T0–T8) (maqueta de Transparència).

# Brief visual derivado: Transparència (`/transparencia/`)

**Fuentes y estado de sus decisiones:**
- [DESIGN.md](../DESIGN.md): v3, validado (2026-12-15). §2 (`[pendiente]` fondos de Transparència: se usan los tokens), §4 (columna del cuaderno; en móvil el índice pasa a botón flotante; memòries en 2 columnas; radio 12 en sus tarjetas), §5 (apartados plegables, índice; acordeones móviles cerrados y sin autocierre), §6 (`aria-expanded`, `scroll-margin-top`), §7 (los acordeones se abren, sin más motion).
- [decisiones.md](../../00-proyecto/decisiones.md), vigentes: Paquete §5.3 (Apartat y Subapartat, orden, fondo por apartado, 11 formas de fila ampliables; subapartados cerrados con «+»), Paquete §9 (móvil plegado según la página «Mobile»; acordeones cerrados y sin autocierre; 6.º eje tal cual), A06, A07, A08, A18, D05, D09, D11, R01, R02, C3, F02, F11, F12, F13, H03.
- [wireframes.md](../../03-arquitectura/wireframes.md): «Transparència» y «Piezas comunes».
- [planificacion-urls.csv](../../02-estrategia/planificacion-urls.csv): fila `/transparencia/`.
- [arquitectura-datos.md](../../03-arquitectura/arquitectura-datos.md): Apartat, Subapartat, formas de fila, Document, Grup de documents, Page Transparència; «Editabilidad del contenido» E10–E15.
- Paquete: [pantallas.md](../../00-proyecto/raons-figma-ia/pantallas.md) (`658:4492`, `658:2989`, `658:3592`, `686:9993`, `715:946`, `682:8229`), [PROMPT](../../00-proyecto/raons-figma-ia/PROMPT-agente-desarrollo.md) §5.3, §6, §9 y §10, [documentación de la agencia](../../00-proyecto/raons-figma-ia/documentacion-agencia/raons-web-documentacion-desarrollo.txt) («Qué cambia en mobile», «Apartados plegables», «Índice de Transparència», «Transparència», «Imágenes», «Accesibilidad»), [textos-completos](../../00-proyecto/raons-figma-ia/textos-completos/), [imagenes/transparencia-ilustraciones](../../00-proyecto/raons-figma-ia/imagenes/transparencia-ilustraciones/), `imagenes/equipo/foto-grupal-equipo.jpg` y [capturas](../../00-proyecto/raons-figma-ia/capturas/). La captura móvil `__DESCARTADA` no vale (Paquete §9).

Este brief no introduce decisiones. Si una fuente cambia, se regenera.

- **Producto y audiencia:** quien evalúa a la cooperativa y administraciones (CSV). Objetivo: «que la transparencia sea fácil de consultar y genere confianza».
- **Medio y superficie:** web pública, `/transparencia/` (Page). Viewports 1440 y 390; comprobación a 320 y 1024. Tres estados de la misma página en desktop (todo plegado, apartados abiertos con subapartados cerrados, todo abierto) y dos en móvil (plegado, todo desplegado) más el índice flotante abierto.
- **Modo funcional: OPERATE** (wireframe: encontrar un dato o documento concreto), con lectura larga dentro de cada apartado. La [dirección de arte](../direccion-arte.md) la clasifica READ; no cambia la solución (diseño cerrado, D09).
- **Éxito:** llegar a un apartado por el índice o por ancla (`#memories`, `#equip`…), abrirlo, encontrar la fila o el documento y descargarlo; abrir una memòria.
- **Design Read:** «Reading this as: expediente de transparencia de una cooperativa, índice de cuaderno a la izquierda y apartados plegables en filas tabulares sobre papel y superficie, leaning toward CSS nativo + BEM sobre los tokens del Figma, `<button aria-expanded>` y un módulo JS genérico sin librerías».
- **Tesis y vibe:** DESIGN §1. Cuaderno de trabajo ordenado como el índice de un expediente (dirección de arte, «Apartados plegables»).
- **Primer viewport:**
  - Desktop: nav (Transparència como página actual), índice sticky a la izquierda con el activo en pill amarilla, título en Portada, entradilla, «Origen i història» en dos columnas y la línea de tiempo.
  - Móvil: nav, título, entradilla, «Origen i història» y el botón flotante amarillo abajo a la izquierda.
- **Secuencia:** hero (título, entradilla, origen en dos columnas, línea de tiempo) → 8 apartados en el orden nativo de WordPress (A55; Fonaments, Metodologia, Memòries, Premis, Equip, Organització, Finances, Documentació) → pie.
- **Recurso firma:** la fila tabular de tres columnas (nombre · etiqueta ocre · descripción) definida una vez y reutilizada por todas las formas; las tarjetas amarillas de memòries en el bloque oscuro.
- **Densidad y variación:** media-alta dentro de los apartados (filas y listas), espaciosa fuera. Variación solo la del Figma (D09): fondo por apartado en desktop (crema, beix, fosc); en móvil, lista con divisores sobre superficie (Paquete §9).
- **DESIGN_VARIANCE: 1.** D09: Figma cerrado.
- **MOTION_INTENSITY: 1.** Los acordeones se abren sin animación (DESIGN §7, dirección de arte «Apertura de acordeones»); hover y foco del framework (H03, F02).
- **VISUAL_DENSITY: 6.** Tablas de personas, órganos, documentos y premios, con divisores finos.
- **Motion e interacción:**
  - Apartados y subapartados: `<button aria-expanded>` + panel; cerrados por defecto, varios abiertos a la vez, sin autocierre (Paquete §5.3 y §9). Memòries no se pliega. Sin JS todo se ve.
  - Ancla: abre su apartado (y el subapartado si el ancla es suya).
  - Índice: desktop, lista sticky con el activo en pill amarilla y `aria-current`; móvil, círculo amarillo de 40 fijo abajo a la izquierda que despliega chips de 32 (oscuros, el activo amarillo); al elegir, va al apartado, lo abre y se cierra. El activo sigue al scroll (IntersectionObserver, Agencia).
- **Contenido, estados y pendientes:**
  - Textos de `textos-completos/` tal cual, también el relleno marcado por el paquete (6.º eje repetido, «Contingut temporal», personas repetidas, «Algo mes», subvenciones).
  - Índice: texto corto de cada apartado (A06): Fonaments, Metodologia, Memòries, Premis i reconeixements, Qui en forma part, Com ens governem, Comptes i recursos, Documents (la lista del móvil y de la agencia; el «Fonaments» repetido de `658:4492` es un error del Figma, wireframe).
  - Subapartados «sin cabecera» (A07): filas de Fonaments, Metodologia, Premis, Finances (primer bloque) y Documentació.
  - Destinos sin dato en el paquete (PDF de memòries y documentos, «Curriculum Visual PDF», memòries de otros años): `[pendiente]`.
- **Activos:** `transparencia-ilustraciones/01–03` (Missió, Visió, Valors) y, para los seis eixos, `material-raons/eixos-metodologics/eix-01` a `eix-06` (521 px; dibujos de 124 → 72; el sexto repite el título del quinto, A66), `equipo/foto-grupal-equipo.jpg` (996 × 521 → 350 × 200, recorte por el centro, F12). Iconos del sprite (`mes`, `menys`, `fletxa`, `descarrega`). El icono de menú del botón flotante no está en el paquete (Prompt §6: no dibujarlo).
- **Restricciones:** 20 colores, tema claro, Inter 400/500, sin sombras ni degradados (D09); estilos solo de `framework.css` (D11, R01); `clamp()` solo en los 4 fluidos (R02); sin cortes forzados (F13); hover único (H03); foco F02.
- **Defaults rechazados:** animación de apertura, autocierre de acordeones, migas, buscador, filtros, tablas con cebra; ningún apartado o campo fuera del paquete.
- **Libertad de ejecución:** solo técnica (BEM, tokens, semántica de tabla y listas, JS genérico). Medidas fuera de escala al token más cercano y a [framework-ui.md](../../06-framework/framework-ui.md) §10 (F65 en adelante).
- **Autoridad de estilos:** [`06-framework/framework.css`](../../06-framework/framework.css) (D11). Objetivo local, `07-maquetacion/` (C4).
- **Generador y QA:**
  - Taste (`vendor/design-skills/taste-skill/skills/taste-skill/SKILL.md`, leído entero) como generador, por debajo de D09 (C3).
  - QA con `auditar-ui` (Impeccable `audit.md`, `craft-floor.md`, `operate.md` y detector) en `07-maquetacion/qa/transparencia/`.
  - Fidelidad independiente: T7 del plan, en sesión nueva.
- **Primera pieza a construir:** el acordeón de apartado con una fila de tres columnas (`.apartat` + `.fila` + módulo JS) en la demo; después las formas y la página entera.
