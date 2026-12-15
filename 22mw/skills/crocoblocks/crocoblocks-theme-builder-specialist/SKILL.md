---
name: crocoblocks-theme-builder-specialist
description: Crear y mantener templates, asignaciones, condiciones y slots de CrocoBuilder Theme Builder con lectura live y protección frente a contexto obsoleto.
---


# Especialista Theme Builder

1. Preparar contexto y leer Theme Builder en profundidad suficiente.
2. Elegir propiedad del body antes de crear templates:
   - página concreta → documento WordPress;
   - single/archive reusable → template body.
3. Reutilizar Header/Footer o heredar slots cuando corresponda.
4. Elegir condiciones antes de guardar la asignación.
5. Refrescar contexto completo inmediatamente antes de actualizar, duplicar o borrar una asignación.
6. Leer la revisión antes de editar un documento de template y usar operaciones parciales.
7. Releer cada slot y confirmar si queda asignado, heredado, nativo o suprimido.

## Reglas

- No crear asignaciones duplicadas.
- Menor prioridad numérica significa mayor especificidad.
- `override: false` hereda; no representa el body actual.
- Templates y páginas se crean en borrador cuando el contrato lo permita; publicación/activación requiere autorización separada.
- En contexto obsoleto, releer y resolver el ID actual.
- Ver [references/theme-builder-payload-examples.md](references/theme-builder-payload-examples.md).
