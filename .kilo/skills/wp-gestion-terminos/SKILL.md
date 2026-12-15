---
name: wp-gestion-terminos
description: Crear o actualizar términos de una taxonomía registrada, respetando jerarquía, IDs y duplicados.
---

# Gestión de Términos

No crea taxonomías. Leer `sistema-lmb/documentos/operativa/mcp-novamira.md` solo si ese canal está disponible.

## Inputs

- Slug registrado de taxonomía y carácter jerárquico.
- Términos, slugs, descripciones y padres.
- Entorno, rollback y autorización.

## Canal

Ability específica descubierta → REST core → API pública del stack → ejecución servidor para lote condicional. Los nombres y schemas se descubren; no se asumen.

## Flujo

1. Listar términos existentes y resolver IDs.
2. Validar slugs únicos y, en jerarquías, que cada `parent` exista y use ID numérico.
3. Presentar crear/actualizar/omitir/eliminar.
4. Eliminaciones, reparenting masivo y fusiones requieren evaluación de referencias y estar explícitamente incluidas en el alcance autorizado.
5. Ejecutar de forma idempotente y releer árbol/valores.
6. Reportar totales, IDs, omitidos y errores.

Para muchos términos o lógica relacional, usar una operación servidor autorizada; no encadenar llamadas unitarias innecesarias.
