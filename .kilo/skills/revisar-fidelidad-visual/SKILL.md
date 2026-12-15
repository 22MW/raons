---
name: revisar-fidelidad-visual
description: Contrastar direccion de arte y DESIGN.md con capturas reales en un contexto independiente usando el finish-reviewer original de Impeccable.
---

# Revisar fidelidad visual

Revision de solo lectura, no otra direccion de arte. Se activa en la primera pieza representativa, cambios visuales materiales y verificacion tras traslado al stack. No abre una delegacion para cada ajuste menor.

Si ya recibes este encargo como revisor en un contexto aislado, aplica el protocolo y retorna: no lances otra revision ni edites el objetivo. Solo el responsable constructor/coordinador prepara y envia el paquete siguiente.

## Encargo al revisor

El responsable lanza un `task` NUEVO al Creativo o Desarrollador que no genero la pieza, sin transcript/fork del constructor ni un resumen justificativo de su resultado. No instalar un octavo agente. Entregar:

- objetivo original y decisiones confirmadas, alcance y contrato versionado;
- `05-diseno/direccion-arte.md`, `05-diseno/DESIGN.md` y referencias aprobadas aplicables;
- brief derivado, wireframe/contenido pertinentes y documento del template con modo e intencion;
- rutas de implementacion y capturas reales del medio: desktop/mobile y viewports en web, o pantallas/escenas y dispositivo/estado en un medio nativo, con navegador/entorno, fecha y estado de carga;
- evidencia tecnica existente (sin ejecutar de nuevo el detector dentro del revisor);
- frontera `sistema-lmb/documentos/operativa/diseno-upstream.md` y el mapeo de inputs del reviewer;
- original completo `vendor/design-skills/impeccable/skill/agents/impeccable-finish-reviewer.md`;
- original completo `vendor/design-skills/impeccable/.opencode/skills/impeccable/reference/craft-floor.md`.

El revisor lee primero imagenes/referencias disponibles e inventaria lo que ve, despues las promesas del contrato; la narracion del constructor no es evidencia. Reutilizar el rol disponible no reutiliza su hilo. Si una herramienta falla, informar causa; no afirmar revision independiente ni abrir bucles de agentes para eludir permisos. Solo si no hay aislamiento viable, realizar una pasada declarada `revision_degradada: mismo_contexto`; no equivale a ojos nuevos.

## Aplicacion del original

Leerlo INTEGRO, no sustituirlo por esta skill. El mapa operativo adapta rutas y workflow: PRODUCT es contexto LMB; FORM es la decision del wireframe/template, sin seed; DESIGN existe antes de construir; code-led no requiere comp/state/diff; QUALITY BAR son referencias aprobadas o consecuencias observables de direccion. La falta de artefactos que LMB no genera no es hallazgo. Una decision LMB justifica excepciones del floor; no hay veto estetico automatico.

Preservar evidence gate: capturas ausentes, negras, parciales, con carga incompleta o de otro estado dan `disposition: recapture`, con lista concreta. Si no hay vision de imagenes, no aprobar fidelidad desde el DOM o el codigo. El responsable obtiene las capturas, el revisor no inicia servidor ni modifica el objetivo.

Con evidencia valida, contrastar cada promesa: tesis, primer viewport, jerarquia, escala, secuencia/ritmo, densidad, variacion, geometria, imagen/materialidad, recursos firma e interaccion aprobada. Matriz con `match`, `adaptation`, `missing`, `contradicted`, `added without approval`. TYPE, MATERIAL y GROUND permanecen obligatorios con las fuentes reales, no gustos inventados del revisor. Separar calidad de ejecucion de desacuerdo con decisiones ya aprobadas.

## Retorno y correccion

Conservar el output contract original: primera linea `disposition: recapture|rebuild|fix|ship`; cinco secciones `persistence`, `fidelity`, `ceiling`, `material_fixes`, `keep`, o solo `recapture` cuando falla evidencia. Hasta ocho fixes materiales, priorizados y ligados a pruebas; no aceptar una pagina generica solo porque funciona. `ship` significa apta en el alcance revisado, no aprobacion humana ni publicacion.

El responsable aplica correcciones autorizadas en lote. Cambios de identidad/arquitectura/copy o rebuild fuera de alcance vuelven a su responsable y al usuario. Tras fixes, devolver capturas actualizadas al MISMO revisor para el Verdict Pass original (resolved/partial/unresolved y regresiones del lote). Rebuild, evidencia nueva que contradiga el veredicto o recapture requieren revision completa, no scoring de fixes.

No diluir ni ocultar hallazgos. Tras dos rondas sin cierre, o una ronda sin progreso, presentar los pendientes; no autoaprobar. El Jefe registra el checkpoint solo al decidir el usuario sobre la pieza representativa. Guardar informe/evidencia junto a QA del template/piloto, con version y scope del veredicto.
