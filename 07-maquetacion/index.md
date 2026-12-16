> **Vigente · 2026-12-16 · No sustituye a nada (primera versión).** Índice de maquetas y enlaces entre ellas, plan sin parar, T6 · Índice y navegación (skills `crear-maqueta-template` y `auditar-ui`).

# Índice de maquetas y navegación entre ellas

**Página de trabajo para revisar las maquetas con Raons. No forma parte de la web** y no tendrá plantilla en WordPress.

- **Archivo:** [index.html](index.html). Solo clases de [framework.css](../06-framework/framework.css) y el JS de [framework.js](../06-framework/assets/js/framework.js) (R01, D11): 0 `style=`, 0 `<style>`, sin CSS ni JS propio. Ningún componente nuevo.
- **Cómo se abre:** http://localhost:8000/07-maquetacion/index.html (servidor en la raíz del proyecto).
- **QA:** [informe](qa/indice/informe.md), con la comprobación de enlaces, capturas y JSON del detector.

## 1. Objetivo y fuentes

- Una entrada por maqueta: nombre de la plantilla, URL real que tendrá en la web y enlace a la maqueta, en cinco grupos.
- **Nombres de plantilla:** [wireframes.md](../03-arquitectura/wireframes.md) (títulos de cada plantilla); «Página 404», de D12 · Página 404 sencilla.
- **URLs:** [planificacion-urls.csv](../02-estrategia/planificacion-urls.csv), columna `url`.
- **Texto:** de trabajo, en español y breve («Maquetas de Raons», la línea de aviso y «En la web: …»). Cabecera, pie y menú móvil, los de las maquetas, en catalán (`lang="ca"`).
- **Taste no se usa como generador:** es una página de trabajo sin diseño propio, montada con piezas ya aprobadas.

## 2. Modo e intención de superficie

- **Modo OPERATE:** quien revisa busca una plantilla y la abre. Lista escaneable, sin decoración.
- **Primer pantallazo:** título, aviso y los primeros grupos. Sin recurso firma ni interacción propia.

## 3. Componentes del framework usados

| Parte | Componente |
| --- | --- |
| Cabecera, pie y menú móvil | `.capcalera`, `.peu`, `dialog.menu-mobil`, como en las maquetas |
| Página | `.seccio.seccio--blocs` (bloques con etiqueta, como Continguts y Recursos del monogràfic) |
| Título y aviso | `.t-portada` y `.seccio__intro.t-entradeta` |
| Grupo | `.quadern.quadern--etiquetat` con la etiqueta en `.quadern__lateral` |
| Entrada | `a.recurs` (`__titol`, `__accio` con `.cercle--md` y `fletxa`, `__text` con `.tinta-secundaria`) |

## 4. Enlaces entre maquetas

Regla para todas las maquetas, Home incluida: los `href` internos que llevan a una plantilla maquetada pasan a su maqueta. **En WordPress serán las URLs reales** de la fila de [planificacion-urls.csv](../02-estrategia/planificacion-urls.csv); cada `.md` de plantilla lo dice en «Pendientes y supuestos».

| En la web | En la maqueta |
| --- | --- |
| `/`, `/#que-fem` | `home.html`, `home.html#que-fem` |
| `/transparencia/` (y `#equip`, `#memories`) | `transparencia.html` (con su ancla) |
| `/memories/[any]/` | `memoria.html` (hay una sola memoria, la de 2025) |
| `/monografics/` | `monografics.html` |
| `/monografics/[nom]/` | Listado: «Habitar en comú» a `monografic-destacat.html`, el resto a `monografic.html`. Anterior · siguiente: de una versión a la otra, para poder ver las dos |
| `/articles/` (franja amarilla de la Home, que anuncia el artículo maquetado) | `article.html` |
| Artículos de un monogràfic (Continguts y botón del destacado: relación Monogràfic → Article de [arquitectura-datos.md](../03-arquitectura/arquitectura-datos.md)) | `article.html` (eran `#`; la URL de cada artículo sigue `[pendiente]`) |
| Legales | `avis-legal.html`, `politica-de-privadesa.html`, `politica-de-cookies.html` |

**No se tocan:**
- Externos, `mailto:`, anclas de la propia página y Newsletter (A12).
- Tarjetas del visor (`/projectes/[slug]/`, Home y Memòria): el visor pone esa URL con `pushState` y no se rompe. Entrada directa en la maqueta: `home.html?projecte=[slug]`. Al recargar con el visor abierto, `/projectes/[slug]/` no existe en local.
- `#` sin destino de plantilla: «Llegir el monogràfic» y «Obrir» de la Memòria (`a_enllac`, `b_enllac`: URL libre, `[pendiente]`), PDF, catálogo, CV, recursos, cifras de Trajectòria, LinkedIn y WhatsApp, «Panell de cookies».

Cuántos por maqueta: [informe](qa/indice/informe.md) §1.

## 5. Pendientes y supuestos

- **Supuesto:** qué monogràfic abre cada versión (§4). Solo afecta a la revisión.
- **Supuesto:** la 404 se enlaza solo desde el índice (en la web sale sola).
- La memoria anterior y la siguiente abren la misma maqueta (2025).

## 6. Evolución del framework

Ninguna: ni componentes, ni variantes, ni tokens nuevos. `framework.css` y `framework.js` sin cambios.

## 7. Motion

No aplica.
