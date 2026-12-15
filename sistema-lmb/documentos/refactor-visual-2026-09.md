# Refactor visual de septiembre de 2026

Registro de mantenimiento del CORE. La auditoria describe el estado ANTERIOR al refactor, no instrucciones vigentes para proyectos. Fecha de inspeccion: 2026-09-28.

## Baseline inspeccionado

Lectura completa de `AGENTS.md`, `sistema-lmb/SISTEMA.md`, agentes `jefe-proyecto`, `creativo`, `maquetador`, `desarrollador` y las siguientes skills:

- `revisar-identidad-visual`, `direccion-arte`, `analisis-visual-referencias`, `gestionar-contrato-visual`.
- `explorar-diseno`, `analizar-preview-stitch`, `seleccionar-flujo-visual`.
- `crear-framework-ui`, `crear-maqueta-template`, `crear-motion-system`, `implementar-templates-wordpress`.
- `iniciar-proyecto`, `auditar-web-existente`, `cambio-alcance`, `revision-estado`, `revision-final-proyecto`, `wireframes`, `integrar-novamira-design`.

Tambien se leyeron `motion-guia.md`, las referencias operativas Bricks y Novamira, la referencia de stack frontend, la plantilla de estado, `kilo.example.jsonc`, `.gitignore` y `.kilo/package.json`. Las busquedas de consumidores se limitaron al CORE real, excluyendo worktrees, sesiones y el ZIP previo.

## Que existe realmente

- Doctrina en `AGENTS.md`, metodologia en `sistema-lmb/SISTEMA.md`, siete agentes en `.kilo/agents/` y procedimientos en `.kilo/skills/`.
- No existen `.kilo/AGENTS.md`, `.kilo/rules/`, `.kilo/rules.md`, `.kilocode/`, `.agents/` ni `.claude/` en la raiz inspeccionada. Validacion, contexto, formato y estado estan distribuidos entre doctrina, agentes y skills; no hay rules separadas que migrar.
- Este repositorio distribuye el CORE. No contiene un proyecto cliente con `05-diseno/`, `06-framework/`, `07-maquetacion/` ni `estado-proyecto.md`. Sus rutas son contratos de outputs futuros, no entregables ya construidos.
- Solo hay una skill activa de preview legacy: `analizar-preview-stitch`. No se encontraron las antiguas skills de generacion de prompt/preview separadas.
- Stitch aparece como MCP desactivado en la configuracion de ejemplo, proveedor opcional en exploracion y adaptador de importacion legacy. No es actualmente una ruta de produccion.
- No existe detector visual ejecutable, suite de pruebas visuales del CORE ni dependencia de TasteSkill, Emil o Impeccable. La unica utilidad previa en `tools/` es `google-suggest.js`.

## Autoridades y consumidores anteriores

| Fuente | Autoridad real antes del refactor |
|---|---|
| Auditoria, URLs, wireframes, arquitectura, contenido | Verdad del proyecto por especialidad |
| `contexto-identidad-visual.md` | Restricciones y evidencia de marca |
| `direccion-arte.md` | Criterio visual y Motion Intent opcional |
| `05-diseno/DESIGN.md` | Contrato visual neutral del proyecto; narrativa normativa y `contract` opcional |
| `analisis-visual.md` | Referencia auxiliar filtrada, no autoridad superior |
| `exploracion/decisiones.md` | Decisiones aprobadas auxiliares; sin permiso para alterar fuentes superiores |
| Framework CSS o globals del stack | Una sola autoridad de estilos implementados segun ruta |
| Maquetas congeladas y Stitch heredado | Referencias historicas, no fuentes sincronizables por defecto |
| `estado-proyecto.md` | Memoria operativa resumida, no log ni fuente unica |

Consumen o gobiernan explicitamente `DESIGN.md`: `gestionar-contrato-visual`, `explorar-diseno`, `analizar-preview-stitch`, `seleccionar-flujo-visual`, `crear-framework-ui`, `crear-maqueta-template`, `implementar-templates-wordpress`, `integrar-novamira-design`, `iniciar-proyecto`, `auditar-web-existente`, `cambio-alcance`, `revision-final-proyecto` y la referencia operativa Bricks. `revision-estado` registra su estado/version. `crear-motion-system` usa direccion y autoridad vigente, pero su input tecnico no nombra el contrato.

## Hallazgos

| Hallazgo | Evidencia anterior | Consecuencia |
|---|---|---|
| Exploracion opcional convertida en dependencia | `seleccionar-flujo-visual` exige rama cerrada; `iniciar-proyecto` pide registrar `no_aplica` | Tramite previo incluso cuando no existe incertidumbre |
| Perdida de narrativa | `crear-framework-ui` pide el bloque `contract`; `gestionar-contrato-visual` lo declara opcional | Se pueden perder tesis y matices o buscar un bloque inexistente |
| Conservadurismo sin causa | Cierre de `direccion-arte` y flujo de `iniciar-proyecto`: sin referencias, continuar de forma conservadora | Menor ambicion aunque identidad y direccion ya sean suficientes |
| Checkpoint temprano inconsistente | Framework/maquetas permiten continuar lote; web existente C exige piloto; Bricks exige quality gate | Un proyecto nuevo puede generar demasiados templates antes de validar el lenguaje real |
| QA declarativo y autorreferencial | Listas en framework, maquetas e implementacion; `SISTEMA.md` atribuye verificacion al propio autor | No hay prueba comun, evidencia de render ni contraste independiente de intencion |
| Burocracia de exploracion | Tres outputs (`estado`, `pantallas`, `decisiones`), campos de fingerprint sin utilidad y prompt Stitch adicional | Documentacion sin consumidor necesario en el caso habitual |
| Motion duplicado y contradictorio | `motion-guia.md` repite la skill, usa fases 6-9 antiguas, declara efectos ya existentes, stagger minimo 100 ms y reglas absolutas de herramientas | Defaults tecnicos y afirmaciones no respaldadas por el proyecto |
| Microinteraccion confundida con motion system | Maquetacion prohibe efectos sin motion system, framework ya contempla transiciones base | Incluso feedback funcional puede exigir una capa que no necesita |
| Estilos locales contradictorios | Maquetacion permite decision local pero QA exige todas las clases en framework | Riesgo de inflar el framework con piezas no reutilizables |
| Accesibilidad formulada imprecisamente | Framework exige contraste incluso en disabled y color de atencion distinto de marca universalmente | Restricciones no equivalentes a WCAG ni a necesidades reales |
| No hay contexto funcional por surface | Template tiene objetivo y CTA, pero no explicita modo de uso | Tendencia a aplicar composicion de landing a lectura o tareas |
| Distribucion de vendor ignorada | `.gitignore` ignora `vendor/` entero | Una copia upstream podria quedar fuera del versionado/distribucion sin excepcion |

No se usa la memoria de planes antiguos para restaurar restricciones ya retiradas. Los permisos amplios de los siete agentes son el estado actual y no se cambian en este refactor.

## Investigacion externa

La investigacion se realizo contra fuentes oficiales y commits fijados, no contra el resumen del encargo. Sus resultados, seleccion de archivos, fronteras operativas y mantenimiento estan documentados junto a la integracion implementada. Ninguna lectura de upstream concede permisos ni autoriza instalaciones, hooks, cambios de stack o escritura sobre decisiones LMB.

Lecturas externas relevantes completadas: Taste principal v2 (incluidos apendices y preflight), redesign, README/CHANGELOG/licencia; las siete skills Emil solicitadas con PICKER, RECIPES, STANDARDS, AUDIT y PLAN-TEMPLATE, mas pick-ui-library; Impeccable SKILL, init, new-work, shape, operate, craft-floor, audit, critique (incluidos scoring/personas), polish, document, visualize, region-map y finish-reviewer. Las lineas largas truncadas de new-work se recuperaron de la misma revision oficial. La investigacion auxiliar de Impeccable agoto su limite y se completo por lectura directa, no se atribuye resultado al agente fallido.

| Upstream fijado | Hallazgo que condiciona la integracion |
|---|---|
| Taste `ce26fc25c0e5e8cab638f883de62d9a86ee5e45b`, MIT | v2 experimental, 62 checks y diales 8/6/4 por defecto; excluye dashboards/wizards aunque enumera packages para ellos. `blocks/` es un esquema futuro, no archivos faltantes. La principal preserva contenido en redesign, pero otros apartados y redesign-skill fomentan numeros inventados, recortes y cambios tipograficos. Necesita preflight con excepciones trazables |
| Emil `d16ebe60d09a5ba2afcb7054ede9d0a10c9f6128`, MIT | Procedimientos distintos para construir, comparar, revisar y proponer; no engine automatico. Prototype requiere PICKER completo. El picker de referencia no normaliza `?v=99` y no ignora Shift aunque su contrato dice modificadores: corregir la adaptacion generada, nunca vendor. Duraciones y prohibiciones tienen excepciones internas |
| Impeccable `9d715cc4f5564a990ca8345abfdd5df6dc9b41c8`, Apache-2.0 + NOTICE | Skill 4.4.0, fuente npm 4.1.0 y engine 0.1.6 no son la misma version. Su init exige PRODUCT y entrevista; new-work puede exigir 5-7 estructuras, seed-roll y comps; document escribe DESIGN despues del render y un sidecar. Se conservan originales, pero no se instalan estos flujos. Su reviewer separado y detector son capacidades reutilizables |

La licencia de las skills no cubre automaticamente tipografias comerciales, fotografias, logos o bibliotecas mencionadas. El LICENSE Apache y NOTICE se distribuyen incluso si no se usa contenido nativo derivado de ehmo.

## Decision arquitectonica

Arquitectura final en `operativa/diseno-upstream.md`: copias versionadas inertes y adaptadores con lectura integra selectiva, no submodules/subtree ni instalacion con `npx skills`. Se elige copia por portabilidad del CORE en ZIP, recuperacion sin Git y actualizacion consciente. No se usa ni modifica Git, permisos de agentes o configuracion global.

No PRODUCT nuevo: el cargador runtime no se ejecuta; se pasa contexto derivado con fuentes. No se finge que un playbook adaptado sea el workflow nativo completo. Se reutiliza el detector como engine local fijado, sin shim que descargue otra version al ejecutarse. Se descarta toda actualizacion automatica.

## Inventario de intervencion

Inventario definido antes de implementar y completado al cerrar. Los 67 originales externos estan enumerados archivo por archivo en `vendor/design-skills/upstreams.lock.json`; los prefijos siguientes definen la seleccion, no una instalacion indiscriminada.

### Mantener

- Los siete roles, sus permisos, los artefactos de negocio/estrategia/arquitectura/contenido, las tres rutas tecnicas y una sola autoridad de estilos por proyecto.
- `.kilo/skills/revisar-identidad-visual/SKILL.md` y `.kilo/skills/analisis-visual-referencias/SKILL.md`: responsabilidades actuales validas.
- `.kilo/skills/integrar-novamira-design/SKILL.md` y documentos operativos Bricks/Novamira: adaptadores tecnicos, no autoridades visuales.
- `kilo.example.jsonc`: Stitch desactivado; no anadir vendor a `skills.paths` ni registrar hooks upstream.
- El ZIP previo, estado de Agent Manager, worktrees y configuracion global: fuera de esta intervencion.

### Modificar

- `AGENTS.md`, `sistema-lmb/SISTEMA.md`: jerarquia de conocimiento externo y recorrido visual/checkpoint.
- `.kilo/agents/jefe-proyecto.md`, `creativo.md`, `maquetador.md`, `desarrollador.md`: responsabilidades de invocacion y revision, sin nuevos roles.
- `.kilo/skills/direccion-arte/SKILL.md`, `gestionar-contrato-visual/SKILL.md`: contrato operativo y direccion positiva, sin enciclopedia ni default conservador.
- `.kilo/skills/crear-framework-ui/SKILL.md`, `crear-maqueta-template/SKILL.md`: contexto, carga original selectiva, demo/piloto e iteracion antes de expansion.
- `.kilo/skills/explorar-diseno/SKILL.md`, `seleccionar-flujo-visual/SKILL.md`: capacidad divergente y decision tecnica independientes; sin cierre ritual de una rama inexistente.
- `.kilo/skills/crear-motion-system/SKILL.md`, `sistema-lmb/documentos/motion-guia.md`: eliminar duplicacion de presets y seleccionar procedimientos originales de Emil.
- `.kilo/skills/implementar-templates-wordpress/SKILL.md`: mismo contrato/QA en ruta directa y tras traduccion.
- `.kilo/skills/iniciar-proyecto/SKILL.md`, `auditar-web-existente/SKILL.md`, `cambio-alcance/SKILL.md`, `revision-estado/SKILL.md`, `revision-final-proyecto/SKILL.md`: consumidores del nuevo flujo.
- `.kilo/skills/wireframes/SKILL.md`: modo funcional inferido por template, sin taxonomia estetica ni nueva entrevista.
- `sistema-lmb/plantillas/plantilla-estado-proyecto.md`: checkpoint visual temprano, no log de variantes.
- `.gitignore`: excepcion precisa para originales distribuidos bajo `vendor/design-skills/`.

### Crear

- `.kilo/skills/preparar-contexto-visual/SKILL.md`: brief derivado y seleccion explicita de upstream.
- `.kilo/skills/auditar-ui/SKILL.md`: QA determinista y anti-slop con evidencia y triage.
- `.kilo/skills/revisar-fidelidad-visual/SKILL.md`: intencion frente a render en contexto independiente.
- `.kilo/skills/revisar-motion/SKILL.md`: revision, planes y oportunidades solo cuando el encargo los necesita.
- `.kilo/skills/explorar-diseno/references/stitch.md`: canal opcional y lectura de material heredado.
- `sistema-lmb/documentos/operativa/diseno-upstream.md`: frontera de adaptacion, invocacion y compatibilidad.
- `vendor/design-skills/README.md`, `sources.json`, `upstreams.lock.json`: procedencia, recetas fijadas e integridad.
- Originales Taste: `LICENSE`, `README.md`, `CHANGELOG.md`, `skills/taste-skill/` y `skills/redesign-skill/`.
- Originales Emil: `LICENSE`, `README.md`, las siete skills solicitadas con sus referencias y `pick-ui-library` como dependencia condicional conservada, no selector del stack LMB.
- Originales Impeccable: licencia/avisos/version y paquete de conocimiento con referencias y reviewer; sin instalar plugins, hooks o agentes.
- Reviewer original adicional: `vendor/design-skills/impeccable/skill/agents/impeccable-finish-reviewer.md`; no registrar su rol, usarlo como referencia en contexto nuevo.
- `tools/design-upstreams.mjs` y pruebas: copia exacta fijada por commit y verificacion offline; ninguna actualizacion automatica.
- `tools/design-qa.mjs`, `tools/design-qa/package.json`, `tools/design-qa/package-lock.json` y pruebas: ejecucion local optativa del detector original fijado, sin instalador global ni autoactivacion.
- Pruebas en `tools/tests/design-upstreams.test.mjs`, `tools/tests/design-qa.test.mjs` y `tools/tests/design-integration.test.mjs`; fixtures sinteticos efimeros, no proyecto cliente ni entregables de diseno reales.

### Retirar o consolidar

- Eliminar `.kilo/skills/analizar-preview-stitch/SKILL.md` del catalogo activo. Su capacidad de lectura se conserva en la referencia de `explorar-diseno`; no se borran archivos de proyectos antiguos.
- No generar en proyectos nuevos `stitch/design.md`, `stitch/prompt-stitch.md`, `stitch/analisis-preview-stitch.md`, ni la terna obligatoria `exploracion/estado.md`, `pantallas.md`, `decisiones.md`.
- Consolidar decisiones utiles de exploracion en el contrato o documento de la superficie; capturas/prototipos son evidencia auxiliar, no nuevas autoridades.
- No crear otra skill `prototipar-ui`: se reutiliza `explorar-diseno`.
- No crear `PRODUCT.md` manual, copias normativas de `DESIGN.md`, agentes de diseno adicionales, registro central entre clientes ni infraestructura de hashes sin consumidor.

## Verificacion final

- `node --test tools/tests/design-upstreams.test.mjs tools/tests/design-qa.test.mjs tools/tests/design-integration.test.mjs`: 16/16. Cubren inmutabilidad/actualizacion del vendor, clausura de referencias Markdown de Impeccable (con la unica desviacion conocida de asset-producer), referencias concretas de LMB resueltas, ausencia de la skill retirada, contadores y puertas del flujo, contexto derivado, reviewer sin recursion y alineacion engine/lock 0.1.6.
- `node tools/design-upstreams.mjs verify`: 67 archivos, 0 desviaciones, offline.
- Detector original contra fixture local renderizado: exit 2 con hallazgos slop en la variante mala; exit 0 vacio en la limpia; fallo operativo 1; sin `.impeccable/` ni escrituras en el proyecto.
- Navegador (Playwright) sobre fixture efimera: 390/768/1440 sin overflow, token real, boton >=44px, animation:none con reduced motion, foco visible, estado accesible por teclado, contenido visible sin JS. Fixture eliminada tras la prueba.
- Kilo 7.4.23: `kilo debug skill --pure` carga los cuatro adaptadores nuevos y cero skills desde `vendor/`; `kilo debug agent` valida los siete roles cargados (frontmatter y prompt con los nuevos pasos).
- Busquedas de contradicciones: sin restos de `no_aplica` exploratorio, cierre de ramas ni conservadurismo previo; `analizar-preview-stitch` retirada del catalogo y de consumidores; unico consumidor de `motion-guia.md` reenrutado a la skill.

## Deuda consciente

- Impeccable queda como conocimiento y detector; sus flujos nativos (init, hooks, live, comp-led, document/sidecar, native mobile) no se integran. La opcion `init` con PRODUCT derivado se conserva como punto de extension documentado, no implementado.
- La huella visual entre proyectos es descriptiva y opcional en el informe final; no hay registro global ni comparacion automatica.
- La suite de fixtures de navegador no es permanente: la comprobacion de render se hace ad hoc con fixtures efimeras. Una futura suite visual propia podria consolidar el procedimiento de `auditar-ui`.
- Los scans por URL del detector dependen de Chromium disponible en la maquina; se declara como limite sin instalarlo a escondidas.
- El contraste anti-slop de Emil (citas de presets) depende de leer STANDARDS en contexto; no se ha duplicado en tablas LMB.
