> **Vigente · 2026-12-15 · No sustituye a nada.** QA del Artículo (plan sin parar, T1 · Maqueta del Artículo), skill `auditar-ui`. Contrato: [DESIGN.md](../../../05-diseno/DESIGN.md) `contract_version: 3` (validado). Brief: [article.md](../../../05-diseno/contexto-visual/article.md).

# QA del Artículo · article.html

**Objetivo:** [article.html](../../article.html), con [framework.css](../../../06-framework/framework.css) y [framework.js](../../../06-framework/assets/js/framework.js). Documento de la plantilla: [article.md](../../article.md).

**Entorno:** servidor local en la raíz del proyecto (`http://localhost:8000/`); Chrome headless (DevTools Protocol), `mobile` emulado por debajo de 1024.

**Independencia:** la ha hecho el mismo constructor (Desarrollador). La fidelidad visual independiente (`revisar-fidelidad-visual`) queda para T7 del plan, en sesión nueva.

**Originales leídos:** Impeccable `SKILL.md`, `reference/audit.md`, `reference/craft-floor.md` y `reference/operate.md`; Taste `SKILL.md` entero (generador, por debajo de D09, C3).

## 1. Pruebas

| Prueba | Resultado | Evidencia |
| --- | --- | --- |
| Render 1440, 1024, 390 y 320 | verificado | [1440](article-1440.jpg), [1024](article-1024.jpg), [390](article-390.jpg), [320](article-320.jpg) |
| Scroll horizontal | verificado: `scrollWidth = clientWidth` a 320, 390, 768, 1024, 1200, 1440 y 1920. El carrusel de medios se desplaza dentro de su caja (deliberado) | script de medida |
| Contenido largo y foto ausente | fallo corregido: a 320, una palabra larga en el título («interdepartamentalment») desbordaba (464 de ancho). Arreglado en el framework con `overflow-wrap: break-word` en los títulos fluidos; repetido: 320 = 320. Sin foto, la caja mantiene su proporción (560 en desktop) sobre `--bg-muted` | inyección en el DOM |
| «Compartir» sticky (1440) | verificado: tras bajar 3000 px queda a 140 de arriba (la nav acaba en 92); `elementFromPoint` da LinkedIn, así que la franja de la cabecera no lo tapa | [compartir-sticky-1440](compartir-sticky-1440.jpg) |
| Copiar enllaç | verificado: copia la URL de la página (portapapeles simulado en headless). Sin aviso visible (pendiente) | script |
| Fondo de la nav | verificado: superficie desde 1024 (`rgb(255,253,247)`), papel en móvil (`rgb(247,244,233)`) | estilo calculado |
| Carrusel de medios (390) | verificado: `scroll-snap` x obligatorio, tarjeta 260, gap 12, foto 260 × 160 | medida |
| Menú móvil (390) | verificado: abre | script |
| Teclado y foco | verificado. Desktop: logo → Transparència → Monogràfics → LinkedIn → Copiar enllaç → pie. Móvil: logo → Menú → LinkedIn → Copiar enllaç. Contorno de 2 px en todos; claro en el pie (F02) | [foco-390](foco-390.png) |
| Zonas táctiles (390) | verificado: LinkedIn y Copiar enllaç a 44 de alto. Excepciones del pie y del logo como la Home (P2) | medida |
| `prefers-reduced-motion: reduce` | verificado: 0 animaciones y 0 transiciones | emulación de media |
| Sin JS | verificado: todo el contenido se ve (alto 6047 a 390), 0 imágenes rotas. El menú móvil no abre y Copiar enllaç no hace nada | `setScriptExecutionDisabled` |
| Consola y red | verificado: 0 errores, 0 excepciones, 0 imágenes rotas | log de DevTools |
| Contraste | medido en render (sección 3) | |
| Texto ampliado, Safari/Firefox, lector de pantalla, gesto real en móvil, Lighthouse/CWV | no_verificado | |

**Posiciones frente al Figma:** desktop, «Compartir» a 140 (Figma 132), pie a 6532 (6512), alto 6864 (6836). Móvil, alto 6047 (5900). Causas en [article.md](../../article.md) §6 y F33–F40.

## 2. Audit Health Score (Impeccable `audit.md`)

| # | Dimensión | Nota | Hallazgo clave |
| --- | --- | --- | --- |
| 1 | Accesibilidad | 3 | Ocre de las etiquetas de 12 px a 3,0–3,3:1 (pendiente del contrato) |
| 2 | Rendimiento | 3 | Imagen de cabecera sin `lazy`, el resto `lazy`; sin librerías. Sin CWV |
| 3 | Responsive | 3 | Sin desbordes de 320 a 1920 tras la corrección; zonas táctiles del pie como la Home |
| 4 | Theming | 4 | Solo clases y tokens del framework: 0 `style=`, 0 `<style>` |
| 5 | Integridad de implementación | 4 | Componentes genéricos (`.lectura`, `.media`, `.cita`…), ninguno con nombre de página |
| **Total** | | **17/20** | **Good** |

## 3. Hallazgos por gravedad

**P0:** ninguno.

**P1** (del contrato, ya abierto): **ocre en etiquetas de 12 px** («Compartir», subtítulos). 3,26:1 sobre superficie, 3,31:1 sobre blanco y 3,01:1 sobre papel. El título de sección en ocre (48 / 28) es texto grande y pasa (3:1). Texto: tinta 13,6–15,0:1; secundario 5,45–6,0:1.

**P2:**
- **Vídeo sin reproducción:** el bloque se ve como imagen con pie «Vídeo · …». Falta vídeo e icono (decisión pendiente).
- **Zonas táctiles** del pie y del logo móvil, como la Home.
- **Sin JS**, el menú móvil no abre (mismos destinos en el pie).

**P3:**
- Copiar enllaç sin aviso «Copiat» (decisión pendiente) y sin efecto sin JS.
- Textos alternativos vacíos: el paquete no los da (en WordPress, del adjunto).

## 4. Detector `design-qa` (0.1.6, `--json --no-config`, 2026-12-15, sobre la versión final)

| Objetivo | Exit | Hallazgos | JSON |
| --- | --- | --- | --- |
| Fuente HTML | 2 | 22 (19 quality, 3 slop) | [design-qa-fuente.json](design-qa-fuente.json) |
| URL 390 × 844 | 2 | 9 (6 quality, 3 slop) | [design-qa-390x844.json](design-qa-390x844.json) |
| URL 1440 × 900 | 2 | 22 (19 quality, 3 slop) | [design-qa-1440x900.json](design-qa-1440x900.json) |

| Regla | Veredicto | Motivo |
| --- | --- | --- |
| `low-contrast` ocre #a78b00 | defecto confirmado, en contrato | P1 |
| `tight-leading` 1,29 y 1,19 | decisión intencional | Entradeta 24/31 y Subtítol 32/38 de la agencia (DESIGN, F01) |
| `line-length` ~85–87 | decisión intencional | Panel de lectura de 996, el del Figma |
| `em-dash-overuse` (18) | decisión intencional | Prefijos de relleno del paquete («Cos de text —»…), D09; pendientes de Misha |
| `overused-font` Inter | decisión intencional | Fuente de marca (D09) |
| `cream-palette` | decisión intencional | Papel de la marca (D09) |
| `first-viewport-column-overflow` (390) | falso positivo | En móvil `.quadern` es una sola columna: «Compartir» va encima del panel, no al lado |

**Anti-slop que no ve el detector:** sin barra de progreso, índice, tiempo de lectura ni relacionados; ni tarjetas, ni bento, ni glass. La `box-shadow` de la cabecera es solo relleno de color sin desenfoque (fondo a todo el ancho), no una sombra visible. Un solo carril de lectura, como el Figma.

## 5. Preflight de Taste (62 casillas)

Diales: DESIGN_VARIANCE 1, MOTION_INTENSITY 1, VISUAL_DENSITY 3. Taste está por debajo de D09 (C3): una excepción D09 no es un fallo.

| # | Estado | # | Estado | # | Estado |
| --- | --- | --- | --- | --- | --- |
| 1 Brief declarado | cumple | 22 Muro de logos solo logos | no_aplica | 43 Sin numeración de sección | cumple (la lista «Claus» es contenido) |
| 2 Diales razonados | cumple | 23 Diversidad de bento | no_aplica | 44 Sin puntos decorativos | cumple |
| 3 Sistema nombrado | cumple | 24 Logos reales | no_aplica | 45 Sin borde arriba y abajo en cada fila | cumple (solo entre elementos) |
| 4 Modo rediseño | no_aplica | 25 Autorrevisión del texto | cumple (paquete tal cual) | 46 Densidad ≤ 25 palabras | excepcion D09 (artículo, texto del paquete) |
| 5 Cero rayas | excepcion D09 (18, prefijos del paquete) | 26 Movimiento justificado | cumple (sin animación) | 47 Citas y atribución | cumple (2–3 líneas; atribución sin raya) |
| 6 Sin secciones invertidas | excepcion D09 (pie oscuro) | 27 Un marquee | no_aplica | 48 Movimiento anunciado | no_aplica |
| 7 Un acento | cumple | 28 Navegación ≤ 80 px | excepcion D09 (92) | 49 GSAP sticky | no_aplica |
| 8 Un sistema de radios | cumple | 29 Familias de layout | no_aplica (una sola columna de lectura) | 50 Sin `scroll` listener | cumple (sticky en CSS) |
| 9 Contraste de botones | cumple | 30 Bento exacto | no_aplica | 51 Movimiento reducido | cumple (verificado) |
| 10 CTA en una línea | cumple | 31 Listas largas | cumple (5 elementos) | 52 Modo oscuro | excepcion D09 |
| 11 Formularios | no_aplica | 32 Imágenes reales | cumple | 53 Colapso móvil | cumple (320, 390) |
| 12 Serif | no_aplica | 33 Sin etiquetas sobre fotos | cumple | 54 Sin `h-screen` | cumple |
| 13 Paleta premium | no_aplica | 34 Sin créditos decorativos | cumple (pies de contenido editables) | 55 `useEffect` | no_aplica |
| 14 Itálicas | no_aplica | 35 Sin pies de versión | cumple | 56 Estados vacío/carga/error | cumple (largo y foto ausente probados); carga/error no_aplica |
| 15 Cabecera en el viewport | excepcion D09 (título en 3 líneas, como el Figma; sin CTA) | 36 Sin micro-frases meta | cumple | 57 Tarjetas necesarias | cumple (ninguna) |
| 16 Padding superior | cumple (48) | 37 Sin franja al pie | cumple | 58 Iconos | excepcion D09 (sprite propio) |
| 17 ≤ 4 textos arriba | cumple (título, fecha, entradilla) | 38 Sin subtexto flotante | cumple | 59 Movimiento en cliente | no_aplica |
| 18 Eyebrows | excepcion D09 («Compartir» y subtítulos ocre) | 39 Sin barras de puntuación | cumple | 60 Sin tics de IA | excepcion D09 (Inter) |
| 19 Sin cabecera partida | cumple | 40 Sin franjas de hora | cumple (la fecha es dato) | 61 Core Web Vitals | no_verificado |
| 20 Sin zigzag | cumple | 41 Sin indicación de scroll | cumple | 62 Un sistema de diseño | cumple |
| 21 Sin CTA duplicados | cumple | 42 Sin versión arriba | cumple | | |

**Resumen:** 37 cumple, 15 no_aplica, 9 excepcion D09, 0 fallo, 1 no_verificado (la 61).

## 6. La Home no cambia

- **Contra el framework de HEAD:** Home a 390 y 1440 con el framework nuevo frente a una copia de HEAD servida aparte: mismos altos (5285 y 5189), diferencia máxima 20 y 18 (ruido de JPEG), 0 píxeles por encima de 30. Repetido después de la corrección de palabras largas. Capturas: [home-control-1440](home-control-1440.jpg), [home-control-390](home-control-390.jpg).
- **Contra las capturas de [qa/home/](../home/):** son anteriores a H03 y F09b (390: 5265 frente a 5285). Las diferencias vienen de esos commits, no de T1.

## 7. Pendientes

- Fidelidad independiente (`revisar-fidelidad-visual`), T7 del plan.
- Decisiones nuevas: «03 Final», vídeo (fuente e icono) y aviso «Copiat» ([article.md](../../article.md) §7).
- P1 de contraste y F33–F40 en [framework-ui.md](../../../06-framework/framework-ui.md) §10.
- CWV, texto ampliado, otros navegadores y lector de pantalla: en staging, con el tema.

## T8 · Correcciones de fidelidad (2026-12-16)

Skills: `crear-maqueta-template` (corrección acotada sobre la fuente activa) y `auditar-ui` (solo lo cambiado). Fuente: [fidelidad.md](fidelidad.md).

| Punto | Antes | Después |
| --- | --- | --- |
| A1 · Pie de la foto de cabecera en móvil | 12 frente a ≈ 9–10 del Figma, solo citado en [article.md](../../article.md) §6 | Registrado en [framework-ui.md](../../../06-framework/framework-ui.md) §10 como F78 · Pie de la foto de cabecera del artículo en móvil. Sin cambio visible |

No tocado (decisión de Misha): reparto de columnas del pie común en móvil (A43).

**Control (las demás no cambian):** capturas a página completa a 1440 y 390 de las 12 maquetas (Home, Artículo, tres legales, 404, índice, tres de Monogràfics, Memòria y Transparència plegada), del commit `a294bf7` servido en el puerto 8018 (ya parado) y de ahora, mismo script de Chrome headless con las imágenes diferidas forzadas, diferencia de píxeles. Iguales: Home, Artículo, legales, 404, índice, Memòria a 1440 y 390 y las tres de Monogràfics a 390. Cambian solo donde se esperaba: la navegación de las tres de Monogràfics a 1440 (zona x 48–1392, y 24–68) y Transparència a 1440 (4 px más alta, por la etiqueta de las tarjetas). Diferencias de pocos píxeles con el Figma no se persiguen (indicación de Misha).
