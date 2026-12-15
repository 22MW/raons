---
name: wp-gestion-posts
description: Crear o actualizar posts, páginas y entradas CPT con estado, campos y volumen explícitos.
---

# Gestión de Posts

Aplica a recursos de contenido registrados; no crea post types ni taxonomías. Leer `sistema-lmb/documentos/operativa/mcp-novamira.md` solo si Novamira es candidato.

## Inputs

- Post type y operación.
- Elementos/campos exactos y fuente de contenido.
- Estado objetivo. Para creaciones, `draft` por defecto; al actualizar, conservar el estado existente salvo petición explícita.
- Entorno, rollback y autorización de escritura.

Para CPT, verificar schema/campos reales. Para SEO, usar solo APIs/meta keys documentadas por el stack.

## Selección de canal

1. Ability específica descubierta y con schema suficiente.
2. REST nativa autenticada.
3. API pública del plugin responsable.
4. Ejecución servidor autorizada para lotes condicionales.

Orientación: 1–10 simples, operaciones unitarias; 10–500 o con lógica, una operación servidor; 500+, WP-CLI si existe. No usar PHP genérico cuando una ability específica basta.

## Flujo

1. Leer existentes por ID/slug y evitar duplicados.
2. Preparar dry summary: crear, actualizar, omitir, eliminar.
3. Para publicar o eliminar, comprobar que esa operación está incluida expresamente. No pedir otra confirmación si el lote y el estado final ya fueron autorizados.
4. Ejecutar el lote acotado.
5. Releer y verificar estado, campos y términos por ID.
6. Devolver totales, IDs, omitidos y errores.

No inventar copy/campos, no hacer llamadas unitarias masivas y no persistir lógica del proyecto mediante `execute-php`.
