# Estado del proyecto · Raons

> **Vigente · 2026-12-15 · No sustituye a nada (primera versión).** Memoria breve: dónde estamos y qué sigue. No es un historial.
>
> **Última revisión de la documentación:** 2026-12-17 (cierre de sesión: web entera en WordPress en el staging).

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

- Hito actual: web entera en WordPress en el staging (sin parar, 2026-12-16/17): Home, proyectos, Artículo, legales, 404, Monogràfics, Memòria y Transparència desde JetEngine, plugin `raons-functions` 0.1.0 activo, Rank Math, Safe SVG y Duplicate Post. Commits d3609de a 6c845c0 con push. Plan y registro: [temp/sin-parar-2026-12-16.md](temp/sin-parar-2026-12-16.md); resumen técnico: [temp/paso20-tema-home.md](temp/paso20-tema-home.md).
- Estado: `en_curso`.
- Última decisión relevante: A64 · GeneratePress como padre y hijo `raons` (2026-12-16, noche), con A65 · Plugins extra.

## Fuentes

- Vigente: [00-proyecto/raons-figma-ia/](00-proyecto/raons-figma-ia/), el paquete congelado del Figma «Raons Site» (15/12/2026). Manda el Figma sobre la documentación de la agencia.
- Vigentes del proyecto: [síntesis](00-proyecto/descubrimiento.md) y [primera versión](00-proyecto/primera-version.md) (`RAONS-WEB-V1`, acordada el 2026-12-15) y [auditoría de negocio](01-consultoria/auditoria-negocio.md) (validada el 2026-12-15) y [palabras clave](02-estrategia/keywords.csv), [URLs](02-estrategia/planificacion-urls.csv) e [inventario de la web actual](00-proyecto/auditoria-web-existente/inventario-urls.csv) (2026-12-15).
- Arquitectura en [03-arquitectura/](03-arquitectura/): decisiones A01–A21 cerradas. Diseño en [05-diseno/](05-diseno/): identidad, dirección de arte y [DESIGN.md](05-diseno/DESIGN.md) (versión 3) **validados** el 2026-12-15.

## Entorno

- Staging: `raons.construccio.link`, WordPress 7.2 limpio, acceso SSH con el alias `arnau-root` y WP-CLI. Credenciales configuradas externamente (`.env.local`).
- Preparado el 2026-12-15 ([diagnóstico](03-arquitectura/diagnostico-entorno.md)): enlaces permanentes `/%postname%/` con `.htaccess`, REST y API autenticada en 200, MCP de Novamira (`/wp-json/mcp/novamira`) y de JetEngine (`/wp-json/jet-engine/v1/mcp/`) responden. PHP 8.3, nginx + Apache (Plesk).
- **Copias (A98 · Copias de seguridad del staging):** en el servidor, en `/root/backups/raons/` (no al Mac ni a GitHub). Al empezar cada día de trabajo, copia entera (se guardan 5 días); antes de cada cambio en la web, copia de la base de datos; con archivos importantes, copia entera. Al acabar el desarrollo se borra la carpeta. Última copia entera: `raons-staging-20261217-0042-completa/` (comprobada el 2026-12-17).
- **Contraseña global del staging (A99, 2026-12-17):** puesta. Todo pide usuario y contraseña (`raons`, en `.env.local`) salvo `/maquetas/`, `/maquetas-admin/` y `/wp-json/`. Bloque «Raons staging auth» al principio del `.htaccess` de la raíz; contraseñas en `/var/www/vhosts/construccio.link/private/raons-staging.htpasswd`. Copias previas `raons-staging-20261217-1121.sql` y `.htaccess` en `/root/backups/raons/`; se deshace restaurando esa copia del `.htaccess`. Pendiente: el editor de WordPress puede fallar con la API (propuesta una regla, sin aplicar) y WP-Cron no se lanza (A100).
- Producción: sin definir. La web actual (raons.coop) no se toca.

## Siguiente paso

- Git en GitHub (`22MW/raons`, rama `main`): todo lo del proyecto subido hasta el cierre del 2026-12-17. Subida también la actualización del sistema LMB (2026-12-17).
- **Hecho (2026-12-16):** todas las maquetas HTML en [07-maquetacion/](07-maquetacion/), con [índice](07-maquetacion/index.html) (http://localhost:8000/07-maquetacion/index.html): Artículo, legales, 404, Monogràfics (3), Memòria y Transparència, sobre el framework de [06-framework/](06-framework/) (0 estilos sueltos). Revisión de fidelidad independiente por plantilla y correcciones. Comparación con el Figma: [temp/comparar-maquetas.html](temp/comparar-maquetas.html).
- Hecho (2026-12-16): ejemplo del panel de Transparència ([temp/ejemplo-admin-transparencia.html](temp/ejemplo-admin-transparencia.html)) y análisis del arquitecto «JetEngine o plugin propio» ([temp/analisis-admin-jetengine.md](temp/analisis-admin-jetengine.md)): decidido JetEngine más un plugin propio pequeño, `raons-functions` (A51), y el resto del panel, A47–A61, en el bloque «Panel de administración» de [decisiones.md](00-proyecto/decisiones.md). Llevado a `stack.md`, `arquitectura-datos.md` y `sistema.md` (arquitecto). Arrastre en los cuatro tipos (A55) y `wireframes.md` sin `ordre`, también hechos. `ordre` ya quitado de maquetas, mapeo y contexto visual (2026-12-16). A62 y A63 van con la tarea del tema y los plugins (A64, A65).
- Hecho (2026-12-16): revisión del diseño. En el framework: tarjeta del equipo clicable entera (H05), pestañas e índices como el activo al pasar el ratón (H04), índice de Transparència en crema sin borde y pestañas de la Home e índice unificados en `.llista-pestanyes` (F82). Decididas A22–A25, A30–A32 y A44; D12 y A29 se piden a la agencia, A28 a Raons y A27 va con la tarea de plugins.
- Hecho (2026-12-16): maquetas en el staging, https://raons.construccio.link/maquetas/ (abiertas, sin indexar). Se suben desde `web/maquetas/`, una copia generada con las rutas bajo `/maquetas/` (no va a git); tras cada cambio, regenerarla y subir solo esa carpeta. Se deshace borrando `maquetas/` del servidor. La propuesta del panel de Transparència está aparte en https://raons.construccio.link/maquetas-admin/ (copia de [temp/ejemplo-admin-transparencia.html](temp/ejemplo-admin-transparencia.html) generada en `web/maquetas-admin/`, sin indexar; se deshace borrando `maquetas-admin/` del servidor). Email a la agencia **sin enviar**: borrador en [temp/email-agencia.md](temp/email-agencia.md), lo envía Misha.
- Hecho (2026-12-16, sin parar): A24 · «Copiat» (A22 archivada: el bloque final era inventado; compartir solo al lado, A72), A30, A31, lista de pestañas en la guía de estilo, F83 · Piezas repetidas unificadas (1–6, A, B, E), los 6 ejes de Transparència con el material de Raons a 521 px ([00-proyecto/material-raons/](00-proyecto/material-raons/)), A33 · `valors` con «;», A35 · contador «Memòria 2025». Logo de la cabecera cambiado por el original de Raons, sin el lema (F84; el exportado del Figma salía deformado). A34 a medias: falta la pieza de recorte (A69).
- Hecho (2026-12-16 y 17): WordPress en el staging. Tema y plugins decididos con Bodegas Vi Rei de ejemplo (A27, A62–A65, A71); GeneratePress + hijo `raons`; Home, proyectos, Artículo (Gutenberg con lista cerrada), legales, 404, Monogràfics, Memòria y Transparència desde JetEngine; plugin `raons-functions` 0.1.0; Rank Math, Safe SVG y Duplicate Post. Plan y registro: [temp/sin-parar-2026-12-16.md](temp/sin-parar-2026-12-16.md); detalle técnico, copias y cómo deshacer: [temp/paso20-tema-home.md](temp/paso20-tema-home.md). Copia completa del staging (base de datos + carpeta entera, con SHA256SUMS): `/root/backups/raons/raons-staging-20261217-0042-completa/`, solo en el servidor y sin restaurar de prueba.
- Acción segura: (1) revisar las decisiones A74–A96 de [temp/decisiones-pendientes.md](temp/decisiones-pendientes.md), una por una en el chat cuando Misha diga «saca las preguntas» (A97 · Guía interactiva del admin en HTML se plantea más adelante, solo como plan); (2) tu OK visual a [temp/capturas-paso20/](temp/capturas-paso20/) y [temp/capturas-sin-parar/](temp/capturas-sin-parar/); (3) enviar la carta a la agencia ([temp/email-agencia.md](temp/email-agencia.md)) y la respuesta del hilo de material ([temp/respuesta-hilo-material.md](temp/respuesta-hilo-material.md)); (4) pruebas de edición como Editor y del arrastre con ratón; (5) pasar el resumen técnico a un documento fijo de implementación (con OK).
- Antes de desarrollar en el staging, quitar la contraseña global (A99 · Contraseña global del staging) restaurando la copia del `.htaccess`, y volver a ponerla al acabar.
- Responsable: Misha para (1), (2) y (3); el desarrollador para (4) y (5).
- Necesita: tu orden para cada paso.

## Bloqueos

- Ninguno. Esperan a la agencia (carta sin enviar): las dudas del email, D12 · 404, A29 · Estilos de las legales, el icono del índice y dos ilustraciones. Esperan a Raons: A12 · Destino de «Newsletter», F32 · Logo de XES en alta resolución y A28 · Texto legal desfasado. Material pedido en el hilo conjunto con la agencia y Raons (fotos, PDF, logos de «Formem part», enlaces de LinkedIn y WhatsApp, Missió, Visió y Valors): respuesta en borrador en [temp/respuesta-hilo-material.md](temp/respuesta-hilo-material.md), sin enviar.

## Contexto condicional

- Escenario web existente: hay que hacer la lista de las URLs actuales y preparar las redirecciones.
- Todos los pasos LMB (D10 · Todos los pasos de LMB): auditoría y palabras clave desde el material; no se crean textos (D03 · Auditoría desde el paquete, sin textos nuevos).
- Ruta visual: trasladada (D04 · Ruta visual trasladada).
- Implementación y publicación: no empezadas.
