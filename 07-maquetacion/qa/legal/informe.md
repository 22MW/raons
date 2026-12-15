> **Vigente · 2026-12-15 · No sustituye a nada.** QA de las páginas legales y la 404 (plan sin parar, T2 · Legales y 404), skill `auditar-ui`. Contrato: [DESIGN.md](../../../05-diseno/DESIGN.md) `contract_version: 3` (validado). Brief: [legal.md](../../../05-diseno/contexto-visual/legal.md).

# QA de las legales y la 404

**Objetivo:** [avis-legal.html](../../avis-legal.html), [politica-de-privadesa.html](../../politica-de-privadesa.html), [politica-de-cookies.html](../../politica-de-cookies.html) y [404.html](../../404.html), con [framework.css](../../../06-framework/framework.css) y [framework.js](../../../06-framework/assets/js/framework.js). Documento: [legal.md](../../legal.md).

**Entorno:** servidor local en la raíz del proyecto (`http://localhost:8000/`); Chrome headless (DevTools Protocol), `mobile` y táctil emulados por debajo de 1024.

**Independencia:** la ha hecho el mismo constructor (Desarrollador). Sin revisión de fidelidad: no hay Figma de estas páginas.

**Originales leídos:** Impeccable `SKILL.md`, `reference/audit.md`, `reference/craft-floor.md` y `reference/operate.md`; Taste `SKILL.md` entero (generador, por debajo de D09, C3).

## 1. Pruebas

| Prueba | Resultado | Evidencia |
| --- | --- | --- |
| Render | verificado: Avís legal a 1440, 1024, 390 y 320; 404 a 1440 y 390; Cookies a 390 y Privadesa a 1440 | [avis-legal-1440](avis-legal-1440.jpg), [-1024](avis-legal-1024.jpg), [-390](avis-legal-390.jpg), [-320](avis-legal-320.jpg), [404-1440](404-1440.jpg), [404-390](404-390.jpg), [cookies-390](politica-de-cookies-390.jpg), [privadesa-1440](politica-de-privadesa-1440.jpg) |
| Scroll horizontal | verificado: `scrollWidth = clientWidth` en las 4 páginas a 320, 390, 768, 1024 y 1440 | script de medida |
| Texto igual al original | verificado: comparación palabra a palabra con raons.coop; solo cambia lo listado en [legal.md](../../legal.md) §4 | script |
| Panel en su columna (1440) | verificado: el texto empieza a 396 con 996 de ancho, como el panel del Artículo | medida |
| Franja de cabecera (1440) | verificado: 48 arriba y 48 debajo del título | estilo calculado |
| 404 en pantalla alta (1440 × 900) | verificado: el fondo oscuro del pie llega al final de la pantalla | [404-1440](404-1440.jpg) |
| Negrita | verificado: `strong` a 500 | estilo calculado |
| Menú móvil (390) | verificado en Avís legal y 404: abre, cierra y devuelve el foco a «Menú» | script |
| Teclado y foco | verificado. Avís legal desktop: logo → Transparència → Monogràfics → enlaces del texto → pie. 404: logo → (Menú) → Home → pie. Contorno de 2 px en todos; claro en el pie (F02) | script con Tab real |
| Zonas táctiles (390) | verificado: Menú y Home a 44 de alto. Enlaces dentro del texto a 21 de alto (excepción de WCAG 2.5.8 para enlaces en una frase). Pie y logo, como la Home | medida |
| `prefers-reduced-motion: reduce` | verificado: 0 animaciones y 0 transiciones | emulación |
| Sin JS | verificado: todo el contenido se ve; el menú móvil no abre | `setScriptExecutionDisabled` |
| Consola y red | verificado: 0 errores, 0 excepciones, 0 recursos rotos | log de DevTools |
| Contraste | medido en render (§3) | |
| Hover de los enlaces del texto | regla presente (`.lectura__cos a:hover`); el subrayado con ratón real no_verificado | CSSOM |
| Texto ampliado, Safari/Firefox, lector de pantalla, gesto real, Lighthouse/CWV | no_verificado | |

## 2. Audit Health Score (Impeccable `audit.md`)

| # | Dimensión | Nota | Hallazgo clave |
| --- | --- | --- | --- |
| 1 | Accesibilidad | 2 | Enlaces del texto que no se distinguen en reposo (1.4.1) y ocre de 12 px a 3,0–3,3:1 |
| 2 | Rendimiento | 4 | Sin imágenes ni librerías; solo fuentes y el CSS del framework. Sin CWV |
| 3 | Responsive | 3 | Sin desbordes de 320 a 1440; zonas táctiles del pie como la Home |
| 4 | Theming | 4 | Solo clases y tokens del framework: 0 `style=`, 0 `<style>` |
| 5 | Integridad de implementación | 4 | Reutiliza el cuerpo del Artículo; lo nuevo es una variante genérica (`.lectura--text`) y reglas de base |
| **Total** | | **17/20** | **Good** |

**Veredicto de integridad:** pasa. Las páginas son el Artículo sin lateral ni imagen, con el mismo sistema de texto; la 404 es una sección de la Home.

## 3. Hallazgos por gravedad

**P0:** ninguno.

**P1:**
- **Enlaces dentro del texto** (`info@raons.coop`, «Panell de cookies»): mismo color que el texto (14,98:1) y sin subrayado hasta el hover. No se distinguen sin ratón (WCAG 1.4.1). Decisión nueva para Misha ([legal.md](../../legal.md) §7); propuesta: subrayado siempre en `.lectura__cos`.
- **Ocre en etiquetas de 12 px** (títulos de apartado): 3,31:1 sobre blanco y 3,01:1 sobre papel. Pendiente abierto del contrato, como en Home y Artículo. El título de documento en ocre (48 / 28) es texto grande y pasa (3:1).

**P2:**
- Contenido pendiente en Política de cookies: tablas y panel (decisión nueva).
- Zonas táctiles del pie y del logo móvil, como la Home. Sin JS, el menú móvil no abre (mismos destinos en el pie).

**P3:**
- Lista con viñeta y sangría del navegador (40 px): legible y sin conflicto, pero no tematizada.
- La 404 lleva `[pendiente: texto de la 404]`.

## 4. Detector `design-qa` (0.1.6, `--json --no-config`, 2026-12-15, sobre la versión final)

| Objetivo | Exit | Hallazgos | JSON |
| --- | --- | --- | --- |
| Fuente avis-legal.html | 2 | 32 (30 quality, 2 slop) | [JSON](design-qa-fuente-avis-legal.json) |
| Fuente politica-de-privadesa.html | 2 | 63 (61 quality, 2 slop) | [JSON](design-qa-fuente-politica-de-privadesa.json) |
| Fuente politica-de-cookies.html | 2 | 43 (41 quality, 2 slop) | [JSON](design-qa-fuente-politica-de-cookies.json) |
| Fuente 404.html | 2 | 3 (1 quality, 2 slop) | [JSON](design-qa-fuente-404.json) |
| URL avis-legal 390 × 844 | 2 | 9 (7 quality, 2 slop) | [JSON](design-qa-avis-legal-390x844.json) |
| URL avis-legal 1440 × 900 | 2 | 46 (44 quality, 2 slop) | [JSON](design-qa-avis-legal-1440x900.json) |
| URL 404 390 × 844 | 2 | 2 (slop) | [JSON](design-qa-404-390x844.json) |
| URL 404 1440 × 900 | 2 | 2 (slop) | [JSON](design-qa-404-1440x900.json) |

| Regla | Veredicto | Motivo |
| --- | --- | --- |
| `low-contrast` ocre #a78b00 | defecto confirmado, en contrato | P1 (en la 404, la etiqueta del menú móvil) |
| `tight-leading` 1,29 | decisión intencional | Entradeta 24/31 de la agencia (DESIGN §3, F01) |
| `line-length` ~87–92 | decisión intencional | Panel de lectura de 996, el del Artículo |
| `overused-font` Inter | decisión intencional | Fuente de marca (D09) |
| `cream-palette` | decisión intencional | Papel de la marca (D09) |

El detector no ve el P1 de los enlaces: lo da la medida en render.

**Anti-slop que no ve el detector:** sin índice, acordeones, tarjetas ni «volver arriba»; ningún adorno. Las etiquetas ocre son los títulos reales del texto legal, no eyebrows añadidos. La `box-shadow` del pie es solo relleno de color sin desenfoque (como la de la cabecera de lectura), no una sombra visible.

## 5. Preflight de Taste (62 casillas)

Diales: legales 1 / 1 / 3, 404 1 / 1 / 2. Taste está por debajo de D09 (C3): una excepción D09 no es un fallo.

| # | Estado | # | Estado | # | Estado |
| --- | --- | --- | --- | --- | --- |
| 1 Brief declarado | cumple | 22 Muro de logos solo logos | no_aplica | 43 Sin numeración de sección | excepcion N04 (números del texto legal) |
| 2 Diales razonados | cumple | 23 Diversidad de bento | no_aplica | 44 Sin puntos decorativos | cumple |
| 3 Sistema nombrado | cumple | 24 Logos reales | no_aplica | 45 Sin borde arriba y abajo en cada fila | cumple (sin bordes) |
| 4 Modo rediseño | no_aplica | 25 Autorrevisión del texto | excepcion N04 (texto legal tal cual) | 46 Densidad ≤ 25 palabras | excepcion N04 |
| 5 Cero rayas | excepcion N04 («–» en las direcciones del texto) | 26 Movimiento justificado | cumple (sin animación) | 47 Citas y atribución | no_aplica |
| 6 Sin secciones invertidas | excepcion D09 (pie oscuro) | 27 Un marquee | no_aplica | 48 Movimiento anunciado | no_aplica |
| 7 Un acento | cumple | 28 Navegación ≤ 80 px | excepcion D09 (92) | 49 GSAP sticky | no_aplica |
| 8 Un sistema de radios | cumple | 29 Familias de layout | no_aplica (una columna) | 50 Sin `scroll` listener | cumple |
| 9 Contraste de botones | cumple (Home 14,98:1) | 30 Bento exacto | no_aplica | 51 Movimiento reducido | cumple (verificado) |
| 10 CTA en una línea | cumple | 31 Listas largas | cumple (listas de 1 elemento) | 52 Modo oscuro | excepcion D09 |
| 11 Formularios | no_aplica | 32 Imágenes reales | excepcion N04/D12 (páginas de texto) | 53 Colapso móvil | cumple (320, 390) |
| 12 Serif | no_aplica | 33 Sin etiquetas sobre fotos | no_aplica | 54 Sin `h-screen` | cumple |
| 13 Paleta premium | no_aplica | 34 Sin créditos decorativos | no_aplica | 55 `useEffect` | no_aplica |
| 14 Itálicas | cumple (cursiva del texto en cuerpo, sin recorte) | 35 Sin pies de versión | cumple | 56 Estados vacío/carga/error | cumple (la 404 es el estado de error); carga no_aplica |
| 15 Cabecera en el viewport | cumple | 36 Sin micro-frases meta | cumple | 57 Tarjetas necesarias | cumple (ninguna) |
| 16 Padding superior | cumple (48) | 37 Sin franja al pie | cumple | 58 Iconos | excepcion D09 (sprite propio) |
| 17 ≤ 4 textos arriba | cumple | 38 Sin subtexto flotante | cumple | 59 Movimiento en cliente | no_aplica |
| 18 Eyebrows | excepcion N04 (títulos de apartado del texto legal, en etiqueta ocre) | 39 Sin barras de puntuación | cumple | 60 Sin tics de IA | excepcion D09 (Inter) |
| 19 Sin cabecera partida | cumple | 40 Sin franjas de hora | cumple | 61 Core Web Vitals | no_verificado |
| 20 Sin zigzag | cumple | 41 Sin indicación de scroll | cumple | 62 Un sistema de diseño | cumple |
| 21 Sin CTA duplicados | cumple | 42 Sin versión arriba | cumple | | |

**Resumen:** 33 cumple, 17 no_aplica, 11 excepcion (D09, N04, D12), 0 fallo, 1 no_verificado (la 61).

## 6. Home y Artículo no cambian

- **Método:** copia del commit HEAD (`88e3b92`) servida aparte frente al framework nuevo; capturas a página completa a 1440 y 390, con 3,5 s de espera.
- **Resultado:** mismos altos (Home 5189 y 5285; Artículo 6864 y 6047). Artículo 1440 y 390 y Home 390: idénticos píxel a píxel. Home 1440: diferencia máxima 11 de 255 en el antialias de una foto de las pestañas y del círculo de «Més sobre l’equip»; 0 píxeles por encima de 30 (el criterio de T1). Dos capturas de HEAD entre sí ya difieren en la zona de las pestañas (máx. 3).
- **Causa de la diferencia:** el relleno bajo el pie (`box-shadow` de `.peu`) cambia el rasterizado; no se ve. Las otras tres reglas no cambian ningún píxel.
- Capturas: [home-control-1440](home-control-1440.jpg), [home-control-390](home-control-390.jpg), [article-control-1440](article-control-1440.jpg), [article-control-390](article-control-390.jpg).

## 7. Pendientes

- Decisiones nuevas: enlaces del texto en reposo (P1) y tablas y panel de cookies ([legal.md](../../legal.md) §7).
- Visto bueno de Misha a la propuesta de estilos del wireframe y texto de la 404.
- P1 de contraste del ocre: abierto en el contrato.
- CWV, texto ampliado, otros navegadores y lector de pantalla: en staging, con el tema.
