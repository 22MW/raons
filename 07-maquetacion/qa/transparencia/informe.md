> **Vigente · 2026-12-15 · No sustituye a nada.** QA de Transparència (plan sin parar, T5 · Transparència), skill `auditar-ui`. Contrato: [DESIGN.md](../../../05-diseno/DESIGN.md) `contract_version: 3` (validado). Brief: [transparencia.md](../../../05-diseno/contexto-visual/transparencia.md).

# QA de Transparència

**Objetivo:** [transparencia.html](../../transparencia.html), con [framework.css](../../../06-framework/framework.css) y [framework.js](../../../06-framework/assets/js/framework.js). Documento: [transparencia.md](../../transparencia.md).

**Entorno:** servidor local en la raíz del proyecto (`http://localhost:8000/`); Chrome headless (DevTools Protocol), `mobile` y táctil emulados por debajo de 1024.

**Independencia:** la ha hecho el mismo constructor (Desarrollador). La comparación con el Figma es del constructor; la revisión de fidelidad independiente es T7 (sesión nueva).

**Originales leídos:** Impeccable (detector `design-qa` y playbooks de `auditar-ui`); Taste `SKILL.md` entero (generador, por debajo de D09, C3).

## 1. Pruebas

| Prueba | Resultado | Evidencia |
| --- | --- | --- |
| Render de los estados | verificado: plegado, apartados abiertos y todo abierto a 1440; plegado y todo abierto a 390; índice flotante abierto | [plegado 1440](transparencia-plegat-1440.jpg), [apartados 1440](transparencia-apartats-oberts-1440.jpg), [abierto 1440](transparencia-obert-1440.jpg), [plegado 390](transparencia-plegat-390.jpg), [abierto 390](transparencia-obert-390.jpg), [índice 390](transparencia-index-390.jpg) |
| Otros anchos | verificado a 1024 y 320 (plegado) | [1024](transparencia-1024.jpg), [320](transparencia-320.jpg) |
| Comparación con el Figma (constructor) | verificado a 1440 y 390 con recortes lado a lado y medidas: cabecera desktop acaba en 899 (Figma 900); apartado plegado 224 (Figma 224). Altos en [transparencia.md](../../transparencia.md) §6; diferencias en F65–F77 | capturas de trabajo, no guardadas |
| Acordeón | verificado: todo plegado al cargar; abrir apartado y subapartado cambia `aria-expanded` y el icono +/−; varios abiertos a la vez; `#equip` en la URL abre Equip (`aria-expanded="true"`, queda bajo la nav) | script |
| Índice | verificado: desktop sticky con el actual en amarillo; móvil, botón fijo abajo a la izquierda (a 840 de 900) que abre los chips (`index--obert`, `aria-expanded="true"`) | [índice 390](transparencia-index-390.jpg) |
| Sin JS | verificado: todo abierto (alto igual al de todo abierto: 15076 y 15278), índice móvil sin pintar; solo el botón del índice queda `hidden` | [sin JS 390](transparencia-sin-js-390.jpg) |
| Scroll horizontal | verificado: `scrollWidth = clientWidth` a 320, 390, 1024 y 1440, con todo abierto | script |
| Teclado y foco | verificado (1440): logo → Transparència → Monogràfics → 8 enlaces del índice → botones de los apartados → tarjetas de año. Contorno de 2 px oscuro sobre claro y claro sobre oscuro (F02) | script con Tab real |
| Consola y red | verificado: 0 errores y 0 excepciones en todas las capturas | log de DevTools |
| Motion | verificado en el CSS: 0 `transition` y 0 `animation` nuevos | lectura |
| Contraste | medido (§3) | |
| Hover con ratón de las piezas nuevas, Esc y clic fuera del índice con teclas reales, búsqueda del navegador en un panel plegado (`until-found`), texto ampliado, Safari/Firefox, lector de pantalla, Lighthouse/CWV | no_verificado | |

## 2. Audit Health Score (Impeccable `audit.md`)

| # | Dimensión | Nota | Hallazgo clave |
| --- | --- | --- | --- |
| 1 | Accesibilidad | 3 | Ocre en texto pequeño a 3,0–3,3:1 (pendiente del contrato); botón del índice sin icono visible (A40) |
| 2 | Rendimiento | 3 | Imágenes con `width`/`height` y `lazy`; un solo `IntersectionObserver`. Sin CWV |
| 3 | Responsive | 3 | Sin desbordes de 320 a 1440; tabla en dos líneas en móvil |
| 4 | Theming | 4 | Solo clases y tokens del framework: 0 `style=`, 0 `<style>`, 0 px fuera de `:root` |
| 5 | Integridad de implementación | 4 | Piezas nuevas genéricas en el framework y en la demo; JS por `data-*` y `aria-expanded` |
| **Total** | | **17/20** | **Good** |

**Veredicto de integridad:** pasa. La página reutiliza cuaderno, media, recurso, pastilla, círculos y lista numerada con variantes; las formas de fila son una sola pieza con modificadores.

## 3. Hallazgos por gravedad

**P0:** ninguno.

**P1:**
- **Ocre en texto pequeño:** nombres de fila, años y grupos en ocre a 18 en móvil y etiquetas de 12: 3,01:1 sobre papel y 3,26:1 sobre superficie. Pendiente abierto del contrato, como en el resto de plantillas. Los títulos en ocre (≥ 24) pasan 3:1.
- **Pastilla ocre** (PDF, 12 px): texto claro sobre ocre a 3,26:1. Viene del Figma; mismo pendiente.

**P2:**
- **Botón del índice flotante sin icono** (A40): se ve como un círculo amarillo vacío; tiene nombre accesible.
- **Enlaces `[pendiente]`** con `href="#"`: PDF de documentos y CV.

**P3:**
- Línea larga (~90 caracteres) en la entradilla de la cabecera desktop: ancho del Figma.

**Contrastes medidos:** tinta sobre amarillo 9,91:1 (tarjetas de año); amarillo sobre oscuro 9,91:1 (título de Memòries); secundario sobre superficie 5,90:1 y sobre papel 5,45:1.

## 4. Detector `design-qa` (2026-12-16, sobre la versión final)

| Objetivo | Exit | Hallazgos | JSON |
| --- | --- | --- | --- |
| Fuente transparencia.html | 2 | 75 (73 quality, 2 slop) | [JSON](design-qa-fuente-transparencia.json) |
| URL 1440 × 900 | 2 | 58 (56 quality, 2 slop) | [JSON](design-qa-transparencia-1440x900.json) |
| URL 390 × 844 | 2 | 60 (58 quality, 2 slop) | [JSON](design-qa-transparencia-390x844.json) |

| Regla | Veredicto | Motivo |
| --- | --- | --- |
| `low-contrast` ocre #a78b00 y pastilla ocre | defecto confirmado, en contrato | P1. Incluye títulos grandes en ocre, que sí pasan 3:1 |
| `tight-leading` | decisión intencional | Entradeta 24/31 y Subtítol 32/38 de la agencia (DESIGN §3, F23) |
| `cramped-padding` en `.apartat` | falso positivo | El fondo sigue a todo el ancho y el texto lleva el margen del cuaderno |
| `heading-rhythm` (desktop) | decisión intencional | Ritmo de títulos del Figma |
| `line-length` | P3 | Entradilla de la cabecera a 996, del Figma |
| `overused-font` Inter, `cream-palette` | decisión intencional | Marca (D09) |

**Anti-slop que no ve el detector:** sin hero intercambiable (cabecera de texto con línea de tiempo real); sin cajas ni sombras: filas con divisores finos; las tarjetas solo están donde enlazan (memorias).

## 5. Preflight de Taste (62 casillas)

Diales: 1 / 1 / 6 (OPERATE). Taste está por debajo de D09 (C3): una excepción D09 no es un fallo.

| # | Estado | # | Estado | # | Estado |
| --- | --- | --- | --- | --- | --- |
| 1 Brief declarado | cumple | 22 Muro de logos | no_aplica | 43 Sin numeración de sección | cumple (los números son de la lista de admisión) |
| 2 Diales razonados | cumple | 23 Bento | no_aplica | 44 Sin puntos decorativos | excepcion D09 (puntos de la línea de tiempo, del Figma) |
| 3 Sistema nombrado | cumple | 24 Logos reales | no_aplica | 45 Sin borde arriba y abajo en cada fila | cumple (un divisor por fila) |
| 4 Modo rediseño | no_aplica | 25 Autorrevisión del texto | excepcion D09 (texto del paquete) | 46 Densidad ≤ 25 palabras | excepcion D09 (textos del paquete) |
| 5 Cero rayas | cumple | 26 Movimiento justificado | cumple (sin animación) | 47 Citas | no_aplica |
| 6 Sin secciones invertidas | excepcion D09 (Memòries y pie oscuros) | 27 Un marquee | no_aplica | 48 Movimiento anunciado | no_aplica |
| 7 Un acento | cumple (amarillo; ocre de la marca) | 28 Navegación ≤ 80 px | excepcion D09 (92) | 49 GSAP sticky | no_aplica |
| 8 Un sistema de radios | cumple (12 nuevo, de la agencia) | 29 Familias de layout | cumple (cuaderno, filas, tarjetas, tabla) | 50 Sin `scroll` listener | cumple (`IntersectionObserver`) |
| 9 Contraste de botones | cumple (9,91:1) | 30 Bento exacto | no_aplica | 51 Movimiento reducido | cumple (sin animación) |
| 10 CTA en una línea | cumple | 31 Listas largas | cumple (plegadas por apartado) | 52 Modo oscuro | excepcion D09 |
| 11 Formularios | no_aplica | 32 Imágenes reales | cumple (foto y dibujos del paquete) | 53 Colapso móvil | cumple (320, 390) |
| 12 Serif | no_aplica | 33 Sin etiquetas sobre fotos | cumple | 54 Sin `h-screen` | cumple |
| 13 Paleta premium | no_aplica | 34 Sin créditos decorativos | no_aplica | 55 `useEffect` | no_aplica |
| 14 Itálicas | no_aplica | 35 Sin pies de versión | cumple | 56 Estados vacío/carga/error | cumple (vacíos por el mapeo; sin JS todo abierto); carga no_aplica |
| 15 Cabecera en el viewport | cumple | 36 Sin micro-frases meta | cumple | 57 Tarjetas necesarias | cumple (cada tarjeta abre una memoria) |
| 16 Padding superior | cumple | 37 Sin franja al pie | cumple | 58 Iconos | excepcion D09 (sprite propio; falta el de menú, A40) |
| 17 ≤ 4 textos arriba | excepcion D09 (cabecera del Figma) | 38 Sin subtexto flotante | cumple | 59 Movimiento en cliente | no_aplica |
| 18 Eyebrows | excepcion D09 («Origen i història», campo editable) | 39 Sin barras de puntuación | cumple | 60 Sin tics de IA | excepcion D09 (Inter) |
| 19 Sin cabecera partida | cumple | 40 Sin franjas de hora | cumple | 61 Core Web Vitals | no_verificado |
| 20 Sin zigzag | cumple | 41 Sin indicación de scroll | cumple | 62 Un sistema de diseño | cumple |
| 21 Sin CTA duplicados | cumple | 42 Sin versión arriba | cumple | | |

**Resumen:** 35 cumple, 16 no_aplica, 10 excepcion (D09), 0 fallo, 1 no_verificado (la 61).

## 6. Home, Artículo, Monogràfic y Memòria no cambian

- **Método:** capturas a página completa a 1440 y 390 del último commit (`7561ded`, servido en el puerto 8011, ya parado) y de ahora, mismo script y carga forzada de imágenes `lazy`.
- **Resultado:** mismos altos (Home 5189 y 5285; Artículo 6864 y 6047; Monogràfic con destacado 3747 y 3759; Memòria 5827 y 6249) y 0 píxeles con diferencia mayor de 30 en las ocho.
- **Por qué no cambian:** todo lo nuevo son clases y tokens nuevos.
- Capturas: [home-control-1440](home-control-1440.jpg), [home-control-390](home-control-390.jpg), [article-control-1440](article-control-1440.jpg), [article-control-390](article-control-390.jpg), [monografic-destacat-control-1440](monografic-destacat-control-1440.jpg), [monografic-destacat-control-390](monografic-destacat-control-390.jpg), [memoria-control-1440](memoria-control-1440.jpg), [memoria-control-390](memoria-control-390.jpg).

## 7. Pendientes

- Revisión de fidelidad independiente: T7 (sesión nueva).
- Decisiones nuevas ([transparencia.md](../../transparencia.md) §7): A39, A40, ancho de la entradilla, filas de Subvencions y `.boto--actual`.
- P1 de contraste del ocre: abierto en el contrato.
- Hover de las piezas nuevas, CWV, texto ampliado, otros navegadores y lector de pantalla: sin probar.

## T8 · Correcciones de fidelidad (2026-12-16)

Skills: `crear-maqueta-template` (corrección acotada sobre la fuente activa) y `auditar-ui` (solo lo cambiado). Fuente: [fidelidad.md](fidelidad.md).

| Punto | Antes | Después |
| --- | --- | --- |
| T1 · Dibujos de los eixos de Metodologia | Cuadrados blancos de 124 × 124 sobre la banda crema (PNG `04-…` a `09-…` sin transparencia) | `.fila__dibuix--fos` (`mix-blend-mode: multiply`, como `.logotip`) en los seis: el dibujo queda sobre el fondo. Archivos del paquete sin tocar |
| T2 · Tabla de Subvencions | Cabecera pegada a la entradilla: de tinta a tinta ≈ 5 en desktop (Figma ≈ 35) y ≈ 3 hasta la línea en móvil (Figma ≈ 22) | `.subapartat__intro + .taula` a `--files-espai` (16 → 32), como las filas: ≈ 37 y ≈ 19 |
| T3 · «Memòria» de las tarjetas de año | Cos 16 en desktop, 66 de ancho (Figma ≈ 78) | `t-cos t-cos-gran@d`: 19 desde 1024, 79 de ancho. Móvil igual |
| T4 · Índice al cargar | Sin ver: las capturas de página completa marcaban otro apartado | Ventana real de 900: «Fonaments» marcado a 1440 y a 1024 ([1440 × 900](transparencia-inici-1440x900.jpg), [1024 × 900](transparencia-inici-1024x900.jpg)) |

Capturas recapturadas (mismas rutas): [plegat-1440](transparencia-plegat-1440.jpg), [plegat-390](transparencia-plegat-390.jpg), [obert-1440](transparencia-obert-1440.jpg), [obert-390](transparencia-obert-390.jpg), [apartats-oberts-1440](transparencia-apartats-oberts-1440.jpg), [1024](transparencia-1024.jpg) y [sin-js-390](transparencia-sin-js-390.jpg); nuevas las dos de T4. Detector (fuente, 1440 × 900 y 390 × 844): mismos resultados que en T5 (JSON sin cambios). Sin scroll horizontal a 1440, 1024, 390 y 320; consola sin errores.

No tocado (decisión de Misha): ele geminada (A46). Las pruebas de editabilidad con más y menos elementos (pendiente de T5) no entraban en este encargo.

**Control (las demás no cambian):** capturas a página completa a 1440 y 390 de las 12 maquetas (Home, Artículo, tres legales, 404, índice, tres de Monogràfics, Memòria y Transparència plegada), del commit `a294bf7` servido en el puerto 8018 (ya parado) y de ahora, mismo script de Chrome headless con las imágenes diferidas forzadas, diferencia de píxeles. Iguales: Home, Artículo, legales, 404, índice, Memòria a 1440 y 390 y las tres de Monogràfics a 390. Cambian solo donde se esperaba: la navegación de las tres de Monogràfics a 1440 (zona x 48–1392, y 24–68) y Transparència a 1440 (4 px más alta, por la etiqueta de las tarjetas). Diferencias de pocos píxeles con el Figma no se persiguen (indicación de Misha).
