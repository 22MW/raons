# Estado del proyecto · Raons

> **Vigente · 2026-12-15 · No sustituye a nada (primera versión).** Memoria breve: dónde estamos y qué sigue. No es un historial.
>
> **Última revisión de la documentación:** 2026-12-15 (cierre del modo sin parar).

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
| Colores, tipografía, rejilla, componentes | [05-diseno/DESIGN.md](05-diseno/DESIGN.md) (borrador), [identidad](05-diseno/contexto-identidad-visual.md) y [dirección de arte](05-diseno/direccion-arte.md); valores en [tokens.css](00-proyecto/raons-figma-ia/tokens/tokens.css) |
| Textos e imágenes | `textos-completos/`, `imagenes/_indice-imagenes.md` y `svg/` del [paquete](00-proyecto/raons-figma-ia/) |
| Maqueta de la Home (piloto) | [07-maquetacion/home.md](07-maquetacion/home.md) y [home.html](07-maquetacion/home.html) (se ve con `python3 -m http.server 8000` en la raíz → http://localhost:8000/07-maquetacion/home.html) |
| Framework visual (guía de maquetación, tokens, componentes) | [06-framework/framework-ui.md](06-framework/framework-ui.md), [framework.css](06-framework/framework.css) y [demo](06-framework/demo-guia-estilo.html) |
| Plan de pasos LMB (temporal) | [temp/plan-recorrido-lmb.md](temp/plan-recorrido-lmb.md) |

## Punto de control

- Hito actual: Home piloto maquetada (2026-12-15) en [07-maquetacion/home.html](07-maquetacion/home.html), con framework, visor de proyecto y dos revisiones de fidelidad independientes (desktop ±1 px; móvil ±2 px salvo pendientes). Antes, en el mismo modo sin parar: URLs, arquitectura, staging preparado y contrato visual en borrador.
- Estado: `en_curso`.
- Última decisión relevante: WordPress en un staging del servidor; el paquete Figma es la fuente de todos los pasos; se conservan las URLs de la web actual; solo SEO técnico.

## Fuentes

- Vigente: [00-proyecto/raons-figma-ia/](00-proyecto/raons-figma-ia/), el paquete congelado del Figma «Raons Site» (15/12/2026). Manda el Figma sobre la documentación de la agencia.
- Vigentes del proyecto: [síntesis](00-proyecto/descubrimiento.md) y [primera versión](00-proyecto/primera-version.md) (`RAONS-WEB-V1`, acordada el 2026-12-15) y [auditoría de negocio](01-consultoria/auditoria-negocio.md) (validada el 2026-12-15) y [palabras clave](02-estrategia/keywords.csv), [URLs](02-estrategia/planificacion-urls.csv) e [inventario de la web actual](00-proyecto/auditoria-web-existente/inventario-urls.csv) (2026-12-15).
- Creados en el modo sin parar (2026-12-15), pendientes de validar: [arquitectura](03-arquitectura/) (propuestas A01–A14) y [diseño](05-diseno/) (identidad, dirección de arte y `DESIGN.md` en borrador).

## Entorno

- Staging: `raons.construccio.link`, WordPress 7.2 limpio, acceso SSH con el alias `arnau-root` y WP-CLI. Credenciales configuradas externamente (`.env.local`).
- Preparado el 2026-12-15 ([diagnóstico](03-arquitectura/diagnostico-entorno.md)): enlaces permanentes `/%postname%/` con `.htaccess`, REST y API autenticada en 200, MCP de Novamira (`/wp-json/mcp/novamira`) y de JetEngine (`/wp-json/jet-engine/v1/mcp/`) responden. PHP 8.3, nginx + Apache (Plesk). Copia previa en el servidor: `/root/backups/raons-staging-20261215-1406.sql`.
- Producción: sin definir. La web actual (raons.coop) no se toca.

## Siguiente paso

- Git en GitHub (`22MW/raons`, rama `main`): primer commit subido el 2026-12-15, con el sistema, el paquete Figma, el estado y las decisiones.
- Acción segura: modo sin parar en marcha ([plan](temp/sin-parar-2026-12-15-rehacer.md)). Hechos T1–T5: diseño, arquitectura, staging, framework en [06-framework/](06-framework/) y Home en [07-maquetacion/](07-maquetacion/); `web/maquetas/` retirada (C4). T6 revisión de fidelidad (disposition: fix) y T7 sus 4 correcciones con tokens (commit a55c66a). La segunda revisión del revisor queda anulada: la comparación con el Figma la hace Misha. Cambios de Misha aplicados (H01 hover al revés, F09b flecha del equipo, A21 franjas en la maqueta; commit 0a608ff). H03 · un solo hover para iconos y botones en el framework, con zonas por fondo y sección Hover en la demo (commit 3188c04). Siguiente: Misha revisa la demo y la Home; luego T8, cierre.
- Responsable: Estratega (en la sesión principal, con `/lmb-recargar estratega`).
- Aparte, cuando se decida: preparar el staging (enlaces permanentes, `.htaccess`, API y MCP de Novamira). Lo hace el subagente desarrollador; antes se pregunta modelo y esfuerzo.
- Necesita: tu orden para cada paso.

## Bloqueos

- Ninguno. Por decidir antes de implementar en WordPress: indexación del staging, tipo de entorno y zona horaria, y generar `.mcp.json` (ver decisiones pendientes).

## Contexto condicional

- Escenario web existente: hay que hacer la lista de las URLs actuales y preparar las redirecciones.
- Todos los pasos LMB (D10 · Todos los pasos de LMB): auditoría y palabras clave desde el material; no se crean textos (D03 · Auditoría desde el paquete, sin textos nuevos).
- Ruta visual: trasladada (D04 · Ruta visual trasladada).
- Implementación y publicación: no empezadas.
