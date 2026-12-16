> **Vigente · 2026-12-15 · No sustituye a nada (primera versión).** Plantilla de la Memòria anual (Single:Memòria, con la de 2025 de ejemplo) maquetada sobre el framework en el plan sin parar, T4 · Memòria anual (skills `preparar-contexto-visual`, `crear-maqueta-template` con Taste y `auditar-ui`). Corregido en T8 · Correcciones de fidelidad (2026-12-16): ver §8 y el [informe](qa/memoria/informe.md), «T8».

# Maqueta · Memòria anual

- **Archivo:** [memoria.html](memoria.html). Solo clases de [framework.css](../06-framework/framework.css) y el JS de [framework.js](../06-framework/assets/js/framework.js) (C4, R01, D11): 0 `style=`, 0 `<style>`, sin CSS ni JS propio.
- **Cómo se abre:** por http desde la raíz del proyecto, en `/07-maquetacion/memoria.html`. Rutas absolutas, como la Home.
- **QA:** [informe](qa/memoria/informe.md) con capturas y JSON del detector. La revisión de fidelidad independiente es T7 del plan (sesión nueva): no está hecha.

## 1. Objetivo y fuentes

**Objetivo:** «rendir cuentas del año con datos claros» para quien consulta la transparencia y la red cooperativa (fila `/memories/[any]/` de [planificacion-urls.csv](../02-estrategia/planificacion-urls.csv)).

**Fuentes:**
- **Figma:** `658:4886` (desktop) y `715:1786` (móvil) ([pantallas.md](../00-proyecto/raons-figma-ia/pantallas.md)).
- **Wireframe:** [wireframes.md](../03-arquitectura/wireframes.md), «Memòria» y «Piezas comunes».
- **Brief visual:** [contexto-visual/memoria.md](../05-diseno/contexto-visual/memoria.md), con Taste.
- **Contrato:** [DESIGN.md](../05-diseno/DESIGN.md) v3, validado (§7: sin motion).
- **Decisiones:** Paquete §9 Memòria, A10, A15, A17, A20, F05, F11, F12, F14, H03, D09, D11, R01, R02, C3.
- **Texto:** [textos-completos](../00-proyecto/raons-figma-ia/textos-completos/) desktop y móvil, tal cual (comprobado por script: están todas las líneas; los números «01.»–«04.» de las fites los pone la lista).

## 2. Modo e intención de superficie

**READ.** Quien llega quiere entender el año: cifras, dos bloques de lectura, proyectos y fites. Excepción: los proyectos abren el visor (EXPERIENCE), el mismo de la Home.
- **Primer pantallazo:** foto del equipo a sangre, barra sticky con «Totes les memòries» y «PDF», y la bienvenida centrada.
- **Recurso firma:** los gráficos, dibujados desde los datos (A10) con los colores de la marca.
- **Interacción:** enlaces, visor de proyecto y barra sticky. Hover y foco del framework.

Tesis y tokens en DESIGN §1–5; aquí no se repiten.

## 3. Componentes del framework usados

| Pieza | Clases |
| --- | --- |
| Navegación | `.capcalera.capcalera--superficie@d` con Transparència y Monogràfics (Paquete §9) |
| Foto de cabecera | `figure.imatge-banda` |
| Barra sticky | `nav.barra` > `.contenidor.barra__interior`: `.boto-fletxa` con `.boto--contorn` y con `.boto--fosc` + icono `descarrega` |
| Bienvenida y datos | `.seccio--superficie.seccio--arrencada.seccio--pb-gran` > `.text-centrat` y `ul.reixa--dades` de `li.grafic.grafic--donut` / `--barres` |
| Bloques A y B | `.seccio--fosca` / `--pagina` + `.seccio--banda` > `.contenidor--estret.destacat.destacat--ample` |
| Projectes destacats | `ul.reixa--tres[data-visor-llista]` de `a.targeta.targeta--gran[data-visor]` + `dialog.visor` |
| Fites | `.destacat--ample.destacat--alta.destacat--imatge-esquerra` con `ol.destacat__llista.llista-numerada.llista-numerada--detall` |
| Altres memòries | `nav.anterior-seguent.anterior-seguent--compacta` con `.boto--fosc` |
| Gràcies | `.text-centrat.text-centrat--ample` |
| Pie y menú móvil | `.peu` y `dialog.menu-mobil` (Transparència y Monogràfics) |
| Texto y color | `.t-portada(@d)`, `.t-titol`, `.t-subtitol(@d)`, `.t-entradeta`, `.t-cos-gran(@d)`, `.t-cos`, `.t-etiqueta--majuscules`; `.tinta-ocre`, `.tinta-accent`, `.tinta-secundaria` |

## 4. Contenido y editabilidad

**Texto del paquete tal cual,** con sus rarezas: «Memoria 2024/2026» sin acento y el texto del bloque B igual al del A (relleno).

**Editabilidad** ([arquitectura-datos.md](../03-arquitectura/arquitectura-datos.md), E15 Memorias; `data-camp` en el HTML; filas en [mapeo-componentes-datos.md](../06-framework/mapeo-componentes-datos.md)):

| Bloque | Origen |
| --- | --- |
| Foto y bienvenida | imagen destacada, `any`, `benvinguda_titol`, `benvinguda_text` |
| PDF | `pdf`; «Totes les memòries» es fijo (A18) |
| Datos | repeater `dades`: `etiqueta`, `valor`, `text`, `tipus_grafic`, `valors` (A10) |
| Bloques A y B | `a_*` y `b_*` (etiqueta, título, texto, botón, enlace, imagen); siempre |
| Projectes destacats | relación `projectes` (máx. 3); abren el visor |
| Fites | `fites_etiqueta`, `fites_titol`, `fites_imatge`, repeater `fites` (`titol`, `text`) |
| Gràcies | `gracies_activa`, `gracies_text`; título fijo |

**Gráfico desde los datos (A10, A20, A33):** `data-grafic-valors` lleva los números de los segmentos, separados por «;» (decimal con coma o punto).
- Donut con «%» en la cifra: base 100 y el resto en el anillo de fondo (44 → 44 de 100). Sin «%»: la base es la suma (37, 6, 3 → 46).
- Barras: altura proporcional a la mayor (356 y 349).
- **Probado (A20):** con «abc», vacío, «82, -18», «120» con «%», «0» y «356 mil», no se dibuja y queda la cifra en texto; sin JS, igual. Captura [sin JS](qa/memoria/memoria-sin-js-390.jpg).

Cantidades: las del Figma (8 datos, 3 proyectos, 4 fites). Vacíos: §7.

## 5. Decisiones aplicadas

| Decisión | Cómo se ve |
| --- | --- |
| Paquete §9 · Memòria | Bloques A y B siempre; «Gràcies» con `data-camp="memoria.gracies_activa"` |
| Paquete §9 · Visor único | Las tarjetas abren el `dialog.visor` de la Home |
| A10, A20 | Gráficos en SVG desde `valors`; si no se leen, el dato en texto |
| A15, F05 | El visor recorre los 3 proyectos de la Memòria, en círculo (probado: 1 de 3 → 2 de 3, Escape devuelve el foco) |
| A17 | Anterior · siguiente en círculo; con una sola memoria no se pinta |
| DESIGN §7 | Gráfico sin animación |
| F11, F12, F14 | Fotos en cover, sin punto focal; el visor no deforma |
| H03 · Hover | Títulos de tarjeta subrayados; círculos invertidos |
| D09, D11, R01, R02 | Solo tokens y clases del framework; sin clamp nuevos |

## 6. Desviaciones

- **Medidas sin estilo propio:** al estilo o token más cercano, F54–F64 en [framework-ui.md](../06-framework/framework-ui.md) §10 (títulos móviles de 36, 30, 32 y 19; texto de datos de 14; espacios de Projectes, datos, Gràcies y navegación; foto de cabecera).
- **Barra de Pressupost:** proporcional a los datos (349 de 356, el 98 %); el Figma la pinta al 85 %. Lo manda A10.
- **Texto de los datos:** en tinta (`--text-primary`); el Figma usa `#171714` (`--text-legacy`). Diferencia mínima, sin decidir.
- **Alto frente al Figma:** desktop 5827 frente a 5806 (Projectes, F57); móvil 6249 frente a 6268.
- **T8 · Correcciones de fidelidad:** texto de bienvenida en móvil en Entradeta 18/26 frente a ~17/24 (F81; una línea más).
- **Barra a 320:** «PDF» baja de línea y la barra fija ocupa 144 de alto. El Figma no dibuja 320.

## 7. Pendientes y supuestos

- **Decisiones nuevas para Misha** (no resueltas, también en el informe del Desarrollador):
  - **Formato de `valors`:** resuelto (A33): números separados por «;», decimal con coma o punto («12,5; 30» son 12,5 y 30), base 100 si la cifra lleva «%».
  - **Texto de las tarjetas de proyecto:** decidido (A34): sale de `el_repte` del proyecto, recortado. El HTML lo marca (`data-camp="projecte.el_repte"`) pero el recorte por CSS está **bloqueado**: el framework no tiene una pieza de recorte de líneas y hay que crearla (con OK). Mientras, se ve el texto del Figma entero.
  - **Contador del visor desde la Memòria:** resuelto (A35): «Projecte 1 de 3 · Memòria 2025» (`data-visor-llista="Memòria 2025"`; en el tema, el título de la memoria).
  - **«Memoria» sin acento** en anterior · siguiente: ¿errata? En el tema saldrá del título de cada memoria.
- **Contenido `[pendiente]`:** archivo PDF, enlaces de los bloques A y B y vídeo del B (no están en el paquete; `href="#"`).
- **Revisión de fidelidad (T7) y correcciones (T8):** [fidelidad.md](qa/memoria/fidelidad.md); hecho en T8 F81 y el título equilibrado. El reparto de columnas del pie común en móvil queda para Misha (A43).
- **Títulos de las tarjetas:** los del Figma no coinciden con los proyectos de esas fotos; el visor muestra el proyecto real (slugs de la Home).
- **Vacíos:** regla general del mapeo (un bloque sin elementos no se pinta).
- **Supuesto:** las imágenes llevan `alt=""` porque son decorativas o el título va en el mismo enlace (como la Home).
- **Enlaces entre maquetas (T6):** En la maqueta, los enlaces internos llevan a las otras maquetas; en WordPress serán las URLs reales de la fila de [planificacion-urls.csv](../02-estrategia/planificacion-urls.csv). Índice: [index.html](index.html) ([index.md](index.md)).

## 8. Evolución del framework

Todo lo nuevo va al framework (OK previo de Misha para piezas nuevas, plan sin parar). Esta plantilla no tiene decisiones locales.

| Detección | Cambio en [framework.css](../06-framework/framework.css) |
| --- | --- |
| Foto de cabecera a sangre | `.imatge-banda` (7.26) |
| Barra sticky con dos acciones | `.barra` (7.27), token `--capa-barra` |
| Bienvenida y «Gràcies» centradas | `.text-centrat` (+ `--ample`) (7.28), token `--mesura-ampla` |
| Datos con gráfico | `.grafic` (7.29), `.reixa--dades`, tokens `--grafic-donut`, `--grafic-barres`, `--dades-espai` |
| Bloques de dos columnas iguales a 1280 | `.contenidor--estret`, `.destacat--ample`, `--alta`, `--imatge-esquerra`, `.destacat__llista`, token `--contingut-estret` |
| Ritmos de la página | `.seccio--arrencada`, `.seccio--banda`, tokens `--arrencada-pt`, `--banda-pt/pb` |
| Proyectos en tres columnas | `.reixa--tres`, `.targeta--gran` |
| Fites con título y texto | `.llista-numerada--detall`, `.llista-numerada__text` |
| Navegación entre memorias sin banda propia | `.anterior-seguent--compacta` |
| Títulos de bloque Títol → Portada | `.t-portada@d` |
| T8 (R2): a 1024 y 320 el título de bienvenida dejaba «gent» sola en la última línea | `text-wrap: pretty` en `.text-centrat__titol`. Se eligió `pretty` y no `balance`: `balance` cambiaba el corte de 1440 («Un any fent ciutat / amb la gent»), que hoy es el del Figma. Resultado: 1440 y 390 iguales; 1024 «… amb / la gent»; 320 «Un any fent / ciutat amb / la gent». No fuerza cortes (F13) |

**JS:** módulo 5, «Gràfic de dades» (dibuja el SVG desde `data-grafic` y `data-grafic-valors`). **Demo:** sección «Memòria» en [demo-guia-estilo.html](../06-framework/demo-guia-estilo.html), con un gráfico sin valores para ver A20. **Guía:** [framework-ui.md](../06-framework/framework-ui.md) cabecera, §2–§5, §9 y §10 (F54–F64; T8: F81). **Datos:** filas de la Memòria en [mapeo-componentes-datos.md](../06-framework/mapeo-componentes-datos.md).

**Home, Artículo y Monogràfic:** sin cambios a 1440 y 390 (detalle en el [informe](qa/memoria/informe.md), §6).

## 9. Motion

No aplica. El gráfico no se anima (DESIGN §7). Hover y foco (H03, F02), visor y menú móvil del framework. Con `prefers-reduced-motion: reduce`, 0 animaciones (verificado). Sin JS, todo el contenido se ve y los datos quedan en texto; el menú móvil y el visor no abren (las tarjetas siguen enlazando a su proyecto).

## 10. Comprobaciones

**Cuentas del CSS:** todos los px nuevos están en `:root`; propiedades de letra solo en §4; sin clamp nuevos.

**QA:** pruebas, detector y preflight de Taste en el [informe](qa/memoria/informe.md). **Capturas** en [qa/memoria/](qa/memoria/).
