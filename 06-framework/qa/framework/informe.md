> **Vigente · 2026-12-15 · No sustituye a nada.** QA del framework hecho de nuevo (T4), skill `auditar-ui`. Contrato: [DESIGN.md](../../../05-diseno/DESIGN.md) `contract_version: 2` (borrador). Brief: [home.md](../../../05-diseno/contexto-visual/home.md).

# QA del framework · demo-guia-estilo.html

**Objetivo:** [demo-guia-estilo.html](../../demo-guia-estilo.html) con [framework.css](../../framework.css) y [framework.js](../../assets/js/framework.js).

**Entorno:**
- Servidor local `python3 -m http.server` en la raíz del proyecto.
- Chrome headless (DevTools Protocol), viewport real con `mobile` emulado por debajo de 1024.

**Independencia:** la ha hecho el mismo constructor (Desarrollador). La fidelidad visual independiente (`revisar-fidelidad-visual`) queda pendiente, en una sesión nueva.

**Originales leídos completos:** Impeccable `SKILL.md`, `reference/audit.md` y `reference/craft-floor.md`, y Taste `SKILL.md`.

## 1. Pruebas

| Prueba | Resultado | Evidencia |
| --- | --- | --- |
| Render a 320, 390, 1024, 1440 | verificado | [demo-320](demo-320.jpg), [demo-390](demo-390.jpg), [demo-1024](demo-1024.jpg), [demo-1440](demo-1440.jpg) |
| Scroll horizontal | verificado: `scrollWidth = clientWidth` en los 4 anchos; ningún elemento fuera, salvo el carrusel, que desplaza a propósito | script de medida |
| Consola y red | verificado: 0 errores y 0 recursos fallidos en los 4 anchos, con menú y visor abiertos | log de DevTools |
| Fuentes | verificado: Inter 400/500 locales | `document.fonts` |
| Foco con Tab | verificado: contorno de 2 px en todos los controles recorridos; claro sobre oscuro (F02) | orden: logo, nav, franjas, botones… |
| Menú móvil | verificado: Enter abre el modal, `aria-expanded` cambia, se bloquea el scroll, Esc cierra y el foco vuelve a «Menú». Sin divisores (F03) | [menu-390](menu-390.png) |
| Visor | verificado: abre en modal con foco en «Tancar»; URL `/projectes/[slug]/` con pushState; anterior desde el 1 va al 3 y siguiente desde el 3 va al 1 (F05); Esc cierra, vuelve la URL y el foco va a la tarjeta | [visor-390](visor-390.png), [visor-1440](visor-1440.png) |
| Foto del visor | verificado: `object-fit: cover`, sin deformar (F14) | 548 × 264 desktop, 390 × 260 móvil |
| `prefers-reduced-motion: reduce` | verificado: animación del visor `none` y 0 transiciones; sin `reduce`, `visor-puja` de 0,3 s | emulación de media |
| Sin JS | verificado: los 5 servicios visibles y el contenido completo; las tarjetas son enlaces reales | `setScriptExecutionDisabled` |
| Contraste | medido con la fórmula WCAG sobre los tokens (sección 3) | |
| Zonas táctiles a 390 | verificado con excepciones (P2) | sección 3 |
| Texto ampliado, Safari/Firefox, lector de pantalla, Lighthouse/CWV | no_verificado | |

## 2. Audit Health Score (Impeccable `audit.md`)

| # | Dimensión | Nota | Hallazgo clave |
| --- | --- | --- | --- |
| 1 | Accesibilidad | 3 | Ocre de 12 px a 3,0–3,3:1 y «Què fem» al 50 % a 1,7:1, los dos por decisión o pendiente del contrato |
| 2 | Rendimiento | 3 | Imágenes con `loading="lazy"`, sin librerías y 1 fuente con preload. Sin medir CWV |
| 3 | Responsive | 3 | Sin desbordes de 320 a 1440. Círculo de cifras de 30 px en móvil (por debajo de 44, por encima de 24) |
| 4 | Theming | 3 | Todo con tokens, sin px fuera de `:root`. Un solo tema claro por D09: no hay modo oscuro |
| 5 | Integridad de implementación | 4 | Sistema propio del Figma, BEM genérico, sin deriva. Los hallazgos del detector son decisiones del contrato o falsos positivos |
| **Total** | | **16/20** | **Good** |

**Veredicto de integridad: pasa.** El sistema es el del Figma de Raons: papel, tinta, amarillo señal, ilustración de cubos y pills con flecha. No hay estilos sueltos ni componentes con nombre de página. Medidas:
- 4 `clamp()` en el código;
- 0 propiedades de letra fuera de la tipografía (más 2 `inherit` en el reset de `button`);
- 0 px fuera de tokens.

## 3. Hallazgos por gravedad

**P0:** ninguno.

**P1:**
- **Ocre en etiquetas de 12 px** (`--text-accent-muted`):
  - 3,26:1 sobre `bg-surface`, 3,01:1 sobre `bg-page` y 2,6:1 sobre `bg-section-alt`.
  - No llega a AA (4,5:1). Pendiente abierto del contrato; es el color del Figma (D09).
  - Decide Misha: oscurecer el token o aceptar la excepción.
- **«Què fem» al 50 %** (`.tinta-ocre--atenuada`, F04): 1,73:1 (el detector, 1,2–1,7:1 por píxel). Por debajo de 3:1 incluso como texto grande.
  - F04 es una decisión vigente; queda como riesgo AA para que Misha la confirme.

**P2:**
- **Zonas táctiles:**
  - círculo de las cifras en móvil, 30 × 30 (Figma MD);
  - logo de la cabecera móvil, 139 × 24;
  - enlaces del pie, de 19 de alto con 8 de separación.
  - Cumplen el mínimo de WCAG 2.2 AA (24 px o separación), no el objetivo de 44.
- **Sin JS, el menú móvil no abre.** Los mismos destinos están en el pie.

**P3:**
- **Comentario del sprite:** el doble guion en los comentarios XML de `icones.svg` cortaba el sprite (logo y LinkedIn no se veían). Corregido en esta pasada; queda anotado para no repetirlo en SVG nuevos.

## 4. Detector `design-qa` (0.1.6, `--json --no-config`, 2026-12-15 19:12)

| Objetivo | Exit | Hallazgos | JSON |
| --- | --- | --- | --- |
| Fuente HTML | 2 | 36 (33 quality, 3 slop) | [design-qa-fuente.json](design-qa-fuente.json) |
| URL 390 × 844 | 2 | 6 (3 quality, 3 slop) | [design-qa-390x844.json](design-qa-390x844.json) |
| URL 1440 × 900 | 2 | 22 (19 quality, 3 slop) | [design-qa-1440x900.json](design-qa-1440x900.json) |

| Regla | Veredicto | Motivo |
| --- | --- | --- |
| `low-contrast` (ocre, «Què fem») | defecto confirmado, en contrato | P1 de arriba |
| `tight-leading` 1,29 y 1,19 | decisión intencional | Entradeta 24/31 y Subtítol 32/38 de la agencia (DESIGN, F01) |
| `line-length` ~88–110 | decisión intencional / demo | Las notas `.demo-nota` y la descripción del servicio al ancho del panel del Figma |
| `all-caps-body` 32 y 40 caracteres | decisión intencional | Etiqueta en mayúsculas de la agencia (cliente, contador del visor) |
| `cramped-padding` (solo fuente) | falso positivo | El análisis estático no resuelve `var(--seccio-pt)`; en render no aparece |
| `overused-font` Inter | decisión intencional | Fuente de marca (D09) |
| `cream-palette` | decisión intencional | `bg-page` #f7f4e9 es el papel de la marca (D09) |
| `em-dash-overuse` 57 | falso positivo en su mayoría | La demo muestra nombres de token (`--bg-page`); rayas reales: 7 («1 — Servei» ×5, franjas ×2, del Figma) |

**Anti-slop que no ve el detector:**
- No hay hero intercambiable: el titular y la ilustración son de Raons.
- Ni bento, ni glass, ni brillos; tampoco tarjetas repetidas sin función.
- El ritmo de sección alterna fondos según el Figma.
- Recurso firma: las ilustraciones isométricas.

## 5. Preflight de Taste (62 casillas)

Diales: DESIGN_VARIANCE 1, MOTION_INTENSITY 1–2, VISUAL_DENSITY 4. Taste está subordinado a D09 (C3): una excepción D09 no es un fallo de la pieza.

| # | Casilla | Estado |
| --- | --- | --- |
| 1 | Brief inference declarado | cumple ([home.md](../../../05-diseno/contexto-visual/home.md)) |
| 2 | Diales explícitos y razonados | cumple |
| 3 | Sistema de diseño o estética nombrada | cumple (sistema propio del Figma) |
| 4 | Modo rediseño y auditoría | no_aplica (diseño cerrado, D09) |
| 5 | Cero rayas (—) | excepcion D09 (7, del Figma) |
| 6 | Un solo tema sin secciones invertidas | excepcion D09 (Trajectòria y pie oscuros) |
| 7 | Un solo acento | cumple (amarillo) |
| 8 | Un solo sistema de radios | cumple (pill, 16, 32) |
| 9 | Contraste de botones | cumple (8,1–15:1) |
| 10 | CTA en una línea en desktop | cumple |
| 11 | Contraste de formularios | no_aplica (sin formularios) |
| 12 | Disciplina serif | no_aplica |
| 13 | Paleta premium-consumer | no_aplica |
| 14 | Descendentes en itálica | no_aplica |
| 15 | Hero cabe en el viewport | excepcion D09 (titular en 3 líneas, como el Figma); CTA sin scroll: no_verificado (se mide en el piloto de la Home) |
| 16 | Padding superior del hero | cumple (48) |
| 17 | Máximo 4 textos en el hero | cumple |
| 18 | Número de eyebrows | excepcion D09 (etiquetas de la agencia) |
| 19 | Sin cabecera partida con explicación | cumple |
| 20 | Sin zigzag de 3+ | cumple |
| 21 | Sin CTA duplicados | excepcion D09 (hero, menú y pie llevan al contacto) |
| 22 | Muro de logos solo logos | cumple |
| 23 | Diversidad de bento | no_aplica |
| 24 | Muro de logos bajo el hero y logos reales | cumple (logos reales del paquete, donde los pone el Figma) |
| 25 | Autorrevisión del texto | cumple (textos del paquete; «Municipa» → «Municipal», de la versión móvil, F10) |
| 26 | Movimiento justificado | cumple (subida de la hoja = cambio de estado) |
| 27 | Máximo un marquee | no_aplica |
| 28 | Navegación en una línea ≤ 80 px | excepcion D09 (92 px) |
| 29 | Familias de layout variadas | cumple |
| 30 | Bento con celdas exactas | no_aplica |
| 31 | Listas largas con el componente adecuado | excepcion D09 (lista numerada con divisores del Figma) |
| 32 | Imágenes reales | cumple |
| 33 | Sin etiquetas sobre imágenes | cumple |
| 34 | Sin créditos decorativos | cumple |
| 35 | Sin pies de versión | cumple |
| 36 | Sin micro-frases meta | cumple |
| 37 | Sin franja decorativa al pie del hero | cumple |
| 38 | Sin subtexto flotante arriba a la derecha | cumple |
| 39 | Sin barras de puntuación | cumple |
| 40 | Sin franjas de ciudad u hora | cumple |
| 41 | Sin indicaciones de scroll | cumple |
| 42 | Sin etiquetas de versión en el hero | cumple |
| 43 | Sin eyebrows de numeración de sección | cumple |
| 44 | Sin puntos decorativos | cumple |
| 45 | Sin borde arriba y abajo en cada fila | cumple (solo abajo) |
| 46 | Densidad de contenido (≤ 25 palabras) | excepcion D09 (entradillas de sección de ~35 palabras, del paquete) |
| 47 | Citas ≤ 3 líneas, atribución limpia | cumple |
| 48 | Movimiento anunciado = mostrado | no_aplica (MOTION ≤ 4) |
| 49 | GSAP sticky / pan | no_aplica |
| 50 | Sin `addEventListener('scroll')` | cumple |
| 51 | Movimiento reducido | cumple (verificado) |
| 52 | Tokens de modo oscuro | excepcion D09 (solo tema claro) |
| 53 | Colapso móvil explícito | cumple (320 y 390) |
| 54 | Estabilidad de viewport (sin `h-screen`) | cumple (sin `vh`) |
| 55 | Limpieza de `useEffect` | no_aplica (sin React) |
| 56 | Estados vacío / carga / error | cumple (vacío: [mapeo](../../mapeo-componentes-datos.md)); carga y error: no_aplica (HTML del servidor) |
| 57 | Tarjetas solo donde hacen falta | cumple |
| 58 | Iconos de librería permitida | excepcion D09 (iconos de la agencia) |
| 59 | Movimiento en componentes cliente | no_aplica |
| 60 | Sin tics de IA (Inter por defecto…) | excepcion D09 (Inter es la fuente de marca) |
| 61 | Core Web Vitals | no_verificado |
| 62 | Un solo sistema de diseño | cumple |

**Resumen (por estado principal):** 38 cumple, 12 no_aplica, 11 excepcion (D09), 0 fallo, 1 no_verificado (la 61). Además, la 15 tiene una parte no verificada (CTA sin scroll) y la 56 una parte no_aplica (carga y error).

## 6. Pendientes

- Fidelidad independiente (`revisar-fidelidad-visual`) en una sesión nueva, sobre esta demo y el primer piloto de la Home.
- CTA del hero sin scroll, CWV, texto ampliado y otros navegadores: en el piloto.
- P1 de contraste y medidas sin estilo (F15–F27): en [framework-ui.md](../../framework-ui.md) §10.
