# Datos estructurados del proyecto - contrato 1

Adopcion opcional, no alta obligatoria ni migracion automatica. Lectura y escritura gestionadas operan sobre un workspace explicitamente seleccionado. No ejecutan modelos ni conectan sesiones de IA. El formato de datos sigue en schemaVersion 1; las garantias y precondiciones de operaciones se actualizan en el bloque de fiabilidad.

## Fuente y ubicacion

La definicion ejecutable unica esta en `sistema-lmb/contratos/registros-proyecto.mjs`: `validateContext`, `validateProfile` y `schemaVersion`. Son validadores especificos de estos dos registros, no un motor JSON Schema general ni dependencias de Kilo. Los datos se serializan como JSON; las claves y valores aceptados son los de ese modulo. Node 22 o posterior es el entorno de esta implementacion, comprobado en Node 24 en Windows; no se anuncia soporte de otros runtimes sin ensayo.

En el workspace del proyecto, no del Core:

- `00-proyecto/lmb/context.json`: registro de contexto con ID `context`.
- `00-proyecto/lmb/profiles/ID.json`: una ficha por perfil; el nombre debe coincidir exactamente con su ID.

Solo crear datos al existir necesidad y autorizacion. En proyectos ya documentados seguir sus fuentes: esta herramienta no convierte Markdown ni obliga a rehacer auditoria. Al adoptar este formato, declarar una vez que los campos gestionados en JSON son canonicos; el estado/visor Markdown es resumen derivado o referencia, nunca segunda ficha editable. La auditoria sigue como fuente de evidencia y razonamiento, no otro lugar para cambiar independientemente el mismo perfil. Referencias historicas no se sincronizan.

## Registros minimos

Ambos usan `schemaVersion`, `projectId`, `id`, `version`, `status`, `updatedAt`, `provenance` y `data`. IDs portables en minusculas, versiones enteras positivas, estado `activo`/`archivado`, fecha ISO UTC con milisegundos. Cada dato declara procedencia como observado, hipotesis, decision del usuario o simulacion, con fuente y fecha; la etiqueta no acredita por si sola la verdad ni una autorizacion. No guardar secretos ni contenido privado innecesario.

Contexto: intencion, situacion, finalidad y siguiente accion; opcionalmente restricciones, referencias/versiones de alcance/objetivo/prueba, condicion de revision y capacidades pertinentes. Intenciones de entrada canonicas: `explorar_idea`, `construir`, `proyecto_existente` y `por_acordar`; la finalidad (`personal`/`comercial`/`por_acordar`) es un atributo, no una puerta. Se aceptan valores anteriores (`explorar`, `ejecutar`, `vender`, `mejorar`, `personal`) para leer fichas existentes; el panel los muestra con el valor nuevo y no migra archivos automaticamente. Referencias usan `source` y `version`; `null` indica version desconocida, no cero ni aprobacion. Son descripciones que el lector no abre ni ejecuta. Omitir/diferir una capacidad exige motivo, no marca validacion.

Perfil: nombre, situacion, necesidades, papeles usuario/decisor/pagador e incertidumbres; alternativas, restricciones, criterios de compra y grupos cuando se conozcan. Una lista vacia no inventa informacion. No exige demografia ni fin comercial al proyecto. La procedencia `simulacion` no pasa a entrevista o venta por consultar la ficha.

Se rechazan campos desconocidos y schemas futuros, sin descartarlos ni convertirlos silenciosamente. Los datos incompletos pueden seguir en sus documentos actuales; validar un registro comprueba su estructura, no la validacion estrategica del proyecto. Las escrituras gestionadas incrementan version/fecha; una edicion directa no se toma como equivalente a esas operaciones y se contrasta por sus bytes reales.

## Consumidor de lectura

La logica compartible esta en `sistema-lmb/operaciones/lectura-proyecto.mjs` y `sistema-lmb/operaciones/escritura-proyecto.mjs`, con rutas/coordinacion en `sistema-lmb/operaciones/almacen-proyecto.mjs`. `tools/project-data.mjs` adapta argumentos y presenta JSON; panel y adaptador MCP de datos consumen las mismas operaciones. Eso no acredita conexion a una sesion Kilo ni interoperabilidad con un host MCP real.

```powershell
node tools/project-data.mjs validate --workspace "RUTA_ABSOLUTA_DEL_PROYECTO" --project ID
node tools/project-data.mjs resume --workspace "RUTA_ABSOLUTA_DEL_PROYECTO" --project ID
node tools/project-data.mjs profiles --workspace "RUTA_ABSOLUTA_DEL_PROYECTO" --project ID --all
node tools/project-data.mjs profiles --workspace "RUTA_ABSOLUTA_DEL_PROYECTO" --project ID --group GRUPO
node tools/project-data.mjs profiles --workspace "RUTA_ABSOLUTA_DEL_PROYECTO" --project ID --id PERFIL
node tools/project-data.mjs recover --workspace "RUTA_ABSOLUTA_DEL_PROYECTO" --project ID
```

Las rutas son placeholders, no ordenes listas para ejecutar. Debe seleccionarse el workspace autorizado real. `--include-archived` es explicito y solo aplica a perfiles. Sin esa opcion los archivados no entran, ni siquiera con `--id`; no se borran. Grupo es pertenencia declarada en fichas, no otro fichero canonico: seleccion vacia devuelve lista vacia. Las selecciones devuelven registros con IDs/versiones y procedencia, sin respuestas simuladas. Consultas, repreguntas y snapshots historicos de respuestas siguen fuera de este bloque.

`validate` devuelve integridad estructural, revision y disponibilidad de fichas. Si no existe directorio de perfiles, disponibilidad es falsa y contador es `null`; no se confunde ausencia con directorio vacio. `resume` reconstruye contexto y perfiles activos desde disco sin depender de transcript, conservando procedencia/fuentes/fecha del contexto y su version. No ejecuta la siguiente accion ni marca la conversacion actualizada: devuelve `runtimeContextUpdated: false`. Contexto archivado conserva su estado; no se reactiva. JSON debe ser UTF-8 valido; codificacion corrupta se rechaza sin sustituir caracteres silenciosamente.

Revision SHA-256: incluye identidad de raiz/proyecto, bytes, nombres y presencia de perfiles. `--revision SHA256` exige coincidencia con lectura anterior, incluso si una edicion directa no subio `version`. Snapshot devuelve `recordHashes.context` y `recordHashes.profiles[id]`; resumen expone `contextHash`. Son huellas de bytes leidos, no autorizacion ni aprobacion del dato.

Lecturas y escrituras nuevas se coordinan por proyecto en el mismo host/FS local. La lectura puede crear `.lmb-locks/` y tickets temporales de coordinacion; no modifica registros de negocio ni completa transacciones pendientes por si sola. Requiere permisos de filesystem para esa coordinacion. Sigue habiendo releer/listado y comprobacion del descriptor/ruta para detectar cambios externos visibles.

## Escrituras, reintentos y recuperacion

- `escribirContexto`, `escribirPerfil` y `cambiarEstadoPerfil` conservan el retorno de registro puro; no mutan el objeto recibido. Antes de operar se valida raiz, contexto propietario y recurso; un projectId ajeno se rechaza antes de consultar recibos.
- Alta: version 1 y `expectedVersion: null`, sin huella anterior. Actualizacion, archivo y restauracion: `expectedVersion` y `expectedHash` de la lectura previa; el registro de entrada debe reflejar esa version. Cambiar bytes sin incrementar version tambien invalida el guardado.
- `operationId` identifica la peticion exacta: proyecto/raiz, recurso, accion, contenido y precondiciones. Misma peticion/ID devuelve el resultado ORIGINAL, no el registro actual. Mismo ID con otra peticion se rechaza. Para estado actual, releer; no aplicar un recibo viejo como una nueva escritura.
- API del panel devuelve `X-LMB-Record-Hash` con registros guardados. MCP conserva el primer contenido con el registro y expone huella en `_meta["lmb/recordHash"]`; los tools de lectura permiten obtener huellas antes de editar. Se requiere reiniciar procesos antiguos, no se promete coordinacion con escritores de versiones anteriores.
- El panel conserva en memoria la peticion exacta cuando desconoce el resultado HTTP. Reintentar la misma intencion reutiliza cuerpo/ID; al confirmarlo vuelve a leer el registro vigente. Cancelar un envio incierto no es deshacer una operacion: se advierte y se recarga con descarte explicito de borradores.
- El bloqueo usa tickets ordenados y una lease IPC por operacion, creada antes del marcador: named pipe local en Windows, sin puerto TCP, modelo o comandos. La respuesta liga token/PID/raiz; no basta que exista un proceso con el mismo numero. Timeout/permiso ambiguo no autoriza limpiar. Metadata desconocida o de otra raiz/host se conserva.
- `.operations/pending.json`, dentro de `00-proyecto/lmb/`, guarda una intencion verificable antes del dato; `receipts/` conserva peticion/resultado para reintentos. Dato y recibo se publican con comprobaciones de huella. Lecturas con pendiente devuelven `recovery_required`, no medio estado o inicializacion falsa.
- `recoverProject` o el comando `recover` completan hacia delante la operacion registrada solo si identidad y bytes coinciden con estado anterior/posterior conocido. No hay pendiente: `recovered: false`; edicion ajena/metadata incierta: error `recovery_required`, no un falso exito. Se comprueba tambien que el pending no haya cambiado antes de retirarlo.
- El panel ofrece recuperacion explicita cuando conoce el proyecto de la intencion; MCP la expone en `lmb_recuperar_proyecto`. Una recuperacion valida no es autorizacion para borrar, migrar o forzar un conflicto.

Para estos JSON gestionados, agentes y panel deben utilizar las operaciones compartidas. No editar los archivos a mano mientras hay operaciones activas. Un journal antiguo no tiene suficiente identidad/resultado para acreditar un replay: se conserva y se rechaza reutilizar sus IDs sin revision; no se reescribe o adopta automaticamente. Tampoco se migra metadata copiada o heredada para hacerla pasar por perteneciente a otra raiz.

## Limites y errores

Requiere workspace absoluto y projectId del llamante; todos los registros deben pertenecerle. Nunca confia en el ID del fichero como autorizacion para escoger otra raiz. Lectura limitada a las ubicaciones fijas; rechaza IDs de traversal, enlaces/junctions detectados, hardlinks de ficheros, nombres incoherentes y entradas inesperadas en perfiles. Maximo 1 MiB por JSON. Los registros ajenos/invalidos no se filtran silenciosamente para producir un informe parcial exitoso.

No es un sandbox contra procesos locales maliciosos ni una frontera de permisos del sistema operativo. Se comprueban huellas/identidades al releer y antes de publicar/retirar; Node no ofrece aqui compare-and-swap de filesystem: queda una ultima ventana entre comprobacion y rename/unlink frente a un editor NO cooperante. No se garantiza durabilidad ante corte electrico, FS de red, cambios de raiz en plena operacion o procesos antiguos que ignoren el protocolo. UNC se rechaza; unidades de red mapeadas y otros OS no estan validados. No mover/copiar carpeta durante una operacion ni exponer el CLI/servidor a terceros como si el registro de raices fuera autenticacion.

La recuperacion coordinada se ha ensayado contra interrupciones de procesos en Windows/Node 24. La lease no usa IA ni necesita proveedores. No borrar manualmente metadata desconocida para quitar un bloqueo: requiere inspeccion proporcional. Pueden quedar temporales privados tras una caida; no se adoptan como registros ni se borra material ajeno por parecido de nombre. La identidad de directorio la informa el filesystem; no reemplaza permisos del SO ni permite trasladar recibos entre copias de proyecto.

Errores tipados: `usage_error`, `validation_error`, `project_denied`, `not_found`, `conflict`, `storage_error`, `recovery_required`. No muestran contenido del registro ni stack. La CLI sale con codigo 1 al fallar; exito no valida comprador/oferta/alcance. No hay borrado definitivo, migracion de documentos, transaccion de varias entidades o rollback comercial implementados aqui. Origin/Host/JSON del panel son guardas locales contra peticiones ajenas, no autenticacion multiusuario.

## Prueba del contrato

`tools/tests/project-data.test.mjs`, `tools/tests/escritura-proyecto.test.mjs` y `tools/tests/project-reliability.test.mjs` generan fixtures temporales propios, no datos de clientes. Los workers de pruebas fuerzan caidas/sustituciones solo en sus procesos, sin hooks de produccion. Panel/API/navegador y MCP se contrastan en sus pruebas correspondientes. Framing propio no certifica un host MCP real; evidencia de proceso interrumpido no certifica corte de energia. La sustitucion atomica de archivo con descriptor abierto se marca no comprobada si el SO la deniega, sin evadir permisos ni contarla como aprobada.

## Documentos MD/CSV del proyecto

El visor de una sola carpeta consume `sistema-lmb/operaciones/artefactos-proyecto.mjs` y el catalogo `sistema-lmb/contratos/catalogo-artefactos.mjs`. Es un consumidor separado de los dos schemas JSON: no transforma documentos en fichas ni crea un briefing duplicado. Funciona con documentos existentes aunque no se haya adoptado `context.json`.

`listarArtefactos` entrega metadatos de MD/CSV dentro de areas conocidas; `leerArtefacto` entrega texto UTF-8 y `hash` SHA-256 de los bytes leidos. `escribirArtefacto` acepta `workspace`, `path` relativa del catalogo, `content`, `expectedHash` y `operationId`; edita archivos existentes, no crea ni elimina documentos. La huella es la revision del texto; no se inventa un contador dentro de Markdown ni se cambia su formato. Se mantienen BOM/saltos en el texto leido; guardar no normaliza ni serializa la tabla CSV por su cuenta.

`producer` identifica la convencion de salida de una skill, no demuestra quien escribio o aprobo un archivo concreto. Una ruta propia dentro de las areas puede mostrarse sin productora conocida. Se contrastan nombres completos de los segmentos para no adoptar aliases cortos del filesystem como otra familia editable; esto no modifica ni activa alias 8.3 del volumen.

El editor web conserva BOM y estilo de salto de linea de la lectura. Sin cambios conserva el texto original, incluso si mezcla saltos; tras editar usa el primer estilo encontrado. La tabla es una vista, no se reserializa al guardar. Las operaciones directas/MCP guardan exactamente el texto solicitado por su cliente.

Guardado y recuperacion reutilizan el mutex local del proyecto y las comprobaciones de ruta/descriptor/hardlinks. Un pendiente separado `artifacts-pending.json` y `artifacts-receipts/`, dentro de la metadata de operaciones, conservan peticion, identidad y huellas anterior/posterior para retry y roll-forward. No son documentos visibles ni log del negocio. Cambiar el contexto propietario mientras hay una edicion documental pendiente se bloquea hasta recuperar. `recuperarArtefacto` es explicito; `recovered:false` no afirma reparacion.

Panel y agentes que usen el puente pueden compartir las mismas operaciones: `lmb_listar_documentos`, `lmb_leer_documento`, `lmb_escribir_documento`, `lmb_recuperar_documento`. El workspace debe estar autorizado por el servidor MCP. El registro de herramientas no instala ni conecta ese servidor al host; las pruebas stdio no certifican una sesion Kilo real. Si se modifica MD/CSV por un editor externo, releer antes de guardar y respetar los conflictos; no se promete un CAS de SO contra procesos que no cooperen.

Render de MD es inerte; CSV no ejecuta formulas y se analiza con parser compartido. Tamano de documento limitado a 1 MiB; CSV hasta 20.000 filas/512 columnas, mas los limites de vista del navegador. El parser comunica ambiguedad de separador, no convierte su inferencia en certeza. Contextos visuales derivados e historicos reconocidos son lectura: se cambia la fuente vigente, no su copia congelada. Posibles credenciales se bloquean con aviso de retirada/rotacion; el indicador no es un escaner DLP completo. Los mismos limites de FS local, ultima ventana de editor no cooperante, corte electrico y aislamiento del SO expuestos arriba siguen vigentes.
