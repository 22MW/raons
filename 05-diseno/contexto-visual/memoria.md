> **DERIVADO / regenerable / no editar como fuente primaria** · 2026-12-15 · `contract_version: 3` (DESIGN.md validado) · Skill `preparar-contexto-visual`, preparada por el Desarrollador para T4 del plan sin parar del 2026-12-15 (cerrado; detalle en los commits T0–T8) (maqueta de la Memòria anual).

# Brief visual derivado: Memòria anual (`/memories/[any]/`, ejemplo 2025)

**Fuentes y estado de sus decisiones:**
- [DESIGN.md](../DESIGN.md): v3, validado (2026-12-15). §2 (`--bg-inverse` en bloques de memòries), §4 (datos 4 × 300 gap 48; proyectos de memòria 3 × 427; móvil 2 columnas), §7 (motion micro: el gráfico no se anima), §8 (gráficos generados desde los campos, A10).
- [decisiones.md](../../00-proyecto/decisiones.md), vigentes: Paquete §9 Memòria y proyectos de la Memòria, A10, A15, A17, A18, A20, F05, F11, F12, F13, F14, H03, D09, D11, R01, R02, C3.
- [wireframes.md](../../03-arquitectura/wireframes.md): «Memòria anual» y «Piezas comunes».
- [planificacion-urls.csv](../../02-estrategia/planificacion-urls.csv): fila `/memories/[any]/`.
- [arquitectura-datos.md](../../03-arquitectura/arquitectura-datos.md): campos de Memòria (`dades` con `valors`, bloques A y B, `projectes` máx. 3, `fites`, `gracies_activa`), E15.
- Paquete: [pantallas.md](../../00-proyecto/raons-figma-ia/pantallas.md) (`658:4886`, `715:1786`), [PROMPT](../../00-proyecto/raons-figma-ia/PROMPT-agente-desarrollo.md) §5.2, §6, §9 y §10, [documentación de la agencia](../../00-proyecto/raons-figma-ia/documentacion-agencia/raons-web-documentacion-desarrollo.txt) («Barras sticky», «Memòria anual», «Imágenes», «Gráficos de la memòria»), [textos-completos](../../00-proyecto/raons-figma-ia/textos-completos/), [svg/memoria-grafic-*](../../00-proyecto/raons-figma-ia/svg/) (referencia de formas y colores) y [capturas](../../00-proyecto/raons-figma-ia/capturas/).

Este brief no introduce decisiones. Si una fuente cambia, se regenera.

- **Producto y audiencia:** quien consulta la transparencia y la red cooperativa (CSV). Objetivo: «rendir cuentas del año con datos claros».
- **Medio y superficie:** web pública, `/memories/2025/` (Single:Memòria). Viewports 1440 y 390; comprobación a 320 y 1024.
- **Modo funcional: READ** (wireframe). Un documento anual: bienvenida, datos, dos destacados, proyectos, hitos y cierre. Excepción local: «Projectes destacats» abre el visor de la Home (EXPERIENCE).
- **Éxito:** entender el año en cifras (las 8 cifras se leen como texto, con o sin dibujo); descargar el PDF; abrir un proyecto; pasar a otra memoria.
- **Design Read:** «Reading this as: memoria anual de una cooperativa, documento de rendición de cuentas sobre papel y superficie con un bloque oscuro, leaning toward CSS nativo + BEM sobre los tokens del Figma y SVG dibujado desde datos sin librerías».
- **Tesis y vibe:** DESIGN §1. Cuaderno de trabajo: la Memòria es el informe del cuaderno, centrado al abrir y al cerrar.
- **Primer viewport:**
  - Desktop: nav en superficie, foto a sangre 1440 × 600, barra «Totes les memòries» · «PDF» y el arranque de la bienvenida centrada (etiqueta y título en Portada).
  - Móvil: nav, foto 390 × 260, barra y bienvenida centrada (título 36/41 en el Figma).
- **Secuencia:** nav → foto → barra sticky → 01 Benvinguda (centrada) → 02 Dades (8 gráficos, 2 × 4; móvil 2 columnas) → A «Monogràfic de l’any» (oscuro) → B «Reflexió de l’any» (papel) → 04 Projectes destacats (3 tarjetas, visor) → 05 Fites (imagen + 4 hitos) → anterior · siguiente → 06 Gràcies (activable) → pie.
- **Recurso firma:** los gráficos de datos en la paleta amarilla de la marca (donut y barras), con la cifra dentro o debajo.
- **Densidad y variación:** media. Variación solo la del Figma (D09): dos bloques texto + imagen a 616 + 616 (contenido de 1280, márgenes de 80 en 1440) frente al resto a 1344.
- **DESIGN_VARIANCE: 1.** D09: Figma cerrado.
- **MOTION_INTENSITY: 1.** El gráfico no es motion (DESIGN §7): se dibuja quieto. Hover y foco (H03, F02), menú móvil y visor del framework.
- **VISUAL_DENSITY: 4.** Rejilla de 8 datos y lista de hitos; el resto, bloques amplios.
- **Motion e interacción:** barra sticky bajo la nav (Agencia, Barras sticky); tarjetas de proyecto abren el visor único (Paquete §9; A15: recorre la lista de la memoria; F05 en círculo); anterior · siguiente en círculo (A17).
- **Contenido, estados y pendientes:**
  - Textos de `textos-completos/` tal cual, también «Memoria 2024 / Memoria 2026» sin acento (errata: no se corrige sin preguntar, Paquete §9).
  - Gráficos desde `valors` (A10); si no se leen, solo texto (A20). Base: con «%», sobre 100; si no, la suma. El Figma usa la paleta en orden (amarillo, amarillo medio, ocre, secundario, borde, oscuro cálido); con dos valores, amarillo y ocre.
  - Títulos y textos de los 3 proyectos: relleno (Prompt §10); las fotos son las de los 3 proyectos de la Home, cuyo visor se abre.
  - Gràcies: activable (`gracies_activa`); en la maqueta, activado como el Figma.
  - PDF, vídeo del bloque B, enlaces de A y B: no están en el paquete → `[pendiente]`.
- **Activos:** `memoria-cercle-de-persones-hero.jpg` (cabecera; archivo de 640 × 853 para 1440 × 600), `memoria-patis-entrevista.jpg` (A y B), `memoria-fites-cartell.jpg` (Fites), `urbanisme-1/2/3` (proyectos). Recorte por el centro (F12). Iconos del sprite (`fletxa`, `descarrega`).
- **Restricciones:** 20 colores (los gráficos solo con tokens), tema claro, Inter 400/500, sin sombras ni degradados (D09); estilos solo de `framework.css` (D11, R01); `clamp()` solo en los 4 fluidos (R02); sin cortes forzados (F13); hover único (H03); foco F02.
- **Defaults rechazados:** animación de los gráficos, leyendas, tooltips, librería de gráficos, ejes; selector de años distinto de anterior · siguiente (manda la captura, wireframe); migas.
- **Libertad de ejecución:** solo técnica (BEM, tokens, semántica, JS genérico del gráfico). Medidas fuera de escala al token más cercano y a [framework-ui.md](../../06-framework/framework-ui.md) §10 (F54 en adelante).
- **Autoridad de estilos:** [`06-framework/framework.css`](../../06-framework/framework.css) (D11). Objetivo local, `07-maquetacion/` (C4).
- **Generador y QA:**
  - Taste (`vendor/design-skills/taste-skill/skills/taste-skill/SKILL.md`, leído entero) como generador, por debajo de D09 (C3).
  - QA con `auditar-ui` (Impeccable `audit.md`, `craft-floor.md` y detector) en `07-maquetacion/qa/memoria/`.
  - Fidelidad independiente: T7 del plan, en sesión nueva.
- **Primera pieza a construir:** el gráfico desde datos (`.grafic` + módulo JS) en la demo; después la plantilla entera.
