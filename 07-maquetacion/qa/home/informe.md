> **Vigente · 2026-12-15 · No sustituye a nada.** QA de la Home maquetada de nuevo con el framework de T4 (T5), skill `auditar-ui`. Contrato: [DESIGN.md](../../../05-diseno/DESIGN.md) `contract_version: 2` (borrador). Brief: [home.md](../../../05-diseno/contexto-visual/home.md).

# QA de la Home · home.html

**Objetivo:** [home.html](../../home.html), con [framework.css](../../../06-framework/framework.css) y [framework.js](../../../06-framework/assets/js/framework.js). Documento de la plantilla: [home.md](../../home.md).

**Entorno:**
- Servidor local `python3 -m http.server` en la raíz del proyecto (las rutas son absolutas desde la raíz por el `pushState` del visor).
- Chrome headless (DevTools Protocol); `mobile` emulado por debajo de 1024.

**Independencia:** la ha hecho el mismo constructor (Desarrollador). La fidelidad visual independiente (`revisar-fidelidad-visual`) queda pendiente, en una sesión nueva.

**Originales leídos:** Impeccable `SKILL.md`, `reference/audit.md` y `reference/craft-floor.md`; Taste `SKILL.md` (los dos ya cargados en T4, en la misma tarea).

## 1. Pruebas

| Prueba | Resultado | Evidencia |
| --- | --- | --- |
| Render 1440, 1024 y 390 | verificado | [home-1440](home-1440.jpg), [home-1024](home-1024.jpg), [home-390](home-390.jpg), [home-390-servei-obert](home-390-servei-obert.jpg) |
| Scroll horizontal de 320 a 1920 | verificado: `scrollWidth = clientWidth` a 320, 390, 768, 1024, 1200, 1440 y 1920, también con todos los servicios abiertos | script de medida |
| Consola y red | verificado: 0 errores, 0 excepciones y 0 recursos fallidos en todas las pasadas (menú, visor, acordeón y carrusel abiertos) | log de DevTools |
| Pestañas (1440) | verificado: ↓ cambia de servicio, panel e ilustración; Inicio y Fin; ↑ desde el primero va al último; Tab entra al panel con contorno | script de teclado |
| Acordeón (390) | verificado: cerrado de inicio; Enter abre y Espacio cierra; varios abiertos a la vez | script de teclado |
| Carrusel (390) | verificado: enfocable con contorno; → avanza 296 (280 + 16); `scroll-snap` x obligatorio; la siguiente tarjeta asoma (F11) | [carrusel-390](carrusel-390.png) |
| Menú móvil (390) | verificado: Enter abre el modal a pantalla completa, `aria-expanded` cambia, bloquea el scroll; Tab da la vuelta dentro; Esc cierra y el foco vuelve a «Menú» | [menu-390](menu-390.png) |
| Visor | verificado: con teclado, Enter en una tarjeta abre el modal con foco en «Tancar» y URL `/projectes/[slug]/`; anterior desde el 1 va al 3 y siguiente vuelve al 1 (F05); Esc cierra, devuelve la URL y el foco a la tarjeta; `?projecte=slug` lo abre al cargar | [visor-1440](visor-1440.png), [visor-390](visor-390.png) |
| Foto del visor y de las tarjetas | verificado: `object-fit: cover`, centrada, sin deformar (F12, F14) | 548 × 264 y 390 × 260 sobre 2560 × 1280 |
| `prefers-reduced-motion: reduce` | verificado: animación del visor `none`, 0 transiciones | emulación de media |
| Sin JS | verificado: los 5 servicios visibles con todo su contenido; las tarjetas son enlaces reales a `/projectes/[slug]/` (A01) | `setScriptExecutionDisabled` |
| Contenido largo y foto ausente | verificado: títulos de 140 caracteres, nombre largo, titular más largo y una foto sin `src`, sin desbordes a 320 ni a 1440 | inyección en el DOM |
| Contraste | medido en render (sección 3) | |
| Botón del hero sin scroll | verificado en 390 × 844 (552–596); en 1440 × 900 queda a 884–928, medio botón bajo el pliegue (F31) | medida |
| Zonas táctiles a 390 | verificado con excepciones (P2) | sección 3 |
| Texto ampliado, Safari/Firefox, lector de pantalla, gesto real en móvil, Lighthouse/CWV | no_verificado | |

## 2. Audit Health Score (Impeccable `audit.md`)

| # | Dimensión | Nota | Hallazgo clave |
| --- | --- | --- | --- |
| 1 | Accesibilidad | 3 | Ocre de 12 px a 3,3:1 y «Què fem» al 50 % a 1,6–1,7:1: decisión o pendiente del contrato |
| 2 | Rendimiento | 3 | Imágenes `lazy` salvo el hero, sin librerías, 1 fuente con preload. Sin CWV |
| 3 | Responsive | 3 | Sin desbordes de 320 a 1920. Círculo de cifras de 30 en móvil |
| 4 | Theming | 4 | Solo clases y tokens del framework: 0 `style=`, 0 `<style>` |
| 5 | Integridad de implementación | 4 | Sistema del Figma, sin componentes con nombre de página |
| **Total** | | **17/20** | **Good** |

**Veredicto de integridad: pasa.** Papel, tinta, amarillo señal, ilustraciones de cubos y pills con flecha, como el Figma. Medidas del CSS en [home.md](../../home.md), «Comprobaciones».

## 3. Hallazgos por gravedad

**P0:** ninguno.

**P1** (los mismos de T4, del contrato):
- **Ocre en etiquetas de 12 px:** 3,26:1 sobre el papel claro (tarjetas, «Què oferim», visor). Decide Misha: oscurecer el token o aceptar la excepción.
- **«Què fem» al 50 % en desktop** (F04): 1,6–1,7:1. En móvil va al 100 % (3,26:1, texto grande: pasa).

**P2:**
- **Zonas táctiles** (cumplen el mínimo AA de 24 px o separación, no el objetivo de 44):
  - círculo de cifras en móvil, 30 × 30 (Figma MD);
  - logo de la cabecera móvil, 139 × 24;
  - enlaces del pie, 19 de alto con 8 de separación.
- **Botón del hero** bajo el pliegue en escritorio (F31).
- **Sin JS, el menú móvil no abre.** Los mismos destinos están en el pie.

**P3:**
- «Copiar enllaç» no da aviso visible (no está diseñado; viene del paquete).

## 4. Detector `design-qa` (0.1.6, `--json --no-config`, 2026-12-15)

| Objetivo | Exit | Hallazgos | JSON |
| --- | --- | --- | --- |
| Fuente HTML | 2 | 42 (40 quality, 2 slop) | [design-qa-fuente.json](design-qa-fuente.json) |
| URL 390 × 844 | 2 | 9 (7 quality, 2 slop) | [design-qa-390x844.json](design-qa-390x844.json) |
| URL 1440 × 900 | 2 | 22 (20 quality, 2 slop) | [design-qa-1440x900.json](design-qa-1440x900.json) |

| Regla | Veredicto | Motivo |
| --- | --- | --- |
| `low-contrast` ocre y «Què fem» | defecto confirmado, en contrato | P1 |
| `tight-leading` 1,29 y 1,19 | decisión intencional | Entradeta 24/31 y Subtítol 32/38 de la agencia (DESIGN, F01) |
| `line-length` ~88 | decisión intencional | Descripción del servicio al ancho del panel del Figma |
| `all-caps-body` 32 y 40 | decisión intencional | Etiquetas en mayúsculas de la agencia (cliente, contador) |
| `cramped-padding` (solo fuente) | falso positivo | El análisis estático no resuelve `var(--seccio-pt)`; en render no aparece |
| `overused-font` Inter | decisión intencional | Fuente de marca (D09) |
| `cream-palette` | decisión intencional | `bg-page` #f7f4e9 es el papel de la marca (D09) |

**Anti-slop que no ve el detector:**
- El hero no es intercambiable: titular, entradilla e ilustración son de Raons.
- Las tarjetas solo están donde hay proyectos; sin bento, glass ni brillos.
- El ritmo alterna fondos como el Figma (F07). Recurso firma: las ilustraciones isométricas, que cambian con el servicio.

## 5. Preflight de Taste (62 casillas)

Diales: DESIGN_VARIANCE 1, MOTION_INTENSITY 1–2, VISUAL_DENSITY 4. Taste está subordinado a D09 (C3): una excepción D09 no es un fallo.

| # | Estado | # | Estado | # | Estado |
| --- | --- | --- | --- | --- | --- |
| 1 Brief declarado | cumple | 22 Muro de logos solo logos | cumple | 43 Sin numeración de sección | cumple |
| 2 Diales razonados | cumple | 23 Diversidad de bento | no_aplica | 44 Sin puntos decorativos | cumple |
| 3 Sistema nombrado | cumple | 24 Logos reales | cumple | 45 Borde solo abajo | cumple |
| 4 Modo rediseño | no_aplica | 25 Autorrevisión del texto | cumple (paquete; F10 «Municipal») | 46 Densidad ≤ 25 palabras | excepcion D09 |
| 5 Cero rayas | excepcion D09 (7, del Figma) | 26 Movimiento justificado | cumple | 47 Citas y atribución | cumple |
| 6 Sin secciones invertidas | excepcion D09 | 27 Un marquee | no_aplica | 48 Movimiento anunciado | no_aplica |
| 7 Un acento | cumple | 28 Navegación ≤ 80 px | excepcion D09 (92) | 49 GSAP sticky | no_aplica |
| 8 Un sistema de radios | cumple | 29 Familias de layout | cumple | 50 Sin `scroll` listener | cumple |
| 9 Contraste de botones | cumple | 30 Bento exacto | no_aplica | 51 Movimiento reducido | cumple (verificado) |
| 10 CTA en una línea | cumple | 31 Listas largas | excepcion D09 | 52 Modo oscuro | excepcion D09 |
| 11 Formularios | no_aplica | 32 Imágenes reales | cumple | 53 Colapso móvil | cumple (320, 390) |
| 12 Serif | no_aplica | 33 Sin etiquetas sobre fotos | cumple | 54 Sin `h-screen` | cumple |
| 13 Paleta premium | no_aplica | 34 Sin créditos decorativos | cumple | 55 `useEffect` | no_aplica |
| 14 Itálicas | no_aplica | 35 Sin pies de versión | cumple | 56 Estados vacío/carga/error | cumple (largo y vacío probados); carga/error no_aplica |
| 15 Hero en el viewport | excepcion D09 (CTA a 884–928 en 1440 × 900, F31; cumple en 390) | 36 Sin micro-frases meta | cumple | 57 Tarjetas necesarias | cumple |
| 16 Padding del hero | cumple | 37 Sin franja al pie del hero | cumple | 58 Iconos | excepcion D09 |
| 17 ≤ 4 textos en el hero | cumple | 38 Sin subtexto flotante | cumple | 59 Movimiento en cliente | no_aplica |
| 18 Eyebrows | excepcion D09 | 39 Sin barras de puntuación | cumple | 60 Sin tics de IA | excepcion D09 (Inter) |
| 19 Sin cabecera partida | cumple | 40 Sin franjas de hora | cumple | 61 Core Web Vitals | no_verificado |
| 20 Sin zigzag | cumple | 41 Sin indicación de scroll | cumple | 62 Un sistema de diseño | cumple |
| 21 Sin CTA duplicados | excepcion D09 | 42 Sin versión en el hero | cumple | | |

**Resumen:** 38 cumple, 12 no_aplica, 11 excepcion D09, 0 fallo, 1 no_verificado (la 61). Respecto a T4, la 15 ya está medida.

## 6. Pendientes

- Fidelidad independiente (`revisar-fidelidad-visual`) en una sesión nueva, con estas capturas y las del Figma.
- CWV, texto ampliado, otros navegadores y lector de pantalla: en staging, con el tema.
- P1 de contraste y F29–F31: en [framework-ui.md](../../../06-framework/framework-ui.md) §10.

## 7. T7 · Correcciones de la revisión de fidelidad (T6), 2026-12-15

Medidas en tinta sobre las capturas (Chrome headless) frente al Figma `658:2636` (1440) y `686:9963` (visor 390). Cambios solo con tokens; detalle en [home.md](../../home.md) §8.

| Punto | Antes | Después | Figma |
| --- | --- | --- | --- |
| Logos 1440: XES | 68 × 68 | 104 × 104 | 104 × 104 |
| Logos 1440: Coop57 (tinta) | 109 de ancho | 125 × 30 | 124 × 30 |
| Logos 1440: el resto de la fila 1 | 176 × 51, 181 × 24, 159 × 76, 65 × 90 | igual | 177 × 51, 183 × 25, 160 × 76, 64 × 90 |
| Logos 390 | igual al Figma | sin cambio (±1 px) | |
| Visor 390: divisor bajo Dates / Client | x 20–369, y 662 | x 0–389, y 662 | x 0–389, y 670 |
| Trajectòria: título → cifras | 71 | 87 | 87 |
| Trajectòria: texto → círculo | 15 | 7 | 8 |
| Trajectòria: círculo → botón | 49 | 65 | 66 |
| Trajectòria: alto de banda | 600 | 624 | 624 |
| Què fem: título → pestaña activa | 115 | 99 | 100 |
| Què fem: última pestaña → ilustración | 83 | 107 | 106 |

Los números de Trajectòria son de la primera columna (texto en dos líneas). Por eso difieren de los de la revisión, que cuenta otra columna; la diferencia corregida es la misma (+16, −8, +16).

**Comprobado tras T7:**
- Sin scroll horizontal y con consola limpia a 320, 390, 768, 1024, 1200, 1440 y 1920.
- Visor a 390 con teclado: abre, cambia la URL, Esc cierra y devuelve el foco a la tarjeta.
- 4 `clamp()` reales, ningún px nuevo, 0 `style=`.
- `design-qa` por URL a 390 × 844 (9 hallazgos) y 1440 × 900 (22): los mismos de la sección 4, sin hallazgos nuevos. El JSON de la fuente no se ha repetido; el HTML no ha cambiado.

**Capturas regeneradas:** `home-1440.jpg`, `home-1024.jpg`, `home-390.jpg` (solo ±1 px en un logo) y `visor-390.png`. Las demás no cambian con estas correcciones.

**Pendiente:** F32 · Logo de XES en alta resolución. El archivo de 68 × 68 ampliado a 104 se ve borroso; hace falta en alta resolución o en SVG (doc de la agencia, línea 760).
