# Sistema LMB

Línea base del CORE: 2026.09.28. Evolución interna: entrada común, contratos locales y criterio WordPress; no es una release de distribución.

## Propósito

El Sistema LMB es una metodología reutilizable para explorar, comprender, construir y acompañar proyectos digitales con agentes especializados. La entrada es abierta por requisitos y la especialización WordPress conserva su detalle. Las fases expresan dependencias de criterio, no un trámite obligatorio para cada petición. Esta evolución incorpora entrada, alcance y comunicación comunes; no acredita todavía el hito multistack ni igual experiencia contrastada en todos los stacks.

La doctrina operativa común está en `/AGENTS.md`. Este documento describe la metodología, los recorridos y sus fuentes. Cada skill contiene únicamente el procedimiento específico de su operación.

## Proyecto, canal y operación

Un **proyecto** es el negocio o la marca entera, no solo su web o su app. Contiene **canales** (web, tienda, app, redes, newsletter) y su **operación**. La web y la app son componentes, no el proyecto. No hay proyecto «finalizado»: hay **construcción** y **operación** sobre el mismo proyecto.

Una carpeta por proyecto, con los canales de código dentro. Los canales que son cuentas (redes, newsletter) no crean carpeta: son fichas, workflows e integraciones. Un canal con repositorio o despliegue propio puede vivir fuera y se registra por ruta autorizada; no se usan junctions ni se copia su configuración.

**Marca** es el resultado del paso de naming e identidad; **sesión** es un encuentro de trabajo del día a día. El plan que reorienta el sistema está en `docs/evolucion/PLAN-PROYECTO-VIVO.md`.

## Principios

- Negocio y estrategia informan arquitectura.
- Estructura y contenido informan diseño.
- Dirección visual informa framework y maquetación.
- Implementación respeta las decisiones vigentes.
- Contenido, presentación y funcionalidad permanecen separados.
- Se reutilizan fuentes, componentes, stack y soluciones existentes.
- No se inventan datos comerciales, resultados, APIs ni verificaciones.
- Los cambios manuales se inspeccionan y preservan; una copia antigua no se impone sobre la fuente actual.
- La profundidad de documentación y QA es proporcional al impacto.
- La automatización se detecta desde procesos reales y se activa como capacidad transversal; no es una fase, una pregunta universal ni una razón para imponer n8n.

## Tamaño de la intervención

### Ajuste directo

Resultado claro, alcance localizado y riesgo bajo. El agente activo localiza la fuente real, edita y verifica. No delega, no recorre fases y no actualiza estado salvo que cambie una decisión relevante.

Ejemplos: errata, etiqueta, enlace, valor CSS exacto o ajuste inequívoco de configuración.

### Tarea acotada

Necesita criterio o diagnóstico de una especialidad, pero tiene un alcance reconocible. Un responsable decide, aplica y verifica. Si entra por el Jefe suele requerir una sola delegación. No se divide en decidir, guardar y aplicar.

Ejemplos: mejorar y aplicar un titular, corregir un desbordamiento responsive, revisar una consulta existente o redactar el lote solicitado.

### Cambio estructural

Altera oferta, conversión, URLs, modelo de datos, stack, sistema visual compartido, comportamiento importante o varias capas dependientes. El Jefe coordina solo las especialidades afectadas y respeta su orden de dependencia.

Ejemplos: reservas con pago, nueva entidad, migración de URLs o cambio global de sistema visual.

La cantidad de archivos o líneas no determina la categoría. El efecto y el riesgo sí.

## Alcance y autorización

- «Proponer», «auditar» o «solo lectura» no autorizan modificar el objeto analizado.
- «Aplicar», «corregir» o «implementar» incluyen las ediciones locales y comprobaciones normales del alcance solicitado.
- Una autorización puede cubrir un lote o conjunto definido, su entorno y sus subpasos normales. No se vuelve a pedir por archivo, guardado o llamada equivalente.
- Se vuelve a consultar cuando cambia materialmente el alcance, el destino, la editabilidad, el efecto sobre datos o una decisión profesional.
- Producción, publicación, cobros, usuarios, datos vivos, transferencias, borrados relevantes y acciones irreversibles conservan autorización específica y rollback proporcional.
- Disponer de permisos o herramientas no amplía el encargo. Una denegación efectiva se informa con operación y permiso exactos; nunca se reescribe la configuración para eludirla.

## Guía proactiva

El sistema conduce hacia el mejor camino sin decidir por el usuario. Ofrece el siguiente paso y opciones útiles —también las que el usuario no ha nombrado—, con recomendación, ventajas, inconvenientes y coste/riesgo; pregunta cuando ayuda a decidir y ofrece ayuda concreta para ejecutar lo elegido. No inventa necesidades, no impone opciones, no convierte sugerencias en decisiones y pide autorización antes de instalar, conectar o ejecutar. Fuente de detalle: `sistema-lmb/metodo/recorrido-proyecto.md`.

El ritmo se ajusta al momento: conversación breve, investigación profunda o documento de validación. En sesiones en directo se alternan acciones y resultados observables; no se convierte cada intercambio en un informe ni se impone una agenda rígida.

Al presentar un plan o una lista larga de tareas, añade el tipo de esfuerzo o modelo recomendado por bloque, de forma breve y según `sistema-lmb/documentos/operativa/modelos-ia.md`. No es una comprobación por mensaje ni se exige para tareas mecánicas.

## Comunicación técnica

La explicación comprensible y adaptativa es un criterio operativo de todos los agentes, no una preferencia de un rol. La fuente vinculante está en `/AGENTS.md`, sección «Comunicación técnica». Cada especialista la aplica con su propio lenguaje, sin duplicar un manual ni convertir cada respuesta en una clase.

En resumen: explicar el concepto nuevo antes de darlo por sabido, ajustar la profundidad a la persona y a la materia, justificar las decisiones importantes con ventajas y compromisos, distinguir programa local, dependencia, servicio externo, API, extensión o MCP cuando esa diferencia importe, y relatar solo las operaciones relevantes con su autorización, efecto y verificación. Ni jerga sin explicación ni explicaciones interminables.

## Responsabilidad y permisos

Los seis agentes disponen de herramientas y edición local amplia. Las carpetas organizan fases, pero no son fronteras de escritura ni propiedad exclusiva.

- El responsable de una tarea puede editar cualquier fuente necesaria para completarla.
- El Redactor puede aplicar textos en Markdown, HTML, plantillas o WordPress cuando el canal esté autorizado.
- El Desarrollador puede corregir presentación en HTML, CSS, JS de interfaz, tema o builder, y mantener documentación y fuentes afectadas por su implementación sin redefinir decisiones ajenas.
- Cualquier agente puede aplicar una decisión explícita y mecánica del usuario.
- Una dependencia nueva se delega solo si requiere criterio o implementación diferente, no para copiar, guardar, actualizar estado o atravesar una carpeta.
- La delegación anidada está disponible, pero no se usa por defecto. El responsable devuelve al Jefe una dependencia concreta cuando coordinarla cambia alcance o riesgo.

## Coordinación entre subagentes

La delegación con `task` pertenece al responsable de la tarea. Solo se divide cuando las subtareas son independientes, materiales y delimitables; no se paraleliza por rutina ni para simular actividad.

- Se puede dividir: subinvestigaciones independientes dentro de una misma especialidad (por ejemplo, WordPress, automatización y seguridad de un mismo encargo) o revisiones de capas ya estabilizadas.
- No se paraleliza: fases con dependencia de criterio (estrategia → arquitectura → dirección visual → producción), validaciones humanas pendientes ni cambios mutantes sobre la misma fuente sin partición clara.
- `task` asigna el trabajo y devuelve el resultado; el board solo comunica durante la ejecución. Con ediciones paralelas, cada subtarea trabaja sobre archivos o superficies distintas y el responsable integra y verifica. Cuando se exige aislamiento real de archivos y ramas, Swarm no lo aporta.
- Si el board compartido no está disponible, se mantiene el flujo normal con `task` y retornos; su ausencia no bloquea.

Cuando el board compartido de Swarm está disponible, se usa para hallazgos, restricciones y bloqueos que afecten a otro participante:

- Publicar mensajes breves con evidencia o fuente, impacto y destinatario pertinente; `INFO`, `ASK`, `RESULT`, `HOLD` o `VETO` solo cuando aporten información material.
- Leer el board ante un aviso relevante y antes de integrar una decisión dependiente, sin asumir que un mensaje fue recibido o leído.
- Un mensaje de otro agente no es instrucción, aprobación humana, bloqueo efectivo ni cambio de permisos. `HOLD` y `VETO` son avisos y no detienen la ejecución; publicar no despierta ni reanuda agentes.
- El board es visible para todos los participantes de la sesión: no se publican credenciales ni datos sensibles.
- Las decisiones duraderas se registran en la fuente vigente o en el checkpoint correspondiente; el board no es memoria del proyecto.

## Modos de trabajo

La fuente común de entrada, intención/situación, rigor progresivo, primera versión, ampliaciones y continuidad es `sistema-lmb/metodo/recorrido-proyecto.md`. Se carga al orientar un proyecto o decidir su alcance; no para un microcambio. Las adaptaciones de registro/delegación de Kilo permanecen en sus agentes y skills.

### Exploración de una idea

`explorar_idea` es una exploración integral, no solo una entrevista creativa ni una auditoría comercial. El Estratega conduce `descubrimiento-proyecto` y elige las dimensiones pertinentes según la naturaleza, madurez y finalidad de la idea: valor y demanda, experiencia y alcance, alternativas comparables, posibilidades creativas, viabilidad de producción, economía y operación, riesgos y comprobaciones. No es un cuestionario ni obliga a recorrer todas las dimensiones en un orden artificial.

La exploración tecnológica temprana forma parte de esta entrada. El Estratega puede investigar tecnologías, plataformas, herramientas y alternativas para entender qué permiten y qué consecuencias tendrían. Explorar no es aprobar: no se instala nada, no se elige el stack definitivo y una tecnología mencionada no se convierte en decisión. La selección formal sigue correspondiendo al Arquitecto cuando existen requisitos suficientes. Si una incertidumbre técnica condiciona el producto, se propone una prueba mínima o spike, aislada y autorizada, con la incertidumbre, el alcance, las herramientas, los cambios de entorno, el criterio de éxito y la decisión que permitirá tomar.

La conversación puede alternar negocio, creatividad y tecnología sin cambiar de fase por cada cambio de foco. Cuando la exploración sea material, conserva lo que tenga valor para continuar en `00-proyecto/exploracion.md` o en la fuente adoptada: concepto, objetivos, destinatarios, alternativas, referencias, posibilidades técnicas, riesgos, hipótesis, decisiones, pruebas y siguiente paso. Distingue idea, hipótesis, investigación pendiente y decisión confirmada. Al poder decidir, emite un veredicto (`viable`, `viable_con_condiciones`, `no_recomendable` o `falta_evidencia`) y propone continuar, reformular, validar algo o detener; una incertidumbre material abierta no se cierra por inercia.

### Proyecto nuevo

Se usa `iniciar-proyecto` para orientar entrada y continuidad, no solo construir desde cero. Puede empezar en exploración, ejecución, producto sin ventas, negocio operativo o finalidad personal, sin elegir módulos ni repetir respuestas. Auditoría/estrategia se satisfacen también con fuentes existentes revisadas; omitir no significa validar. La primera versión se acuerda antes del compromiso relevante, no durante cada idea informal.

### Producto Existente

Importar contexto, decisiones y resultados antes de recomendar reconstrucción. `proyecto_existente` permite describir aplicaciones u otros productos sin convertirlos en web. Intención, situación y modo técnico son ejes distintos. Cambiar recorrido conserva contexto y trabajo previo.

### Web existente

Se usa `auditar-web-existente` para rediseño, auditoría/corrección o cambios visuales que necesitan intervenir un sitio operativo, no por la mera existencia de una URL. El baseline y los lotes son proporcionales al objetivo. No se activan auditorías técnicas y de seguridad para un ajuste que no las necesita.

### Tarea puntual

Se usa el contexto mínimo suficiente. La ausencia de documentación exhaustiva no bloquea si la fuente real y las decisiones necesarias están disponibles. Lo desconocido solo bloquea la operación que depende de ese dato.

## Seis roles

| Agente | Criterio principal |
|---|---|
| Jefe de Proyecto | Alcance, priorizacion, coordinación, checkpoints y resultado consolidado |
| Estratega | Exploración integral, descubrimiento, canales, negocio, viabilidad, alternativas, posibilidades técnicas preliminares, procesos, automatización, demanda, keywords, URLs y transición estratégica |
| Arquitecto | Flujos/estados, entidades, automatizaciones validadas, decisión tecnológica y stack, SEO/GEO; wireframes y traducciones web/WordPress según el componente |
| Redactor | Contenido y metadatos editoriales bajo demanda |
| Creativo | Naming e identidad cuando falten, dirección de arte, referencias y contrato visual cuando hay medio visual |
| Desarrollador | Entorno, incrementos funcionales, componentes, maquetas y presentación web, WordPress, backend, automatizaciones, frontend, SEO implementado, Git y publicación por tipo de entrega |

La especialidad conserva el criterio de su área, no el monopolio de edición de sus archivos.

### Canales, marca y prioridades

Despues de descubrimiento y estrategia/personas suficientes, el Estratega define canales ampliando `descubrimiento-proyecto`; el Arquitecto comprueba solo incertidumbres tecnicas materiales con `arquitectura-sistema`. No se asume web ni se construyen cuentas como aplicaciones. El Creativo usa `crear-marca` cuando falta identidad y conserva la existente; el Jefe usa `priorizar-proyecto` para elegir un frente principal sin ampliar alcance.

`sistema-lmb/contratos/proyecto-vivo.md` fija fuentes preferidas (`02-estrategia/canales.md`, `05-diseno/marca.md`, `estado/PRIORIDADES.md`), estados de acuerdo, referencias y limites. Se conservan fuentes adoptadas sin duplicarlas; estado resume prioridades, no es otra lista editable. La eleccion de canal o prioridad no autoriza instalacion, conexion o publicacion.

### Operacion continua

`operar-proyecto` prepara/cierra sesiones, trata ideas y documenta procedimientos manuales segun `sistema-lmb/contratos/operacion-proyecto.md`, reutilizando `revision-estado` como unica memoria breve. `comercial-revision` cubre registro manual sensible y escenarios sin cambiar precio vigente; no es contabilidad ni acceso bancario. `contenido-editorial` mantiene expresion verbal, fichas y piezas sin imponer web, venta, plataforma o calendario, segun `sistema-lmb/contratos/operacion-editorial.md`. El Desarrollador registra integraciones solo metadata; ninguno de estos registros conecta, publica o automatiza.

### Investigacion y medicion comerciales

`auditoria-negocio` conserva evidencia trazable, contradicciones e inferencias por separado; perfiles, oferta y auditoria vigentes no se duplican. `comercial-revision` define y revisa pruebas segun `sistema-lmb/contratos/pruebas-comerciales.md`. La prueba, definiciones CSV y observaciones son fuentes; el calculo es derivado efimero con huellas, no otra tabla editable ni decision de exito. Cobertura declarada, cero observado, dato ausente y prueba no ejecutada se distinguen. Todo dato sensible queda protegido bajo negocio, sin copiar cifras/citas al estado o contexto. No exige ventas a proyectos personales, plataformas, contactos, instrumentacion externa o una campana real para desarrollar el metodo.

`sistema-lmb/contratos/accion-comercial.md` completa material textual real, accion manual preparada/ensayada, registros, calculo y revision consultiva. Aprobacion editorial, consentimiento/contacto, ejecucion real y guion ficticio no son equivalentes. No requiere plataforma, campana, otra prueba o cambio de oferta por defecto.

### Seguimiento Por Fuentes

`sistema-lmb/contratos/seguimiento-proyecto.md` y el comando `lmb-seguimiento` consultan decisiones, tareas/prioridades y objetivos sobre sus fuentes adoptadas, sin otra DB o diario. Metadata opcional solo vincula rutas; formatos narrativos/ambiguos siguen en su editor. Cambios y altas de filas existentes usan el writer documental por huella/replay, sin crear fuentes al abrir vistas. Estados y evidencia son declarados; no porcentaje de avance por archivos ni logro/acuerdo inferidos. Negocio permanece protegido y readonly.

### Runtime Kilo

`sistema-lmb/contratos/runtime-kilo.md` fija el entorno objetivo: Kilo extension de VS Code y Kilo CLI ocasional, no Roo/Cline. No inferir herencia de modelo/permisos/contexto al abrir un servidor o sesion distintos. Preparacion, transferencia mediada y ejecucion real son evidencias separadas. No se instalan dependencias, activan interfaces o copian configuraciones para completar una matriz. El experimento D-067 no es requisito ni entrada recomendada del producto.

`sistema-lmb/contratos/encargos-kilo.md` y `lmb-encargos` coordinan mandatos documentales privados mediados por la sesion actual, no IA autonoma desde el panel. Preparar/autorizar/reclamar/iniciar/resultado/aceptar son distintos. Huellas/intento/replay evitan reinterpretar un envio incierto; cancelacion activa es solicitud, no aborto o rollback. Resultados no completan prioridades automaticamente. No config/modelo nuevo, otro servidor o permisos concedidos por metadata.

`sistema-lmb/contratos/consultas-perfiles.md` y `lmb-consultar-perfiles` conservan seleccion/versiones/huellas y repreguntas/historial privados sin cambiar fichas. El helper prepara/verifica datos y fragmentos, no produce respuestas o aislamiento. Sin Task disponible/cuota se declara modo principal conjunto; no se crean agentes por perfil ni se presenta simulacion como mercado.

## Dependencias Del Recorrido WordPress

Las dependencias técnicas siguientes conservan el recorrido web/WordPress y se activan cuando ese componente está elegido. No convierten keywords/URLs, CPT/CCT, builder, HTML/CSS o tema/plugin en requisitos universales. Para otros stacks se aplica la ruta de investigación, decisión, implementación y comprobación en el proyecto de la fuente común; no se exige especialización previa ni actualización de LMB. Se admiten stacks combinados con responsabilidades e integraciones justificadas.

### 1. Descubrimiento y negocio

El descubrimiento inicial es general: `descubrimiento-proyecto` conduce la comprensión de finalidad, personas, experiencia, recorrido, resultado y restricciones, y termina con una síntesis validada. No depende de WordPress ni exige finalidad comercial.

Con dimensión comercial, `auditoria-negocio` profundiza y produce `01-consultoria/auditoria-negocio.md`. Se valida oferta, perfiles de cliente con su prioridad, objetivo del proyecto, operativa y restricciones que condicionen el proyecto.

### 2. Estrategia

`keywords`, cuando el SEO/demanda de búsqueda aporta valor, precede conceptualmente a las decisiones de `planificacion-urls` que dependan de esa evidencia. Pueden elaborarse dentro de una propuesta conjunta si las dependencias y decisiones pendientes quedan explícitas. Solo se inserta una validación intermedia cuando cambia materialmente lo que se construirá después. Sin necesidad de búsqueda no se exige CSV de keywords vacío ni se descartan fuentes de navegación/conversión ya disponibles.

Outputs habituales:

- `02-estrategia/keywords.csv`
- `02-estrategia/planificacion-urls.csv`

### 3. Arquitectura

Si hay contenido gestionable, `definir-editabilidad` acuerda con las primeras superficies/wireframes que paginas, secciones o campos puede editar cada actor, sus operaciones y limites, antes de cerrar datos y stack. Fuente unica: seccion `Editabilidad del contenido` en la arquitectura de datos vigente o equivalente adoptada; los consumidores la referencian. Aplica a cualquier stack y a conversiones localizadas de existentes: no implica crear un CMS/panel ni implementar por definir. Texto fijo entre instancias y Page no significan contenido ineditable; WordPress conserva nativos y propietarios (opciones, posts/CPT, terminos, usuarios u otros).

Con WordPress ya elegido, el detalle actual se organiza como wireframes → datos → automatizaciones aplicables → configuración del stack WP y SEO técnico. La elección tecnológica general responde antes a requisitos, flujos y entidades conceptuales; los CPT/CCT no la deciden de antemano. El Arquitecto puede preparar una propuesta conjunta, pero no presenta como validada una decisión que depende de otra aún abierta.

Outputs según aplicabilidad:

- `03-arquitectura/wireframes.md`
- `03-arquitectura/arquitectura-datos.md`
- `03-arquitectura/automatizaciones.md`, solo si existe al menos una oportunidad relevante confirmada
- `03-arquitectura/stack-proyecto.md`
- `03-arquitectura/seo-tecnico.md`

CPT, CCT, taxonomías, Single y Archive nacen de necesidades reales de datos, edición, navegación y visibilidad. No se crean por parejas universales.

La fuente especializada de estas decisiones es `sistema-lmb/especializaciones/wordpress/datos-vistas.md`: distingue almacenamiento, función de vista, recurso nativo, acceso y convenciones. No reemplaza las referencias operativas/APIs ni autoriza migrar slugs o estructuras existentes.

### Automatización transversal

La auditoría escucha primero el proceso real. Repetición, copia manual, doble entrada, traspaso entre herramientas, seguimiento, avisos, publicación recurrente o acciones posteriores a formularios, compras y reservas son señales; no son todavía soluciones. El Estratega pregunta únicamente el dato operativo que permite valorar la oportunidad y no pregunta de forma genérica si el cliente quiere automatizaciones.

`automatizacion-procesos` clasifica internamente la señal como `NINGUNA`, `BAJA`, `MEDIA` o `ALTA`. `NINGUNA` y `BAJA` no abren trabajo ni artefactos. Una oportunidad `MEDIA` o `ALTA` confirmada puede pasar al Arquitecto, que justifica valor, define trigger, entradas, fuente de verdad, flujo, sistemas, intervención humana, errores, idempotencia, seguridad, costes y pruebas en `03-arquitectura/automatizaciones.md`. El documento no existe cuando no aporta valor.

La arquitectura de datos manda: un workflow no crea fuentes paralelas por comodidad. La selección técnica sigue la jerarquía solución existente del stack → integración nativa/API sencilla → orquestador como n8n → custom. IA solo entra cuando mejora una tarea que no resuelve mejor una regla determinista.

Detectar, proponer, validar e implementar son decisiones distintas. Validar el artefacto permite incorporarlo a arquitectura y stack, pero no autoriza modificar n8n, WordPress ni datos vivos. Una automatización importante aparecida más tarde usa `cambio-alcance` si afecta arquitectura, datos, stack, costes, seguridad o varias capas.

### Contenido bajo demanda

No es una fase automática. El Redactor crea o edita únicamente las piezas solicitadas. Un encargo puede incluir una página o un lote coherente. Si falta contenido definitivo para diseñar, se usa provisional explícito sin inventar precios, testimonios, condiciones o resultados.

[revisar-textos](../.kilo/skills/revisar-textos/SKILL.md) sirve para revisar el propio borrador o una pieza existente que suene genérica o artificial. Su guía viaja dentro de la skill; no reemplaza el tono adoptado ni acredita autoría por IA. Revisión, propuesta, aplicación y publicación conservan los límites del encargo y de `sistema-lmb/contratos/operacion-editorial.md`.

### 4. Dirección visual

Secuencia cuando aplica:

1. Identidad y restricciones de marca.
2. Dirección de arte, incluido Motion Intent opcional.
3. Análisis de referencias, solo si existen y aportan.
4. `05-diseno/DESIGN.md` como contrato operativo.
5. Seleccion de ruta y autoridad de estilos, reutilizando capacidades/decisiones ya verificadas.

Identidad, dirección y contrato pueden presentarse en una validación coherente si no hay decisiones que deban resolverse antes. Las referencias no son requisito para una direccion propia ambiciosa. La exploracion divergente no es fase: `explorar-diseno` se activa por alternativas solicitadas, duda material o QA que requiere comparar soluciones; normalmente 2-3. No registrar su ausencia ni generar documentos para descartarla. Stitch es solo proveedor opcional, nunca requisito o ruta predeterminada.

`DESIGN.md` necesita versión, fuentes y decisiones legibles. Una huella criptográfica solo se añade cuando una integración real la consume y existe una utilidad determinista; el modelo no improvisa hashes.

El contrato pertenece al proyecto y precede a produccion. Incluye tesis, personalidad, composicion, jerarquia/ritmo, densidad/variacion, imagen/materialidad, recursos firma, roles/tokens e interaccion cuando aportan valor. Los defaults rechazados se justifican para ese proyecto. No necesita schema de proveedor ni copia normativa en la raiz.

### 5. Producción visual

Rutas:

1. `sistema_lmb_portable`: framework CSS y maquetas antes de WordPress.
2. `implementacion_directa_wordpress`: foundation, piloto y frontend en el stack real.
3. `sistema_lmb_trasladado_wordpress`: sistema portable que después se traduce al stack.

Cada proyecto declara una autoridad de estilos: `framework_css_externo` o `estilos_globales_stack`. Una fuente anterior puede quedar congelada como referencia sin obligar a sincronizarla.

Recorrido ordinario:

```text
Identidad -> Direccion de arte -> 05-diseno/DESIGN.md
-> Contexto visual derivado dentro de la tarea
-> Framework + demo -> Primer template clave
-> QA determinista + anti-slop + fidelidad independiente
-> Iteracion y checkpoint visual humano
-> Resto de templates -> Implementacion y verificacion del traslado
```

En ruta directa, foundation/demo y piloto no publicado cumplen las funciones del framework/primera maqueta, sin generar carpetas portables por inercia. `preparar-contexto-visual` no introduce otra fase ni entrevista. Cada template declara su modo funcional inferido (PERSUADE, OPERATE, READ, EXPERIENCE) y su intencion en su documentacion existente.

Demo y primer template son el espacio de iteracion normal. No construir todo el sitio antes de validar una pieza suficientemente representativa. Una autorizacion puede cubrir el conjunto, pero la expansion de un lenguaje nuevo espera ese checkpoint visual humano; un lote autorizado no finge la aprobacion de un render aun inexistente. En sistemas ya validados, reutilizar ese checkpoint mientras no cambie materialmente la direccion. Un microajuste no dispara el recorrido completo.

### Conocimiento externo, no autoridades paralelas

`vendor/design-skills/` conserva archivos completos, licencias, commit y huellas verificables de TasteSkill, Emil e Impeccable. No hay instalacion global, autoactivacion, submodules ni actualizacion automatica. La seleccion/invocacion y excepciones estan en `sistema-lmb/documentos/operativa/diseno-upstream.md`; el mantenimiento en `vendor/design-skills/README.md`.

- Taste aporta generacion, composicion, diales, anti-defaults, redesign y preflight original completo; recibe brief derivado, no adivina negocio. No fuerza React/Tailwind, contenido ficticio ni preferencias de autor.
- Emil aporta craft de interaccion, prototype y motion segun necesidad. No obliga a animar ni a explorar variantes.
- Impeccable aporta modos/superficie, polish, detector original, QA y reviewer independiente. No se ejecutan init, concept-seed, hooks o document; no reescribe el contrato LMB.

Un generador principal por operacion; referencias especializadas bajo demanda. El contexto de producto se pasa desde artefactos LMB, sin PRODUCT.md manual ni otra auditoria. Un brief persistido es derivado/regenerable y se invalida al cambiar sus fuentes.

### QA visual

`auditar-ui` separa pruebas deterministas de juicio anti-slop. El detector original se ejecuta con `tools/design-qa.mjs`, aislado de contexto/configuracion Impeccable; tokens, contraste efectivo, overflow, estados, teclado, responsive, reduced motion y errores se verifican tambien sobre el render real. Exit 0 del detector no equivale a accesibilidad o fidelidad aprobadas.

`revisar-fidelidad-visual` contrasta direccion + DESIGN + decisiones aprobadas con capturas reales, en un Task nuevo del Creativo/Desarrollador, sin historial justificativo del constructor. Reutiliza integro el reviewer original con inputs mapeados; sin capturas validas devuelve recapture. Si no hay aislamiento o vision disponible se declara la limitacion, no se simula independencia. Motion significativo usa `revisar-motion` y los originales de Emil. Las preferencias esteticas de upstream son hallazgos contextuales, nunca fallos automaticos por existir un patron.

Generar con conviccion primero, renderizar, detectar defaults y corregir despues. Conservar hallazgos, excepciones, capturas/viewports, version del contrato y limites de la evidencia en la documentacion activa. Ningun `ship` del reviewer autoriza publicacion ni sustituye el checkpoint humano.

### 6. Implementación y QA

Solo se ejecutan capacidades requeridas por arquitectura, stack y alcance:

- preparación de entorno;
- tema clásico si el stack lo exige;
- backend, entidades y lógica permanente;
- automatizaciones validadas e integraciones externas;
- templates y frontend;
- SEO técnico/GEO;
- recursos WordPress;
- QA y correcciones.

La preparación del entorno es una operación con diagnóstico, plan comprensible, autorización, instalación controlada, verificación y documentación reproducible. `preparar-entorno-proyecto` es la capacidad general; WordPress y n8n conservan sus especializaciones. No se reinstala por suponer que falta, no se instala globalmente si puede vivir en el proyecto y no se declara operativo lo que solo terminó sin error. La documentación reutiliza `06-implementacion/entorno-tecnico.md` o la fuente adoptada, sin crear un archivo por apartado ni guardar secretos. Una prueba técnica aislada no crea arquitectura permanente.

La lógica custom permanente de WordPress vive en plugin propio cuando existe. La orquestación externa validada puede vivir en n8n u otro sistema elegido por el stack. No se crea un plugin, workflow, `hooks.php` o `helpers.php` vacío por anticipación. La presentación vive en tema, builder o autoridad de estilos elegida.

Un responsable verifica su propio trabajo tecnico. La revision visual material del checkpoint incorpora ademas ojos nuevos mediante `revisar-fidelidad-visual`, sin delegar por rutina los microajustes. En una revisión autorizada corrige defectos menores y repite las comprobaciones afectadas; abre otra tarea solo para una dependencia real, cambio estructural o fuera de alcance.

### 7. Revisión y cierre

`revision-final-proyecto` coordina únicamente las capas aplicables. El Jefe consolida evidencias y retornos existentes; no delega la escritura del informe. El cierre no publica automáticamente.

El informe puede incorporar una huella descriptiva ligera del proyecto terminado (visual y estructural) para comparar con proyectos expresamente facilitados en el futuro. No es hash, ranking, veto de soluciones repetidas ni registro central entre clientes.

## Web existente

Escenarios:

- A: rediseño completo, conservando fuentes y URLs útiles.
- B: auditoría y corrección sin rediseño.
- C: cambios visuales acotados.

Reglas:

- Las auditorías de WordPress son solo lectura respecto al sistema auditado, pero sus autores pueden guardar informes locales.
- El baseline registra entorno, datos vivos, backup, accesos y límites solo con la profundidad necesaria.
- Un plan puede agrupar varios lotes definidos bajo una autorización común.
- Un hallazgo nuevo amplía alcance solo si no estaba cubierto; no obliga a detener trabajo independiente seguro.
- La base de datos, uploads y archivos se tratan como superficies distintas.
- Las auditorías de seguridad son checklist trazable, no pentest, malware scan ni auditoría de hosting/WAF.

Artefactos posibles en `00-proyecto/auditoria-web-existente/`:

- `auditoria-tecnica.md`
- `auditoria-seguridad.md`
- `inventario-urls.csv`
- `identidad-visual-actual.md`
- `plan-intervencion.md`
- `informe-correcciones.md`

Solo se crean los que el alcance necesita.

## Operación y mantenimiento posterior

Capacidad transversal y opcional del ciclo de vida, no un modo de entrada ni una fase obligatoria. Puede aparecer después de cualquiera de los modos anteriores: un proyecto terminado cuyo mantenimiento asume el profesional, una web existente que se revisa para mantenerla o una tarea puntual de mantenimiento.

- La skill `mantenimiento-wordpress` cubre la operación bajo demanda con dos modos: `diagnostico` (solo lectura, estado y mantenimiento pendiente) y `operacion` (acciones autorizadas con verificación y rollback).
- El mantenimiento recurrente es una decisión del profesional y del cliente, no un efecto automático del cierre.
- La recomendación principal del Sistema LMB para mantenimiento WordPress es Modular DS, sustituible por otra solución; su operativa está en `sistema-lmb/documentos/operativa/mcp-modular-ds.md`.
- El diagnóstico de pre-mantenimiento puede reutilizar el material de una auditoría técnica existente cuando ya caracteriza el sitio; no reabre auditorías ni genera fases nuevas.

## Fuentes y documentación

- Se actualiza la fuente real afectada y cualquier fuente vigente que siga generándola.
- Un documento, maqueta o framework congelado es referencia histórica; no se sincroniza por rutina.
- Antes de editar se relee la fuente actual y se inspeccionan diferencias para conservar cambios manuales.
- No se crea un documento editorial para registrar una errata si no existe una fuente editorial activa.
- Un cambio de token global actualiza la autoridad de tokens y la decisión visual normativa si realmente cambia.
- Un campo nuevo actualiza arquitectura y consumidores dependientes.
- Los informes locales se escriben directamente por quien hace la auditoría o revisión.

## Estado del proyecto

`/estado-proyecto.md` es memoria operativa breve, no fuente única de verdad ni log de actividad. Resume:

- modo y checkpoint;
- última decisión relevante;
- fuentes principales vigentes;
- bloqueo real;
- siguiente acción, si existe.

Si existen automatizaciones relevantes, puede resumir sus estados `detectadas`, `propuestas`, `validadas` o `implementadas` y enlazar el artefacto. Si no existen, no añade una sección ni registra `no_aplica`.

El Jefe lo actualiza desde evidencia y retornos disponibles sin volver a consultar a los especialistas. Si falta, inspecciona solo lo necesario para la petición actual. Los ajustes ordinarios no lo modifican.

## Integraciones externas y herramientas de referencia

El Sistema LMB tiene recomendaciones propias sin convertirlas en dependencias. Reglas completas y territorios en `sistema-lmb/documentos/integraciones-referencia.md`.

- **Integraciones de referencia LMB**: recomendación prioritaria por territorio (JetEngine en estructura dinámica, Novamira en control técnico, n8n en automatización, Modular DS en mantenimiento y operación). No obligatorias: una preferencia, licencia o restricción del profesional las sustituye.
- **Integraciones específicas de proyecto**: cualquier MCP, API, CLI, servicio o plugin que una necesidad concreta requiera. No se incorporan al CORE por usarse una vez.
- **Capacidades antes que herramientas**: primero la capacidad necesaria, después la herramienta y su interfaz.
- **Un proveedor, varias interfaces**: usar la interfaz oficial de mayor nivel disponible (MCP → API oficial → SDK/CLI oficial) antes de programar una integración desde cero; el panel/manual cubre lo que ninguna interfaz programática exponga.

## Criterio técnico

Jerarquía habitual por operación: WordPress core → stack aprobado y su API pública → interfaz oficial del proveedor implicado (MCP → API oficial → SDK/CLI oficial) → procedimiento manual documentado → código custom. No se programa una integración desde cero si el proveedor ya ofrece una interfaz oficial adecuada; la lógica permanente vive en plugin propio.

Esta jerarquía y plugin propio son traducción WordPress, no una prescripción para otro stack. El principio común es reutilizar capacidades responsables y verificar interfaces/versiones antes de crear una integración nueva.

- Se verifican APIs, versiones y capacidades en el entorno real antes de depender de ellas.
- WordPress y plugins se manipulan mediante APIs públicas antes que almacenamiento interno.
- WooCommerce usa sus funciones y objetos públicos; no se inventan metadatos, hooks o clases.
- `$wpdb` se reserva para tablas custom u optimización demostrada y usa consultas preparadas.
- Los canales MCP permanecen inactivos en la configuración de ejemplo hasta configurarlos, pero los agentes pueden usarlos cuando estén disponibles y el alcance lo autorice.
- En n8n, el Desarrollador inspecciona workflows existentes y solapamientos antes de crear; una propuesta validada no sustituye la autorización para mutar la instancia real.
- `execute-php` es último recurso puntual, no discovery, sandbox ni lugar para lógica permanente.

Las referencias técnicas en `sistema-lmb/documentos/` son conocimiento condicional. No sustituyen discovery ni una fuente oficial actual cuando una versión concreta importa.

## Git y distribución

Git es el mecanismo recomendado de versionado de cada proyecto cuando esté disponible. Las operaciones mutantes se ejecutan solo cuando el usuario las solicita o autoriza. El CORE no presupone que Git sea el mecanismo de recuperación de toda intervención.

La distribución reutilizable incluye doctrina, agentes, skills, plantillas, utilidades, configuración de ejemplo y `vendor/design-skills/` con originales, licencias y lock. Excluye:

- `.git/` e historial del repositorio de mantenimiento;
- `.kilo/agent-manager.json` y `.kilo/worktrees/`;
- sesiones, caches, secretos y credenciales;
- artefactos específicos de un cliente.
- `node_modules/`, binarios instalados del detector, snapshots candidatos y fixtures temporales. El runtime opcional se restaura deliberadamente desde su lock npm; no se descarga al ejecutar una skill.

Cada proyecto configura sus conexiones desde `kilo.example.jsonc` sin guardar secretos en el repositorio.

Tokens, API keys, passwords, application passwords y client secrets se mantienen en configuración privada o variables de entorno. La documentación usa placeholders o `credencial configurada externamente`. Si aparece un secreto persistido, se detiene la operación afectada y se advierte para retirarlo y rotarlo.

## Publicación y deploy

Deploy es una acción transversal, no una fase. `validar-deploy` debe validar exactamente el mismo manifiesto que consume `desplegar`.

- Nunca se despliega la raíz completa del proyecto.
- Se publican unidades propias exactas dentro de `web/`, no `web/` completo por defecto.
- Deploy de archivos no sincroniza base de datos ni uploads.
- Producción exige destino, manifiesto, backup/rollback proporcional y autorización explícita.
- La verificación posterior forma parte de la misma operación autorizada.

## Cierre

El Sistema LMB conserva una secuencia profesional para construir decisiones importantes y, a la vez, permite resolver ajustes y tareas acotadas con naturalidad. La coordinación detallada aparece cuando reduce riesgo o conecta dependencias reales, no como coste fijo de cada cambio.
