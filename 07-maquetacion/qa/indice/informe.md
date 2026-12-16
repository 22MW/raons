> **Vigente · 2026-12-16 · No sustituye a nada.** QA del índice de maquetas y de los enlaces entre maquetas (plan sin parar, T6 · Índice y navegación), skill `auditar-ui`. Contrato: [DESIGN.md](../../../05-diseno/DESIGN.md) `contract_version: 3` (validado).

# QA del índice y de los enlaces

**Objetivo:** [index.html](../../index.html) y los `href` de las 11 maquetas. Documento: [index.md](../../index.md).

**Entorno:** servidor local en la raíz del proyecto (`http://localhost:8000/`); Chrome headless (DevTools Protocol), `mobile` y táctil emulados por debajo de 1024. 85 pruebas en total (regla 17).

**Independencia:** la ha hecho el mismo constructor (Desarrollador). Sin revisión de fidelidad: el índice es una página de trabajo, sin Figma.

**Originales leídos:** Impeccable `SKILL.md`, `reference/audit.md`, `reference/craft-floor.md` y `reference/operate.md`. Taste no se usó como generador (página de trabajo): no hay preflight de 62 casillas.

## 1. Enlaces

**Cambiados: 167 `href` en 11 maquetas**, solo el valor del atributo. Comprobado: cada HTML, con los `href` quitados, es idéntico al del commit `a7b2485`.

| Maqueta | Cambiados | Maqueta | Cambiados |
| --- | --- | --- | --- |
| home.html | 16 | monografic.html | 20 (6 de Continguts, de `#` a article.html) |
| article.html | 12 | monografic-destacat.html | 21 (7 de Continguts y destacado, de `#` a article.html) |
| avis-legal.html | 12 | memoria.html | 15 |
| politica-de-privadesa.html | 12 | transparencia.html | 16 |
| politica-de-cookies.html | 12 | 404.html | 13 |
| monografics.html | 18 | | |

Reglas y lo que no se toca: [index.md](../../index.md) §4.

**Todos los `href` internos responden 200** (script sobre las 12 páginas, índice incluido, sin externos, `mailto:` ni `#`): 17 URLs únicas, 215 usos, 0 fallos. Las anclas `#que-fem`, `#equip` y `#memories` existen en su destino.

**No comprobados con 200 (a propósito):** las 18 tarjetas del visor (15 en la Home, 3 en la Memòria) siguen en `/projectes/[slug]/`, que no existe en local. El visor las intercepta: verificado que al pulsar una se abre, la URL pasa a `/projectes/…/` con `pushState` y al cerrar vuelve a `home.html`. Entrada directa `home.html?projecte=proces-participatiu-poum-de-tarragona`: abre el visor («Projecte 1 de 3 · Urbanisme participatiu»).

## 2. Las maquetas no cambian

- **Método:** captura a página completa a 1440 y 390 de las 11 maquetas antes y después del cambio, mismo script y carga forzada de imágenes `lazy`.
- **Resultado:** mismos altos en las 22 y 0 píxeles con diferencia mayor de 30. Hay diferencias pequeñas (máximo 22 de 255) en fotos de Home, Artículo, Monogràfics y Memòria: son ruido de render, porque dos capturas seguidas del mismo código también difieren ahí (comprobado en Home y Monogràfic).
- **Home:** [antes 1440](home-antes-1440.jpg), [después 1440](home-despues-1440.jpg), [antes 390](home-antes-390.jpg), [después 390](home-despues-390.jpg). Altos 5189 y 5285, iguales.
- `framework.css` y `framework.js` sin cambios.

## 3. Índice: pruebas

| Prueba | Resultado | Evidencia |
| --- | --- | --- |
| Render a 1440 y 390 | verificado | [1440](index-1440.jpg), [390](index-390.jpg) |
| Scroll horizontal | verificado: `scrollWidth = clientWidth` a 320, 390, 1024 y 1440 | script |
| Teclado y foco | verificado con Tab real (1440): logo → Transparència → Monogràfics → entradas del índice → pie. Contorno de 2 a 2 px, oscuro sobre claro y claro sobre el pie (F02) | script |
| Menú móvil (390) | verificado: abre, con enlaces a home, transparencia y monografics | script |
| Sin JS (390) | verificado: todo el contenido se ve; el menú no abre (límite del framework, §9) | captura de trabajo |
| Consola y red | verificado: 0 errores, 0 excepciones, 0 respuestas 4xx/5xx | log de DevTools |
| Motion | no_aplica: sin animación | |
| Clases | verificado: 0 `style=`, 0 `<style>`, solo clases de `framework.css` | lectura |
| Hover con ratón, texto ampliado, Safari/Firefox, lector de pantalla, Lighthouse | no_verificado | |

## 4. Audit Health Score (Impeccable `audit.md`)

| # | Dimensión | Nota | Hallazgo clave |
| --- | --- | --- | --- |
| 1 | Accesibilidad | 3 | Etiquetas de grupo en ocre de 12 px a 3,0:1 (pendiente del contrato) |
| 2 | Rendimiento | 4 | Sin imágenes ni JS nuevo |
| 3 | Responsive | 4 | Sin desbordes de 320 a 1440 |
| 4 | Theming | 4 | Solo clases y tokens del framework |
| 5 | Integridad de implementación | 4 | Piezas existentes (cuaderno con etiqueta, recurso); ningún componente nuevo |
| **Total** | | **19/20** | **Excellent** |

**Veredicto de integridad:** pasa. Es una lista de enlaces con las piezas de Recursos del monogràfic.

**Hallazgos:** P0 ninguno. P1: ocre de 12 px a 3,0:1 en las 5 etiquetas de grupo (mismo pendiente abierto del contrato que en el resto de plantillas). P2 ninguno. P3 ninguno.

## 5. Detector `design-qa` (detector original 0.1.6, `--json --no-config`, 2026-12-16)

| Objetivo | Exit | Hallazgos | JSON |
| --- | --- | --- | --- |
| Fuente index.html | 2 | 9 (7 quality, 2 slop) | [JSON](design-qa-fuente-index.json) |
| URL 1440 × 900 | 2 | 8 (6 quality, 2 slop) | [JSON](design-qa-index-1440x900.json) |
| URL 390 × 844 | 2 | 7 (5 quality, 2 slop) | [JSON](design-qa-index-390x844.json) |

| Regla | Veredicto | Motivo |
| --- | --- | --- |
| `low-contrast` ocre #a78b00 sobre #f7f4e9 | defecto confirmado, en contrato | P1 de arriba |
| `tight-leading` 1,29 | decisión intencional | Entradeta 24/31 de la agencia (DESIGN §3) |
| `overused-font` Inter, `cream-palette` | decisión intencional | Marca (D09) |

**Anti-slop que no ve el detector:** sin hero ni tarjetas; filas con divisor fino y la etiqueta de grupo en el lateral, como el resto del sitio.

## 6. Pendientes

- Las decisiones de §4 de [index.md](../../index.md) (qué versión de monogràfic abre cada enlace) son supuestos para revisar.
- Hover con ratón y navegadores distintos de Chrome: no verificados.
