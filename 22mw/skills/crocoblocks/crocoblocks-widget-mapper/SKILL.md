---
name: crocoblocks-widget-mapper
description: Mapear contenido y layout aprobados a elementos nativos de CrocoBuilder, componentes o query loops. Usar antes de componer JSON para conservar editabilidad y evitar primitivas manuales innecesarias.
---


# Mapeo de elementos CrocoBuilder

1. Usar `cb_get_elements` si el tipo es desconocido o hay que comparar alternativas.
2. Usar `cb_get_element_schema` directamente si el tipo es conocido.
3. Componer desde `control_contracts` y sus `contentPath` exactos.
4. Preferir: menú → `nav_menu`; vector → `svg`; raster → `image`; layout → `block`/`grid`; contenido → `heading`/`text`/`link`.
5. Repetición estática estable → componente o layout nativo.
6. Entidades WordPress repetibles → `query-loop` con query validada.
7. Usar `gap` del contenedor antes que márgenes de hijos.
8. Validar el documento final.

## Reglas

- No inferir el modelo de contenido ni convertir contenido estático en entidad sin arquitectura aprobada.
- No sustituir menús, imágenes o widgets nativos por HTML manual si existe elemento válido.
- Confirmar disponibilidad y schema live en cada entorno.
- No escribir sin autorización del lote.
