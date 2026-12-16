> **Vigente · 2026-12-16 (noche) · Sustituye a la versión del 2026-12-16.** Tema GeneratePress padre + hijo `raons` (A64), plugins extra y operación (A65), cookies (A27), documentación en `doc/` del plugin (A62), «Rewrite & Republish» apagado (A63) y orden de grupos de documentos (A71). Propuesta de origen: [temp/propuesta-tema-plugins.md](../temp/propuesta-tema-plugins.md).

# Stack del proyecto — Raons (raons.coop)

Cómo se construye la web. Las reglas técnicas vienen del [Prompt](../00-proyecto/raons-figma-ia/PROMPT-agente-desarrollo.md) §3 y de [decisiones.md](../00-proyecto/decisiones.md) (Técnica); aquí se pasan a formato LMB y se completan con lo que el paquete no decidía, marcado `A..` (ya **decidido** en [decisiones.md](../00-proyecto/decisiones.md)). Versiones reales: [diagnostico-entorno.md](diagnostico-entorno.md) (2026-12-15). Datos: [arquitectura-datos.md](arquitectura-datos.md). SEO: [seo-tecnico.md](seo-tecnico.md).

Preferencias ya declaradas (no se vuelven a preguntar): GeneratePress gratis como padre y plantillas PHP ligeras propias en el hijo `raons` (A64, matiza Paquete §3); sin maquetador ni Listing Grid; JetEngine para tipos, campos, relaciones y repeaters; Gutenberg solo en el cuerpo del artículo y limitado; Inter 400 y 500 en local (Prompt §3); plugin propio solo para la experiencia de edición (A51).

## Entorno comprobado

| Pieza | Versión / estado |
| --- | --- |
| WordPress | 7.2, idioma `ca` |
| PHP | 8.3 (PHP-FPM) |
| Base de datos | MariaDB 10.11 |
| Servidor | nginx delante de Apache 2.4 (Plesk, WP Toolkit); `.htaccess` permitido |
| JetEngine | 3.9.3 activo; MCP de JetEngine responde (11 herramientas: tipos, CCT, taxonomías, meta boxes, listings, queries, glosarios, módulos, configuración). El 2026-12-16 aún sin tipos, meta boxes ni opciones creados |
| Imunify Security | 4.2.1 activo (del alojamiento; no elegido en este stack). Posible causa, sin comprobar, del «Rate limit exceeded» de Novamira el 2026-12-16 |
| Yoast Duplicate Post | no instalado (A05) |
| Novamira | 2.0.3 + Pro 2.0.0, MCP activo |
| Enlaces permanentes | `/%postname%/` (puestos en T2) |
| Tema activo | Ipsum (de serie); se sustituye por GeneratePress + hijo `raons` (A64) |

## Maquetación

**Elección:** sin maquetador. Ruta trasladada (D04 · Ruta visual trasladada): framework y maquetas HTML/CSS comparados con las capturas y, después, plantillas PHP del tema. Framework, demo y guía en `06-framework/`; maquetas en `07-maquetacion/`; nada de maquetas en `web/` (C4 · Carpetas de framework y maquetas).

**Autoridad de estilos recomendada:** `framework_css_externo`. El `framework.css` de `06-framework/` (C4) se copia tal cual al tema y es la única fuente de estilos (R01 · Framework de verdad). No hay estilos globales de builder ni `theme.json` con estilos de diseño (solo lo mínimo para el editor del artículo). El CSS de GeneratePress no se carga en la web (A64). La fuente es `06-framework/` (D11): tras cada cambio se vuelve a copiar al tema; nunca se edita la copia.

## Tema

**Elección:** **GeneratePress gratis como tema padre + tema hijo `raons`** (A64 · Tema GeneratePress padre e hijo `raons`, matiza Paquete §3). GP pone lo básico de WordPress (soportes, `title-tag` para Rank Math, plantillas de respaldo); el hijo pone todo lo visible. Motivo: no rehacer lo básico, que dio problemas en L'apòstrof, y el mismo método que Vi Rei.

Reglas del hijo:
- Sustituye `header.php`, `footer.php` y todas las plantillas visibles con el HTML de las maquetas. GP no pinta nada visible.
- Quita el CSS y el JS de GP del front (`wp_dequeue_style` / `wp_dequeue_script`, en `raons/inc/`); solo carga `framework.css` y `framework.js`.
- Sin microdatos de GP (filtro `generate_schema_type`; comprobar en la versión instalada): el único marcado es el de Rank Math (A03).
- Sin GP Premium, sin opciones de diseño del Customizer y sin el panel de diseño («Layout») de GP en el editor: Raons no ve opciones que no harían nada (D09).

**Lista base del tema** (se comprueba en el staging al activarlo):
1. `header.php` con `language_attributes()` (`ca`), `charset`, `viewport`, `wp_head()`, `body_class()` y `wp_body_open()`; `footer.php` con `wp_footer()`.
2. Soportes: `title-tag`, `post-thumbnails`, `html5`, `responsive-embeds`, `editor-styles` con `add_editor_style()` de `framework.css` (el editor del artículo se ve como la web).
3. Respaldo con cabecera y pie del diseño: `404.php`, búsqueda, adjuntos (redirigidos al archivo por Rank Math), archivos de autor y fecha cerrados o redirigidos.
4. Revisiones: `revisions` en Artículo, Memòria, Monogràfic, Projecte, Apartat y Subapartat, y «Revision support» en sus campos de JetEngine (en L'apòstrof se perdieron campos por no tenerlo). No llega a «Opcions globals» ni a términos: las cubren las copias.
5. Menús (Principal, Monogràfics, Peu, Legal) registrados y asignados de nuevo al cambiar de tema.
6. Comprobación: `<title>` y metas de Rank Math por tipo de URL, sitemap, 404 real, ningún estilo ni microdato de GP, ningún aviso PHP con `WP_DEBUG`.

Plantillas del hijo por vista:

| Vista | Plantilla |
| --- | --- |
| Home | `front-page.php` (página estática como portada) |
| Visor de proyecto | `single-projecte.php`: pinta la Home con el visor abierto (A01 · URL de proyecto = Home con visor) |
| Transparència | plantilla de página `page-transparencia.php` |
| Memòria | `single-memoria.php` |
| Artículo | `single.php` |
| Monogràfics | `archive-monografic.php` y `single-monografic.php` (con y sin destacado en la misma plantilla) |
| Legales | `page.php` sencilla (N04) |
| 404 | `404.php` `[pendiente]`: sin diseño (D12) |

Paso de las maquetas al tema: cada componente pasa a `template-parts/` **con las mismas clases**, leyendo los campos según [mapeo-componentes-datos.md](../06-framework/mapeo-componentes-datos.md). Primero la Home, comparada con su maqueta a 1440 y 390, y después el resto. Antes de activar el tema, copia verificada; se deshace activando Ipsum.

Formas de fila de Transparència: una plantilla parcial por forma (`template-parts/files/[forma].php`), para añadir formas sin tocar las demás (Prompt §5.3).

## Gestión de datos

**Elección:** JetEngine 3.9.3 (ya instalado; D01).

- Tipos, taxonomía `grup_document`, meta boxes con repeaters de un nivel, campos «Posts» para las relaciones y una Options Page «Opcions globals».
- Canal: MCP de JetEngine para tipos, taxonomías y meta boxes; Novamira para el resto de WordPress. Si el MCP no cubre las Options Pages, se crean desde el panel de JetEngine y se documenta.
- JetEngine sigue siendo el **único responsable** del modelo de datos (D01): ni el tema ni `raons-functions` registran tipos, taxonomías ni campos.
- Lo que JetEngine no trae (visto en su código 3.8.15; en 3.9.3, sin comprobar): imagen en las opciones de un radio, colgar un tipo de otro menú (solo sí/no) y ordenar arrastrando en el listado. Lo cubre `raons-functions` (A51, ver abajo). Análisis: [temp/analisis-admin-jetengine.md](../temp/analisis-admin-jetengine.md).
- Se comprueba en el staging con un tipo de prueba antes de crear el modelo entero: [sistema.md](sistema.md) §7.

## Plugins

| Plugin | Para qué | Notas |
| --- | --- | --- |
| JetEngine | Tipos, campos, relaciones, opciones | Instalado. Responsable único del modelo de datos |
| Plugin SEO: Rank Math (gratuito) | Títulos, metadescripciones, Open Graph, schema básico, sitemap, robots | A03 · Rank Math gratuito, decidido |
| Redirecciones | Las 346 redirecciones del inventario | A04 · Redirecciones en Rank Math, decidido: su módulo si importa el CSV en el staging; si no, plugin Redirection. Un solo responsable, nunca los dos |
| Safe SVG | Subir SVG saneados (ilustraciones de servicio, logos de redes cuando lleguen en SVG) | A05 · Plugins de apoyo, decidido. WordPress no admite SVG por defecto |
| Yoast Duplicate Post | Duplicar memorias, monogràfics, proyectos, apartados y subapartados con sus campos | A05 · Plugins de apoyo y A47 · «Duplica» en Apartat y Subapartat. Copia todas las claves meta (cada repeater es una sola clave); comprobar en el staging ([sistema.md](sistema.md) §7). Al duplicar un apartado, `raons-functions` copia también sus subapartados (A54). «Rewrite & Republish» desactivado en sus ajustes (A63 · «Rewrite & Republish» apagado) |
| Novamira (+ Pro) | Canal MCP de trabajo | Solo staging, en `.mcp.json` junto al MCP de JetEngine (N07). En producción, desactivado salvo decisión |
| WP Compress (+ 22MW Compress, su marca blanca) | Caché de página, imágenes (WebP/AVIF, tamaños) y CDN | **Solo en producción** (A65 · Plugins extra). Sin combinar ni retrasar el JS y CSS del tema. Comprobar que guardar «Opcions globals» purga toda la caché. Si el alojamiento trae su caché, se usa la suya. Licencia de 22MW sin comprobar |

Sin plugin de seguridad (el alojamiento da cortafuegos y antimalware; en el staging, Imunify), sin Redis y sin plugin de copias (A65; ver «Mantenimiento y operación»). Sin plugin de cookies: sin analítica ni contenidos de terceros solo hay cookies técnicas; Complianz solo si se añade analítica con cookies (A27 · Cookies sin banner; la analítica es A73, pendiente de Raons). Sin plugin de orden de terceros: el arrastre es de `raons-functions` (A56). Comentarios cerrados en todo el sitio: el formulario de comentarios no está en el diseño (Prompt §1, sin formularios). Sin Ninja Forms ni otro plugin de formularios (ver A12 en [seo-tecnico.md](seo-tecnico.md)).

## Plugin propio `raons-functions` (A51)

Mejora cómo se edita y se explica el contenido; **no** guarda datos propios. Es el aviso del Paquete §3 sobre código propio, aprobado por Misha el 2026-12-16.

| Hace | Decisión |
| --- | --- |
| Menú «Transparència» con Apartats, Subapartats, Persones, Memòries y Documents (Prompt §5.1) | A51 |
| Dibujo en las opciones de `forma` y `fons` con estilos de admin sobre el radio de JetEngine; si falla, queda el texto | A52 · Opciones con dibujo |
| Nota «Què controla aquesta pantalla» en cada pantalla de edición y en cada lista, en catalán | A53 · Nota en cada pantalla |
| Lista de los subapartados del apartado en su pantalla de edición, con enlaces y orden, solo para ver | A60 · Subapartados en el apartat |
| Ordenar arrastrando en las listas de Apartats, Subapartats, Serveis y Persones, con teclado; guarda el «Ordre» nativo solo | A48 · Arrastre en la lista · A55 · Orden nativo y arrastre en todos los tipos ordenables · A56 · Arrastre propio |
| Al duplicar un apartado, copia sus subapartados en borrador y colgando de la copia | A54 · Duplicar con subapartados |
| Página «Documentació» con guía para IA y prompt para copiar; lee los `.md` de su carpeta `doc/` | A49 · Documentación en el admin · A58 · Prompt para copiar · A59 · Aspecto de L'apòstrof · A62 · Documentación en `doc/` del plugin |
| Ordenar arrastrando los grupos de documentos (`grup_document`); guarda el orden en un metadato oculto del término y la web ordena por él (WordPress no tiene orden nativo de términos) | A71 · Orden por arrastre de los grupos de documentos |
| No copia subapartados si la copia es de «Rewrite & Republish» (por si un día se activa) | A63 |

Límites:
- **Sin tipos, taxonomías ni campos** (D01). Si falta el plugin, los datos y la web siguen igual; solo se pierden dibujos, notas, arrastre, duplicado de hijos y documentación.
- Mismo estilo en Transparència, Monogràfics y Opcions globals (A50 · Mismo estilo de panel). Las pantallas de edición conservan el aspecto de WordPress y JetEngine; la de documentación copia el de L'apòstrof, sin el 22MW Admin Kit (A59).
- Arrastre y duplicado: capacidad `edit_others_posts` del tipo, nonce y comprobación en el servidor; solo reordena las entradas visibles de la lista.
- Los archivos de la documentación van en `raons-functions/doc/`, con un `.htaccess` que lo niega todo y un `index.php` vacío; se suben con el plugin (unidad de `web/`). **No se abren por URL** (A57, A62): tras subirlos, `curl` a un `.md` debe dar 403 o 404 (nginx va delante de Apache; si nginx los sirviera, se bloquean también en nginx).

## Editor de bloques (Prompt §3)

- Solo en entradas y páginas legales. Los tipos de JetEngine se registran sin editor (título + campos).
- Entradas: lista cerrada con el filtro `allowed_block_types_all`: párrafo, encabezado (dos estilos: subtítulo y título de sección), imagen con pie, vídeo con pie (vídeo propio o inserción; origen de los vídeos `[pendiente]`), cita destacada con atribución, columnas de medios de 2 y 3 (solo imagen y vídeo dentro) y lista numerada «Claus». Sin patrones, directorio de bloques ni colores o tamaños libres.
- Páginas legales: párrafo, encabezado y lista.

## Rutas y redirecciones

- **Entradas en `/articles/`** (N03): estructura de enlaces `/articles/%postname%/`. Hoy está en `/%postname%/`: el desarrollador la cambia. Los tipos con URL (`projecte` → `projectes`, `monografic` → `monografics`, `memoria` → `memories`) llevan `with_front` desactivado; las páginas no se ven afectadas.
- `/articles/` sola no tiene diseño `[pendiente]`: propuesta, redirección 301 a `/`.
- **Redirecciones:** dentro de WordPress, editables y con registro de 404, no en `.htaccess` (la configuración del servidor la generan Plesk y WP Toolkit y Raons no podría mantenerla). Se importan desde el [inventario](../00-proyecto/auditoria-web-existente/inventario-urls.csv). Reglas y orden en [seo-tecnico.md](seo-tecnico.md).
- **Contenido antiguo** (N02 · Solo lo de la maqueta): se cargan a mano 3 proyectos y 1 artículo con su slug actual. La copia del resto (exportación de raons.coop) necesita acceso a la web actual `[pendiente]`; no se toca sin autorización.

## Funcionamiento (Prompt §3, sin librerías)

- **Visor de proyecto (A01):** cada tarjeta es un enlace real a `/projectes/[nom]/`. Con JavaScript, se intercepta el clic, se pide esa misma URL, se extrae el visor y se abre en `<dialog>` con History API; atrás cierra; anterior/siguiente en círculo (F05). Sin JavaScript, el enlace abre la Home con el visor abierto. No hace falta la API REST. Contrato y estados en [sistema.md](sistema.md) §3 y §5.
- **Gráficos de la Memòria:** SVG en línea generado en PHP desde los campos (donut con `stroke-dasharray`, barras), con el dato también en texto.
- Acordeones con `button` + `aria-expanded`; índice con IntersectionObserver; carruseles con scroll-snap (proyectos de cada servicio en móvil, F11); «Copiar enllaç» con Clipboard API.
- **Inter:** woff2 400 y 500 dentro del tema, precarga de la 400. Imágenes con tamaños registrados según la tabla de la agencia, `srcset`, carga diferida salvo la primera; recorte con `object-fit: cover` centrado, sin punto focal (F12).

## Preferencias y sustituciones

| Necesidad | Recomendación inicial (Agencia) | Preferencia | Decisión | Motivo |
| --- | --- | --- | --- | --- |
| Campos personalizados | ACF o equivalente | JetEngine | JetEngine | D01, Prompt §3 |
| Agrupar en menú | — | JetEngine | `raons-functions` | JetEngine solo deja mostrar u ocultar el tipo en el menú (A51) |
| Ordenar arrastrando | Plugin de orden de terceros | Código propio | `raons-functions` | Solo en las listas que tocan, sin cambiar otras consultas (A56) |

## Alternativas descartadas

| Opción | Por qué no |
| --- | --- |
| Bricks, Elementor, Divi, Listing Grid | Prohibidos por el Prompt §3 |
| Tema de bloques (editor del sitio) | Daría a Raons acceso al diseño (D09) y complica clavar las capturas |
| ACF | D01: JetEngine |
| Sin plugin SEO (el tema hace metas, schema y sitemap nativo `/wp-sitemap.xml`) | Viable y más ligero, pero Raons no podría editar títulos y metadescripciones sin campos nuevos. Descartado con A03 |
| Redirecciones en `.htaccess` | No editables por Raons, sin registro de 404 y con nginx delante gestionado por Plesk |
| Visor por API REST | Más código y depende de la API; el enlace real sirve también a buscadores |
| Panel entero en plugin propio, sin JetEngine | Rehace lo que JetEngine ya da y choca con D01 |
| Tema propio sin padre (antes Paquete §3) | Hay que escribir y mantener lo básico de WordPress; en L'apòstrof dio problemas (A64) |
| Redis | Web pequeña, sin carrito ni usuarios; casi todo sale de la caché (A65) |
| Plugin de seguridad (Wordfence u otro) | Duplica el cortafuegos del alojamiento y pesa (A65) |
| Complianz y banner de cookies | Sin analítica ni terceros no hay cookies que pidan consentimiento (A27) |
| Documentación en una carpeta privada fuera de la web | El deploy solo publica unidades de `web/` (A62) |
| Skill de Novamira para la guía de IA | La guía vive en la documentación, con prompt para copiar (A58) |

## Estructura de carpetas `web/`

```
web/
└── wp-content/
    ├── themes/
    │   ├── generatepress/ (padre, sin tocar; A64)
    │   └── raons/ (hijo, `Template: generatepress`)
    │       ├── style.css · functions.php · front-page.php · single-*.php · archive-monografic.php · page-*.php · 404.php
    │       ├── assets/ (css/framework.css, js/, fonts/inter-*.woff2, svg/)
    │       ├── inc/ (retirada del CSS, JS y microdatos de GP, soportes, bloques permitidos, gráficos SVG, ayudas de plantilla)
    │       └── template-parts/ (secciones, visor, files/[forma].php)
    └── plugins/
        └── raons-functions/ (A51: menú, dibujos de forma y fons, notas, arrastre, duplicado, visor de documentación; `doc/` cerrada por URL, A62)
```

La presentación de la web vive en el tema hijo; la experiencia de edición, en `raons-functions` (A51). Los `.md` de la documentación van en `raons-functions/doc/`, cerrada por URL (A62).

## Mantenimiento y operación (A65)

| Necesidad | Solución | Dónde | Disponibilidad |
| --- | --- | --- | --- |
| Caché de página e imágenes | WP Compress, reglas de la tabla de plugins | Producción | Por preparar al elegir alojamiento |
| Cron real | `DISABLE_WP_CRON` y tarea del panel cada 5 min (`wp cron event run --due-now`); con caché, las visitas no lanzan el cron | Producción | Por preparar |
| Copias | Por SSH, verificadas: volcado de la base + `uploads/` (el código está en git), suma SHA-256, restaurar en una base temporal y contar filas, copia fuera del servidor, las 3 últimas. Las del panel, como segunda copia. Siempre antes de activar el tema o tocar datos | Staging y producción | Existe el método (staging, `/root/backups/`) |
| Seguridad | Del alojamiento (cortafuegos, antimalware); `DISALLOW_FILE_EDIT`, rol Editor para Raons | Staging (Imunify) y producción | Producción por confirmar con el alojamiento |

Producción sin alojamiento: si el elegido trae su propia caché o seguridad, se usa la suya y se ajusta esta tabla.

## Ajustes del staging (N05–N07)

Decididos: «Disuadir a los motores de búsqueda» sin contraseña en Plesk (N05); `WP_ENVIRONMENT_TYPE=staging`, zona horaria `Europe/Madrid` y `DISALLOW_FILE_EDIT` (N06); `.mcp.json` con solo Novamira y JetEngine, nunca en git (N07). Aplicados y comprobados el 2026-12-15: ver «Cambios del 2026-12-15 · N05–N07» en [diagnostico-entorno.md](diagnostico-entorno.md) (incluye el aviso de que regenerar `.mcp.json` vuelve a añadir entradas que hay que quitar).
