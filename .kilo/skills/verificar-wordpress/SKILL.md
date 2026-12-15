---
name: verificar-wordpress
description: Comparar en solo lectura un WordPress real con la arquitectura y el stack LMB previstos antes de implementar.
---

# Verificar WordPress

Verifica estado real contra decisiones LMB. No prepara entorno, no implementa y no evalúa un sitio heredado sin arquitectura; para ello usar `diagnosticar-entorno-wordpress` o `auditoria-tecnica-wordpress`.

## Inputs

- `03-arquitectura/stack-proyecto.md` y/o `03-arquitectura/arquitectura-datos.md` cuando existan.
- Entorno objetivo y acceso de lectura.
- `06-implementacion/entorno-tecnico.md`, si aporta canales ya verificados.

Leer solo la referencia MCP del stack detectado:

- `sistema-lmb/documentos/operativa/mcp-bricks.md`
- `sistema-lmb/documentos/operativa/mcp-novamira.md`
- `sistema-lmb/documentos/operativa/mcp-jetengine.md`
- `sistema-lmb/documentos/operativa/mcp-modular-ds.md` (solo si el mantenimiento forma parte del stack o del encargo)

## Proceso read-only

1. Detectar configuración activa en `kilo.json`, `kilo.jsonc` o configuración local; una plantilla example no prueba conexión.
2. Descubrir abilities y schemas reales sin asumir nombres históricos.
3. Inventariar WordPress/PHP/DB, tema, plugins y solo los módulos del stack aprobado.
4. Inventariar CPTs, CCTs, taxonomías, campos, relaciones o recursos frontend únicamente si aparecen en arquitectura/stack.
5. Comparar previsto/existente: coincidencia, pendiente, no documentado o conflicto.
6. Registrar método y confianza. Sin acceso, usar declaración del usuario y marcar `no_verificado`.
7. No usar abilities de escritura. PHP de diagnóstico tampoco es read-only por naturaleza: solo se usa fuera de esta skill con autorización separada.

## Checks selectivos

- Base: versiones, REST, admin, tema activo.
- JetEngine: módulos y recursos definidos en arquitectura.
- WooCommerce: instalación, páginas/capacidades requeridas; no inspeccionar pedidos si no aplica.
- ACF/u otro modelador: grupos/campos afectados.
- Bricks: discovery, permisos, recursos requeridos y cobertura de rollback.
- Novamira Design: solo si la ruta usa esa capacidad; versión/huella activas.

## Conflictos bloqueantes

- Slug ocupado por recurso incompatible.
- Plugin/tema requerido ausente o inactivo.
- Canal necesario no disponible sin fallback.
- Producción/datos vivos sin entorno o rollback suficiente para el cambio previsto.

## Output

Generar `06-implementacion/verificacion-wordpress.md` cuando el encargo incluya un informe persistente. La condición de solo lectura afecta a WordPress, no al informe local. Incluir:

- alcance y fuentes;
- estado base y stack aplicable;
- conexiones/capacidades verificadas;
- matriz previsto/existente;
- conflictos, limitaciones y siguiente preparación segura.

No declarar “listo” por ausencia de evidencia.
