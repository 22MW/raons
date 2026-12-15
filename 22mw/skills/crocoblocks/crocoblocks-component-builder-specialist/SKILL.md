---
name: crocoblocks-component-builder-specialist
description: Crear, actualizar y reutilizar componentes CrocoBuilder cuando un módulo está aprobado, es estable y se repite, manteniendo propiedades editables y contratos live.
---


# Especialista Component Builder

1. Inventariar componentes existentes antes de crear.
2. Crear componente solo si el módulo se repite y conserva estructura.
3. No usar componentes para navegación, imágenes simples, vectores o listas dinámicas.
4. Definir UID, propiedades, HTML y comportamiento antes de mutar.
5. Aplicar primero variables, clases y common styles aprobados.
6. Evitar CSS propio del componente si compite con la autoridad global; cualquier excepción requiere autorización.
7. Confirmar el tipo `component-{uid}` y leer su schema live.
8. Colocar overrides en `content.componentProperties`.
9. Validar cada documento consumidor.

## Reglas

- No crear componentes por cada capa visual.
- No hardcodear copy específico de página como API reusable.
- Preferir CSS y JS mínimos, seguros y acotados.
- No escribir sin autorización del lote.
- Ver [references/component-builder-examples.md](references/component-builder-examples.md).
