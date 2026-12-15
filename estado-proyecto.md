# Estado del proyecto · Raons

> **Vigente · 2026-12-15 · No sustituye a nada (primera versión).** Memoria breve: dónde estamos y qué sigue. No es un historial.
>
> **Última revisión de la documentación:** 2026-12-15.

## Proyecto

- Nombre: web de Raons Públiques SCCL (raons.coop), cooperativa de trabajo asociado de Barcelona.
- Modo: `web_existente` (raons.coop tiene web; se sustituye por una nueva).
- Intención: `construir`. Situación: diseño cerrado por una agencia en Figma; falta construirlo en WordPress.
- Finalidad: `comercial` (web de una empresa de servicios). Sin venta online ni formularios.

## Según la tarea: qué leer

| Tarea | Leer |
| --- | --- |
| Cualquier tarea | Este archivo y [00-proyecto/decisiones.md](00-proyecto/decisiones.md) |
| Entender el proyecto, alcance y reglas | [PROMPT-agente-desarrollo.md](00-proyecto/raons-figma-ia/PROMPT-agente-desarrollo.md) §0–§4 y §8–§10 |
| Una pantalla concreta | [pantallas.md](00-proyecto/raons-figma-ia/pantallas.md) y su captura en `capturas/` |
| Datos, campos, Transparència | [PROMPT-agente-desarrollo.md](00-proyecto/raons-figma-ia/PROMPT-agente-desarrollo.md) §5 |
| Colores, tipografía, rejilla | [tokens.css](00-proyecto/raons-figma-ia/tokens/tokens.css) y la [documentación de la agencia](00-proyecto/raons-figma-ia/documentacion-agencia/raons-web-documentacion-desarrollo.txt) |
| Textos e imágenes | `textos-completos/`, `imagenes/_indice-imagenes.md` y `svg/` del [paquete](00-proyecto/raons-figma-ia/) |
| Plan de pasos LMB (temporal) | [temp/plan-recorrido-lmb.md](temp/plan-recorrido-lmb.md) |

## Punto de control

- Hito actual: arranque del proyecto. Sistema LMB comprobado, git creado, datos del staging en `.env.local` y staging revisado sin cambiar nada.
- Estado: `en_curso`.
- Última decisión relevante: WordPress en un staging del servidor; el paquete Figma es la fuente de todos los pasos; se conservan las URLs de la web actual; solo SEO técnico.

## Fuentes

- Vigente: [00-proyecto/raons-figma-ia/](00-proyecto/raons-figma-ia/), el paquete congelado del Figma «Raons Site» (15/12/2026). Manda el Figma sobre la documentación de la agencia.
- Pendiente de crear: primera versión, URLs y redirecciones, arquitectura, contrato visual (ver el plan).

## Entorno

- Staging: `raons.construccio.link`, WordPress 7.2 limpio, acceso SSH con el alias `arnau-root` y WP-CLI. Credenciales configuradas externamente (`.env.local`).
- Activos JetEngine 3.9.3, Novamira 2.0.3 y Novamira Pro. Pendiente: enlaces permanentes (están en «Simple», sin `.htaccess`, y la API da 404 y 401) y activar o comprobar el MCP de Novamira.
- Producción: sin definir. La web actual (raons.coop) no se toca.

## Siguiente paso

- Git en GitHub (`22MW/raons`, rama `main`): primer commit subido el 2026-12-15, con el sistema, el paquete Figma, el estado y las decisiones.
- Acción segura: paso 1 del plan: síntesis del proyecto y primera versión, a partir del paquete.
- Responsable: Jefe de Proyecto.
- Necesita: tu orden para cada paso.

## Bloqueos

- Ninguno para la documentación. Para trabajar en WordPress: preparar el staging (enlaces permanentes, API y MCP).

## Contexto condicional

- Escenario web existente: hay que hacer la lista de las URLs actuales y preparar las redirecciones.
- Capacidades omitidas: auditoría de negocio, keywords y redacción de textos (D03 · Sin auditoría de negocio ni textos nuevos).
- Ruta visual: trasladada (D04 · Ruta visual trasladada).
- Implementación y publicación: no empezadas.
