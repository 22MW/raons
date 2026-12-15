---
name: crocoblocks-document-composer
description: Crear y actualizar documentos CrocoBuilder de páginas, posts y templates mediante operaciones completas iniciales o ediciones parciales protegidas por revisión.
---


# Composición de documentos CrocoBuilder

1. Confirmar autoridad, alcance, target y estado `draft`.
2. Preparar contexto y cargar únicamente schemas necesarios.
3. Decidir, desde la arquitectura aprobada, si cada bloque es estático, reusable o dinámico.
4. Reutilizar design system antes de aplicar estilos locales repetidos.
5. Para un documento existente, leer contenido, estilos y revisión.
6. Usar `insert_nodes`, `update_nodes`, `move_nodes`, `remove_nodes`, `merge_styles` o `remove_styles` con `expected_revision`.
7. Reservar reemplazos completos para creación inicial o reset autorizado.
8. Mantener estilos no vacíos en el mapa superior, no dentro de nodos.
9. Validar, releer y comprobar la nueva revisión.

## Reglas

- Crear en borrador. Publicar exige autorización independiente.
- El body de una página concreta pertenece a su documento; Theme Builder conserva Header/Footer y cuerpos reutilizables.
- Preservar contenido y ajustes no incluidos en el lote.
- No inferir copy, diseño, campos o queries.
- En conflicto de revisión, releer y rebasar.
- Ver [references/builder-json-examples.md](references/builder-json-examples.md).
