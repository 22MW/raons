---
description: Referencia condicional para descubrir y operar recursos JetEngine sin asumir abilities ni mezclar modelos.
---

# Operativa MCP JetEngine

## Autoridad

El WordPress objetivo y el discovery MCP son la autoridad. No existe catálogo estático fiable de nombres/schemas. Detectar configuración activa, confirmar JetEngine/módulos y obtener schema antes de cada mutación.

## Discovery

1. Inventariar abilities y plugins activos.
2. Confirmar módulos JetEngine aplicables.
3. Leer CPTs, CCTs, taxonomías, meta boxes/campos, options pages, queries y relaciones existentes.
4. Identificar origen/ownership y evitar duplicados.
5. No asumir abilities Pro por nombre del plugin.

## Tipos de recurso

- CPT: post type de WordPress; no confundir con meta box.
- CCT: Custom Content Type de JetEngine; no usar como sustituto de CPT sin decisión arquitectónica.
- Taxonomía: asociada a post types existentes.
- Meta box/campos: estructura de campos sobre un objeto ya definido.
- Options page: recurso global; valores vivos gestionados con `wp-gestion-options`.
- Query: solo si una relación/listado la necesita.
- Relación: recurso nativo cuando exista ability/API específica; un select con query es referencia, no relación nativa.

## Orden

CPT → CCT independiente → taxonomía → campos/meta boxes → queries necesarias → relaciones. Después de cada bloque, releer slugs, asociaciones, campos y schema antes de continuar.

## Selección de canal

Ability específica descubierta → API pública JetEngine → REST verificada → plugin propio para lógica permanente → PHP puntual autorizado. Nunca escribir tablas internas ni inventar funciones. Si no existe ability de relaciones, documentar límite y usar API/configuración manual validada; no fingir soporte.

## Nomenclatura

Slugs en minúsculas, sin acentos, dentro de límites WordPress; campos en minúsculas con guion bajo. Respetar slugs aprobados por arquitectura: no “corregirlos” durante implementación sin cambio validado.

## Verificación y rollback

Registrar ability real, versión/schema relevante, IDs/slugs, before/after y readback en `06-implementacion/setup-proyecto.md`. Antes de eliminar o alterar recursos con datos, revisar dependencias/contenido y preparar backup/rollback. Producción y datos vivos requieren autorización específica.

## Límites

MCP no sustituye arquitectura. JetEngine estructura; la lógica permanente del proyecto reside en plugin propio y la presentación en el stack frontend aprobado.
