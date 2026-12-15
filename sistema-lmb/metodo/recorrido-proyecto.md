# Recorrido comun del proyecto

Fuente comun de entrada, primera version y continuidad. Se aplica por necesidad; no es un cuestionario ni obliga a recorrer todas las capacidades. Registro de agentes, herramientas y permisos pertenece al adaptador del entorno.

## Proyecto, canal y operacion

Un **proyecto** es el negocio o la marca entera, no solo su web o su app. Incluye canales —web, tienda, app, redes, newsletter— y su operacion: estrategia, marca, finanzas, editorial, decisiones, prioridades, integraciones y estado. No existe un proyecto «finalizado»: hay construccion y operacion sobre el mismo proyecto.

Una carpeta por proyecto; los canales de codigo viven dentro. Los canales que son cuentas (redes, newsletter) no crean carpeta: son fichas, workflows e integraciones. Un canal con repositorio o despliegue propio puede vivir fuera y se registra por ruta autorizada; no se usan junctions ni se copia su configuracion.

Estado y continuidad no son el proyecto completo: resumen lo vigente y remiten a sus fuentes.

## Entrada y contexto

1. Distinguir ajuste directo, tarea acotada y cambio estructural. Un microcambio claro no activa alta, estrategia completa ni contrato de version.
2. Leer estado y fuentes pertinentes disponibles dentro del acceso autorizado. Importar lo conocido con sus referencias, decisiones y dudas; no exigir renombrar documentos ni repetir respuestas. Estado resume, no sustituye esas fuentes.
3. Entender intencion, situacion y finalidad personal/comercial. Inferir y explicar brevemente el recorrido cuando sea evidente. Preguntar solo por un hueco que cambie la siguiente decision, en lenguaje corriente.
4. El descubrimiento inicial es general e independiente del stack: lo conduce el Estratega con `descubrimiento-proyecto` y termina con una sintesis validada, no con una recomendacion de prototipo. La auditoria comercial (`auditoria-negocio`) profundiza solo la dimension comercial que exista y falte. Ambos pueden satisfacerse con evidencia existente y una revision breve; no equivalen a generar o validar documentos completos. Una excepcion explicita conserva lo no contrastado.
5. Revisar fuentes autorizadas antes de pedir datos manuales. Proponer conexion, exportacion o procedimiento manual cuando ayude a decidir, explicando utilidad, acceso, esfuerzo y limites. No instalar herramientas por costumbre ni explorar cuentas ajenas.

| Intencion | Intervencion inicial | Evitar |
|---|---|---|
| `explorar_idea` | Escuchar, alternativas, viabilidad, exploracion tecnologica preliminar y una comprobacion pequena si hace falta; veredicto y salida | Construir por defecto, exigir cifras, elegir stack, instalar o cerrar antes de resolver una incertidumbre material |
| `construir` | Resultado, canales necesarios, riesgo principal, primera version y prueba acotada | Ampliar funciones antes de acordar limites |
| `proyecto_existente` | Importar contexto, activos y baseline real; decidir continuar, mejorar, redisenar o migrar | Rehacer por defecto, asumir el estado o escribir sin alcance |

La finalidad (`personal`/`comercial`) es un atributo, no una intencion de entrada: se pregunta solo si cambia una decision. Vender o mejorar un negocio existente son objetivos que aparecen dentro de `construir` o `proyecto_existente`, no puertas separadas.

Intencion no es modo tecnico: `proyecto_nuevo`, `proyecto_existente`, `web_existente` describen lo existente y el tipo de intervencion; `no_confirmado` no equivale a inexistencia. `tarea_puntual` sigue existiendo como ajuste interno dentro de un proyecto, no como forma de empezar. Una web operativa no obliga a auditar/redisenar el sitio si la necesidad es vender o resolver un cambio concreto. Una aplicacion existente puede no tener web. Conservar modos antiguos validos sin migracion masiva.

Exploracion, propuesta y acuerdo son distintos. Una idea no modifica alcance ni autoriza ejecucion. Una peticion clara de aplicar cubre las ediciones y comprobaciones reversibles normales de su alcance; no pedir permiso por archivo. Produccion, contactos externos, cobros, datos vivos, borrados relevantes y acciones irreversibles mantienen autorizacion especifica.

## Exploracion de una idea

La exploracion es integral y selectiva: valor y demanda, experiencia y alcance, creatividad, alternativas comparables, viabilidad de produccion, economia y operacion, riesgos y comprobaciones. No es un cuestionario ni obliga a un orden. El Estratega elige que dimension necesita profundidad segun la idea, su madurez y su finalidad; en un proyecto personal no se fuerza venta ni economia.

La tecnologia puede investigarse desde el inicio para comprender posibilidades, limitaciones y consecuencias. Explorar no es decidir ni instalar: no se elige stack por mencion, no se instala por curiosidad y una opcion explorada no se presenta como aprobada. La seleccion formal corresponde a arquitectura con requisitos suficientes. Si una incertidumbre tecnica material impide decidir, se propone una prueba acotada o spike, aislada y autorizada, con criterio de exito y decision asociada.

Cambiar temporalmente de foco entre creatividad, negocio y tecnologia no cambia la fase ni el alcance; se conserva el hilo y se vuelve. Cuando la exploracion sea material, su registro vive en `00-proyecto/exploracion.md` o en la fuente adoptada, separando idea, hipotesis, investigacion pendiente y decision confirmada. Al poder decidir, emite veredicto y propone continuar, reformular, validar algo o detener. Una incertidumbre abierta se resuelve con comprobacion o `falta_evidencia`, no con un cierre forzado.

## Proactividad y opciones

El sistema guía; no espera pasivamente a que el usuario lo pida todo. Por defecto:

1. Proponer el siguiente paso útil, no solo responder a lo preguntado.
2. Ofrecer normalmente 2-3 opciones reales —incluidas las que el usuario no ha nombrado—, explicar ventajas, inconvenientes, coste y riesgo, y recomendar una con su motivo.
3. Preguntar cuando la respuesta cambie la decision siguiente, en lenguaje corriente, y ofrecer ejemplos o alternativas cuando el usuario no sepa responder.
4. Ofrecer ayuda concreta para ejecutar lo elegido: preparar la herramienta, instalar con guia, configurar o probar. Instalar, conectar o ejecutar requiere autorizacion.
5. Declarar supuestos e incertidumbre y no convertir una sugerencia en decision.

Proponer no es interrogar ni imponer: no inventar necesidades, no repetir preguntas resueltas y no forzar una opcion. Explorar alternativas es deseable; el miedo a lo desconocido se reduce explicando con claridad, no ocultando complejidad.

## Descubrimiento y suficiencia

El Estratega conduce el descubrimiento mientras quede un hueco que cambie la decision siguiente. Reevalua tras cada respuesta: una preferencia (por ejemplo «investigar misterios») no cubre por si sola finalidad, destinatario, recorrido y resultado. La recogida termina cuando puede presentar una sintesis util y validable; continuar no es «cubrir diez preguntas» ni detenerse es «ya hay un prototipo que proponer». Entender, recomendar y acordar son distintos: solitario, duracion, exclusiones o papel de funciones son propuestas hasta acuerdo.

## Esfuerzo y modelo

Para planes grandes, cambios de fase o bloqueos reales, considerar el tipo de esfuerzo y el modelo disponible según `sistema-lmb/documentos/operativa/modelos-ia.md` y la skill `elegir-modelo`.

Regla de presentación: **cuando se proponga un plan o una lista larga de tareas, incluir el esfuerzo/modelo recomendado por bloque o grupo de tareas**, con una línea breve y su motivo. No se repite por cada microtarea ni se exige en tareas mecánicas.

No es una comprobación rutinaria ni una norma por mensaje: se decide al planificar y entre bloques. Un cambio de modelo no cambia alcance, permisos ni decisiones.

## Profundidad y cambio de recorrido

Adaptar el rigor al compromiso, no a un numero de mensajes. Durante brainstorming aceptar desconocimiento y explorar sin cifras prematuras. Antes de comprometer semanas, dinero u operacion explicar que se arriesga y acordar resultado, limite y revision. Las cifras sugeridas son propuestas/escenarios hasta que se acuerden; no hechos.

Estados de capacidad: `previsto`, `activo`, `diferido`, `no_aplicable`, `omitido_expresamente`, `completado`. Registrar solo capacidades que condicionen la decision actual; no crear una lista de ausencias. Omitir no valida: conservar motivo, deuda y efecto sobre el siguiente paso. La seleccion avanzada es opcional, nunca requisito de entrada ni forma de saltar permisos o integridad.

Cambiar de explorar a ejecutar, vender o mejorar conserva contexto, decisiones y artefactos. Recuperar pendientes pertinentes; no borrar trabajo por desactivar una capacidad. Si falta una dependencia, reutilizar evidencia, proponer comprobacion minima o registrar excepcion antes de consumirla como cierta. Ideas futuras quedan separadas del alcance activo, sin backlog obligatorio por cada ocurrencia.

## Ritmo y proporcion

La respuesta se ajusta al momento de trabajo: conversacion exploratoria breve, investigacion profunda cuando se pide, documento cuando hay que validar una decision. No convertir toda conversacion en un informe ni toda pregunta en un tutorial.

En sesiones en directo o trabajo compartido se puede alternar conversacion con referencias reales, comparacion de soluciones, consulta de documentacion, analisis visual, pequenas comprobaciones y debate. Avanzar por acciones y resultados observables, no por volumen de documentos. No imponer una agenda rigida ni un espectaculo; explicar brevemente una herramienta nueva a quien observa, sin exigir que la conozca. Una simulacion de conversacion no es una prueba funcional de herramientas reales.

## Primera version y salida

Cuando falte, resolver canales tras descubrimiento y estrategia/personas suficientes: el Estratega amplia `descubrimiento-proyecto`, con `arquitectura-sistema` solo para incertidumbre tecnica material. `sistema-lmb/contratos/proyecto-vivo.md` fija fuentes y limites. Despues, crear identidad con `crear-marca` solo si hace falta, conservando la existente, y elegir siguiente frente con `priorizar-proyecto`. La app, una cuenta o una prueba manual pueden ir primero; no imponer web, naming nuevo ni un recorrido completo a toda tarea. Un plan de canales no autoriza instalacion, conexion o publicacion.

Antes de construir una version o incremento que comprometa recursos, reutilizar o acordar un contrato de alcance. Para una tarea acotada basta su encargo si ya cubre lo necesario. Fuente preferida: seccion vigente del proyecto o `00-proyecto/primera-version.md` desde `sistema-lmb/plantillas/plantilla-primera-version.md`; no mantener ambas como editables para el mismo alcance.

Minimo: ID estable/version y estado de acuerdo, resultado a comprobar, destinatario prioritario, recorrido esencial de principio a fin, imprescindibles, exclusiones, dependencias, limite de esfuerzo/tiempo/inversion pertinente, prueba prevista, criterio de salida y fecha o condicion de revision. Conservar fuente de decisiones y evidencia; no rellenar desconocidos con cifras plausibles ni tratar un borrador como aprobado. Antes de inversion relevante resolver el limite que condiciona el compromiso.

Versionar al cambiar una decision material acordada. Conservar la decision anterior y el motivo en el historial existente del proyecto; el estado breve solo referencia la version vigente. Crear un nuevo ID para un alcance distinto, no por renombrar el archivo. No exigir contratos completos durante una conversacion exploratoria.

Criterio de salida: recorrido esencial comprobado, sin bloqueos criticos conocidos para el uso, destinatario pertinente accesible, promesa/condiciones explicables y modo de recoger/revisar resultados. Distinguir preparado para probar de prueba realizada y lanzamiento realizado. Prototipo, prueba privada, beta y publicacion tienen requisitos distintos, comprobados al llegar al canal.

No exigir panel administrativo, automatizacion total, todas las integraciones ni perfeccion visual salvo que sean necesarias para cumplir la promesa. Tampoco declarar listo un recorrido que no funciona. En personal se comprueba utilidad/uso, sin venta. Alcanzar salida no autoriza publicar ni contactar personas.

## Ampliaciones y coste de demora

Ante una idea nueva, aclarar si es exploracion, propuesta o cambio solicitado. Si altera alcance acordado, comparar: que resultado mejora, si bloquea la prueba, que esfuerzo/dependencia/riesgo incorpora y cuanto retrasa o desplaza la comprobacion prevista. Si el impacto es desconocido, identificar la comprobacion necesaria, no inventar estimacion.

Recomendar mantener, sustituir, posponer o revisar alcance. La decision material pertenece al usuario; una autorizacion explicita ya dada no se reconfirma por rutina. No incorporar automaticamente al MVP ni rechazar todo cambio. Tras acuerdo, versionar fuente y marcar dependientes para revision; no regenerarlos todos ni sincronizar referencias congeladas.

## Tecnologias y responsabilidades

Resultado/restricciones -> flujos, estados y entidades conceptuales -> tecnologia por componente -> representacion fisica e implementacion. Reutilizar stack y convenciones heredadas cuando sirvan. Se pueden combinar tecnologias si se justifica responsabilidad, fuente de datos, integracion, coste y mantenimiento de cada componente. Ningun framework, proveedor o sistema de estilos es default universal.

Con contenido gestionable, el Arquitecto activa `definir-editabilidad` junto a las primeras superficies/wireframes y acuerda actor, paginas/secciones/campos, operaciones y limites antes de cerrar datos y tecnologia. Registrar una seccion `Editabilidad del contenido` en la arquitectura vigente, no otra fuente ni un panel LMB. El mapeo fisico e interfaz se concretan segun el stack; tambien puede ser una conversion localizada de un existente. Una maqueta no acredita edicion/persistencia/permisos y el silencio no decide contenido fijo; continuar solo lo independiente sin fingir acuerdo. No exigir CMS/panel cuando el proyecto no lo necesita.

Sin especializacion LMB, el responsable investiga documentacion oficial/versiones y ejemplos mantenidos, registra opciones/motivo/fuentes/incertidumbre en el proyecto, implementa el incremento autorizado y comprueba pronto el recorrido mas incierto en el entorno objetivo. No exige actualizar LMB ni crea una guia global ficticia para poder empezar. Ante falta de herramientas, permisos o conocimiento verificable, comunica limite y alternativa; no simula ejecucion. Solo criterio repetido y comprobado se propone como especializacion reusable.

Antes de instalar o modificar el entorno, `preparar-entorno-proyecto` audita lo existente, presenta un plan comprensible, obtiene autorizacion, instala de forma controlada, verifica y documenta la reproduccion. Una instalacion terminada sin prueba no acredita funcionamiento. Las pruebas tecnicas aisladas no crean arquitectura permanente ni autorizan produccion; su entorno se separa del proyecto definitivo cuando corresponda.

Activar procedimientos tecnicos solo si corresponde su medio/stack. Sin WordPress elegido no usar arquitectura CPT/CCT, setup WP, builders o deploy WP como recorrido general. Con WordPress mantener su detalle de datos, APIs, plugins, URLs/templates, diseno y operacion; la falta de URL no decide por si sola almacenamiento ni permisos. Las preferencias profesionales viables se respetan con su alcance, sin convertirlas en requisitos de todos los proyectos.

El coordinador entrega al responsable decision a resolver, fuentes/convenciones vigentes, faltantes, alcance autorizado, entorno y aceptacion. No encarga una tecnologia predeterminada solo porque exista una skill. Sintaxis de delegacion y capacidades reales las resuelve el adaptador, no este metodo.

## Comercial minimo y revision

Con finalidad comercial, concretar comprador, oferta provisional/version y una via de prueba pertinente desde la primera version. Trabajo utilizable: accion y materiales, responsable, destinatario/canal, condicion de ejecucion y forma de registrar resultado. No activar todos los canales ni confundir plan con accion ejecutada.

Antes de compromiso relevante, acordar objetivo y recursos/limite de inversion o esfuerzo, mas condicion de revision. Objetivos economicos se concretan progresivamente con definicion, periodo/moneda cuando aplique y fuente; distinguir ingresos, costes y beneficio. Los datos ausentes no son cero. En exploracion no exigir cuenta de resultados.

Registrar pregunta/hipotesis, versiones de comprador/oferta, accion, fechas, coste/tiempo pertinentes, exposicion/respuestas/compras/uso, fuente, incertidumbre y conclusion; tambien pruebas fallidas o detenidas. No inventar causalidad ni denominadores. Simulaciones de perfiles nunca son entrevistas, ventas o evidencia real de mercado.

Al terminar prueba, llegar al limite o cambiar algo material: revisar calidad de datos, acceso al comprador, oferta, compra, activacion/uso, continuidad y economia. Recomendar mantener, corregir, crecer, pausar o cerrar con motivo, incertidumbre, coste del siguiente paso y condicion para revisar. Poca exposicion no prueba falta de demanda; compra sin uso requiere revisar entrega/valor. Objetivo cumplido no sube automaticamente; limite alcanzado no se prorroga silenciosamente. Recomendar cerrar no autoriza acciones destructivas.

## Consejo y autoridad

En decisiones dificiles, de alto riesgo o irreversibles, y en las revisiones de continuidad, una revision consultiva de un solo paso (one-shot) puede cuestionar la recomendacion con evidencia e incertidumbre. El consejo no ejecuta, no decide ni autoriza: el dueño del proyecto elige, implementa, prueba y registra. Separar siempre consejo de autoridad; un asesor no se convierte en ejecutor ni en aprobador.

Si la revision no puede realizarse (modelo, delegacion o acceso no disponibles), se declara no completada y se informa del motivo; no se sustituye por una simulacion presentada como consejo real ni se continua fingiendo que hubo revision.

## Continuidad y limites

En operacion usar `operar-proyecto` y `sistema-lmb/contratos/operacion-proyecto.md`: preparar/cerrar por las fuentes existentes, ideas fuera del alcance hasta decision, procedimientos manuales con punto de reanudacion e integraciones solo metadata. El Estratega revisa oferta y registro manual sensible con `comercial-revision`; el Redactor prepara tono/fichas/piezas mediante `contenido-editorial`. No leer cifras por rutina, duplicar memorias, crear carpetas por cuenta o convertir todo workflow en n8n. Ninguna de estas capacidades conecta servicios, cambia precios reales o publica por si sola.

En checkpoint relevante guardar intencion/situacion, profundidad y etapa acotada, ultima decision, fuentes/versiones de alcance/objetivo/prueba cuando existan, excepciones relevantes, entorno/autorizacion, siguiente revision y una accion segura. No duplicar fichas ni transformar estado en historial. Recuperar revisiones pendientes al reanudar; sin programacion comprobada no prometer vigilancia automatica.

Un archivo guardado no actualiza por si solo la conversacion abierta. Antes de una nueva tarea releer fuentes afectadas; un resultado basado en version anterior requiere revision antes de aplicarse. Este recorrido es conversacional y en archivos: no acredita operaciones compartidas, aislamiento de perfiles, panel conectado, MCP ni adaptadores externos implementados.

Si un proyecto adopta registros estructurados, seguir `sistema-lmb/contratos/datos-proyecto.md`: fuente canonica por campo, procedencia y versiones explicitas, sin generar JSON por iniciar una idea ni duplicar sus documentos actuales. El consumidor local permite validar, seleccionar fichas y recuperar contexto desde disco; no ejecuta perfiles ni sustituye criterio profesional o actualiza una sesion abierta.
