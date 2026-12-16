> **Vigente · 2026-12-15 · No sustituye a nada.** QA de la Memòria anual (plan sin parar, T4 · Memòria anual), skill `auditar-ui`. Contrato: [DESIGN.md](../../../05-diseno/DESIGN.md) `contract_version: 3` (validado). Brief: [memoria.md](../../../05-diseno/contexto-visual/memoria.md).

# QA de la Memòria anual

**Objetivo:** [memoria.html](../../memoria.html), con [framework.css](../../../06-framework/framework.css) y [framework.js](../../../06-framework/assets/js/framework.js). Documento: [memoria.md](../../memoria.md).

**Entorno:** servidor local en la raíz del proyecto (`http://localhost:8000/`); Chrome headless (DevTools Protocol), `mobile` y táctil emulados por debajo de 1024.

**Independencia:** la ha hecho el mismo constructor (Desarrollador). La comparación con el Figma de este informe es del constructor; la revisión de fidelidad independiente es T7 (sesión nueva).

**Originales leídos:** Impeccable `SKILL.md`, `reference/audit.md`, `reference/craft-floor.md` y `reference/operate.md`; Taste `SKILL.md` entero (generador, por debajo de D09, C3).

## 1. Pruebas

| Prueba | Resultado | Evidencia |
| --- | --- | --- |
| Render | verificado a 1440, 1024, 390 y 320 | [1440](memoria-1440.jpg), [1024](memoria-1024.jpg), [390](memoria-390.jpg), [320](memoria-320.jpg) |
| Comparación con el Figma (constructor) | verificado a 1440 y 390, lado a lado y con bandas: bloques A, B, Fites + navegación y Gràcies iguales al píxel en desktop (640, 640, 1026, 362); datos −9; Projectes +22 (F57). Alto 5827 frente a 5806 y 6249 frente a 6268. Diferencias de móvil: F54–F64 | capturas de trabajo, no guardadas |
| Gráficos desde los datos (A10) | verificado: 8 dibujos; los donuts coinciden con los SVG del paquete. La segunda barra de Pressupost sale al 98 % (349 de 356); el Figma, al 85 % | [1440](memoria-1440.jpg) |
| Valores ilegibles (A20) | verificado: «abc», vacío, «82, -18», «120» con «%», «0» y «356 mil» → sin dibujo y la cifra en texto; los válidos se dibujan | script (página reescrita en el navegador) |
| Sin JS | verificado: 0 dibujos, las 8 cifras y textos se ven; el menú móvil y el visor no abren (las tarjetas enlazan a su proyecto) | [sin JS 390](memoria-sin-js-390.jpg) |
| Scroll horizontal | verificado: `scrollWidth = clientWidth` a 320, 390, 1024 y 1440 | script |
| Barra sticky | verificado: pegada bajo la nav (top 92 en desktop, 72 en móvil). A 320, «PDF» baja de línea: 144 de alto | script, [320](memoria-320.jpg) |
| Texto igual al paquete | verificado: cada línea de `textos-completos` desktop y móvil está en la maqueta (los «01.»–«04.» los pone la lista) | script |
| Visor | verificado (1440): la tarjeta abre el `dialog`, «Projecte 1 de 3», siguiente → «Projecte 2 de 3» con el segundo proyecto; Escape cierra y devuelve el foco a la tarjeta. Por teclado: Enter abre con el foco en «Tancar»; Tab recorre Copiar, anterior, siguiente | script con teclas reales |
| Menú móvil (390) | verificado: Enter abre (`aria-expanded` true), Tab recorre Tancar, Transparència, Monogràfics y el CTA; Escape cierra y devuelve el foco a «Menú» | script con teclas reales |
| Teclado y foco | verificado (1440): logo → Transparència → Monogràfics → «Totes les memòries» → PDF → «Llegir el monogràfic» → «Obrir» → 3 tarjetas → anterior · siguiente → pie. Contorno de 2 px oscuro sobre claro y claro sobre oscuro (F02) | script con Tab real |
| Hover (ratón emulado) | verificado: título de tarjeta subrayado y flecha invertida; círculos de «Obrir», PDF y anterior invertidos; `--accent` del bloque A con relleno amarillo, igual que en el Monogràfic | script |
| Zonas táctiles (390) | verificado: todo ≥ 44 salvo el logo (139 × 24, como la Home) | medida |
| `prefers-reduced-motion: reduce` | verificado: 0 animaciones | emulación |
| Consola y red | verificado: 0 errores, 0 excepciones, 0 respuestas ≥ 400 | log de DevTools |
| Contraste | medido (§3) | |
| Texto ampliado, Safari/Firefox, lector de pantalla, gesto real, Lighthouse/CWV | no_verificado | |

## 2. Audit Health Score (Impeccable `audit.md`)

| # | Dimensión | Nota | Hallazgo clave |
| --- | --- | --- | --- |
| 1 | Accesibilidad | 3 | Ocre en etiquetas de 12 px a 3,0–3,3:1 (pendiente del contrato) |
| 2 | Rendimiento | 3 | Imágenes con `width`/`height` y `lazy` bajo el pliegue; gráfico en SVG ligero. Foto de cabecera de 640 px para 1440 (F64). Sin CWV |
| 3 | Responsive | 3 | Sin desbordes de 320 a 1440; a 320 la barra sticky ocupa 144 |
| 4 | Theming | 4 | Solo clases y tokens del framework: 0 `style=`, 0 `<style>`, 0 px fuera de `:root`; colores del gráfico solo con tokens |
| 5 | Integridad de implementación | 4 | Piezas nuevas genéricas en el framework y en la demo; el gráfico es un módulo con atributos `data-*` |
| **Total** | | **17/20** | **Good** |

**Veredicto de integridad:** pasa. La página reutiliza el destacado, la tarjeta, la lista numerada y anterior · siguiente con variantes, y el gráfico se dibuja desde datos con colores de la marca.

## 3. Hallazgos por gravedad

**P0:** ninguno.

**P1:**
- **Ocre en etiquetas de 12 px** («Memòria anual 2025», las 8 etiquetas de datos, «Reflexió de l’any», «Aquest any a Raons»): 3,26:1 sobre superficie y 3,01:1 sobre papel. Pendiente abierto del contrato, como en Home, Artículo y Monogràfics. Los títulos en ocre son texto grande (≥ 28): pasan 3:1.

**P2:**
- **Barra sticky a 320:** «PDF» baja de línea y la barra fija mide 144 (más la nav, 216 de una pantalla de 568). El Figma no dibuja 320; queda para decidir si a ese ancho deja de ser sticky.
- **Foto de cabecera blanda:** archivo de 640 × 853 para una caja de 1440 × 600 (F64).
- **Enlaces `[pendiente]`** con `href="#"`: PDF, bloques A y B, y del pie (como la Home).

**P3:**
- Logo del móvil a 139 × 24 de zona táctil, como la Home.

**Contrastes medidos** (sobre el fondo efectivo): tinta sobre superficie 14,72:1; secundario sobre superficie 5,90:1 y sobre papel 5,45:1; amarillo sobre oscuro (título y botón del bloque A) 9,91:1; tinta sobre amarillo 9,91:1; ocre sobre oscuro (etiqueta del bloque A) 4,52:1. El anillo de fondo del gráfico (1,25:1) es decorativo: el SVG va `aria-hidden` y el dato está en texto.

## 4. Detector `design-qa` (0.1.6, `--json --no-config`, 2026-12-15, sobre la versión final)

| Objetivo | Exit | Hallazgos | JSON |
| --- | --- | --- | --- |
| Fuente memoria.html | 2 | 37 (35 quality, 2 slop) | [JSON](design-qa-fuente-memoria.json) |
| URL 1440 × 900 | 2 | 19 (17 quality, 2 slop) | [JSON](design-qa-memoria-1440x900.json) |
| URL 390 × 844 | 2 | 14 (12 quality, 2 slop) | [JSON](design-qa-memoria-390x844.json) |

| Regla | Veredicto | Motivo |
| --- | --- | --- |
| `low-contrast` ocre #a78b00 sobre superficie y papel | defecto confirmado, en contrato | P1. En la fuente salen más (25): el escaneo sin render no distingue tamaños ni fondos reales |
| `tight-leading` 1,29 y 1,19 | decisión intencional | Entradeta desktop 24/31 y Subtítol 32/38, de la agencia (DESIGN §3, F23) |
| `cramped-padding` en `.seccio` | falso positivo | El aire lo pone `.contenidor` y el padding de sección; el escaneo de fuente no aplica el CSS |
| `overused-font` Inter | decisión intencional | Fuente de marca (D09) |
| `cream-palette` | decisión intencional | Papel de la marca (D09) |

**Anti-slop que no ve el detector:** sin hero intercambiable (foto real del equipo y bienvenida del año); las cifras no son el patrón «número grande + etiqueta»: cada una lleva su gráfico desde los datos y su texto; sin cajas ni sombras (los datos llevan un divisor, las fites también). Las etiquetas sobre los títulos son campos editables del Figma (`*_etiqueta`), no eyebrows añadidos. El orden imagen derecha, derecha, izquierda es el del Figma.

## 5. Preflight de Taste (62 casillas)

Diales: 1 / 1 / 4 (READ). Taste está por debajo de D09 (C3): una excepción D09 no es un fallo.

| # | Estado | # | Estado | # | Estado |
| --- | --- | --- | --- | --- | --- |
| 1 Brief declarado | cumple | 22 Muro de logos solo logos | no_aplica | 43 Sin numeración de sección | cumple (01–04 es la lista de fites, informa) |
| 2 Diales razonados | cumple | 23 Diversidad de bento | no_aplica | 44 Sin puntos decorativos | cumple |
| 3 Sistema nombrado | cumple | 24 Logos reales | no_aplica | 45 Sin borde arriba y abajo en cada fila | cumple (un divisor por pieza) |
| 4 Modo rediseño | no_aplica | 25 Autorrevisión del texto | excepcion D09 (texto del paquete tal cual) | 46 Densidad ≤ 25 palabras | excepcion D09 (bienvenida de 55 palabras, del paquete) |
| 5 Cero rayas | cumple | 26 Movimiento justificado | cumple (sin animación) | 47 Citas y atribución | no_aplica (la del visor es del framework) |
| 6 Sin secciones invertidas | excepcion D09 (bloque A y pie oscuros) | 27 Un marquee | no_aplica | 48 Movimiento anunciado | no_aplica |
| 7 Un acento | cumple (amarillo) | 28 Navegación ≤ 80 px | excepcion D09 (92) | 49 GSAP sticky | no_aplica |
| 8 Un sistema de radios | cumple | 29 Familias de layout | cumple (centrado, rejilla de datos, dos columnas, tres columnas) | 50 Sin `scroll` listener | cumple (sticky por CSS) |
| 9 Contraste de botones | cumple (9,91:1) | 30 Bento exacto | no_aplica | 51 Movimiento reducido | cumple (verificado) |
| 10 CTA en una línea | cumple (también a 320) | 31 Listas largas | cumple (8 datos en 4 × 2; 4 fites) | 52 Modo oscuro | excepcion D09 |
| 11 Formularios | no_aplica | 32 Imágenes reales | cumple (fotos del paquete) | 53 Colapso móvil | cumple (320, 390) |
| 12 Serif | no_aplica | 33 Sin etiquetas sobre fotos | cumple (solo la flecha del Figma) | 54 Sin `h-screen` | cumple |
| 13 Paleta premium | no_aplica | 34 Sin créditos decorativos | no_aplica | 55 `useEffect` | no_aplica |
| 14 Itálicas | no_aplica | 35 Sin pies de versión | cumple | 56 Estados vacío/carga/error | cumple (A20 probado; «Gràcies» activable; vacíos por el mapeo); carga no_aplica |
| 15 Cabecera en el viewport | cumple | 36 Sin micro-frases meta | cumple | 57 Tarjetas necesarias | cumple (cada tarjeta abre un proyecto) |
| 16 Padding superior | cumple (36 / 20 bajo la barra) | 37 Sin franja al pie | excepcion D09 (anterior · siguiente, A17) | 58 Iconos | excepcion D09 (sprite propio) |
| 17 ≤ 4 textos arriba | cumple | 38 Sin subtexto flotante | cumple | 59 Movimiento en cliente | no_aplica |
| 18 Eyebrows | excepcion D09 (etiquetas del Figma, campos editables) | 39 Sin barras de puntuación | excepcion D09 y A10 (gráficos de datos reales) | 60 Sin tics de IA | excepcion D09 (Inter) |
| 19 Sin cabecera partida | cumple | 40 Sin franjas de hora | cumple | 61 Core Web Vitals | no_verificado |
| 20 Sin zigzag | excepcion D09 (imagen derecha, derecha, izquierda, del Figma) | 41 Sin indicación de scroll | cumple | 62 Un sistema de diseño | cumple |
| 21 Sin CTA duplicados | cumple | 42 Sin versión arriba | cumple | | |

**Resumen:** 34 cumple, 16 no_aplica, 11 excepcion (D09, A10, A17), 0 fallo, 1 no_verificado (la 61).

## 6. Home, Artículo y Monogràfic no cambian

- **Método:** capturas a página completa a 1440 y 390 del último commit (framework sin tocar, servido en otro puerto) y de ahora, mismo script y 3 s de espera. Las capturas previas al cambio se descartaron como referencia: se tomaron antes de forzar la carga de imágenes `lazy` y las fotos del equipo salían vacías.
- **Resultado:** mismos altos (Home 5189 y 5285; Artículo 6864 y 6047; Monogràfic con destacado 3747 y 3759) y 0 píxeles con diferencia mayor de 30 en las seis (el criterio de T1–T3); las diferencias menores son del rasterizado de fotos.
- **Por qué no cambian:** todo lo nuevo son clases y tokens nuevos; `.llista-numerada__text` solo lo usa la Memòria.
- Capturas: [home-control-1440](home-control-1440.jpg), [home-control-390](home-control-390.jpg), [article-control-1440](article-control-1440.jpg), [article-control-390](article-control-390.jpg), [monografic-destacat-control-1440](monografic-destacat-control-1440.jpg), [monografic-destacat-control-390](monografic-destacat-control-390.jpg).

## 7. Pendientes

- Revisión de fidelidad independiente: T7 (sesión nueva).
- Decisiones nuevas ([memoria.md](../../memoria.md) §7): formato de `valors`, texto de las tarjetas, contador del visor, «Memoria» sin acento; y la barra sticky a 320 (P2).
- P1 de contraste del ocre: abierto en el contrato.
- CWV, texto ampliado, otros navegadores y lector de pantalla: en staging, con el tema.

## T8 · Correcciones de fidelidad (2026-12-16)

Skills: `crear-maqueta-template` (corrección acotada sobre la fuente activa) y `auditar-ui` (solo lo cambiado). Fuente: [fidelidad.md](fidelidad.md).

| Punto | Antes | Después |
| --- | --- | --- |
| R1 · Texto de bienvenida en móvil | Entradeta 18/26 frente a ≈ 17/24, sin fila | F81 en §10. Sin cambio visible |
| R2 · Título de bienvenida a 1024 y 320 | «Un any fent ciutat amb la / gent» (1024) y «Un any fent / ciutat amb la / gent» (320) | `text-wrap: pretty` en `.text-centrat__titol`: «Un any fent ciutat amb / la gent» (1024) y «Un any fent / ciutat amb / la gent» (320). 1440 y 390 con los mismos cortes que el Figma. No se usó `balance` porque cambiaba el corte de 1440 |

Capturas recapturadas (mismas rutas): [memoria-1440](memoria-1440.jpg), [memoria-390](memoria-390.jpg), [memoria-1024](memoria-1024.jpg) y [memoria-320](memoria-320.jpg). HTML sin cambios (solo el CSS); 1440 y 390 idénticas a las de antes.

No tocado (decisión de Misha): pie común en móvil (A43).

**Control (las demás no cambian):** capturas a página completa a 1440 y 390 de las 12 maquetas (Home, Artículo, tres legales, 404, índice, tres de Monogràfics, Memòria y Transparència plegada), del commit `a294bf7` servido en el puerto 8018 (ya parado) y de ahora, mismo script de Chrome headless con las imágenes diferidas forzadas, diferencia de píxeles. Iguales: Home, Artículo, legales, 404, índice, Memòria a 1440 y 390 y las tres de Monogràfics a 390. Cambian solo donde se esperaba: la navegación de las tres de Monogràfics a 1440 (zona x 48–1392, y 24–68) y Transparència a 1440 (4 px más alta, por la etiqueta de las tarjetas). Diferencias de pocos píxeles con el Figma no se persiguen (indicación de Misha).
