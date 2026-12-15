# Stitch opcional y lectura heredada

Esta referencia absorbe la antigua skill `analizar-preview-stitch`; no hay skill ni fase Stitch activa. Se lee solo si el encargo elige Stitch o aporta material obtenido con el.

## Canal nuevo

Comprobar proveedor/herramientas disponibles y el alcance autorizado. Un prompt manual puede ir en la nota de exploracion existente con template, wireframe, decisiones del contrato, contenido, activos, libertad y pregunta a resolver. No crear `05-diseno/stitch/` ni un `design.md` alternativo. No exigir Tailwind o copiar el codigo generado salvo encargo de reutilizacion revisada y compatible con stack/licencias.

Los resultados son evidencia visual: abrir capturas/URL/HTML aportado, declarar limites y comparar con fuentes LMB. Clasificar adoptar/adaptar/descartar con razon; solo una decision validada puede cambiar produccion. Una propuesta que contradiga una fuente superior se tramita en esa fuente, no en el resultado de Stitch.

## Proyectos antiguos

Lectura compatible de archivos existentes, sin reescribirlos ni exigir migracion global:

- `05-diseno/stitch/design.md`, `prompt-stitch.md`, `analisis-preview-stitch.md`.
- `05-diseno/exploracion/estado.md`, `pantallas.md`, `decisiones.md`.

Verificar origen, aprobacion y version de contrato. No asumir vigente una decision solo porque exista el archivo. Extraer solo decisiones aprobadas relevantes al encargo, contrastarlas con DESIGN vigente y referenciar su origen en la documentacion activa. Si solo hay un contrato legacy y falta DESIGN, proponer su consolidacion mediante `gestionar-contrato-visual`, sin atribuir validaciones nuevas.

El Desarrollador consume la decision consolidada, no el prompt de Stitch como autoridad. Se conservan artefactos antiguos como historial si siguen siendo utiles; proyectos nuevos usan unicamente el flujo limpio de `explorar-diseno`.
