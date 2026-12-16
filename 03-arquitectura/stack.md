> **Vigente · 2026-12-16 · Sustituye a la versión del 2026-12-15.** Añade el panel de administración (A47–A61): plugin propio `raons-functions`, duplicado y orden por arrastre. Componentes, flujos e incertidumbres en [sistema.md](sistema.md).

# Stack del proyecto — Raons (raons.coop)

Cómo se construye la web. Las reglas técnicas vienen del [Prompt](../00-proyecto/raons-figma-ia/PROMPT-agente-desarrollo.md) §3 y de [decisiones.md](../00-proyecto/decisiones.md) (Técnica); aquí se pasan a formato LMB y se completan con lo que el paquete no decidía, marcado `A..` (ya **decidido** en [decisiones.md](../00-proyecto/decisiones.md)). Versiones reales: [diagnostico-entorno.md](diagnostico-entorno.md) (2026-12-15). Datos: [arquitectura-datos.md](arquitectura-datos.md). SEO: [seo-tecnico.md](seo-tecnico.md).

Preferencias ya declaradas (no se vuelven a preguntar): tema a medida con plantillas PHP ligeras; sin maquetador ni Listing Grid; JetEngine para tipos, campos, relaciones y repeaters; Gutenberg solo en el cuerpo del artículo y limitado; Inter 400 y 500 en local (Prompt §3); plugin propio solo para la experiencia de edición (A51).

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
| Tema activo | Ipsum (de serie); se sustituye por el tema a medida |

## Maquetación

**Elección:** sin maquetador. Ruta trasladada (D04 · Ruta visual trasladada): framework y maquetas HTML/CSS comparados con las capturas y, después, plantillas PHP del tema. Framework, demo y guía en `06-framework/`; maquetas en `07-maquetacion/`; nada de maquetas en `web/` (C4 · Carpetas de framework y maquetas).

**Autoridad de estilos recomendada:** `framework_css_externo`. El `framework.css` de `06-framework/` (C4) se copia tal cual al tema y es la única fuente de estilos (R01 · Framework de verdad). No hay estilos globales de builder ni `theme.json` con estilos de diseño (solo lo mínimo para el editor del artículo). Se confirma al elegir la ruta visual.

## Tema

**Elección:** tema clásico a medida, clave propuesta `raons`, sin tema padre. Plantillas por vista:

| Vista | Plantilla |
| --- | --- |
| Home | `front-page.php` (página estática como portada) |
| Visor de proyecto | `single-projecte.php`: pinta la Home con el visor abierto (A01 · URL de proyecto = Home con visor) |
| Transparència | plantilla de página `page-transparencia.php` |
| Memòria | `single-memoria.php` |
| Artículo | `single.php` |
| Monogràfics | `archive-monografic.php` y `single-monografic.php` (con y sin destacado en la misma plantilla) |
| Legales | `page.php` sencilla (N04) |
| 404 | `404.php` `[pendiente]`: sin diseño |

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
| Yoast Duplicate Post | Duplicar memorias, monogràfics, proyectos, apartados y subapartados con sus campos | A05 · Plugins de apoyo y A47 · «Duplica» en Apartat y Subapartat. Copia todas las claves meta (cada repeater es una sola clave); comprobar en el staging ([sistema.md](sistema.md) §7). Al duplicar un apartado, `raons-functions` copia también sus subapartados (A54). «Rewrite & Republish»: pendiente, A63 · «Rewrite & Republish» de Duplicate Post en Apartat y Subapartat |
| Novamira (+ Pro) | Canal MCP de trabajo | Solo staging, en `.mcp.json` junto al MCP de JetEngine (N07). En producción, desactivado salvo decisión |

Sin plugin de caché, seguridad ni copias por ahora: dependen del alojamiento de producción, que está sin definir `[pendiente]`. Sin plugin de orden de terceros: el arrastre es de `raons-functions` (A56). Comentarios cerrados en todo el sitio: el formulario de comentarios no está en el diseño (Prompt §1, sin formularios). Sin Ninja Forms ni otro plugin de formularios (ver A12 en [seo-tecnico.md](seo-tecnico.md)).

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
| Página «Documentació» con guía para IA y prompt para copiar | A49 · Documentación en el admin · A58 · Prompt para copiar · A59 · Aspecto de L'apòstrof |

Límites:
- **Sin tipos, taxonomías ni campos** (D01). Si falta el plugin, los datos y la web siguen igual; solo se pierden dibujos, notas, arrastre, duplicado de hijos y documentación.
- Mismo estilo en Transparència, Monogràfics y Opcions globals (A50 · Mismo estilo de panel). Las pantallas de edición conservan el aspecto de WordPress y JetEngine; la de documentación copia el de L'apòstrof, sin el 22MW Admin Kit (A59).
- Arrastre y duplicado: capacidad `edit_others_posts` del tipo, nonce y comprobación en el servidor; solo reordena las entradas visibles de la lista.
- Los archivos de la documentación van **fuera de la carpeta pública** y solo se leen desde el admin (A57). Ruta en el servidor y forma de subirlos: pendiente, A62 · Dónde va y cómo se sube la documentación del admin (el deploy actual solo publica unidades dentro de `web/`).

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
| Skill de Novamira para la guía de IA | La guía vive en la documentación, con prompt para copiar (A58) |

## Estructura de carpetas `web/`

```
web/
└── wp-content/
    ├── themes/
    │   └── raons/
    │       ├── style.css · functions.php · front-page.php · single-*.php · archive-monografic.php · page-*.php · 404.php
    │       ├── assets/ (css/framework.css, js/, fonts/inter-*.woff2, svg/)
    │       ├── inc/ (bloques permitidos, gráficos SVG, ayudas de plantilla)
    │       └── template-parts/ (secciones, visor, files/[forma].php)
    └── plugins/
        └── raons-functions/ (A51: menú, dibujos de forma y fons, notas, arrastre, duplicado, visor de documentación)
```

La presentación de la web vive en el tema; la experiencia de edición, en `raons-functions` (A51). Los `.md` de la documentación no van en `web/` (A57).

## Ajustes del staging (N05–N07)

Decididos: «Disuadir a los motores de búsqueda» sin contraseña en Plesk (N05); `WP_ENVIRONMENT_TYPE=staging`, zona horaria `Europe/Madrid` y `DISALLOW_FILE_EDIT` (N06); `.mcp.json` con solo Novamira y JetEngine, nunca en git (N07). Aplicados y comprobados el 2026-12-15: ver «Cambios del 2026-12-15 · N05–N07» en [diagnostico-entorno.md](diagnostico-entorno.md) (incluye el aviso de que regenerar `.mcp.json` vuelve a añadir entradas que hay que quitar).
