# WordPress, Formularios Y Recuperacion

Referencia portable de [implementar-automatizacion-n8n](../SKILL.md). Aplicar la parte WordPress solo cuando ese sea el destino. Para otro CMS/CRM, mantener el mismo criterio de schema, permisos, idempotencia y readback.

## Descubrir La Fuente De Verdad

1. Confirmar recurso real: post, page, CPT, producto, entidad o tabla. No usar el post de blog por defecto para un CPT.
2. Descubrir tipos y rutas REST, taxonomias y schemas de creacion/edicion con lecturas/OPTIONS autorizadas.
3. Si existen JetEngine, ACF, Novamira u otro adaptador, leer sus configuraciones y contratos reales. No instalar plugins para compensar una inspeccion incompleta.
4. Verificar los nombres de campo, tipos, valores almacenados y capacidades: un select puede guardar un slug, una fecha un timestamp, una galeria IDs y un checkbox un array.
5. El recurso puede existir en WordPress sin exponer sus metadatos por `/wp/v2`. No inventar `meta` ni concluir que faltan campos al no verlos en un endpoint.
6. Preferir un canal ya disponible y autorizado: REST nativa con metadatos registrados, API del plugin, ability o endpoint existente. Un MCP de administracion usado para inspeccionar no implica que n8n herede sus credenciales ni sus rutas.
7. Descubrir la API que usara el workflow en ejecucion y sus permisos. Si falta escritura segura, proponer el ajuste minimo y obtener la autorizacion correspondiente; no abrir metadatos sensibles al publico con un `show_in_rest` indiscriminado.

No asumir que JetEngine/Novamira estan instalados ni copiar namespaces o slugs desde otro proyecto. Si una ability exige un rol mas alto, verificarlo y preferir una interfaz de menor privilegio antes de elevar usuarios.

## Formularios De Prueba

- Para un piloto, un formulario nativo n8n evita tocar el frontend del CMS. Si se requiere formulario web, acordar acceso, proteccion de escritura y permisos reales del servidor; ocultar un enlace de menu no protege una pagina.
- Usar Test URL con escucha activa mientras no se autorice publicar. No confundir test del formulario con ejecucion de un Manual Trigger de diagnostico.
- Elegir autenticacion acorde al publico autorizado. Para una prueba interna restringida, usar la opcion nativa de autenticacion si existe. No imponer acceso n8n a un formulario publico ni exponer un importador privilegiado sin proteccion por defecto.
- Leer el tipo del nodo y su version. En Form Trigger 2.6 el permiso de ejecucion se configura en `requireExecuteAccess`, en la raiz de parametros; no inventar `options.requiredExecuteAccess`.
- Normalizar ausencias, strings y arrays. Por ejemplo, una seleccion multiple debe manejar lo que realmente devuelve el formulario, no lo supuesto por la etiqueta.
- Datos manuales prevalecen de forma determinista sobre IA. Si no se autorizo inferencia, los campos ausentes quedan pendientes.

### Estado Del Formulario Y Retencion

Un formulario asincrono puede consultar la ejecucion para mostrar progreso o la pantalla final. Desactivar el guardado de ejecuciones puede producir **Could not get execution status** e impedir diagnosticar un fallo anterior.

En una demo que requiera ese mecanismo, comprobar/ajustar, con informacion y autorizacion sobre retencion:

```json
{
  "saveManualExecutions": true,
  "saveDataSuccessExecution": "all",
  "saveDataErrorExecution": "all",
  "saveExecutionProgress": false
}
```

Estas son opciones de **settings del workflow**, no una receta universal para guardar datos personales. Comprobar las capacidades y defaults de la version. Definir retencion/pruning y acceso al historial; si se exige no conservar payloads, disenar otra respuesta/persistencia compatible, no desactivar algo imprescindible al terminar la prueba.

Una pantalla con error de estado no demuestra que no se haya creado contenido. Consultar ejecuciones y destino antes de reenviar. Una simulacion que llega a un Form node puede quedar esperando navegacion: no confundirlo con fallo del negocio ni con QA del navegador. Restaurar cualquier pantalla temporalmente desactivada y gestionar los intentos de prueba por una interfaz soportada, sin falsificar callbacks.

## Archivos Y Privacidad

1. Limitar numero y tamano de archivos; validar MIME y firma, no solo extension. No tratar esa comprobacion como antivirus o validacion exhaustiva del archivo.
2. Leer binarios mediante helpers soportados, por ejemplo `this.helpers.getBinaryDataBuffer(0, nombreCampo)`. El modo filesystem puede dejar solo una referencia en `binary`; no asumir que `binary.data` es Base64 del archivo.
3. Conservar referencias binarias durante nodos que cambian el JSON. No duplicar imagenes Base64 en codigo de nodos, repositorios, documentos ni tablas de log.
4. Si se usa imagen por URL, revisar accesibilidad y privacidad. Si se usa data URL, no incluirla en errores ni logs.
5. Subir con nombre saneado y tipo real; vincular el adjunto al recurso en la misma operacion cuando el endpoint lo permita. Guardar su ID y fase alcanzada.
6. Un adjunto o URL de uploads puede ser publico aunque el post sea draft o este oculto. No prometer privacidad del archivo por el estado del contenido.
7. Para repetir una prueba autorizada puede reutilizarse una referencia binaria vigente dentro de la misma instancia y alcance. No reconstruir rutas, extraer archivos o eludir controles; no dejar referencias de una ejecucion pegadas permanentemente al workflow.

## Persistencia Y Recuperacion

Flujo orientativo, adaptable al destino:

`validar entrada -> identificar intento -> buscar/reservar -> registrar recepcion segura -> IA validada -> medio vinculado -> campos/terminos -> verificar -> revision humana`

Una recepcion temprana puede conservar entrada minima y fase sin crear un almacen paralelo. No conservar fotos/datos completos por rutina. Si el negocio no necesita esa recepcion, no anadir escrituras innecesarias.

### Identidad Y Reenvios

- Un SHA-256 del archivo detecta el mismo binario, no necesariamente la misma entidad ni una imagen recortada/recomprimida. Definir si forman parte de la identidad el evento, destino y version/contexto de procesamiento.
- Buscar antes de crear y distinguir inexistente, parcial propio, completado y ambiguo. Documentar si reenviar con nuevos datos manuales modifica o solo devuelve lo existente.
- **Consulta seguida de creacion no es una reserva atomica.** WordPress no garantiza un slug unico para posts draft. Una demo secuencial no demuestra seguridad ante ejecuciones simultaneas.
- Para concurrencia real usar una reserva/idempotency key unica en un sistema autorizado o bloqueo apropiado; no prometer exactly-once ni crear una base paralela sin necesidad validada.

### Reanudar Sin Duplicar

1. Confirmar identidad, entorno, tipo, propiedad/procedencia, estado y unicidad del recurso parcial. Nunca elegir el primer resultado si hay varios.
2. Reutilizar solo el parcial propio y permitido. Un titulo marcador por si solo no demuestra propiedad; contrastarlo con la identidad del intento y los identificadores conocidos.
3. Comprobar tambien adjuntos existentes, no solo imagen principal. Si la subida termino y fallo el paso siguiente, no volver a subir a ciegas.
4. Reutilizar IDs y checkpoints ya conocidos o detenerse para revision. No convertir reintentar una IA en recrear un post, factura, email o medio.
5. No sobreescribir recursos completados, aprobados o publicados para arreglar una demo. No borrar pendientes automaticamente.
6. Limitar reintentos de generacion; las escrituras solo se reintentan con semantica de recuperacion comprobada.

Si se aisla la integracion, usar datos sinteticos para IA o una subida controlada sin IA autorizada. Marcar como pendiente lo que no se ha generado; no simular que se analizo una imagen. Retirar ramas temporales y restaurar el formulario al cerrar.

## Verificacion Por Capas

| Capa | Evidencia minima |
|---|---|
| Schema/configuracion | Tipos de nodos y parametros validos, credenciales referenciadas, grafo sin errores |
| Logica | Pruebas de normalizacion, contratos, prioridad manual, desconocidos, duplicados y errores parciales |
| Servicios simulados | Pins preparados para todos los HTTP/servicios externos; confirmar que no se realizan efectos reales |
| IA real | Mismo contrato completo, modelo y modalidad autorizados; resultado no truncado y semanticamente util |
| Destino real | IDs y estado correctos, medios vinculados, terminos existentes y readback de cada campo importante |
| Navegador | Formulario, autenticacion, envio, estado y pantalla/enlace finales |
| Humana | Revision del contenido/inferencias y autorizacion separada para publicacion/produccion |

Los pins de HTTP evitan ejecutar tambien sus expresiones reales: probar esas expresiones con fixtures locales o una llamada controlada. Una credencial HTTP puede ocultar fallos hasta la prueba real. Preparar pins con la herramienta correspondiente si esta disponible; no ejecutar nodos de I/O sin credenciales creyendo que se simulan automaticamente.

Casos minimos: entrada correcta; archivo invalido/grande; opcionales vacios; valores manuales que contradicen al modelo; modelo sin claves, JSON invalido, truncado, categorias desconocidas o incertidumbre; duplicado; parcial con/sin adjuntos; error de API; verificacion final discrepante. Tras cambiar un contrato, regenerar los fixtures/pins correspondientes y no reutilizar salidas antiguas como prueba del nuevo schema.

No cerrar con "funciona" solo por un 2xx: releer titulo, estado, taxonomias, medios, metadatos, permisos y valores finales segun el destino. El acuse de un adaptador no sustituye la lectura de lo realmente guardado.

## Fuentes A Revalidar

- [n8n Form Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.formtrigger/)
- [n8n Form](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.form/)
- [n8n: depurar ejecuciones](https://docs.n8n.io/workflows/executions/debug/)
- [WordPress REST API](https://developer.wordpress.org/rest-api/)
