---
description: Criterios para descubrir y usar capacidades MCP de JetEngine sin asumir nombres ni soporte.
---

# MCP JetEngine

> Referencia de compatibilidad. La autoridad operativa vigente es `sistema-lmb/documentos/operativa/mcp-jetengine.md`; para selección general de canal y plugins de terceros, consultar `sistema-lmb/documentos/operativa/mcp-novamira.md`.

## Autoridad

El estado real del WordPress objetivo y el discovery MCP son la autoridad. Este documento no mantiene un catálogo estático de tools porque los nombres y schemas pueden variar entre JetEngine, Novamira y versiones del adaptador.

La configuración activa se consulta en `kilo.json`, `kilo.jsonc` o una configuración local cargada explícitamente. `kilo.example.jsonc` es solo una plantilla sin credenciales y todos sus MCP deben permanecer inactivos por defecto.

## Discovery obligatorio

Antes de cualquier operación:

1. Detectar MCPs configurados.
2. Ejecutar `mcp-adapter/discover-abilities` o el discovery equivalente.
3. Confirmar JetEngine activo.
4. Obtener el schema exacto de cada ability candidata.
5. Inventariar CPTs, CCTs, taxonomías, meta boxes, options pages y relaciones existentes.

No asumir una ability por su nombre en documentación, por el plugin instalado ni por una versión anterior del proyecto.

## Selección por recurso

- CPT: ability que registre explícitamente un post type.
- CCT: ability específica de Custom Content Types.
- Taxonomía: ability específica asociada a post types existentes.
- Meta box: ability de campos; nunca sustituye la creación de un CPT.
- Options page: `wp-gestion-options` con ability descubierta.
- Relaciones: ability pública específica cuando exista; si no, API pública verificada o configuración manual documentada.

## Orden

1. CPTs.
2. CCTs independientes.
3. Taxonomías.
4. Meta boxes y campos.
5. Queries necesarias.
6. Relaciones.

Después de cada bloque, releer el recurso y comprobar slugs, asociaciones y schema.

## Fallback

1. Ability específica descubierta.
2. API pública de JetEngine.
3. REST verificada.
4. Plugin propio para lógica permanente.
5. PHP puntual autorizado solo si no hay vía estructurada suficiente.

Nunca inventar funciones internas ni escribir directamente en tablas de JetEngine sin contrato público verificado.

## Nomenclatura

- Consumir slugs/campos aprobados, sin redefinirlos durante discovery. `sistema-lmb/especializaciones/wordpress/datos-vistas.md`, WP-N1, separa límite técnico CPT, schema CCT y convenciones de proyecto; no atribuir el límite WordPress a ambos recursos por analogía.
- Registrar en `06-implementacion/setup-proyecto.md` la ability real, versión, schema relevante y resultado de verificación.

## Reglas aplicables

- `sistema-lmb/documentos/operativa/mcp-jetengine.md`
- `sistema-lmb/documentos/operativa/mcp-novamira.md`
- Skill `implementar-backend-wordpress` para estructura aprobada.
- Skills `wp-gestion-options`, `wp-gestion-posts` y `wp-gestion-terminos` según el recurso.
