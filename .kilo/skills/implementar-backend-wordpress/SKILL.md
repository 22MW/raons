---
name: implementar-backend-wordpress
description: Implementar backend solo cuando la arquitectura y el stack aprobados requieren estructura o lógica WordPress.
---

# Implementar Backend WordPress

No es un bloque universal ni automático. No aplica si arquitectura/stack no requieren cambios backend. No implementa frontend.

## Entradas obligatorias

- Secciones afectadas de `03-arquitectura/arquitectura-datos.md`.
- Secciones afectadas de `03-arquitectura/stack-proyecto.md`.
- Verificación actual del WordPress objetivo.
- Entorno, rollback y autorización explícita de escritura.

Leer únicamente la referencia del canal aplicable: `sistema-lmb/documentos/operativa/mcp-jetengine.md`, `sistema-lmb/documentos/operativa/mcp-novamira.md` o `sistema-lmb/documentos/operativa/mcp-bricks.md`.

## Gate de aplicabilidad

Antes de escribir:

1. Enumerar requisitos backend concretos.
2. Si la lista está vacía o ya está satisfecha, cerrar como `no_aplica` o `sin_cambios`.
3. Comprobar que no existe estructura parcial/duplicada.
4. Resolver canal por operación: WordPress core → API pública del stack → ability específica descubierta → custom.
5. Confirmar que plan, recursos, entorno y rollback están dentro de la autorización vigente; preguntar solo por alcance no cubierto.

## Selección por stack

- **JetEngine:** estructura en JetEngine; orden CPT → CCT → taxonomías → campos/queries → relaciones. No mezclar registros custom paralelos. Leer/releer cada bloque.
- **ACF:** campos en ACF; CPT/taxonomías en plugin propio solo si el stack así lo define. No usar `get_field()` sin ACF confirmado.
- **WooCommerce:** productos/pedidos/precios/stock mediante APIs `wc_*`/objetos; nunca meta interna directa.
- **Custom:** lógica permanente en `[cliente]-functions`; WordPress APIs antes de SQL. `$wpdb` solo para tabla custom u optimización demostrada, siempre `prepare()`.
- **Terceros:** verificar plugin y API pública real antes de usar; no inventar funciones/hooks.

## Volumen y MCP

Discovery y schema exacto son obligatorios antes de mutar. Ability específica prevalece sobre PHP genérico. Para 1–10 recursos simples, operaciones específicas; 10–500 con lógica, una ejecución servidor autorizada; 500+, WP-CLI si está disponible. Los umbrales orientan, no justifican privilegio adicional.

`execute-php` no almacena lógica permanente. PHP y operaciones destructivas deben estar explícitamente cubiertas por el alcance; no requieren otra pregunta si esa operación exacta ya fue autorizada.

## Seguridad

Capabilities, nonces, sanitización, validación, escape y `permission_callback` en REST. Evitar IDs hardcodeados, SQL concatenado, Code Snippets y lógica de negocio en tema.

## Verificación

Después de cada bloque, releer recursos y probar comportamiento en local/staging. Registrar creados, actualizados, omitidos, errores, IDs/slugs y rollback. No expandir a bloques no autorizados.

## Output

Actualizar `06-implementacion/setup-proyecto.md` con alcance, canal/schema real, cambios, QA, rollback y pendientes. Estado solo si se alcanza hito. Publicación es una acción separada.
