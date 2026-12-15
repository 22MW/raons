> **Vigente · 2026-12-15 · No sustituye a nada.**

# Stack del proyecto — Raons (raons.coop)

Cómo se construye la web. Las reglas técnicas vienen del [Prompt](../00-proyecto/raons-figma-ia/PROMPT-agente-desarrollo.md) §3 y de [decisiones.md](../00-proyecto/decisiones.md) (Técnica); aquí se pasan a formato LMB y se completan con lo que el paquete no decide, marcado `A..` (propuesta, **para validar**). Versiones reales: [diagnostico-entorno.md](diagnostico-entorno.md) (2026-12-15). Datos: [arquitectura-datos.md](arquitectura-datos.md). SEO: [seo-tecnico.md](seo-tecnico.md).

Preferencias ya declaradas (no se vuelven a preguntar): tema a medida con plantillas PHP ligeras; sin maquetador ni Listing Grid; JetEngine para tipos, campos, relaciones y repeaters; Gutenberg solo en el cuerpo del artículo y limitado; Inter 400 y 500 en local (Prompt §3).

## Entorno comprobado

| Pieza | Versión / estado |
| --- | --- |
| WordPress | 7.2, idioma `ca` |
| PHP | 8.3 (PHP-FPM) |
| Base de datos | MariaDB 10.11 |
| Servidor | nginx delante de Apache 2.4 (Plesk, WP Toolkit); `.htaccess` permitido |
| JetEngine | 3.9.3 activo; MCP de JetEngine responde (11 herramientas: tipos, CCT, taxonomías, meta boxes, listings, queries, glosarios, módulos, configuración) |
| Novamira | 2.0.3 + Pro 2.0.0, MCP activo |
| Enlaces permanentes | `/%postname%/` (puestos en T2) |
| Tema activo | Ipsum (de serie); se sustituye por el tema a medida |

## Maquetación

**Elección:** sin maquetador. Ruta trasladada (D04 · Ruta visual trasladada): framework y maquetas HTML/CSS comparados con las capturas y, después, plantillas PHP del tema.

**Autoridad de estilos recomendada:** `framework_css_externo`. El `framework.css` del paso de framework es la hoja que carga el tema en producción y la única fuente de estilos. No hay estilos globales de builder ni `theme.json` con estilos de diseño (solo lo mínimo para el editor del artículo). Se confirma al elegir la ruta visual.

## Tema

**Elección:** tema clásico a medida, clave propuesta `raons`, sin tema padre. Plantillas por vista:

| Vista | Plantilla |
| --- | --- |
| Home | `front-page.php` (página estática como portada) |
| Visor de proyecto | `single-projecte.php`: pinta la Home con el visor abierto (A01) |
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
- Comprobar en el staging antes de cerrar: (1) agrupar tipos bajo el menú «Transparència» (Prompt §5.1); si JetEngine no lo permite, filtro `register_post_type_args` en el tema y aviso a Misha; (2) lógica condicional para mostrar el repeater de la forma elegida; (3) radio con miniatura para «Forma de les files» (si no, CSS de administración, Prompt §5.3); (4) capacidad de Editor en la Options Page.

## Plugins

| Plugin | Para qué | Notas |
| --- | --- | --- |
| JetEngine | Tipos, campos, relaciones, opciones | Instalado. Responsable único del modelo de datos |
| Plugin SEO: Rank Math (gratuito) | Títulos, metadescripciones, Open Graph, schema básico, sitemap, robots | A03, para validar. Alternativa: sin plugin (ver abajo) |
| Redirecciones | Las 346 redirecciones del inventario | A04: módulo de Redirecciones de Rank Math si importa el CSV en el staging; si no, plugin Redirection. Un solo responsable, nunca los dos |
| Safe SVG | Subir SVG saneados (ilustraciones de servicio, logos de redes cuando lleguen en SVG) | A05. WordPress no admite SVG por defecto |
| Yoast Duplicate Post | Duplicar memorias, monogràfics y proyectos con sus campos | A05. Lo pide el Prompt §5.2; comprobar que copia los campos de JetEngine |
| Novamira (+ Pro) | Canal MCP de trabajo | Solo staging. En producción, desactivado salvo decisión |

Sin plugin de caché, seguridad ni copias por ahora: dependen del alojamiento de producción, que está sin definir `[pendiente]`. Ordenar arrastrando en el listado: no en V1 (manda el campo «Ordre», Prompt §5.3).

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

- **Visor de proyecto (A01):** cada tarjeta es un enlace real a `/projectes/[nom]/`. Con JavaScript, se intercepta el clic, se pide esa misma URL, se extrae el visor y se abre en `<dialog>` con History API; atrás cierra. Sin JavaScript, el enlace abre la Home con el visor abierto. No hace falta la API REST.
- **Gráficos de la Memòria:** SVG en línea generado en PHP desde los campos (donut con `stroke-dasharray`, barras), con el dato también en texto.
- Acordeones con `button` + `aria-expanded`; índice con IntersectionObserver; carruseles con scroll-snap; «Copiar enllaç» con Clipboard API.
- **Inter:** woff2 400 y 500 dentro del tema, precarga de la 400. Imágenes con tamaños registrados según la tabla de la agencia, `srcset`, carga diferida salvo la primera.

## Preferencias y sustituciones

| Necesidad | Recomendación inicial (Agencia) | Preferencia | Decisión | Motivo |
| --- | --- | --- | --- | --- |
| Campos personalizados | ACF o equivalente | JetEngine | JetEngine | D01, Prompt §3 |
| Agrupar en menú | — | JetEngine | por comprobar | Prompt §5.1 |

## Alternativas descartadas

| Opción | Por qué no |
| --- | --- |
| Bricks, Elementor, Divi, Listing Grid | Prohibidos por el Prompt §3 |
| Tema de bloques (editor del sitio) | Daría a Raons acceso al diseño (D09) y complica clavar las capturas |
| ACF | D01: JetEngine |
| Sin plugin SEO (el tema hace metas, schema y sitemap nativo `/wp-sitemap.xml`) | Viable y más ligero, pero Raons no podría editar títulos y metadescripciones sin campos nuevos. Queda como alternativa de A03 |
| Redirecciones en `.htaccess` | No editables por Raons, sin registro de 404 y con nginx delante gestionado por Plesk |
| Visor por API REST | Más código y depende de la API; el enlace real sirve también a buscadores |

## Estructura de carpetas `web/`

```
web/
└── wp-content/
    └── themes/
        └── raons/
            ├── style.css · functions.php · front-page.php · single-*.php · archive-monografic.php · page-*.php · 404.php
            ├── assets/ (css/framework.css, js/, fonts/inter-*.woff2, svg/)
            ├── inc/ (bloques permitidos, menú de administración, gráficos SVG, ayudas de plantilla)
            └── template-parts/ (secciones, visor, files/[forma].php)
```

Sin plugin propio: la lógica es de presentación y vive en el tema. Si apareciera lógica de datos que deba sobrevivir a un cambio de tema, se valora entonces.

## Avisos para implementar

- Staging indexable: poner «Disuadir a los motores de búsqueda» o contraseña en Plesk antes de cargar contenido (diagnóstico §9).
- Zona horaria `Europe/Madrid` (las fechas de los artículos se muestran) y `DISALLOW_FILE_EDIT` activado: Raons no debe poder editar el tema desde el panel.
- `WP_ENVIRONMENT_TYPE` = `staging` en el staging.
