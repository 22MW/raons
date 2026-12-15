---
description: Contrato de adaptacion del conocimiento visual externo. Leer antes de invocar un original; no es una fase ni reemplaza las skills preservadas.
---

# Integracion visual upstream

## Arquitectura y autoridad

LMB decide negocio, usuarios, estrategia, URLs, wireframes, arquitectura, contenido, identidad, direccion de arte, stack y autorizaciones. `05-diseno/DESIGN.md` sigue siendo el contrato visual portable del proyecto. El framework CSS o los globals del stack son su unica autoridad de implementacion, segun ruta.

TasteSkill, Emil e Impeccable aportan procedimientos completos de craft, generacion, interaccion y revision. No son tres metodologias instaladas. Una discrepancia se resuelve por aplicabilidad y fuente superior, no borrando reglas del original ni sustituyendolo por un resumen. Registrar la excepcion concreta y su evidencia; el resto del procedimiento permanece activo. Una propuesta que cambie una decision LMB vuelve a su responsable antes de aplicarse.

La ruta normal es code-led: identidad, direccion, DESIGN, contexto derivado, framework/demo, primer template, QA, ajustes y checkpoint visual, resto de templates e implementacion. En ruta WordPress directa, foundation/demo y piloto en el stack cumplen las mismas funciones, sin crear HTML portable innecesario. La exploracion es una capacidad independiente, no un paso que haya que descartar.

## Conservacion y carga

Copias de archivos completos, fijadas por commit, en `vendor/design-skills/`; licencias, procedencia, seleccion exacta y hashes en `sources.json` y `upstreams.lock.json`. Ver mantenimiento en `vendor/design-skills/README.md`.

No estan en el catalogo de skills. Kilo 7.4.23 descubre `.kilo/skills` y rutas de compatibilidad/configuradas; OpenCode busca sus directorios de configuracion en la cadena de ancestros. Conservar la subruta original `.opencode/` dentro de vendor no la instala: mantener el cwd en el proyecto, nunca iniciar sesiones desde dentro del snapshot ni incluir vendor en `skills.paths`, `skills.urls` o globs de instrucciones. No crear enlaces a carpetas de discovery, agentes, plugins o hooks externos.

Las instrucciones se cargan con Read explicito desde el adaptador, no mediante `skill` por nombre upstream. Leer completo cada original activado y sus referencias requeridas, en bloques si hay truncamiento; registrar rutas/commit y secciones leidas. Leer no ejecuta su shell, no concede sus `allowed-tools` y no activa sus subcomandos. Cargar una vez por contexto suficiente; reabrir si se perdio tras compactar, no sustituir por una sinopsis.

Bases de rutas (abreviaturas documentales, no directorios adicionales):

```text
T = vendor/design-skills/taste-skill/skills
E = vendor/design-skills/emil/skills
I = vendor/design-skills/impeccable/.opencode/skills/impeccable
R = vendor/design-skills/impeccable/skill/agents/impeccable-finish-reviewer.md
```

## Seleccion por operacion

| Operacion LMB | Original que debe cargarse completo | Referencias y condiciones |
|---|---|---|
| Framework/primera interfaz PERSUADE o EXPERIENCE compatible | `T/taste-skill/SKILL.md` (`design-taste-frontend`, v2 experimental) | Autocontenido, incluidas sus 62 casillas de preflight y apendices. No cargar v1, GPT variant ni estilos hermanos |
| Framework/interfaz OPERATE o READ; READ editorial compatible puede usar Taste | `I/SKILL.md` y `I/reference/new-work.md` | `I/reference/operate.md` para OPERATE/READ; `I/reference/craft-floor.md` despues de resolver direccion. Declarar superficie ya especificada por LMB, code-led y mundo aprobado |
| Refinamiento/polish dentro del sistema | `I/SKILL.md` y `I/reference/polish.md` | `craft-floor.md`; `typeset.md`, `layout.md`, `harden.md` o `adapt.md` solo para el problema solicitado. No redisenar ni reabrir identidad |
| Redesign preservando funcion | `T/taste-skill/SKILL.md`, protocolo de su seccion 11 | `T/redesign-skill/SKILL.md` solo si se necesita su auditoria ampliada; no es dependencia de la principal |
| Alternativas justificadas | `E/prototype/SKILL.md` y `E/prototype/PICKER.md` | `explorar-diseno`: 2-3 variantes, aisladas, mismo contenido, eleccion humana antes de promover |
| Construir motion autorizado | `E/emil-design-eng/SKILL.md` y `E/animate/SKILL.md` | `E/animate/RECIPES.md` cuando el efecto coincida; `animation-vocabulary/SKILL.md` para precisar terminos |
| Revisar motion existente | `E/review-animations/SKILL.md` | `STANDARDS.md` para valores/citas; no aplicar presets sin contraste con contrato |
| Auditar y planificar motion | `E/improve-animations/SKILL.md`, `AUDIT.md`, `PLAN-TEMPLATE.md` | Planes locales, nunca su variante `execute`/worktrees por el hecho de auditar |
| Buscar oportunidades de motion | `E/find-animation-opportunities/SKILL.md` | Propuesta con rechazos explicitos; no implica implementar ni activar motion |
| QA tecnico y anti-slop | `I/SKILL.md`, `I/reference/audit.md`, `I/reference/craft-floor.md` | `auditar-ui`, detector original y pruebas de navegador; no scoring inventado |
| Fidelidad visual independiente | `R` y `I/reference/craft-floor.md` | `revisar-fidelidad-visual`, en un contexto nuevo, sin instalar el agente upstream |
| Critica UX amplia solicitada | `I/SKILL.md` y `I/reference/critique.md` | Dos evaluaciones independientes A/B, sin compartir hallazgos antes de terminar A; no sustituye la revision de fidelidad |

No se cargan tres generadores simultaneos: uno lleva la composicion, Emil solo la interaccion pertinente, Impeccable la revision o el refinamiento posterior. No cargar Taste como generador de dashboards, tablas o wizards: la propia v2 los excluye. El resto de templates hereda el sistema aprobado, no reinicia la direccion.

## Frontera de compatibilidad

| Materia | Adaptacion obligatoria |
|---|---|
| Stack y dependencias | Se conserva el stack LMB. React, Next, Tailwind, Motion, bibliotecas de iconos y systems son ejemplos/opciones, no instalaciones autorizadas. Verificar APIs y licencia de cada recurso real. `E/pick-ui-library/SKILL.md` se conserva por referencia condicional, pero no elige stack por encima de Arquitecto/Desarrollador |
| Verdad editorial | Nunca usar fechas aleatorias, cifras "organicas", clientes o testimonios inventados de redesign-skill. Contenido validado intacto; ajustar layout antes que recortarlo. Mock solo autorizado y etiquetado, nunca claim factual |
| Preferencias visuales | Inter, negro puro, serif, beige, cards, bento, glows, eyebrows, mezcla de fondos o layouts repetidos son candidatos a revisar, no fallos por existencia. Incluso la prohibicion absoluta de eyebrow en craft-floor queda subordinada a una decision LMB justificada |
| Diales Taste | Pasar `DESIGN_VARIANCE`, `MOTION_INTENSITY`, `VISUAL_DENSITY` explicitos y razonados. No heredar 8/6/4 ni incrementar motion al redisenar. Sin motion aprobado: 1-3 segun estados funcionales, nunca 4+ |
| Preflight Taste | Recorrer las 62 casillas originales. Por casilla: `cumple` con evidencia, `no_aplica` con causa, `excepcion` con fuente superior, `fallo` o `no_verificado`. No afirmar "todo pasa" si no se midio. Cuotas de copy, tema dual, CTA repetido o libreria de iconos no sobreescriben el proyecto |
| Motion | No obligatorio. Duraciones, curvas, bounce, stagger y prohibiciones de teclado son heuristicas de Emil, no WCAG ni verdades universales. CSS/WAAPI/IO o libreria compatible segun efecto y stack. Medir rendimiento; snippets canonicos no son componentes probados |
| Assets | Primero activos idoneos del proyecto. Generacion cuando el alcance lo permite y aporta valor, no por disponibilidad de herramienta. Un recurso generado no es evidencia comercial. Registrar origen/licencia; no imponer raster frente a SVG sin razon del material |
| Responsive y a11y | Contrato, uso y estandares verificables prevalecen sobre numeros upstream. 44px es objetivo tactil habitual, no umbral universal AA; contraste de texto grande usa 24 CSS px regular o aprox. 18.67px bold. Disabled tiene excepciones normativas. No fabricar cumplimiento con un grep |
| Comandos y permisos | Los subcomandos de instalacion, `context`, `init`, `document`, `concept-seed`, hooks, live y agentes externos no se ejecutan en este flujo. No seguir sugerencias de escapar sandbox. Un verdict `ship` significa listo para el checkpoint de revision, nunca publica ni concede autorizacion |

El orden sigue siendo comprender, comprometer una direccion, construir, renderizar, auditar y corregir. Leer un original completo no obliga a convertir sus listas negativas en una entrevista inicial ni a prohibir soluciones antes de verlas. El contrato positivo dirige la generacion; el preflight y detectores inspeccionan el resultado.

## Contexto sin fuentes paralelas

`preparar-contexto-visual` arma un brief DERIVADO con referencias exactas a auditoria, URLs, wireframe, contenido, identidad y DESIGN. Se entrega en el encargo; solo se persiste si facilita continuidad, en `05-diseno/contexto-visual/[template].md`. Es regenerable, no editable como fuente primaria. Si cambia una fuente, regenerar antes de consumir; las decisiones nuevas se escriben primero en su fuente LMB.

No se crea `PRODUCT.md`: no se ejecuta el cargador `impeccable context` y los playbooks reciben ese brief y sus fuentes explicitamente. Su `PRODUCT.md` se mapea al contexto LMB; su `DESIGN.md` se mapea exclusivamente a `05-diseno/DESIGN.md`. No es una instalacion nativa de Impeccable ni se presenta como tal.

La opcion `init` requiere entrevista y PRODUCT persistido: se conserva para consulta, pero NO se invoca. No hay necesidad tecnica de duplicarlo para `detect --no-config`. Si una futura integracion necesita ese formato, el punto de extension es un exportador derivado con encabezado `DERIVADO / regenerable / no editar`, fuentes y version; nunca el init original escribiendo verdad nueva.

La intencion por superficie vive en la documentacion del template o piloto existente, no en `.impeccable/surfaces/`. Usa modo, trabajo del visitante, evidencia, primer viewport, secuencia, recurso firma e interaccion cuando aplica. Es una proyeccion de URLs/wireframe/contenido, no otro ejercicio estrategico.

## Mapeo del reviewer original

El reviewer `R` se lee integro en un Task nuevo del Creativo o Desarrollador que no genero la pieza. No usar su fallback `degraded/` cuando hay subagentes. Su frontmatter es procedencia, no un cambio de modelo, permisos o rol registrado.

- `PRODUCT.md` -> brief derivado y fuentes LMB; persistence comprueba dichas fuentes, no un archivo raiz inventado.
- Direction contract -> tesis/OWN-WORLD de DESIGN + STORY/FIRST VIEWPORT/FORM del template. `FORM` cita wireframe y decision aprobada, no `concept-seed`.
- QUALITY BAR -> referencias realmente aprobadas o consecuencias observables de direccion de arte. Su ausencia no autoriza inventar un catalogo de estilos.
- Comp/build-state/spec/diff -> `no_aplica` en code-led. Si hay una referencia visual aprobada, comparar tambien sus rasgos, sin cambiar autoridad del contrato. No fabricar gates numericos.
- Capturas -> rutas exactas entregadas por el responsable, desktop y mobile mas viewports relevantes. No puede aprobar fidelidad visual sin imagen accesible.
- Preservar evidence gate, matriz TYPE/MATERIAL/GROUND, cinco secciones, `material_fixes` priorizados, `keep` y verdict pass. Los patrones del floor necesitan justificacion contextual, no veto estetico universal.
- Fuente superior, limites del encargo y accesibilidad mandan tambien sobre recomendaciones `rebuild`. El revisor no edita; el responsable corrige solo lo autorizado.

Para critique amplia mantener A sin hallazgos del detector ni autojustificacion del autor hasta cerrar su juicio; B aporta evidencia. Sustituir almacenamiento, preguntas ya resueltas y recomendaciones de slash commands por artefactos y responsables LMB, conservando la evaluacion completa. Si no puede aislarse, declarar `revision_degradada: mismo_contexto` o el fallo real; no simular independencia.

## Memoria ligera

La memoria de decisiones sigue en DESIGN, documento del template y checkpoint. En cierre, opcionalmente anadir al informe final una huella descriptiva del resultado, no hash: visual (tipos, geometria, densidad, imagen, motion, recursos firma) y estructural (hero, orden, familias de layout, navegacion, uso de cards). Comparar solo con proyectos terminados que el usuario haya facilitado o autorizado; no consultar datos de otros clientes por inercia. Repeticion es una pregunta de intencion, no un veto. No hay registro global ni infraestructura nueva.

## Mantenimiento

`sources.json` fija repositorios/commits y archivos. El lock verifica bytes y metadatos, no semantica. El runtime del detector se fija aparte por version e integridad npm; no se asume que la version del paquete JS, de la skill y del engine coincidan. Procedimiento y pruebas en `vendor/design-skills/README.md`.

La documentacion original y sus referencias se preservan tambien cuando un subcomando queda fuera del adaptador. Carga disponible no significa integracion operativa: comp-diff, live, hooks, init/document y native mobile quedan fuera de esta entrega.

Incidencia upstream conservada sin parche: `I/reference/degraded/asset-producer.md` enlaza `../reference/component-review.md`, ruta rota en el paquete compilado. Su destino real es `I/reference/component-review.md`; resolver esa lectura asi si se consulta. No se activa asset-producer en el flujo LMB. La prueba de clausura permite solo esta desviacion conocida y exige que el destino exista; una nueva desviacion tras actualizar requiere revision.
