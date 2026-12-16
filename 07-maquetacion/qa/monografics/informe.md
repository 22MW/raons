> **Vigente · 2026-12-15 · No sustituye a nada.** QA de Monogràfics (plan sin parar, T3 · Monogràfics), skill `auditar-ui`. Contrato: [DESIGN.md](../../../05-diseno/DESIGN.md) `contract_version: 3` (validado). Brief: [monografics.md](../../../05-diseno/contexto-visual/monografics.md).

# QA de Monogràfics

**Objetivo:** [monografics.html](../../monografics.html), [monografic.html](../../monografic.html) y [monografic-destacat.html](../../monografic-destacat.html), con [framework.css](../../../06-framework/framework.css) y [framework.js](../../../06-framework/assets/js/framework.js). Documento: [monografics.md](../../monografics.md).

**Entorno:** servidor local en la raíz del proyecto (`http://localhost:8000/`); Chrome headless (DevTools Protocol), `mobile` y táctil emulados por debajo de 1024.

**Independencia:** la ha hecho el mismo constructor (Desarrollador). La comparación con el Figma de este informe es del constructor; la revisión de fidelidad independiente es T7 (sesión nueva).

**Originales leídos:** Impeccable `SKILL.md`, `reference/audit.md`, `reference/craft-floor.md` y `reference/operate.md`; Taste `SKILL.md` entero (generador, por debajo de D09, C3).

## 1. Pruebas

| Prueba | Resultado | Evidencia |
| --- | --- | --- |
| Render | verificado: las tres a 1440 y 390; con destacado también a 1024 y 320 | [monografics-1440](monografics-1440.jpg), [-390](monografics-390.jpg), [monografic-1440](monografic-1440.jpg), [-390](monografic-390.jpg), [monografic-destacat-1440](monografic-destacat-1440.jpg), [-390](monografic-destacat-390.jpg), [-1024](monografic-destacat-1024.jpg), [-320](monografic-destacat-320.jpg) |
| Comparación con el Figma (constructor) | verificado a 1440 y 390, lado a lado y con medidas de bandas: listado desktop igual al píxel en la primera y la última fila; monogràfic desktop 3747 frente a 3743 y sin destacado 2987 frente a 2983. Diferencias de móvil: F41–F53 | capturas de trabajo, no guardadas |
| Scroll horizontal | verificado: `scrollWidth = clientWidth` en las tres a 320, 390, 768, 1024 y 1440 | script |
| 320 y 1024 | verificado tras corregir: a 320 los títulos de Continguts partían palabras y a 1024 el destacado dejaba el texto en 172 de ancho. Ahora la miniatura encoge (texto ≥ 160) y la imagen del destacado ocupa como mucho el 45 % | [monografic-destacat-320](monografic-destacat-320.jpg), [-1024](monografic-destacat-1024.jpg) |
| Texto igual al paquete | verificado: cada línea de `textos-completos` (listado, sin destacado y con destacado en desktop y móvil) está en su maqueta | script |
| Menú móvil (390) | verificado en las tres: abre con Enter, Tab y Shift+Tab dentro, Escape cierra y devuelve el foco a «Menú» (`aria-expanded` vuelve a `false`); enlaces Transparència y Home | script con teclas reales |
| Teclado y foco | verificado (con destacado, 1440): logo → Transparència → Home → «Llegir l’article» → piezas de Continguts → recursos → anterior · siguiente → pie. Contorno de 2 px oscuro sobre papel y amarillo, claro sobre oscuro (F02) | script con Tab real, [captura de trabajo] |
| Hover (ratón emulado) | verificado: título subrayado en tarjetas, recursos y filas del listado; círculos invertidos (descarga, anterior · siguiente, `--accent` relleno amarillo sobre oscuro) | capturas de trabajo |
| Zonas táctiles (390) | verificado: todo ≥ 44 salvo el logo (125 × 22, como el de la Home) | medida |
| `prefers-reduced-motion: reduce` | verificado: 0 animaciones y 0 transiciones | emulación |
| Sin JS | verificado: todo el contenido se ve; el menú móvil no abre | `setScriptExecutionDisabled` |
| Consola y red | verificado: 0 errores, 0 excepciones, 0 respuestas ≥ 400 | log de DevTools |
| Contraste | medido (§3) | |
| Texto ampliado, Safari/Firefox, lector de pantalla, gesto real, Lighthouse/CWV | no_verificado | |

## 2. Audit Health Score (Impeccable `audit.md`)

| # | Dimensión | Nota | Hallazgo clave |
| --- | --- | --- | --- |
| 1 | Accesibilidad | 3 | Ocre en etiquetas de 12 px a 3,01:1 en móvil (pendiente del contrato) |
| 2 | Rendimiento | 3 | Imágenes con `width`/`height` y `lazy` bajo el pliegue; fotos del paquete sin optimizar (algunas de 1180 px para una caja de 150). Sin CWV |
| 3 | Responsive | 4 | Sin desbordes de 320 a 1440; zonas táctiles de 44 |
| 4 | Theming | 4 | Solo clases y tokens del framework: 0 `style=`, 0 `<style>`, 0 px fuera de `:root` |
| 5 | Integridad de implementación | 4 | Piezas nuevas genéricas en el framework, reutilizadas en las tres plantillas y en la demo |
| **Total** | | **18/20** | **Excellent** |

**Veredicto de integridad:** pasa. Las tres páginas son el cuaderno de la Home teñido del color de edición: mismas reglas, una sola rejilla y piezas con nombre genérico.

## 3. Hallazgos por gravedad

**P0:** ninguno.

**P1:**
- **Ocre en etiquetas de 12 px en móvil** («Sobre aquest monogràfic», «Continguts», «Recursos per continuar», tipo de cada pieza): 3,01:1 sobre papel. Pendiente abierto del contrato, como en Home y Artículo. En desktop esas etiquetas van en `--text-on-accent` (11,14:1), como el Figma. «Monogràfic de l’any» en ocre sobre oscuro (desktop): 4,52:1, pasa.

**P2:**
- Fotos del paquete pesadas para su caja (la de «La ciutat que cuida» es de 1180 × 786 para 300 × 200). Se resuelve con los tamaños de imagen de WordPress en el tema.
- Sin JS, el menú móvil no abre (mismos destinos en el pie).
- Enlaces `[pendiente]` con `href="#"` (Continguts, destacado, recursos).

**P3:**
- Logo del móvil a 125 × 22 de zona táctil, como la Home.

**Contrastes medidos** (sobre el fondo efectivo): tinta sobre amarillo 9,84:1; `--text-on-accent` sobre amarillo 8,06:1; amarillo sobre oscuro (título y etiqueta del destacado, botón `--fosc-accent`) 9,84:1; texto claro sobre oscuro 14,72:1; autoría secundaria sobre papel 5,45:1.

## 4. Detector `design-qa` (0.1.6, `--json --no-config`, 2026-12-15, sobre la versión final)

| Objetivo | Exit | Hallazgos | JSON |
| --- | --- | --- | --- |
| Fuente monografics.html | 2 | 12 (10 quality, 2 slop) | [JSON](design-qa-fuente-monografics.json) |
| Fuente monografic.html | 2 | 6 (4 quality, 2 slop) | [JSON](design-qa-fuente-monografic.json) |
| Fuente monografic-destacat.html | 2 | 8 (6 quality, 2 slop) | [JSON](design-qa-fuente-monografic-destacat.json) |
| URL monografics 390 × 844 | 2 | 4 (2 quality, 2 slop) | [JSON](design-qa-monografics-390x844.json) |
| URL monografics 1440 × 900 | 2 | 10 (8 quality, 2 slop) | [JSON](design-qa-monografics-1440x900.json) |
| URL monografic 390 × 844 | 2 | 6 (4 quality, 2 slop) | [JSON](design-qa-monografic-390x844.json) |
| URL monografic 1440 × 900 | 2 | 4 (2 quality, 2 slop) | [JSON](design-qa-monografic-1440x900.json) |
| URL monografic-destacat 390 × 844 | 2 | 6 (4 quality, 2 slop) | [JSON](design-qa-monografic-destacat-390x844.json) |
| URL monografic-destacat 1440 × 900 | 2 | 5 (3 quality, 2 slop) | [JSON](design-qa-monografic-destacat-1440x900.json) |

| Regla | Veredicto | Motivo |
| --- | --- | --- |
| `low-contrast` ocre #a78b00 sobre papel | defecto confirmado, en contrato | P1 |
| `tight-leading` 1,12–1,29 | decisión intencional | Interlineados de la agencia en Portada, Títol, Subtítol y Entradeta desktop (DESIGN §3, F01, F23) |
| `cramped-padding` en `.obertura` y `.seccio` | falso positivo | El aire lo pone `.contenidor` y el padding de sección; el escaneo de fuente no aplica el CSS |
| `all-caps-body` (33 caracteres) | decisión intencional | «Una col·lecció editorial de Raons», etiqueta en mayúsculas del Figma |
| `overused-font` Inter | decisión intencional | Fuente de marca (D09) |
| `cream-palette` | decisión intencional | Papel de la marca (D09) |

**Anti-slop que no ve el detector:** sin hero intercambiable (la cabecera es el título del tema y su foto, cortada por el color de edición); sin cajas ni sombras en las piezas (filas con divisor); el listado repite una sola fila porque es una colección, no por inercia. Las etiquetas del lateral son los títulos de cada bloque (h2), del Figma. «Monogràfic de l’any» es un campo editable (`destacat_etiqueta`) del Figma, no un eyebrow añadido. La `box-shadow` de la cabecera es relleno de color a todo el ancho sin desenfoque, como en el Artículo.

## 5. Preflight de Taste (62 casillas)

Diales: listado 1 / 1 / 4 (EXPERIENCE), monogràfic 1 / 1 / 4 (READ). Taste está por debajo de D09 (C3): una excepción D09 no es un fallo.

| # | Estado | # | Estado | # | Estado |
| --- | --- | --- | --- | --- | --- |
| 1 Brief declarado | cumple | 22 Muro de logos solo logos | no_aplica | 43 Sin numeración de sección | cumple |
| 2 Diales razonados | cumple | 23 Diversidad de bento | no_aplica | 44 Sin puntos decorativos | cumple |
| 3 Sistema nombrado | cumple | 24 Logos reales | no_aplica | 45 Sin borde arriba y abajo en cada fila | cumple (un solo divisor por pieza) |
| 4 Modo rediseño | no_aplica | 25 Autorrevisión del texto | excepcion D09 (texto del paquete tal cual, con erratas) | 46 Densidad ≤ 25 palabras | excepcion D09 («Sobre aquest monogràfic», texto del paquete) |
| 5 Cero rayas | cumple | 26 Movimiento justificado | cumple (sin animación) | 47 Citas y atribución | no_aplica |
| 6 Sin secciones invertidas | excepcion D09 (bloque destacado y pie oscuros) | 27 Un marquee | no_aplica | 48 Movimiento anunciado | no_aplica |
| 7 Un acento | cumple (amarillo, color de edición) | 28 Navegación ≤ 80 px | excepcion D09 (92) | 49 GSAP sticky | no_aplica |
| 8 Un sistema de radios | cumple | 29 Familias de layout | cumple (cuaderno, filas, destacado) | 50 Sin `scroll` listener | cumple |
| 9 Contraste de botones | cumple (9,84:1) | 30 Bento exacto | no_aplica | 51 Movimiento reducido | cumple (verificado) |
| 10 CTA en una línea | cumple (también a 1024 tras corregir) | 31 Listas largas | cumple (6 contenidos en 2 columnas; recursos máx. 8) | 52 Modo oscuro | excepcion D09 |
| 11 Formularios | no_aplica | 32 Imágenes reales | cumple (fotos del paquete) | 53 Colapso móvil | cumple (320, 390) |
| 12 Serif | no_aplica | 33 Sin etiquetas sobre fotos | cumple (solo la flecha del Figma) | 54 Sin `h-screen` | cumple |
| 13 Paleta premium | no_aplica | 34 Sin créditos decorativos | no_aplica | 55 `useEffect` | no_aplica |
| 14 Itálicas | no_aplica | 35 Sin pies de versión | cumple | 56 Estados vacío/carga/error | cumple (sin destacado, plantilla propia; un solo monogràfic, sin banda); carga no_aplica |
| 15 Cabecera en el viewport | cumple | 36 Sin micro-frases meta | cumple | 57 Tarjetas necesarias | cumple (filas sin caja) |
| 16 Padding superior | cumple (80 / 28) | 37 Sin franja al pie | excepcion D09 (anterior · siguiente, A17) | 58 Iconos | excepcion D09 (sprite propio) |
| 17 ≤ 4 textos arriba | cumple | 38 Sin subtexto flotante | cumple | 59 Movimiento en cliente | no_aplica |
| 18 Eyebrows | excepcion D09 (etiquetas del lateral y «Monogràfic de l’any», del Figma) | 39 Sin barras de puntuación | cumple | 60 Sin tics de IA | excepcion D09 (Inter) |
| 19 Sin cabecera partida | cumple | 40 Sin franjas de hora | cumple | 61 Core Web Vitals | no_verificado |
| 20 Sin zigzag | cumple | 41 Sin indicación de scroll | cumple | 62 Un sistema de diseño | cumple |
| 21 Sin CTA duplicados | cumple | 42 Sin versión arriba | cumple | | |

**Resumen:** 36 cumple, 16 no_aplica, 9 excepcion (D09, A17), 0 fallo, 1 no_verificado (la 61).

## 6. Home y Artículo no cambian

- **Método:** capturas a página completa a 1440 y 390 antes de tocar el framework y después del último cambio, mismo script y 3,5 s de espera.
- **Resultado:** mismos altos (Home 5189 y 5285; Artículo 6864 y 6047). Home 390: idéntica píxel a píxel. Home 1440 y Artículo 1440 y 390: diferencia máxima 16 de 255 (Home) y 6 (Artículo), solo dentro de fotos (rasterizado); 0 píxeles por encima de 30 (el criterio de T1 y T2).
- **Por qué no cambian:** todo lo nuevo son clases nuevas; el logo solo cambia dentro de `.zona-groga`, que la Home, el Artículo, las legales y la 404 no usan.
- Capturas: [home-control-1440](home-control-1440.jpg), [home-control-390](home-control-390.jpg), [article-control-1440](article-control-1440.jpg), [article-control-390](article-control-390.jpg).

## 7. Pendientes

- Revisión de fidelidad independiente: T7 (sesión nueva).
- Decisiones nuevas ([monografics.md](../../monografics.md) §7): «/ monogràfics» como enlace, cabecera del menú móvil, colores de edición.
- P1 de contraste del ocre: abierto en el contrato.
- CWV, texto ampliado, otros navegadores y lector de pantalla: en staging, con el tema.

## T8 · Correcciones de fidelidad (2026-12-16)

Skills: `crear-maqueta-template` (corrección acotada sobre la fuente activa) y `auditar-ui` (solo lo cambiado). Fuentes: [listado](fidelidad-listado.md), [monogràfic](fidelidad-monografic.md) y [con destacado](fidelidad-monografic-destacat.md).

| Punto | Antes | Después |
| --- | --- | --- |
| M1 · Margen lateral de la navegación | Logo en x 52 y último botón hasta x 1388 (el de la Home) frente a 48–1392 del Figma | `.capcalera--seccio` (`--marge-nav: var(--marge)`) en las tres páginas: logo en x 48 y botón hasta x 1392 a 1440 y 1024; móvil igual (20). Home sin cambios |
| M2 · Títulos de las tarjetas del listado en móvil | 28 frente a ≈ 26, sin fila | F79 en §10. Sin cambio visible |
| M3 · Encuadre de la foto del destacado en móvil | El Figma la amplía; la maqueta la recorta por el centro (F12) | F80 en §10 como diferencia aceptada por F12. Sin cambio visible |

Capturas recapturadas (mismas rutas): [monografics-1440](monografics-1440.jpg), [monografics-390](monografics-390.jpg), [monografic-1440](monografic-1440.jpg), [monografic-390](monografic-390.jpg), [monografic-destacat-1440](monografic-destacat-1440.jpg), [monografic-destacat-390](monografic-destacat-390.jpg), [monografic-destacat-1024](monografic-destacat-1024.jpg) y [monografic-destacat-320](monografic-destacat-320.jpg). Detector sobre los tres HTML: mismos resultados que en T3 (JSON sin cambios). Sin scroll horizontal a 1440, 1024, 390 y 320.

No tocado (decisiones de Misha): pie común en móvil (A43), color de las pastillas de anterior · siguiente (A44), título de página a 36 en móvil (A45) y ele geminada (A46).

**Control (las demás no cambian):** capturas a página completa a 1440 y 390 de las 12 maquetas (Home, Artículo, tres legales, 404, índice, tres de Monogràfics, Memòria y Transparència plegada), del commit `a294bf7` servido en el puerto 8018 (ya parado) y de ahora, mismo script de Chrome headless con las imágenes diferidas forzadas, diferencia de píxeles. Iguales: Home, Artículo, legales, 404, índice, Memòria a 1440 y 390 y las tres de Monogràfics a 390. Cambian solo donde se esperaba: la navegación de las tres de Monogràfics a 1440 (zona x 48–1392, y 24–68) y Transparència a 1440 (4 px más alta, por la etiqueta de las tarjetas). Diferencias de pocos píxeles con el Figma no se persiguen (indicación de Misha).
