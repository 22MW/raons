---
name: revision-estado
description: Reconstruir o actualizar la memoria breve del proyecto para responder dónde está y qué paso es seguro.
---

# Revisión De Estado

## Autoridad

`/estado-proyecto.md` es la única memoria operativa resumida del proyecto. La plantilla está en `sistema-lmb/plantillas/plantilla-estado-proyecto.md`.

Los artefactos, los resultados verificables y las decisiones explícitas de la conversación actual demuestran estado. Una suposición no lo demuestra.

La entrada, estados de capacidad, alcance/versiones y revisiones siguen `sistema-lmb/metodo/recorrido-proyecto.md`. Leerla al reconstruir esos aspectos; no tratar los ejemplos web de esta skill como recorrido universal.

Si el proyecto ya adoptó `sistema-lmb/contratos/datos-proyecto.md`, recuperar su contexto mediante el consumidor local de lectura y referenciar revisión/versiones. Los campos gestionados en JSON no se editan independientemente en el estado Markdown; este es resumen derivado. Sin adopción, mantener las fuentes existentes: no crear o migrar JSON por reanudar una sesión. Lectura/validación no acreditan actualización de conversación ni decisiones estratégicas validadas.

## Responsabilidad

Skill del Jefe de Proyecto para reconstruir o escribir el checkpoint resumido usando evidencias ya disponibles. No solicita confirmaciones rutinarias a los especialistas ni delega la mera actualización del archivo. Solo consulta una discrepancia técnica o profesional concreta cuando su resolución cambia el estado seguro.

## Cuándo Usar

- al iniciar o reanudar una sesión;
- al generar un output relevante;
- cuando el usuario valida, rechaza o cambia una decisión;
- al cambiar modo, ruta visual, entorno, lote, implementación o publicación;
- cuando aparece o se resuelve un bloqueo importante.

No actualizar por lecturas, búsquedas, llamadas internas, intentos fallidos menores ni pasos de relay.

## Reconstrucción

1. Leer `/estado-proyecto.md` si existe.
2. Localizar solo los artefactos necesarios para comprobar el checkpoint actual.
3. Si falta estado, inspeccionar únicamente las fuentes necesarias para la petición actual. No reconstruir el proyecto completo ni delegar inventarios por sistema.
4. Contrastar existencia, contenido suficiente y validación. Existir no equivale a estar validado.
5. Marcar contradicciones, artefactos desactualizados y saltos de dependencia.
6. Recuperar intención/situación y alcance/versiones/objetivo/prueba vigentes cuando existan. Contrastar límites o revisiones pendientes antes de proponer más inversión; no inventar acuerdo desde un borrador.
7. Elegir un único siguiente paso seguro, priorizando bloqueos reales. Cambiar de recorrido conserva fuentes, decisiones y excepciones; omitir una capacidad no la valida.

Estados recomendados: `pendiente`, `generado`, `en_revision`, `validado`, `corregir`, `bloqueado`, `desactualizado`, `no_aplica` y `no_aplica_por_ruta`.

Son estados de artefactos/checkpoints, no reemplazan estados de capacidad de la fuente común. Un artefacto puede estar generado mientras su capacidad sigue activa; una capacidad omitida no se marca como validada. Registrar solo lo que afecte a la decisión actual.

## Dependencias Clave

- Entrada: contexto disponible antes de preguntar; inventario solo si falta información operativa pertinente. No exigirlo para brainstorming o ajustes directos.
- Exploración: `00-proyecto/exploracion.md` es la fuente de la idea explorada cuando existe. Resume veredicto, hipótesis/pruebas pendientes y decisiones; no lo reconstruyas ni repitas la entrevista. No toda idea informal necesita ese registro.
- Estrategia: auditoría y estrategia por defecto, satisfechas también por fuentes existentes revisadas; con finalidad personal no forzar venta ni métricas económicas.
- Web: keywords pertinentes antes de decisiones de URLs que dependan de ellas; no son requisitos de toda tecnología ni de toda web.
- Arquitectura: requisitos/estrategia suficientes -> flujos y entidades conceptuales -> tecnología -> representación física. Las skills CPT/CCT y stack WP actuales son específicas de WordPress elegido.
- Automatización: capacidad condicional; solo aparece con oportunidades relevantes y nunca como fase numerada.
- Contenido: bajo demanda, sin Fase 4 automática.
- Visual: identidad → direccion de arte → contrato → ruta → contexto derivado → framework/demo y primer template/piloto → QA y checkpoint visual → resto. Referencias y exploracion son capacidades, no pasos obligatorios. En medio nativo o sin capa visual, registrar la pieza/escena representativa y la evidencia del renderer real, no exigir framework/demo/template.
- Framework y maquetas: solo en rutas web portable o trasladada.
- Implementación: nunca automática; necesita contexto suficiente y autorización explícita.
- Revisión final: después de implementación aplicable y QA.
- Publicación: autorización separada.
- Primera versión: alcance, recorrido, límites y prueba acordados antes de compromiso relevante; preparado para probar no es prueba ni lanzamiento realizados.

## Modos

### Preparar Y Cerrar Sesion

`operar-proyecto` y `sistema-lmb/contratos/operacion-proyecto.md` amplian la continuidad sin otra memoria paralela. Preparar contrasta el estado y sus fuentes/versiones pertinentes antes de retomar; no leer finanzas o cuentas por rutina. Cerrar guarda solo el checkpoint relevante y referencia decisiones/prioridades, sin diario de llamadas ni otro resumen de sesion. Una sesion cerrada no finaliza el proyecto, activa recordatorios ni convierte propuestas en acuerdos.

Intención y modo son ejes distintos según la fuente común. Registrar situación/profundidad con lenguaje breve, sin pedir al usuario elegir módulos. En producto existente sin ventas o negocio operativo, importar fuentes/objetivos y proponer siguiente comprobación; no deducir auditoría del sitio por la mera presencia de una URL. `proyecto_existente` cubre productos no web sin invalidar modos anteriores.

### Proyecto Nuevo

Registrar el último hito validado, la ruta visual si ya existe y el siguiente checkpoint. No listar como pendiente cada fase futura.

### Web Existente

Registrar a alto nivel:

- escenario A, B o C;
- estado del plan;
- lote actual y estado;
- entorno y presencia de datos vivos;
- bloqueo o siguiente autorización necesaria.

Los hallazgos, severidades, pruebas y rollback detallados permanecen en auditorías y `plan-intervencion.md`.

### Tarea Puntual

Registrar objetivo, artefactos usados, cambio realizado o pendiente, riesgo activo y siguiente paso. No inventar fases que no aplican.

## Hitos Visuales

Cuando sean relevantes, registrar únicamente:

- estado y version del contrato; huella solo si una integracion real la consume;
- exploracion solo si esta activa o dejo una decision material pendiente; no crear una linea `no_aplica` para su ausencia;
- ruta de producción;
- autoridad de estilos;
- framework y maquetas como `validado` o `no_aplica_por_ruta`;
- checkpoint visual temprano: pieza/evidencia, version, validacion humana y QA/fidelidad pendiente si bloquean expandir. No inferir validacion desde `ship` del reviewer.

IDs de proveedor, variantes, ownership, recursos externos y hash narrativo permanecen en los artefactos especializados.

## Cambios Y Publicación

Si `cambio-alcance` invalida una fuente, registrar la fuente y el conjunto derivado como desactualizado de forma resumida.

Si hay cambios técnicos, reutilizar el retorno y la evidencia existentes. Consultar al Desarrollador solo si falta un dato técnico imprescindible. No deducir deploy desde la mera existencia de `web/` ni autorizarlo desde esta skill.

## Formato De Respuesta

Responder de forma breve:

```markdown
## Estado general
[una línea]

## Checkpoint
[hito y estado]

## Bloqueos
[ninguno o lista breve]

## Siguiente paso
[una acción segura]
```

## Escritura Del Checkpoint

Crear `/estado-proyecto.md` desde la plantilla si no existe. En cada actualización conservar solo:

- proyecto y modo;
- intención/situación y profundidad cuando cambien el recorrido;
- checkpoint actual;
- última decisión relevante;
- artefactos principales;
- siguiente paso;
- bloqueos.

Añadir contexto condicional solo cuando aporte: fuente/versiones de alcance, exploración vigente, objetivo/prueba, límite/revisión pendiente, capacidad diferida u omitida y deuda, entorno/autorización o ruta visual/web existente. Referenciar, no copiar contratos ni acumular historial. La ausencia de un dato no significa cero ni impide un siguiente paso que no dependa de él.

Si `03-arquitectura/automatizaciones.md` existe y es relevante para el checkpoint, resumir solo `detectadas`, `propuestas`, `validadas`, `implementadas` o bloqueo activo y enlazar la fuente. Sin oportunidades no añadir línea `no_aplica` ni crear el artefacto.

## Completitud

La revisión es completa cuando otra sesión puede responder con evidencia: qué modo está activo, qué fue validado, qué bloquea y qué acción sigue. Si falta evidencia no necesaria para el encargo actual, marcarla como desconocida sin bloquear. Si es imprescindible, comprobar solo ese dato; nunca rellenarlo por inferencia.
