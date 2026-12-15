---
name: crocoblocks-mcp-operator
description: Operar de forma segura un sitio CrocoBuilder mediante MCP. Usar antes de cualquier lectura o escritura CrocoBuilder para descubrir capacidades, permisos, contratos, revisiones y el flujo de herramientas aplicable.
---


# Operador MCP CrocoBuilder

## Flujo

1. Leer la autoridad de alcance del proyecto y separar lectura, escritura y publicación.
2. Ejecutar `cb_get_capabilities` una vez por conexión y conservar los hashes de frescura.
3. Ejecutar `cb_prepare_build_context` para cada página, sección, template, captura, prompt o fuente de diseño.
4. Usar herramientas de descubrimiento específicas solo cuando el resumen no sea suficiente.
5. Comprobar permisos antes de mutar. Una autorización previa no cubre un lote nuevo.
6. Leer documento y revisión antes de editar; aplicar la operación parcial mínima con `expected_revision`.
7. Validar, releer y verificar preview antes de informar el resultado.

## Selección de herramientas

- Elementos: `cb_get_elements` para descubrir; `cb_get_element_schema` para el contrato exacto.
- Design system: `cb_get_design_system` para inventario; `cb_find_design_system_match` para búsqueda dirigida.
- Theme Builder: `cb_get_theme_builder_context`.
- Queries: `cb_get_data_query`; contexto dinámico: `cb_get_dynamic_context`.
- Menús, media y componentes: usar sus tools dedicadas.

## Reglas

- No escribir sin autorización explícita del lote actual.
- No inferir arquitectura, diseño o copy si existe una autoridad aprobada.
- No publicar como parte implícita de una construcción o validación.
- No mostrar ni persistir tokens, credenciales, cabeceras o IDs de otro entorno.
- El schema live prevalece sobre ejemplos y memoria.
- Resolver conflictos de revisión mediante relectura y rebase; nunca sobrescribir a ciegas.
- El preview MCP es evidencia estructural, no prueba visual exacta.
- Leer [references/skill-map.md](references/skill-map.md) para elegir el conjunto mínimo de skills.
