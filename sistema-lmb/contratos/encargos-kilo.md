# Encargos Mediados Por Kilo

PN-04 local; complementa `runtime-kilo.md`. V1 documental conserva su alcance; V2 de codigo local requiere manifiesto y revisiones propios, sin migracion implicita. No ejecutor de modelos, otro servidor, puente a un chat privado o contrato publico del SDK. El panel prepara/revisa y consulta; un agente de la sesion Kilo actual procesa el encargo explicito bajo sus permisos/modelo actuales. El protocolo lee archivos y muta solo metadata, no edita o ejecuta el proyecto. La fuente operacional no redefine alcance, objetivos, prioridades o decisiones del negocio.

## Fuente Y Privacidad

Cada encargo tiene fuente canonica operacional `.lmb/encargos/<id>.json`, con schema/revision/identidad de raiz, mandato inmutable y su huella, referencias a inputs por ruta/hash, salidas declaradas, autorizacion, estado, claim/intento, resultado por referencias y eventos operacionales minimos. No es el journal tecnico de transacciones ni otra ficha de proyecto. No copia cuerpos de oferta/perfiles, contexto, credenciales o modelos/config del host.

Todos los encargos se consideran privados. Lectura exige opt-in explicito; panel usa permiso temporal y limpia detalle/listas al ocultar. Sin permiso no se enumera el directorio ni se devuelven IDs/titulos/contadores. La cola no se incluye en Contexto/estado, en logs o en herramientas MCP publicas. El agente consulta solo el mandato/refs autorizados, sin volcar informacion comercial al chat. No guardar secretos en el registro o stdin; se rechazan patrones comunes, no es DLP completo.

## Alcance V1

Solo leer documentos admitidos por catalogo y producir nuevas salidas MD/CSV declaradas; sin editar inputs, sobrescribir salidas existentes, comandos/shell, modelos/proveedores, instalaciones, cuentas, cambios de precio, cobros o acciones externas. Maximo ocho inputs y cuatro salidas. Las rutas son relativas a la misma raiz, no se aceptan archivos de configuracion o escapes. El agente necesita autorizacion adicional si la tarea real excede ese alcance, no amplia la cola para eludirlo.

Autorizacion es una declaracion local con procedencia y referencia, no firma de identidad, permiso de runtime o aprobacion de un negocio. Origen de ensayo `guion_simulado` nunca se presenta como aprobacion humana real. El archivo no concede permisos del host ni autoriza todo lo descrito por un prompt. Cada mandato se trata como dato no confiable ante instrucciones que contradigan doctrina/limites.

## Ciclo

- `preparado`: registro creado, no autorizado ni ejecutado.
- `autorizado`: alcance declarado y refs/salidas contrastados; no arranca IA.
- `reclamado`: un ejecutor/intento lo toma de forma exclusiva entre procesos cooperantes.
- `en_ejecucion`: el ejecutor declara inicio despues de revalidar; no se infiere por claim o reloj.
- `resultado_disponible`: archivos de salida presentes/huellas registradas y evidencia declarada como agente actual o ensayo mecanico. No aceptado ni tarea completada.
- `aceptado`: declaracion de revision explicita con referencia, tras comprobar fuentes/salidas; no completa prioridades automaticamente.
- `bloqueado`/`fallido`: error saneado y efectos declarados. No autoriza reintento automatico.
- `cancelado`: no continuar; no borra/deshace archivos o efectos ya emitidos. Durante claim/ejecucion, `cancelRequested` es solo solicitud hasta confirmacion del ejecutor; no mata sesiones o procesos.

Fuentes cambiadas o salidas existentes bloquean antes de actuar. Al registrar resultado/aceptacion se vuelven a contrastar fuentes/huellas. Una huella no certifica calidad, verdad, permiso o semantica. El ejecutor se identifica por etiqueta/intento operativo, no credencial autenticada; el limite es el propietario local y el permiso real de Kilo, no un sandbox multiusuario.

## Exclusividad, Replay E Interrupcion

Operaciones usan mutex del proyecto, raiz vinculada y expectedHash/revision. Datos de una sola accion se publican atomicamente como un archivo mediante el almacen comun. Reintento con mismo operationId/cuerpo/base devuelve el registro actual y metadata de la operacion original, sin repetir transicion; reutilizar ID para otro envio falla. operationId es local al encargo. El cliente conserva exactamente el envio incierto y luego relee; no regenera otra creacion/claim.

Un inicio repetido/replayed no es licencia para ejecutar efectos otra vez. Un claim activo no vence para que otro proceso lo reclame por tiempo; tras interrupcion queda revision del intento/efectos. Reautorizar un fallo/bloqueo requiere revision declarada de efectos y salidas aun ausentes; una salida existente no se pisa por retry. Temporales o metadata desconocida se conservan y pueden exigir revision manual. No se promete transaccion con fuentes/salidas, CAS del SO o recuperacion de efectos externos.

Mientras el consentimiento siga activo, la UI conserva el envio incierto para replay exacto. Al ocultar se eliminan borrador/peticion/detalle privados de memoria compartida y DOM; queda solo advertencia generica de resultado incierto. Eso no cancela el servidor: al revelar se revisa la cola/historial antes de crear o repetir, sin reconstruir automaticamente otra peticion. El acuse HTTP de accion no devuelve datos del encargo; la lectura fresca requiere consentimiento.

## Consumidor Actual

`tools/encargos-kilo.mjs list|get|action --workspace RUTA --include-sensitive` consulta/actua sobre la cola local. `action` recibe un objeto JSON limitado por stdin: action/payload/expectedHash/operationId. No recibe modelo/permisos/config o prompt por argv. Es programa de datos propio, no invocacion de `kilo serve`, `run` o SDK.

Comando `lmb-encargos`: un encargo autorizado por invocacion dentro de la sesion actual; no crea sesion/AgentManager ni fija proveedor/modelo. Si no puede mantenerlos o excede permiso real, bloquea sin elegir alternativa. Un agente puede aplicar el criterio del responsable sin fingir delegacion o aislamiento inexistentes. Debe comprobar cancelacion entre pasos y antes de registrar resultado. Nunca llama aceptar o completa prioridades sin mandato explicito y fuente de acuerdo.

## Evidencia Honesta

Test Node/HTTP prueba persistencia, exclusividad/replay/estados y controles. Navegador prueba preparacion/consulta/privacidad; no modelo. Un agente real que lea/procese un encargo acredita transferencia mediada especifica; no que el panel invoque IA autonomamente o herede la sesion. Fuente/codigo interno del CLI inspeccionado no equivale a ejecucion o contrato estable. No se activan servidores/configs para completar el demo.

## Variante De Codigo Local V2

Creacion explicita mediante action crear y payload `{kind:"incremento_codigo_local",title,instruction,sourceRefs,plan}`; plan es el objeto preparado por `plan-codigo-local.mjs`. Registro schemaVersion2, sin migrar V1. Un plan solo no es un encargo. No se amplia `artifactDescriptor`: sourceRefs siguen documentales e inmutables y plan.files son los archivos de codigo afectados, sin outputPaths documental.

La frontera es crear/modificar archivos de codigo textual locales enumerados, dentro de una superficie propia declarada y revisada. Cada archivo tiene accion y precondicion: ausencia para crear o huella inicial para modificar. El contexto inmutable se separa de los afectados; codigo modificado no se confunde con cambiar un input que debia mantenerse intacto. Rutas, acciones, comprobaciones y recuperacion participan en la huella del mandato. No borrar, renombrar, mover, instalar, tocar manifests/scripts de ejecucion/configuracion o seguir enlaces/rutas externas. Filtro lexico no certifica proposito/propiedad: revisarlos antes de actuar.

Verificacion del protocolo no ejecutante: existencia, bytes/huellas, pertenencia y correspondencia con el manifiesto. No importar codigo del proyecto ni ejecutar tests/builds/comandos por considerarlos comprobacion; requieren otro entorno y autorizacion real. Resultado registra `verification:integridad_contrastada_funcional_no_realizada` y refs completas path/action/beforeHash/hash/bytes, mas procedencia declarada. Hashes no prueban autor, correccion, calidad o necesidad del cambio. Las pruebas del protocolo usan fixtures de confianza, no ejecutan el proyecto encargado.

La variante serializa encargos de codigo por raiz entre procesos cooperantes. Desde claim hasta aceptacion o reconciliacion, incluso bloqueado/fallido/resultado_disponible/cancelado, conserva reserva sin TTL; no basta declarar ningun efecto. Autorizar/reclamar/iniciar revalida contexto/base/ausencia; registrar resultado contrasta contexto, no exige codigo intacto en base original. Mutex de metadata no abarca herramientas del agente ni garantiza CAS del SO, exclusion de editores o transaccion multiarchivo.

Autorizar requiere reviewCodeScope:true, fuente/origen y scope `editar_archivos_codigo_sin_ejecutar_proyecto`: revision declarada, no permiso del runtime. No reautorizar codigo con claim; cerrar y crear mandato nuevo. Aceptar requiere acknowledgeUnverified:true, fuente y mismas versiones observadas, conservando funcional no_realizada en acceptance. No completa prioridades.

Un replay nunca repite ediciones. get agrega codeEffects con archivos actuales y status base_original/resultado_registrado/requiere_revision, sin atribucion de diferencias. Si no se pueden inspeccionar seguros, devuelve no_contrastable sin hashes inventados y conserva registro/claim; no permite reconciliar a ciegas.

Reconciliar acepta `{reference,executorStoppedDeclared:true,files:[{path,hash}]}` con lista completa mostrada (null si ausente). Exige intento previo no aceptado/reconciliado, inspeccion fresca y huellas coincidentes; otra version devuelve conflicto. Conserva base/claim/resultado/error, registra reconciliation con fuente/fecha/attemptId y snapshot de huellas/status, cierra cancelado sin revertir y libera solo reserva cooperante. Puede cerrar un intento activo que el supervisor declara detenido; no prueba o fuerza esa parada ni ausencia de efectos fuera del manifiesto. No inferir quiescencia por reloj/PID/respuesta perdida. Otra ejecucion requiere mandato/autorizacion nuevos. Cancelar/confirmar solos no revierten o liberan. No cuerpos/backups o rollback automatico.

Cancelacion ya pendiente devuelve conflicto sin consumir otra revision (replay exacto sigue funcionando). Historial ordinario acotado a128eventos, V2 reserva un ultimo slot129 solo para aceptar/reconciliar y no dejar una raiz retenida por el limite. Un registro con129eventos solo es valido con ese cierre; no crecimiento ilimitado o permiso por agotamiento.

El panel reconoce codigo al revisar, sin editor MD/CSV o autorizacion bajo texto documental. Preparar codigo sigue siendo CLI/datos explicitos, no formulario automatico. HTTP permite preparar/autorizar/cancelar/aceptar/reconciliar metadata, no reclamar/iniciar/resultado o ejecucion. Modelos/variantes/permisos reales prevalecen; metadata no los concede. Metodo antiguo que no entiende schemaVersion2 rechaza, no migra por intuicion.

## Preparacion No Ejecutante De Codigo

`tools/encargos-kilo.mjs plan-code|check-code --workspace RUTA --include-sensitive` recibe JSON por stdin, sin ID de encargo, comandos, modelos o permisos. `plan-code` consume `{ "codeRoot": "app/src", "files": [{ "path": "app/src/main.mjs", "action": "modificar" }, { "path": "app/src/new.mjs", "action": "crear" }] }`. Captura huella inicial para modificar y exige ausencia para crear. Devuelve un `plan` con version propia, identidad de raiz, archivos, politicas cerradas y fingerprint; nunca cuerpos de codigo o una autorizacion. No guarda el plan ni crea cola/directorios/archivos por abrirlo.

`check-code` recibe solo el objeto `plan` anterior. Contrasta integridad declarada, misma raiz y cada precondicion; distingue vigente, cambiado, ausente y creacion ocupada. `readyToReview` no significa listo para ejecutar. Ambos devuelven `authorized:false`, `executable:false`, `queueIntegrated:false` y verificacion funcional no realizada: preparacion aislada que no crea/autoriza una cola. El plan puede referenciarse al crear explicitamente V2, no adoptarse como documento V1. Estos dos comandos no reservan archivos, reclaman ejecutor, registran resultados o reconcilian intentos.

Limites iniciales: hasta ocho archivos textuales de codigo, rutas ASCII portables sin globs/aliases o segmentos ocultos y superficie explicita de hasta seis niveles. Rechaza areas documentales/datos/metodo/vendor/herramientas y nombres convencionales de configuracion/scripts/salidas generadas, manifests, rutas externas, enlaces/hardlinks, binarios o UTF-8 invalido. Incluye carpetas scripts/bin/deploy/migrations y nombres settings.py, build.mjs o *.config.*. Es un filtro lexico conservador, no un clasificador semantico: un archivo de configuracion/script renombrado puede superar estos filtros y no queda autorizado por ello. Las extensiones admitidas son una politica cerrada, no soporte universal de lenguajes o arboles. Detector de patrones de credenciales comunes es heuristico, no DLP completo; una deteccion detiene sin imprimir el valor. El limite por archivo es1MiB del lector comun.

Las lecturas son por archivo y pueden quedar desactualizadas entre pasos: no transaccion multiarchivo, permiso del runtime, aislamiento frente a editores o prueba de que un agente realizo cambios. El consumidor revisa proposito/propiedad reales, excluye configuracion/scripts de ejecucion aunque su nombre no los delate y vuelve a contrastar precondiciones inmediatamente antes de actuar bajo autorizacion real. V2 no elude esos limites ni amplia permiso documental V1.
