> **DERIVADO / regenerable / no editar como fuente primaria** · 2026-12-15 · `contract_version: 3` (DESIGN.md validado) · Skill `preparar-contexto-visual`, preparada por el Desarrollador para T1 del plan sin parar del 2026-12-15 (cerrado; detalle en los commits T0–T8) (maqueta del Artículo).

# Brief visual derivado: Artículo

**Fuentes y estado de sus decisiones:**
- [DESIGN.md](../DESIGN.md): v3, validado (2026-12-15).
- [decisiones.md](../../00-proyecto/decisiones.md): D09, R01, R02, C3, D11, F01, F12, F13, H03, N03, Paquete §3 (bloques Gutenberg), todas vigentes.
- [wireframes.md](../../03-arquitectura/wireframes.md): «Artículo» y «Piezas comunes».
- [planificacion-urls.csv](../../02-estrategia/planificacion-urls.csv): fila `/articles/[nom-de-l-article]/`.
- [arquitectura-datos.md](../../03-arquitectura/arquitectura-datos.md): campos de Article.
- Paquete: [pantallas.md](../../00-proyecto/raons-figma-ia/pantallas.md) (`658:5106`, `715:1472`), [PROMPT](../../00-proyecto/raons-figma-ia/PROMPT-agente-desarrollo.md) §3, §6, §9 y §10, [documentación de la agencia](../../00-proyecto/raons-figma-ia/documentacion-agencia/raons-web-documentacion-desarrollo.txt) («Artículo», «Barras sticky», «Carruseles», «Bloques del cuerpo»), [textos-completos](../../00-proyecto/raons-figma-ia/textos-completos/) y [capturas](../../00-proyecto/raons-figma-ia/capturas/).

Este brief no introduce decisiones. Si una fuente cambia, se regenera.

- **Producto y audiencia:** administraciones y red cooperativa (fila del CSV). Objetivo: explicar un tema con criterio propio y llevar al contacto (pie, «Parlem del vostre projecte»).
- **Medio y superficie:** web pública, `/articles/[nom]/` (N03), entrada nativa de WordPress con cuerpo Gutenberg limitado (Paquete §3). Viewports 1440 y 390; comprobación a 320 y 1024.
- **Modo funcional: READ.** El visitante lee de principio a fin; la interfaz solo ordena: medida de lectura del panel (996), ritmo regular entre bloques, imágenes con pie y «Compartir» siempre a mano en desktop.
- **Éxito:** leer el artículo entero y, si interesa, compartirlo o escribir a Raons desde el pie.
- **Design Read:** «Reading this as: editorial / blog de una cooperativa para administraciones públicas, con el lenguaje sobrio de cuaderno de trabajo de la Home, leaning toward CSS nativo + BEM sobre los tokens del Figma, sin librerías».
- **Tesis y vibe:** la de DESIGN §1. Aquí pesa la «tinta»: texto grande y tranquilo, ocre solo en etiquetas y título de sección, amarillo solo en el foco y la selección.
- **Primer viewport:**
  - Desktop: «Compartir» (etiqueta ocre + LinkedIn y Copiar enllaç en columna) a la izquierda; a la derecha, título en Portada, fecha · autoría, entradilla en Subtítol y el arranque de la imagen 996 × 560.
  - Móvil: «Compartir» arriba en fila, título, fecha · autoría, entradilla; la imagen a sangre (390 × 220) queda justo bajo el pliegue.
- **Secuencia:** 01 Capçalera (fondo superficie en desktop) → 02 Cos (fondo blanco en desktop; papel en móvil) con párrafos, subtítulos, imágenes, vídeo, cita, medios en 2 y 3 columnas, título de sección y lista «Claus» → pie oscuro.
- **Recurso firma:** ninguno propio. Las fotos del artículo y el pie oscuro con «raons.coop» amarillo.
- **Densidad y variación:** baja-media; un solo carril de lectura. Variación solo la del Figma (D09).
- **DESIGN_VARIANCE: 1.** D09: el Figma está cerrado y se reproduce.
- **MOTION_INTENSITY: 1.** Sin animaciones; solo hover y foco (H03) y el menú móvil del framework.
- **VISUAL_DENSITY: 3.** Mucho aire entre bloques (48 desktop, 32 móvil) y una sola columna de lectura.
- **Motion e interacción:**
  - «Compartir» sticky a la izquierda en desktop (Agencia, «Barras sticky»).
  - «Copiar enllaç» con Clipboard API (Prompt §3); sin aviso visible: el «Copiat» es propuesta de la agencia, no decidido.
  - Medios en 3 columnas: carrusel con scroll-snap en móvil (260, gap 12; Agencia, «Carruseles»).
  - Menú móvil del framework.
- **Contenido, estados y pendientes:**
  - Textos de [textos-completos](../../00-proyecto/raons-figma-ia/textos-completos/) tal cual, con los prefijos «Títol —», «Cos de text —»… que son relleno del diseño (Prompt §2.3 y §10): se copian hasta que Misha diga qué hacer.
  - «03 Final» (categoría + compartir con X, `658:5205`) está en las capas y en el wireframe, pero no en la captura: `[pendiente]`.
  - Vídeo: el icono de reproducción no está en el paquete ni en el sprite (Prompt §6) y no hay vídeo real: `[pendiente]`.
- **Activos:** fotos de `imagenes/fotos-proyectos/` que lista la ficha (5). Recorte por el centro con `object-fit: cover` (F12). Iconos solo del sprite.
- **Restricciones:** 20 colores, un tema claro, Inter 400/500, sin sombras ni degradados (D09); estilos solo de `framework.css` (D11, R01); `clamp()` solo en los 4 fluidos (R02); sin cortes forzados (F13); hover único (H03); foco F02.
- **Defaults rechazados:** cambiar Inter o la paleta; quitar las rayas «—» del texto (son del paquete); poner barra de progreso, índice, tiempo de lectura, relacionados o comentarios (no están en el Figma; A19 comentarios cerrados).
- **Libertad de ejecución:** solo técnica (nombres BEM, tokens, semántica). Las medidas del Figma fuera de escala van al estilo o token más cercano y a [framework-ui.md](../../06-framework/framework-ui.md) §10 (F33 en adelante).
- **Autoridad de estilos:** [`06-framework/framework.css`](../../06-framework/framework.css) (D11). Objetivo local, `07-maquetacion/` (C4).
- **Generador y QA:**
  - Taste (`vendor/design-skills/taste-skill/skills/taste-skill/SKILL.md`, leído entero) como generador, por debajo de D09 (C3). READ editorial es compatible con Taste según la frontera de [diseno-upstream](../../sistema-lmb/documentos/operativa/diseno-upstream.md).
  - QA con `auditar-ui` (Impeccable `audit.md`, `craft-floor.md` y detector) en `07-maquetacion/qa/article/`.
  - Fidelidad independiente: T7 del plan, en sesión nueva.
- **Primera pieza a construir:** la plantilla completa (es una sola superficie de lectura).
