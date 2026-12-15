---
name: crocoblocks-figma-to-builder
description: Traducir una fuente de diseño cerrada y estructurada, como Figma o un design kit aprobado, a documentos y templates CrocoBuilder editables sin redefinir arquitectura, diseño ni copy.
---


# Fuente de diseño a CrocoBuilder

1. Confirmar la jerarquía exacta de fuentes y mantenerlas inmutables.
2. Preparar contexto para página o template y definir el delivery path aprobado.
3. Clasificar secciones como estáticas, reusables o dinámicas según arquitectura existente.
4. Inventariar tokens y patrones; reutilizar antes de crear globals.
5. Seleccionar elementos mediante catálogo/schema live.
6. Mantener el body concreto en el documento de página y Header/Footer en Theme Builder.
7. Convertir auto-layout/layout a `grid` o `block`, texto a elementos nativos, navegación a `nav_menu`, raster a `image` y vector a `svg`.
8. Crear componentes solo para módulos repetidos estables; usar query loop solo para entidades aprobadas.
9. Validar documento, patrones, preview y responsive.

## Reglas

- No inferir estructura, copy, comportamiento, fuentes o assets ausentes.
- No sustituir la fuente aprobada ni aplanarla en capturas.
- No publicar ni escribir sin autorización del lote.
- Usar revisiones y schemas live; aplicar correcciones parciales.
- En Paula Carmona: `Inici.dc.html` > `framework.css` > `readme.md` y `design-system-v2.html`; no construir `#psicologia-infantil` ni contenido posterior.
