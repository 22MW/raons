# Consulta, Repregunta E Historial De Perfiles

Consume fichas/seleccion/versiones de `datos-proyecto.md`, nunca otra ficha de persona. Es simulacion consultiva: respuesta de rol no es entrevista, compra, testimonio, mercado o prediccion. No exige consultar perfiles para cada pieza o hacer mas pruebas reales.

## Seleccion Y Fuentes

Materializar all/group/one y excluir archivados salvo permiso explicito del consumidor existente. Registrar IDs/versiones/huellas y contexto/materiales utilizados, no volcar cuerpos de ficha/oferta al historial. Seleccion vacia se declara, no se rellena con una persona inventada. `consultas-perfiles.mjs` prepara/verifica referencias con el lector comun y no llama modelos o escribe.

Una consulta/historial es privada: fuente adoptada o `negocio/consultas/<id>.md`. Su fuente es una sola, no una memoria en contexto/estado o un perfil actualizado con respuestas. El panel conserva lectura opt-in. Claves, datos identificativos, configuracion, logs o cifras de cliente no se copian a prompts/historial/retorno. Usar el minimo material autorizado para la pregunta.

## Modalidad Honesta

Si Kilo expone Task y el mandato permite simulacion separada, enviar a cada contexto solo el brief/perfil elegido, pregunta y material pertinente, sin respuestas de otros. Reanudar el mismo task_id para repregunta de ese perfil; no crear otro rol y afirmar que recuerda. Task separado no es sandbox de filesystem ni garantia de aislamiento absoluto; respetar restricciones aunque el runtime exponga herramientas mas amplias. No crear agentes permanentes por persona.

Si Task/aislamiento/modelo no se pueden mantener o la cuota impide seguir, aplicar modo reducido `principal_conjunto` y declararlo; no llamar otra vez por inercia o cambiar de modelo. Unas respuestas escritas en el mismo contexto no son experimentos independientes. Un TaskRef en metadata es declaracion, no prueba por formato. Solo tooltrace/ensayo ejecutado acredita que sucedio la separacion y aun asi no sandbox.

## Historial Y Repregunta

Cada turno tiene ID, perfil, pregunta/respuesta realmente recibida, origen simulado y referencia al turno previo. En modo Task conserva task_id declarado por perfil, sin mezclarlo con otro. La sintesis se produce despues y separada; opiniones contrapuestas no se votan para actualizar fichas o decidir negocio.

Antes de anexar, verificar las huellas del plan actual. Si cambian ficha/contexto/material, conservar historial anterior y revisar alcance; no sustituir silenciosamente la version ni pedir al perfil nuevo que recuerde otra respuesta. La repregunta referencia perfil/turno originales, no reinicia el intercambio. No presentar respuestas previstas como recibidas: planificar nunca inventa turnos.

El helper genera fragmento/historial con metadata solo de referencias, preguntas y respuestas una vez en texto; no escribe. Guardar mediante el agente autorizado, con huella del historial leido y sin sobrescribir cambios externos o duplicar IDs de turno. Creacion es explicita, no al abrir perfiles. Si el metodo de escritura de un entorno no garantiza el alcance, no escribir por analogia. Lectura fresca en proceso nuevo puede recuperar ese archivo; no confirma memoria de modelo o reanudacion de sesion IA.

## Vista Privada En Perfiles

`historial-consultas.mjs` proyecta solo documentos reconocidos, sin escribir fichas ni otra tabla de respuestas. Por defecto usa `negocio/consultas/*.md`. Si existe `.lmb/fuentes-consultas.json`, sus rutas sustituyen esa convencion: `{ "schemaVersion": 1, "sources": ["negocio/consultas/consulta.md"] }`. Esta metadata registra rutas Markdown admitidas de negocio, nunca cuerpos, copias, rutas externas o una autorizacion. No se crea automaticamente.

El panel consulta por perfil con consentimiento sensible temporal en cabecera; antes de revelarlo no busca fuentes ni obtiene contadores. Distingue pregunta inicial, parentId, respuesta simulada y modalidad declarada; muestra version guardada/actual y huella del documento. Las fichas archivadas requieren Mostrar archivados y no ofrecen continuidad. Un perfil ausente no se recrea. Narrativa o metadata no interpretable conserva el acceso al documento original, sin fabricar turnos. IDs duplicados en distintas fuentes no se fusionan ni permiten preparar repreguntas.

El contraste detecta cambios de ficha/seleccion, contexto y materiales; no es una transaccion multifichero ni certifica veracidad o aislamiento. Si cambian fuentes, no se prepara repregunta sobre otra version. Hay limites de 100 fuentes, 1 MiB por documento, 8 MiB agregados, 200 turnos y 200 referencias de perfil por documento; superar limites requiere acotar fuentes, no truncar respuestas silenciosamente.

Preparar nueva consulta/repregunta solo copia `/lmb-consultar-perfiles` con referencias para la sesion elegida por el usuario. Kilo vuelve a comprobar fuente/huella/turno y pide la pregunta si falta; no se lanza un proceso, Task o modelo desde el panel. Ocultar o expirar limpia DOM/estado de historial; respuestas y fallos de portapapeles tardios no lo repueblan. Abrir el documento fuente conserva la politica sensible de solo lectura y no expone su ruta en la URL.

## Evidencia Y Limites

Separar estructura/IO, comportamiento observado de un modelo, contexto independiente, juicio de audiencia y aprobacion humana. Las comprobaciones de Node no garantizan calidad/veracidad de la respuesta o que el agente siga la ficha. Una contradiccion entre perfiles se conserva con incertidumbre. No insertar un acuerdo o hipotesis nueva en la ficha sin revision explicita, ni predecir conversion por una mayoria simulada.
