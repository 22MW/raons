---
name: diagnosticar-entorno-wordpress
description: Evaluar en solo lectura la viabilidad de WordPress y guardar el informe local pertinente sin modificar el sistema auditado.
---

# Diagnosticar Entorno WordPress

Diagnóstico del sistema objetivo estrictamente read-only: no cambia WordPress, servidor, configuración ni código auditado, no prueba escrituras y no ejecuta PHP genérico. Puede crear o actualizar el informe local solicitado porque documentar evidencia no modifica el objeto auditado.

## Entradas

- Objetivo técnico de la implementación.
- Entorno declarado y accesos disponibles.
- Arquitectura/stack solo si existen y son relevantes.
- Inventario de accesos y outputs técnicos existentes, solo en secciones aplicables.

Leer `sistema-lmb/documentos/operativa/entorno-wordpress.md`; si el encargo incluye mantenimiento, también `sistema-lmb/documentos/operativa/mcp-modular-ds.md`.

## Lectura focalizada

1. Localizar `03-arquitectura/stack-proyecto.md`, `03-arquitectura/arquitectura-datos.md`, `06-implementacion/entorno-tecnico.md` e inventario de accesos.
2. Leer solo apartados del stack, entidades y canales afectados.
3. Inspeccionar filesystem y configuración local en modo lectura.
4. Si existe un canal remoto, usar únicamente abilities/endpoints explícitamente read-only. No usar `execute-php`, WP-CLI mutante ni archivo temporal como prueba.
5. Distinguir evidencia demostrada, declaración del usuario y dato no verificado.

## Checks

- WordPress, PHP, DB, servidor/URL y acceso admin o canal remoto.
- Entorno: local, desarrollo, staging o producción; datos vivos.
- Unidad propia local y destino previsto.
- Canales de lectura/escritura declarados, sin probar escritura.
- Permisos observables, rollback propuesto y dependencias del stack.
- Riesgos: producción, ausencia de staging/backup, mapeo ambiguo, terceros o secretos.

## Veredictos

- `listo_para_php: si` solo con evidencia de runtime WordPress/PHP real o canal remoto ya verificado previamente para ejecutar y comprobar PHP.
- `listo_para_implementacion: si` solo si, además, arquitectura/stack aplicables están validados, entorno y datos vivos identificados, unidad/mapeo/rollback definidos y existe evidencia previa de lectura/escritura suficiente y autorización vigente.
- Si la escritura no puede comprobarse sin mutar, marcarla `no_verificada`; no ejecutar la prueba.

## Output

```yaml
modo: solo_lectura
evidencias: []
no_verificado: []
listo_para_php: si|no
listo_para_implementacion: si|no
bloqueos: []
advertencias: []
preparacion_requerida: []
```

Guardar el resultado en `06-implementacion/diagnostico-entorno-wordpress.md` cuando exista proyecto y el encargo incluya informe; en una consulta puntual puede bastar la respuesta. Si el usuario autoriza preparar, reutilizar este resultado como input de `preparar-entorno-wordpress`, sin repetir el diagnóstico salvo cambios reales.
