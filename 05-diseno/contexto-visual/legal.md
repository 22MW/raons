> **DERIVADO / regenerable / no editar como fuente primaria** · 2026-12-15 · `contract_version: 3` (DESIGN.md validado) · Skill `preparar-contexto-visual`, preparada por el Desarrollador para T2 del plan sin parar del 2026-12-15 (cerrado; detalle en los commits T0–T8) (páginas legales y 404).

# Brief visual derivado: Páginas legales y 404

**Fuentes y estado de sus decisiones:**
- [DESIGN.md](../DESIGN.md): v3, validado (2026-12-15). §1 Tesis, §3 Tipografía, §6 Estados.
- [decisiones.md](../../00-proyecto/decisiones.md): N04, D03, D09, R01, R02, D11, H03, F13, vigentes. D12 · Página 404 sencilla, apuntada por Misha (2026-12-15) en [decisiones-pendientes.md](../../temp/decisiones-pendientes.md).
- [wireframes.md](../../03-arquitectura/wireframes.md): «Páginas legales» y «Piezas comunes». La 404 no tiene wireframe (D12).
- [planificacion-urls.csv](../../02-estrategia/planificacion-urls.csv): filas `/avis-legal/`, `/politica-de-privadesa/` y `/politica-de-cookies/` (Page, «Cumplir la ley», «Texto legal actual»).
- [arquitectura-datos.md](../../03-arquitectura/arquitectura-datos.md): E19 · Páginas legales (Page nativa: párrafo, título y lista), E01, E09.
- Texto: las tres páginas de raons.coop, leídas con `curl` el 2026-12-15 (solo lectura); títulos, de la API pública de WordPress (`post_title`).
- Referencia de piezas: [article.html](../../07-maquetacion/article.html) (`.lectura`) y [home.html](../../07-maquetacion/home.html) (cabecera, menú móvil, pie, sección).

Este brief no introduce decisiones. Si una fuente cambia, se regenera.

## Legales

- **Producto y audiencia:** todas las audiencias (CSV). Objetivo: cumplir la ley; la página se consulta, no persuade.
- **Medio y superficie:** web pública, tres Pages nativas con la misma plantilla (N04, E19). Viewports 1440 y 390; comprobación a 320 y 1024.
- **Modo funcional: READ.** El visitante busca un dato (quién es el responsable, qué cookies hay) y lee por encima: la interfaz ordena con títulos claros y medida de lectura.
- **Éxito:** encontrar el apartado y leerlo sin esfuerzo.
- **Design Read:** «Reading this as: página de texto legal de una cooperativa para administraciones, con el lenguaje sobrio del cuerpo del Artículo, leaning toward CSS nativo + BEM sobre los tokens del Figma, sin librerías».
- **Tesis y vibe:** DESIGN §1 (cuaderno de trabajo, papel y tinta). Aquí solo tinta: sin imágenes ni color salvo el ocre de los títulos, como el Artículo.
- **Primer viewport:**
  - Desktop: nav en superficie; franja de cabecera en superficie con el título en Portada, alineado al panel de 996 (columna izquierda vacía, regla común de la agencia); debajo, en blanco, el arranque del texto.
  - Móvil: título y arranque del texto sobre el papel.
- **Secuencia:** navegación → título → cuerpo (títulos, párrafos, listas, enlaces) → pie oscuro.
- **Recurso firma:** ninguno; es una página de servicio.
- **Densidad y variación:** baja, un solo carril de lectura, ritmo del Artículo (bloques a 32 / 48; tras un título, 24).
- **DESIGN_VARIANCE: 1.** Reutiliza el Artículo; nada nuevo (N04, D09).
- **MOTION_INTENSITY: 1.** Sin animaciones; hover y foco del framework (H03, F02) y menú móvil.
- **VISUAL_DENSITY: 3.** Mucho aire; una columna de texto.
- **Contenido:** texto actual tal cual (N04, D03, D09); solo se pasa a HTML semántico. Lo que no se copia (tablas, panel de cookies) va como `[pendiente]` y se explica en [legal.md](../../07-maquetacion/legal.md).
- **Restricciones:** Inter 400/500 (la negrita del texto actual se muestra a 500, DESIGN §3); estilos solo de `framework.css` (D11, R01); `clamp()` solo en los 4 fluidos (R02); sin cortes forzados (F13).
- **Defaults rechazados:** índice lateral, acordeones, «última actualización», botón de volver arriba (están en la web actual o son habituales, pero no en el diseño: D09).

## 404

- **Objetivo:** que quien llega a una URL que no existe vuelva a la Home (D12).
- **Modo: OPERATE** mínimo: una acción, «Home».
- **Composición:** navegación común → una sección de página con título (Portada), una línea (Entradeta) y el botón con flecha a la Home → pie. Solo piezas del framework, sin elementos nuevos (D12).
- **Texto:** no existe en el paquete: `[pendiente: texto de la 404]` en título y línea. «Home» es texto del diseño (Paquete §9, nav de Monogràfics).
- **Diales:** VARIANCE 1, MOTION 1, DENSITY 2.

## Común

- **Autoridad de estilos:** [`06-framework/framework.css`](../../06-framework/framework.css) (D11). Objetivo local, `07-maquetacion/`.
- **Generador y QA:**
  - Taste (`vendor/design-skills/taste-skill/skills/taste-skill/SKILL.md`, leído entero) como generador, por debajo de D09 (C3).
  - QA con `auditar-ui` (Impeccable `audit.md`, `craft-floor.md` y detector) en `07-maquetacion/qa/legal/`.
  - Sin revisión de fidelidad: no hay Figma.
- **Primera pieza a construir:** Avís legal (la más corta); las otras dos copian su esqueleto.
