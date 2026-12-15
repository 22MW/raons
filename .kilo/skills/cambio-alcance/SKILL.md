---
name: cambio-alcance
description: Coordinar cambios estructurales que alteran decisiones validadas o varias capas del proyecto.
---

# Cambio De Alcance

## Responsabilidad

Skill del Jefe de Proyecto para cambios estructurales. No se activa para un ajuste directo ni para una tarea acotada que un responsable puede resolver dentro de decisiones vigentes.

## Entrada

- Petición nueva y objetivo.
- `/estado-proyecto.md`, si existe.
- Artefactos validados potencialmente afectados.
- Fuente/versiones del alcance de primera versión, objetivo, límites y prueba, cuando existan; aplicar `sistema-lmb/metodo/recorrido-proyecto.md` para interpretar propuesta/acuerdo, ampliaciones y coste de demora.
- En web existente, `00-proyecto/auditoria-web-existente/plan-intervencion.md`.

## Clasificación Inicial

Primero distinguir una idea exploratoria de una petición de cambio. Brainstorming no autoriza modificar estrategia, alcance o configuración: conservar la idea separada solo si aporta valor. No convertir una propuesta en decisión aprobada.

- `ajuste_directo`: resultado inequívoco, localizado y de bajo riesgo. Salir de esta skill y ejecutar sin delegación ni plan.
- `tarea_acotada`: requiere criterio de una especialidad, pero no altera dependencias estructurales. Encargar a un responsable que resuelva, aplique y verifique.
- `cambio_estructural`: añade o altera oferta, funcionalidad importante, automatización con impacto, entidad, URL, conversión, stack, diseño normativo compartido o varias capas dependientes. Continuar con esta skill.

Ante una duda que cambie materialmente la categoría, inspeccionar fuentes y consultar solo la capa concreta capaz de resolverla.

Antes de analizar capas, contrastar el cambio con el resultado y recorrido de la prueba: si la bloquea o pertenece a después, impacto en esfuerzo/dependencias/riesgo y demora de salida. Recomendar mantener, sustituir, posponer o revisar alcance según la fuente común; identificar incertidumbre en vez de inventar estimaciones. Si el contrato no existe, recuperar acuerdos del proyecto, no fabricarlo como validado.

## Análisis Por Delegación

Delegar únicamente las capas plausibles y exigir que cada especialista use los artefactos existentes sin recrearlos:

Los ejemplos web/WordPress siguientes solo se activan si ese medio/componente aplica. En otros stacks encargar flujos, datos, integraciones y pruebas pertinentes sin imponer URLs, CPT/CCT o plugins.

- Estratega: descubrimiento del proyecto y, en web/comercial, negocio, procesos, automatizaciones, keywords, URLs y redirecciones.
- Arquitecto: flujos, datos y decisiones tecnológicas; wireframes, stack y SEO técnico en web.
- Redactor: solo piezas definitivas afectadas; no convertir contenido en fase.
- Creativo: identidad, dirección de arte, contrato y exploración cuando hay capa visual.
- Desarrollador: entorno e incrementos del medio; framework, maquetas y presentación cuando apliquen por ruta web.
- Desarrollador: backend, frontend, integraciones, datos vivos y publicación según el tipo de entrega.

Una automatización nueva requiere cambio estructural cuando modifica datos, stack, WordPress, integraciones, costes, seguridad o efectos sensibles. Una mejora interna compatible de un workflow ya validado puede ser tarea acotada si no altera esas decisiones.

Cada retorno clasifica su capa como:

- `no_afecta`;
- `revision_ligera`;
- `actualizacion_necesaria`;
- `bloqueado`.

Debe indicar fuente afectada, derivados que quedan desactualizados, riesgo y orden seguro.

## Propagación

Actualizar primero la fuente de decisión más alta y después sus derivados. No rehacer más de lo necesario.

Si cambia una fuente visual normativa, considerar desactualizados según alcance:

- `05-diseno/DESIGN.md`, con nueva versión y huella cuando corresponda;
- brief/contexto visual derivado y decisiones de exploracion aplicables;
- framework, maquetas o piloto;
- mapeo diseño-stack e implementación;
- copia persistida del contrato en herramientas externas.
- evidencia de QA/fidelidad y checkpoint visual cuyo alcance ya no corresponda al render nuevo.

La propagación no ejecuta regeneraciones automáticamente. Regenerar el contexto derivado desde fuentes actualizadas antes de volver a usarlo, no editarlo como verdad primaria. Una iteracion de framework/primer template dentro de la direccion aprobada no abre por si sola un cambio estructural ni exige explorar alternativas.

## Plan De Cambio

Presentar:

```markdown
## Cambio solicitado
[objetivo y diferencia respecto a lo validado]

## Clasificación
[cambio_estructural]

## Impacto
| Capa | Estado | Fuente afectada | Riesgo |
|---|---|---|---|

## Efecto sobre la prueba
[resultado/versión; bloquea o se pospone; esfuerzo y demora conocidos o por comprobar]

## Recomendación de alcance
[mantener, sustituir, posponer o revisar; motivo y decisión pendiente o ya autorizada]

## Plan mínimo
1. [actualizar fuente]
2. [validar]
3. [actualizar derivados necesarios]

## Bloqueos y supuestos
[lista]

## Siguiente decisión
[decisión concreta del usuario]
```

El usuario valida las decisiones materiales del plan. Si además autoriza un alcance y entorno definidos, esa autorización cubre las actualizaciones y comprobaciones normales incluidas; producción, publicación, datos vivos y efectos irreversibles conservan control específico.

## Web Existente

- Un cambio compatible puede añadirse como lote independiente al plan validado.
- Si contradice el plan, actualizarlo y volver a validarlo.
- Una autorización puede cubrir varios lotes definidos con entorno y límites comunes. Solo se vuelve a preguntar si cambia el alcance, destino, riesgo o efecto sobre datos.
- Un P0 descubierto durante otro lote detiene la ejecución y se trata como lote nuevo; no se corrige silenciosamente.

## Estado

Tras cerrar una decisión relevante, actualizar directamente el estado con la última decisión, artefactos desactualizados, bloqueo y siguiente paso. No delegar esta persistencia ni convertir el estado en inventario de impactos.

Cuando el cambio acordado altere alcance, límites o criterio de salida, versionar su fuente y conservar motivo/decisión anterior en el historial del proyecto. Referenciar versión vigente y revisión pendiente desde el estado, sin duplicar el contrato ni prorrogar límites silenciosamente.

## Completitud

La skill termina con impacto demostrable, plan mínimo y decisión pendiente o validada. No ejecuta el plan por inercia.
