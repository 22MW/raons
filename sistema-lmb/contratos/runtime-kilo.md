# Runtime Kilo Del Sistema LMB

Entorno principal: Kilo en la extension de VS Code. Kilo CLI es alternativa ocasional. Roo/Cline no son entornos usados ni requisitos del producto; la preparacion D-067 es un experimento historico opcional, no una prioridad, dependencia o bloqueo de beta.

## Herencia Y Limites

Una sesion existente conserva la seleccion de modelo/variante del usuario; una ejecucion externa no la hereda por compartir carpeta, nombre de producto o binario. No traducir un nombre visible de modelo a providerID/modelID por suposicion, cambiarlo para completar una prueba o copiar configuracion privada/credenciales.

No crear otro servidor o sesion para aparentar conexion con el chat abierto. No usar `kilo debug config` ni otros probes que puedan cargar plugins, instalar dependencias, activar MCP o imprimir secretos. Versiones/manifiestos/cliente compilado son evidencia de interfaz, no autorizacion o prueba de arranque.

## Superficie Inspeccionada

En lectura de metadata/codigo publico local se ha observado CLI7.8.17 y extension7.8.17 con el mismo binario, junto a extension7.8.15 tambien presente. No se identifica la version activa solo por directorio. El cliente interno de la extension utiliza servidor local autenticado, puerto/password mantenidos en memoria y operaciones de sesion/prompts/status/mensajes/abort. No es un SDK publico estable ni una API que el panel pueda tomar de la sesion actual sin acceso privado.

No se han ejecutado esas interfaces ni se garantiza un arranque sin configuracion/instalaciones. Un servidor propio requeriria su alcance aislado, version fijada, modelo exacto y permisos; no pertenece al funcionamiento minimo del panel.

## Ejecucion Minima Honesta

Separar preparar encargo, autorizar alcance, reclamar trabajo, ejecutarlo, disponer de resultado y aceptarlo. Una cola no invoca un modelo. Un encargo escrito no es aprobado ni una tarea completada. Resultado disponible no actualiza una prioridad por inferencia.

La via local segura puede ser transferencia mediada por la sesion Kilo actual: el panel prepara referencias/mandato; el agente actual lo toma con instruccion explicita y escribe estado/resultados; el panel consulta esos archivos. Debe mostrarse como mediada, no como ejecucion IA autonoma desde el panel. Comandos de Kilo no fijan modelo, proveedor o politica propios.

Leer/escribir fuentes de negocio, ejecutar comandos o publicar requiere el alcance correspondiente, no se deduce del encargo. Negocio sigue opt-in temporal y readonly en panel. Prompts, claves, puertos/passwords, cifras o contexto sensible no se vuelcan en estado, log, recibos publicos o mensajes de error. Se usan referencias minimizadas y huellas; cambios materiales bloquean o revisan el encargo antes de continuar.

Cancelacion durante ejecucion es solicitud hasta que el ejecutor la reconozca; no mata ni deshace sesiones/efectos. Un fallo con efectos inciertos no se reintenta automaticamente. Reanudacion de archivos, de una cola y de un modelo son evidencias diferentes.

## Comprobacion

Contrastar extension/CLI por operaciones realmente disponibles, no buscando otro host. Fixtures Node/HTTP/MCP local verifican transporte/estado/persistencia; Task o agente actual pueden acreditar transferencia mediada si realmente procesan el encargo. Solo una llamada real autorizada y contrastada al runtime acredita ejecucion de modelo. No se anuncia por mock, codigo instalado, endpoints o grep.
