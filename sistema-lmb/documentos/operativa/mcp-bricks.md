---
description: Referencia condicional para descubrir y usar Bricks Abilities con mínimo privilegio y rollback explícito.
---

# Operativa MCP Bricks

## Naturaleza y requisitos

Bricks Abilities es un canal del stack, no fase ni ruta visual. El sitio real y `bricks/list-ability-status` mandan. Las skills oficiales instruyen al cliente; no registran abilities ni conceden permisos.

Requisitos típicos: Bricks compatible, WordPress Abilities API, MCP Adapter activo/ruta registrada, API habilitada en Bricks, usuario técnico con Application Password y Builder Access mínimo. Mientras sea experimental, preferir local/staging y desactivarlo cuando no se use.

## Discovery obligatorio

1. `bricks/start-here`.
2. `bricks/get-mcp-version`.
3. `bricks/list-ability-status`.
4. Discovery completo del adapter cuando exista.
5. Schema exacto antes de escrituras no triviales.

Distinguir ability canónica (`bricks/...`), tool directa (`bricks-...`) y dispatcher. Ausencia de tool directa no prueba ausencia de ability; consultar dispatcher/estado.

## Selección de canal

Ability específica pública → API Bricks/WordPress → canal alternativo verificado → PHP puntual excepcional → plugin propio para lógica permanente. Elegir menor privilegio, superficie, mayor editabilidad, verificación y reversión. Bricks nativo se prefiere para recursos Bricks cuando cumple esos criterios; Novamira puede cubrir capacidades exclusivas o generales.

## Escritura

1. Inspeccionar recurso y convenciones.
2. Reutilizar globals, clases, variables y componentes válidos.
3. Obtener schema, ownership, digest/versión.
4. Presentar plan/recursos y obtener autorización.
5. Construir piloto en borrador/no publicado.
6. Inspeccionar respuesta y releer.
7. Verificar render, responsive, consola e interacciones.
8. Ejecutar quality gate y validar piloto antes de expandir.

No crear sistemas paralelos ni componentes especulativos. Cinco o más clases globales nuevas en una tarea acotada obligan a revisar fragmentación.

## Sistema visual

`05-diseno/DESIGN.md` validado es autoridad normativa neutral. IDs, ownership y digests viven en implementación. Antes de globals, leer design context focalizado. Theme style base necesita condición global equivalente a `any` según schema. Componentes solo ante repetición real; clases globales comparten apariencia.

## Datos dinámicos

No inferir tags de ACF, JetEngine, Meta Box, Pods o WooCommerce. Listar tags con `postId` representativo y previsualizar cada tag en el mismo contexto. `unknownTags` no vacío es fallo. Un valor inesperadamente vacío es bloqueo de datos, no permiso para inventar copy. Verificar loops/tags en frontend.

## Rollback

Revisiones de posts/templates no cubren necesariamente globals, clases, variables, theme styles ni componentes. Antes de cambios globales destructivos, exportar/snapshot y documentar restauración. Conservar revision ID, resource ID, ownership, digest y verificación. Destructive/eliminaciones requieren aprobación y revisión de referencias.

## `bricks/execute-php`

Deshabilitada por defecto, no aislada. Solo para operación interna puntual de Bricks sin ability suficiente, en local/staging, con backup/rollback y autorización específica. Exige capability Execute code, Custom Code permitido, firmas no bloqueadas y constante booleana temporal `BRICKS_ENABLE_EXECUTE_PHP_ABILITY=true`. No sustituye abilities ni guarda lógica permanente. Retirar constante/acceso al terminar y verificar indisponibilidad.

## Seguridad y apagado

- Secretos solo en configuración local excluida de Git; nunca URL/argumentos/shell global.
- `NODE_TLS_REJECT_UNAUTHORIZED=0` solo en proceso MCP local para certificado autofirmado.
- Revocar Application Passwords sobrantes.
- `BRICKS_DISABLE_MCP` es apagado del sitio.
- Las herramientas pueden estar disponibles para todos los agentes. El alcance de la tarea decide su uso: lectura en diagnósticos; escritura, destructive y PHP solo cuando la operación exacta esté autorizada y sea la vía adecuada.
