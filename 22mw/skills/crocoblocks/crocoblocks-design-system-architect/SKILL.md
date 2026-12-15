---
name: crocoblocks-design-system-architect
description: Leer y mantener variables, clases, common styles, breakpoints y estados de CrocoBuilder. Usar al trasladar un sistema visual aprobado o corregir fundamentos compartidos sin redefinir el diseño.
---


# Arquitectura del design system CrocoBuilder

1. Leer la autoridad visual aprobada; no crear decisiones nuevas.
2. Preparar contexto y confirmar permisos.
3. Usar inventario completo solo para auditoría, readback, breakpoints o estados.
4. Buscar coincidencias dirigidas antes de crear cada variable, clase o common style.
5. Confirmar compatibilidad semántica, no solo coincidencia de nombre o valor.
6. Leer una clase con profundidad completa antes de modificarla.
7. Aplicar cambios atómicos; usar `merge_styles` o `remove_styles` para parches locales.
8. Releer y validar el resultado.

## Reglas

- Requiere autorización específica porque los cambios son globales.
- Variables guardan valores semánticos; clases/common styles, patrones repetidos.
- No duplicar tokens existentes ni convertir excepciones locales en globals.
- Preservar breakpoints, estados y `__background` no afectados.
- En Paula Carmona, respetar `Inici.dc.html` > `framework.css` > fuentes secundarias y no cargar `framework.css` como autoridad paralela.
- No almacenar secretos ni datos propios de un entorno.
