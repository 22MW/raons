---
name: configurar-bricks-abilities
description: Diagnosticar o gobernar el canal Bricks Abilities cuando Bricks está aprobado, sin construir frontend.
---

# Configurar Bricks Abilities

Aplica solo con Bricks en el stack. No crea páginas, templates, estilos, componentes ni contenido. Leer `sistema-lmb/documentos/operativa/mcp-bricks.md`.

## Modos

- `diagnosticar`: solo lectura; no activa ni instala nada.
- `configurar`: instala/activa requisitos autorizados y configura cliente/usuario.
- `endurecer`: reduce abilities y permisos.
- `desactivar`: apaga canal y revoca accesos temporales.

Toda escritura debe quedar dentro del alcance autorizado. `bricks/execute-php` es último recurso y exige que el alcance cubra expresamente ejecución PHP; no necesita otra pregunta si esa operación exacta ya fue autorizada.

## Inputs selectivos

- Sección Bricks de `03-arquitectura/stack-proyecto.md`.
- Entorno y operaciones previstas.
- Configuración MCP activa/local.
- `06-implementacion/entorno-tecnico.md` si existe.

## Flujo

1. Confirmar Bricks, WordPress Abilities API, MCP Adapter, endpoint, entorno y datos vivos.
2. Discovery: `bricks/start-here`, `bricks/get-mcp-version`, `bricks/list-ability-status` y discovery completo cuando exista.
3. Registrar usuario técnico, Builder Access, capabilities, categorías, Default off y Destructive, sin secretos.
4. En `configurar`, crear mínimo privilegio y habilitar solo categorías necesarias.
5. En `endurecer`, comprobar rechazo de escritura/destructive/PHP no autorizados y documentar apagado con `BRICKS_DISABLE_MCP`.
6. En `desactivar`, retirar PHP temporal, revocar Application Password y deshabilitar cliente/canal.

Las skills oficiales de Bricks son instrucciones del cliente, no prueba de abilities. Deben fijarse a una release y permanecer fuera del Core LMB.

## Bloqueos

- Bricks no aprobado.
- Producción para experimentar sin plan.
- Escritura dentro de modo diagnóstico.
- Credenciales versionadas.
- PHP, destructive o permisos amplios fuera del alcance autorizado.

## Output

Actualizar `06-implementacion/entorno-tecnico.md` solo en modos autorizados con versiones, estado API, entorno, usuario dedicado, mínimo privilegio, PHP deshabilitado, render verificable, apagado y limitaciones. No guardar secretos.
