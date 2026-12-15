---
name: revision-final-proyecto
description: Coordinar el cierre por capas cuando el alcance implementado ya dispone de QA y decisiones trazables.
---

# Revisión Final Del Proyecto

## Responsabilidad

El Jefe de Proyecto coordina únicamente las revisiones necesarias. Cada especialista conserva el criterio de su capa, pero puede corregir y verificar defectos menores dentro de una revisión autorizada. El Jefe consolida los retornos disponibles sin delegar la mera escritura del informe.

## Prerrequisitos

- Alcance previsto terminado, bloqueado o marcado `no_aplica` con causa.
- QA disponible para lo implementado.
- Ruta visual y autoridad de estilos registradas cuando aplican.
- Riesgos, contenido provisional y publicación pendiente identificados.
- Para alcance visual material: checkpoint humano y QA vigente con capas determinista, anti-slop y fidelidad independiente (o limitacion explicita), mas revision de motion si aplica.
- Para automatizaciones implementadas: evidencia proporcional de happy path, errores, duplicados/reejecución, idempotencia, intervención humana y rollback según riesgo.

Si faltan prerrequisitos, registrar el bloqueo mediante `revision-estado`; no simular una revisión final.

## Delegaciones

Cada capa contrasta el resultado acordado con lo implementado en su responsabilidad, según el medio; no se exigen artefactos web a un producto que no los necesita.

- Estratega: correspondencia entre el descubrimiento validado y lo construido; en web con SEO, además auditoría, keywords y URLs.
- Arquitecto: correspondencia entre flujos/estados, entidades, decisiones tecnológicas y lo implementado; en web, además URLs, wireframes, datos y SEO técnico.
- Redactor: solo piezas definitivas solicitadas; lo provisional sigue marcado.
- Creativo: identidad, dirección de arte y `DESIGN.md` cuando hay capa visual; en web, exploración si existió.
- Desarrollador: entorno e incrementos del medio; en web framework y maquetas según ruta; backend, automatizaciones y frontend aplicables, seguridad mínima, SEO implementado, QA, rollback y estado de publicación/activación.

Cada task enumera artefactos concretos, decisiones vigentes y si la revisión incluye corregir. El retorno incluye verificaciones, hallazgos, cambios, evidencia, limitaciones y pendientes. Con corrección autorizada, resolver defectos menores y repetir sus comprobaciones en la misma tarea; separar solo cambios estructurales o fuera de alcance.

Reutilizar `auditar-ui` y `revisar-fidelidad-visual` existentes si su evidencia sigue vigente; no volver a auditar todo por cerrar. Cuando falta fidelidad material, el revisor parte en un contexto nuevo. Un detector sin findings no sustituye capturas ni juicio visual.

## Consolidación

El Jefe genera `06-implementacion/informe-verificacion-final.md` a partir de evidencias y retornos ya disponibles, solicitando al Desarrollador solo una comprobación de integración que falte:

- alcance y capas revisadas;
- resultado y evidencia por capa;
- QA disponible;
- inconsistencias y riesgos activos;
- contenido provisional y elementos `no_aplica_por_ruta`;
- rollback verificable;
- estado de publicación;
- `listo_para_cierre: si|no`;
- `listo_para_publicacion: si|no|no_aplica`.

El informe no sustituye QA, no revalida decisiones de especialidad y no autoriza publicación.

Opcionalmente incluir una huella ligera del resultado terminado: visual (tipografia, geometria, densidad, imagen, motion, recursos firma) y estructural (hero, secuencia/familias, navegacion, cards). Usar solo hechos observables. Sirve para detectar repeticion por inercia en futuros proyectos autorizados, no para prohibir soluciones buenas. No crear base global ni compartir datos de clientes; ampliar este punto solo cuando exista consumidor.

## Validación Y Estado

El Jefe presenta el informe. El usuario valida el cierre y, en una decisión distinta, cualquier publicación. Si quedan defectos dentro del alcance de corrección, asignarlos al responsable adecuado y repetir solo las comprobaciones afectadas; no crear tareas separadas para correcciones ya resueltas.

Activar `revision-estado` al validar, rechazar o bloquear el cierre. Registrar únicamente veredicto, última decisión, artefacto principal, bloqueos y siguiente paso.

## Completitud

La revisión concluye cuando existe informe consolidado, las limitaciones son explícitas y el usuario ha decidido sobre el cierre. Publicación y deploy siguen sin autorizarse automáticamente.
