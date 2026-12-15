---
name: crocoblocks-responsive-qa
description: Validar y corregir documentos CrocoBuilder en desktop, tablet y móvil mediante validación estructural, preview y evidencia externa, usando cambios parciales protegidos por revisión.
---


# QA responsive CrocoBuilder

1. Identificar documentos, templates y asignación afectados.
2. Ejecutar validación documental y de patrones.
3. Solicitar preview y plan de captura para los viewports aprobados.
4. Tratar `failed` como bloqueo y `not_proven` como pendiente de evidencia.
5. Revisar menú, stacking, grids, imágenes, tipografía, CTA, footer y overflow.
6. Aplicar únicamente correcciones autorizadas y parciales con revisión actual.
7. Repetir validación y browser QA de los viewports afectados.

## Reglas

- No declarar responsive correcto con HTML renderizado o capture targets solamente.
- Usar breakpoints live y respetar la fuente visual aprobada.
- No corregir diseño ni copy durante QA.
- En Paula Carmona, comprobar Desktop, Tablet 1024 y Mobile 767.
