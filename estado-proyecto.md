# Estado del proyecto · Raons

> **Vigente · 2026-12-15 · No sustituye a nada (primera versión).** Memoria breve: dónde estamos y qué sigue. No es un historial.
>
> **Última revisión de la documentación:** 2026-12-16 (cierre de la sesión de tarde: maquetas cerradas a falta de la agencia).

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

- Hito actual: maquetas cerradas a falta de la agencia, en el staging (https://raons.construccio.link/maquetas/) desde el modo sin parar del 2026-12-16. Antes: revisión del diseño (2026-12-16) y Home piloto con visto bueno (2026-12-15).
- Estado: `en_curso`.
- Última decisión relevante: F82 · El framework es la ley (2026-12-16), con H03 ampliada por H04 · Pestañas e índices como el activo y H05 · Tarjeta de persona clicable entera.

## Fuentes

- Vigente: [00-proyecto/raons-figma-ia/](00-proyecto/raons-figma-ia/), el paquete congelado del Figma «Raons Site» (15/12/2026). Manda el Figma sobre la documentación de la agencia.
- Vigentes del proyecto: [síntesis](00-proyecto/descubrimiento.md) y [primera versión](00-proyecto/primera-version.md) (`RAONS-WEB-V1`, acordada el 2026-12-15) y [auditoría de negocio](01-consultoria/auditoria-negocio.md) (validada el 2026-12-15) y [palabras clave](02-estrategia/keywords.csv), [URLs](02-estrategia/planificacion-urls.csv) e [inventario de la web actual](00-proyecto/auditoria-web-existente/inventario-urls.csv) (2026-12-15).
- Arquitectura en [03-arquitectura/](03-arquitectura/): decisiones A01–A21 cerradas. Diseño en [05-diseno/](05-diseno/): identidad, dirección de arte y [DESIGN.md](05-diseno/DESIGN.md) (versión 3) **validados** el 2026-12-15.

## Entorno

- Staging: `raons.construccio.link`, WordPress 7.2 limpio, acceso SSH con el alias `arnau-root` y WP-CLI. Credenciales configuradas externamente (`.env.local`).
- Preparado el 2026-12-15 ([diagnóstico](03-arquitectura/diagnostico-entorno.md)): enlaces permanentes `/%postname%/` con `.htaccess`, REST y API autenticada en 200, MCP de Novamira (`/wp-json/mcp/novamira`) y de JetEngine (`/wp-json/jet-engine/v1/mcp/`) responden. PHP 8.3, nginx + Apache (Plesk). Copia previa en el servidor: `/root/backups/raons-staging-20261215-1406.sql`.
- Producción: sin definir. La web actual (raons.coop) no se toca.

## Siguiente paso

- Git en GitHub (`22MW/raons`, rama `main`): commit local del 2026-12-16 con la revisión del diseño, sin push. Quedan sin guardar los cambios de la actualización del sistema LMB (renombre a `22lmb-*`, `22mw/`, `help/`, `scripts/`), que se deciden aparte.
- **Hecho (2026-12-16):** todas las maquetas HTML en [07-maquetacion/](07-maquetacion/), con [índice](07-maquetacion/index.html) (http://localhost:8000/07-maquetacion/index.html): Artículo, legales, 404, Monogràfics (3), Memòria y Transparència, sobre el framework de [06-framework/](06-framework/) (0 estilos sueltos). Revisión de fidelidad independiente por plantilla y correcciones. Comparación con el Figma: [temp/comparar-maquetas.html](temp/comparar-maquetas.html).
- Hecho (2026-12-16): ejemplo del panel de Transparència ([temp/ejemplo-admin-transparencia.html](temp/ejemplo-admin-transparencia.html)) y análisis del arquitecto «JetEngine o plugin propio» ([temp/analisis-admin-jetengine.md](temp/analisis-admin-jetengine.md)): decidido JetEngine más un plugin propio pequeño, `raons-functions` (A51), y el resto del panel, A47–A61, en el bloque «Panel de administración» de [decisiones.md](00-proyecto/decisiones.md). Llevado a `stack.md`, `arquitectura-datos.md` y `sistema.md` (arquitecto). Arrastre en los cuatro tipos (A55) y `wireframes.md` sin `ordre`, también hechos. `ordre` ya quitado de maquetas, mapeo y contexto visual (2026-12-16). A62 y A63 van con la tarea del tema y los plugins (A64, A65).
- Hecho (2026-12-16): revisión del diseño. En el framework: tarjeta del equipo clicable entera (H05), pestañas e índices como el activo al pasar el ratón (H04), índice de Transparència en crema sin borde y pestañas de la Home e índice unificados en `.llista-pestanyes` (F82). Decididas A22–A25, A30–A32 y A44; D12 y A29 se piden a la agencia, A28 a Raons y A27 va con la tarea de plugins.
- Hecho (2026-12-16): maquetas en el staging, https://raons.construccio.link/maquetas/ (abiertas, sin indexar). Se suben desde `web/maquetas/`, una copia generada con las rutas bajo `/maquetas/` (no va a git); tras cada cambio, regenerarla y subir solo esa carpeta. Se deshace borrando `maquetas/` del servidor. La propuesta del panel de Transparència está aparte en https://raons.construccio.link/maquetas-admin/ (copia de [temp/ejemplo-admin-transparencia.html](temp/ejemplo-admin-transparencia.html) generada en `web/maquetas-admin/`, sin indexar; se deshace borrando `maquetas-admin/` del servidor). Email a la agencia **sin enviar**: borrador en [temp/email-agencia.md](temp/email-agencia.md), lo envía Misha.
- Hecho (2026-12-16, sin parar): A24 · «Copiat» (A22 archivada: el bloque final era inventado; compartir solo al lado, A72), A30, A31, lista de pestañas en la guía de estilo, F83 · Piezas repetidas unificadas (1–6, A, B, E), los 6 ejes de Transparència con el material de Raons a 521 px ([00-proyecto/material-raons/](00-proyecto/material-raons/)), A33 · `valors` con «;», A35 · contador «Memòria 2025». Logo de la cabecera cambiado por el original de Raons, sin el lema (F84; el exportado del Figma salía deformado). A34 a medias: falta la pieza de recorte (A69).
- Acción segura: (1) tu OK visual a las capturas de [temp/capturas-sin-parar/](temp/capturas-sin-parar/); (2) enviar la carta ([temp/email-agencia.md](temp/email-agencia.md), lista); (3) la pieza de recorte de 3 líneas de A34 y el número de versión del archivo de iconos al generar `web/maquetas/` (la caché del navegador enseñaba el logo antiguo); (4) tarea del tema y los plugins (A64, A65, A62, A63; llevar A71 · Orden por arrastre de los grupos de documentos a `arquitectura-datos.md`); (5) cuando responda la agencia, aplicar y resubir; (6) paso 20, WordPress.
- Responsable: Misha para (1), (2) y (3); el arquitecto para (4); el desarrollador para (5) y (6).
- Necesita: tu orden para cada paso.

## Bloqueos

- Ninguno. Esperan a la agencia (carta sin enviar): las dudas del email, D12 · 404, A29 · Estilos de las legales, el icono del índice y dos ilustraciones. Esperan a Raons: A12 · Destino de «Newsletter», F32 · Logo de XES en alta resolución y A28 · Texto legal desfasado. Material pedido en el hilo conjunto con la agencia y Raons (fotos, PDF, logos de «Formem part», enlaces de LinkedIn y WhatsApp, Missió, Visió y Valors): respuesta en borrador en [temp/respuesta-hilo-material.md](temp/respuesta-hilo-material.md), sin enviar.

## Contexto condicional

- Escenario web existente: hay que hacer la lista de las URLs actuales y preparar las redirecciones.
- Todos los pasos LMB (D10 · Todos los pasos de LMB): auditoría y palabras clave desde el material; no se crean textos (D03 · Auditoría desde el paquete, sin textos nuevos).
- Ruta visual: trasladada (D04 · Ruta visual trasladada).
- Implementación y publicación: no empezadas.
