# Estado del proyecto · Raons

> **Vigente · 2026-12-15 · No sustituye a nada (primera versión).** Memoria breve: dónde estamos y qué sigue. No es un historial.
>
> **Última revisión de la documentación:** 2026-12-16 (cierre de sesión).

## Proyecto

- Nombre: web de Raons Públiques SCCL (raons.coop), cooperativa de trabajo asociado de Barcelona.
- Modo: `web_existente` (raons.coop tiene web; se sustituye por una nueva).
- Intención: `construir`. Situación: diseño cerrado por una agencia en Figma; falta construirlo en WordPress.
- Finalidad: `comercial` (web de una empresa de servicios). Sin venta online ni formularios.

## Según la tarea: qué leer

| Tarea | Leer |
| --- | --- |
| Cualquier tarea | Este archivo y [00-proyecto/decisiones.md](00-proyecto/decisiones.md) |
| Qué es el proyecto y para quién | [00-proyecto/descubrimiento.md](00-proyecto/descubrimiento.md) |
| Qué entra y qué no, orden de trabajo y aceptación | [00-proyecto/primera-version.md](00-proyecto/primera-version.md) |
| Oferta, perfiles, objetivo, captación y tono | [01-consultoria/auditoria-negocio.md](01-consultoria/auditoria-negocio.md) |
| Palabras clave (títulos SEO, metadescripciones, URLs) | [02-estrategia/keywords.csv](02-estrategia/keywords.csv) |
| URLs de la web nueva | [02-estrategia/planificacion-urls.csv](02-estrategia/planificacion-urls.csv) |
| URLs de la web actual y redirecciones | [inventario-urls.csv](00-proyecto/auditoria-web-existente/inventario-urls.csv) |
| Entender el proyecto, alcance y reglas | [PROMPT-agente-desarrollo.md](00-proyecto/raons-figma-ia/PROMPT-agente-desarrollo.md) §0–§4 y §8–§10 |
| Una pantalla concreta | [pantallas.md](00-proyecto/raons-figma-ia/pantallas.md) y su captura en `capturas/` |
| Datos, campos, Transparència, editabilidad | [arquitectura-datos.md](03-arquitectura/arquitectura-datos.md) (fuente: Prompt §5) |
| Estructura de cada plantilla | [wireframes.md](03-arquitectura/wireframes.md) |
| Tema, plugins, rutas, redirecciones | [stack.md](03-arquitectura/stack.md) y [diagnostico-entorno.md](03-arquitectura/diagnostico-entorno.md) |
| Metadatos, schema, sitemap, 301 | [seo-tecnico.md](03-arquitectura/seo-tecnico.md) |
| Colores, tipografía, rejilla, componentes | [05-diseno/DESIGN.md](05-diseno/DESIGN.md) (validado, versión 3), [identidad](05-diseno/contexto-identidad-visual.md) y [dirección de arte](05-diseno/direccion-arte.md); valores en [tokens.css](00-proyecto/raons-figma-ia/tokens/tokens.css) |
| Textos e imágenes | `textos-completos/`, `imagenes/_indice-imagenes.md` y `svg/` del [paquete](00-proyecto/raons-figma-ia/) |
| Maqueta de la Home (piloto) | [07-maquetacion/home.md](07-maquetacion/home.md) y [home.html](07-maquetacion/home.html) (se ve con `python3 -m http.server 8000` en la raíz → http://localhost:8000/07-maquetacion/home.html) |
| Framework visual (guía de maquetación, tokens, componentes) | [06-framework/framework-ui.md](06-framework/framework-ui.md), [framework.css](06-framework/framework.css) y [demo](06-framework/demo-guia-estilo.html) |
| Plan de pasos LMB (temporal) | [temp/plan-recorrido-lmb.md](temp/plan-recorrido-lmb.md) |

## Punto de control

- Hito actual: maquetas de todas las plantillas hechas (2026-12-16). Antes: Home piloto rehecha con las skills de LMB (2026-12-15) en [07-maquetacion/home.html](07-maquetacion/home.html), sobre el framework de [06-framework/](06-framework/): revisión de fidelidad independiente y sus correcciones, cambios de Misha (F09b, A21) y un solo hover en toda la web (H03). Checkpoint visual: **visto bueno de Misha a la Home como piloto (2026-12-15)**. Contrato visual validado: [DESIGN.md](05-diseno/DESIGN.md) versión 3, con identidad y dirección de arte (2026-12-15).
- Estado: `en_curso`.
- Última decisión relevante: H03 · Un solo hover en toda la web (2026-12-15); antes, D11 · Autoridad de estilos (`framework.css`, único) y A15–A21 cerradas.

## Fuentes

- Vigente: [00-proyecto/raons-figma-ia/](00-proyecto/raons-figma-ia/), el paquete congelado del Figma «Raons Site» (15/12/2026). Manda el Figma sobre la documentación de la agencia.
- Vigentes del proyecto: [síntesis](00-proyecto/descubrimiento.md) y [primera versión](00-proyecto/primera-version.md) (`RAONS-WEB-V1`, acordada el 2026-12-15) y [auditoría de negocio](01-consultoria/auditoria-negocio.md) (validada el 2026-12-15) y [palabras clave](02-estrategia/keywords.csv), [URLs](02-estrategia/planificacion-urls.csv) e [inventario de la web actual](00-proyecto/auditoria-web-existente/inventario-urls.csv) (2026-12-15).
- Arquitectura en [03-arquitectura/](03-arquitectura/): decisiones A01–A21 cerradas. Diseño en [05-diseno/](05-diseno/): identidad, dirección de arte y [DESIGN.md](05-diseno/DESIGN.md) (versión 3) **validados** el 2026-12-15.

## Entorno

- Staging: `raons.construccio.link`, WordPress 7.2 limpio, acceso SSH con el alias `arnau-root` y WP-CLI. Credenciales configuradas externamente (`.env.local`).
- Preparado el 2026-12-15 ([diagnóstico](03-arquitectura/diagnostico-entorno.md)): enlaces permanentes `/%postname%/` con `.htaccess`, REST y API autenticada en 200, MCP de Novamira (`/wp-json/mcp/novamira`) y de JetEngine (`/wp-json/jet-engine/v1/mcp/`) responden. PHP 8.3, nginx + Apache (Plesk). Copia previa en el servidor: `/root/backups/raons-staging-20261215-1406.sql`.
- Producción: sin definir. La web actual (raons.coop) no se toca.

## Siguiente paso

- Git en GitHub (`22MW/raons`, rama `main`): al día el 2026-12-15, con la actualización de LMB 22mw 1.20 y el contrato visual validado.
- **Hecho (2026-12-16):** todas las maquetas HTML en [07-maquetacion/](07-maquetacion/), con [índice](07-maquetacion/index.html) (http://localhost:8000/07-maquetacion/index.html): Artículo, legales, 404, Monogràfics (3), Memòria y Transparència, sobre el framework de [06-framework/](06-framework/) (0 estilos sueltos). Revisión de fidelidad independiente por plantilla y correcciones. Comparación con el Figma: [temp/comparar-maquetas.html](temp/comparar-maquetas.html).
- Hecho (2026-12-16): ejemplo del panel de Transparència ([temp/ejemplo-admin-transparencia.html](temp/ejemplo-admin-transparencia.html)) y análisis del arquitecto «JetEngine o plugin propio» ([temp/analisis-admin-jetengine.md](temp/analisis-admin-jetengine.md)): decidido JetEngine más un plugin propio pequeño, `raons-functions` (A51), y el resto del panel, A47–A61, en el bloque «Panel de administración» de [decisiones.md](00-proyecto/decisiones.md). Llevado a `stack.md`, `arquitectura-datos.md` y `sistema.md` (arquitecto). Arrastre en los cuatro tipos (A55) y `wireframes.md` sin `ordre`, también hechos. Falta, para cuando se monte WordPress: quitar `ordre` de maquetas, `mapeo-componentes-datos.md` y el contexto visual de Transparència (desarrollador); A62 y A63 van con la tarea del tema y los plugins (A64, A65).
- Acción segura: (1) tu revisión del diseño con [temp/comparar-maquetas.html](temp/comparar-maquetas.html), decidiendo a la vez A22–A46 y D12 de [temp/decisiones-pendientes.md](temp/decisiones-pendientes.md) en formularios con capturas; (2) tarea del tema y los plugins (A64, A65, y con ellas A62 y A63), con el stack de otra web de Misha; (3) opcional: subir las maquetas al staging para enseñarlas a Raons (fuera del guardián: se decide aparte); (4) paso 20, WordPress.
- Responsable: Misha para (1) y (3); el arquitecto para (2); el desarrollador para (4).
- Necesita: tu orden para cada paso.

## Bloqueos

- Ninguno. Esperan a Raons: A12 · Destino de «Newsletter», F32 · Logo de XES en alta resolución, las dos ilustraciones que faltan, el color petróleo, el contraste del ocre y la tablet.

## Contexto condicional

- Escenario web existente: hay que hacer la lista de las URLs actuales y preparar las redirecciones.
- Todos los pasos LMB (D10 · Todos los pasos de LMB): auditoría y palabras clave desde el material; no se crean textos (D03 · Auditoría desde el paquete, sin textos nuevos).
- Ruta visual: trasladada (D04 · Ruta visual trasladada).
- Implementación y publicación: no empezadas.
