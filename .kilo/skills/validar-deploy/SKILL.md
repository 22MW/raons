---
name: validar-deploy
description: Validar sin publicar el manifiesto exacto y el método de un deploy de una unidad propia WordPress.
---

# Validar Deploy

Autoridad única del preflight de publicación de unidades WordPress. No sube, borra ni modifica archivos remotos.

## Aplicabilidad

Este preflight valida la entrega por archivos de una unidad propia WordPress (`web/wp-content/...`). No es el contrato universal de entrega: publicar un paquete de aplicación, un artefacto CLI o activar un servicio tiene requisitos distintos. En otro medio se valida y publica con `implementar-incremento` y un contrato de entrega por tipo (artefacto, destino, instalación/activación, verificación y rollback), sin forzar `wp-content`. No amplíes las unidades permitidas para encajar otros artefactos.

## Entradas obligatorias

- Entorno de destino.
- Método de publicación.
- Unidad propia local exacta.
- Unidad remota exacta.
- Manifiesto exacto que el método publicará.
- Exclusiones y política de borrado.
- Clasificación: archivos, DB, uploads, datos vivos o mixto.
- Autorización prevista; producción exige confirmación explícita.

`git diff` no sustituye el manifiesto. Sin manifiesto verificable: `BLOQUEADO`.

## Unidades permitidas

Una ejecución publica una unidad propia explícita:

- `web/wp-content/themes/[tema-propio]/`
- `web/wp-content/plugins/[plugin-propio]/`
- `web/wp-content/mu-plugins/[unidad-propia]/`
- `web/wp-content/languages/` solo si esos archivos son propios del proyecto.

No son orígenes válidos `.`, `./`, la raíz, `web/`, `web/wp-content/`, carpetas con terceros ni archivos directamente bajo `web/`.

## Validación

1. Registrar `git status` como trazabilidad si Git forma parte de la tarea. Los cambios fuera del manifiesto se informan, pero **no bloquean** si el método no puede incluirlos.
2. Normalizar cada entrada del manifiesto y comprobar que queda dentro de la unidad propia declarada.
3. Bloquear uploads, caché, upgrade, backups, core, unidades de terceros, secretos y configuración local.
4. Confirmar que origen, destino y comportamiento real del método coinciden con el manifiesto.
5. Confirmar que no hay expansión por watcher, glob, contexto padre o working directory.
6. Mantener borrado remoto, watcher y publicación automática desactivados por defecto.
7. Si se autoriza borrado, exigir lista de eliminaciones, snapshot verificable y rollback.
8. Si hay DB, uploads o datos vivos, detener el deploy de archivos y exigir plan específico.
9. En producción, exigir autorización explícita, backup cuando haya riesgo y verificación de que los archivos no requieren pisar DB.

Las exclusiones son defensa secundaria; nunca convierten un origen contenedor en unidad válida.

## Veredictos

- `VALIDO`: manifiesto explícito, unidad permitida y método limitado exactamente a ella.
- `VALIDO_CON_ADVERTENCIAS`: solo contexto no bloqueante, por ejemplo cambios Git ajenos al manifiesto.
- `BLOQUEADO`: manifiesto ambiguo, origen amplio, ruta prohibida, secreto, destino no verificado, borrado no cubierto o datos sin plan.

## Output

```yaml
resultado: VALIDO|VALIDO_CON_ADVERTENCIAS|BLOQUEADO
entorno: ""
metodo: ""
unidad_local: ""
unidad_remota: ""
manifiesto: []
exclusiones: []
borrado: desactivado|autorizado|bloqueado
cambios_fuera_manifiesto: []
riesgos_datos: []
autorizacion: confirmada|pendiente
bloqueos: []
```

El resultado solo sirve para el manifiesto y configuración inspeccionados. Cualquier cambio exige repetir el preflight.
