---
name: wp-gestion-options
description: Leer o modificar option pages JetEngine existentes mediante schema y claves verificadas.
---

# Gestión de Option Pages

Aplica a option pages JetEngine ya registradas. Crear su estructura pertenece a backend. Leer `sistema-lmb/documentos/operativa/mcp-jetengine.md` y, si aplica, `sistema-lmb/documentos/operativa/mcp-novamira.md`.

## Inputs

- Page slug/option key y campos exactos.
- Operación y valores.
- Entorno, datos vivos, rollback y autorización.

## Flujo

1. Confirmar JetEngine activo y descubrir ability/schema.
2. Leer opción/estructura actual; no asumir claves ni serialización.
3. Seleccionar ability específica; usar API pública o ejecución servidor solo si no existe vía estructurada suficiente.
4. Presentar diff de claves y preservar valores ajenos.
5. Ejecutar una mutación acotada y releer estado final.
6. Reportar claves cambiadas, omitidas, errores y rollback.

No usar endpoints REST históricos sin verificar que existen. Opciones pueden afectar todo el sitio: producción requiere plan y autorización proporcional. Nunca exponer secretos almacenados en opciones.
