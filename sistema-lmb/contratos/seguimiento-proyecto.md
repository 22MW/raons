# Seguimiento Canonico Del Proyecto

PN-03 consulta decisiones, tareas/prioridades y objetivos desde fuentes existentes, no una base de datos paralela. Complementa `proyecto-vivo.md`, `operacion-proyecto.md` y los contratos de datos/documentos. Los estados son declaraciones; presencia de archivo o fila no acredita acuerdo, tarea terminada o objetivo alcanzado. No se calcula progreso por cantidad de archivos.

## Fuentes

Convenciones solo si no se adopto otra fuente: `estado/DECISIONES.md`, `estado/PRIORIDADES.md`, `estado/OBJETIVOS.md`. No se crean por abrir la vista. Las tareas de prioridades son las mismas filas, no se reflejan en otra tabla. Una fuente ausente o narrativa es un estado valido de consulta, no otra fase obligatoria.

Adopcion opcional en `.lmb/fuentes-seguimiento.json`, exclusivamente metadata de rutas admitidas por el catalogo:

```json
{"schemaVersion":1,"sources":{"decisiones":"estado/DECISIONES.md","tareas":"estado/mi-plan.md","objetivos":"00-proyecto/primera-version.md"}}
```

El agente puede preparar esa metadata bajo alcance autorizado. No contiene titulos, datos, modelos, permisos, copias de filas o hechos de negocio. Una ruta adoptada invalida/ausente no se sustituye silenciosamente. Adopcion no acredita acuerdo o vigencia ni amplia acceso. No acepta rutas externas o fuera del catalogo. Solo una fuente por categoria en este incremento.

Si Contexto ya tiene `goalRef` y no se adopto una fuente de objetivos, se muestra referencia por adoptar: no se abre automaticamente ni se crea otra ficha de objetivo. Estado breve sigue siendo resumen, no una lista adicional editable.

## Proyeccion Y Edicion

`seguimiento-tablas.mjs` reconoce tablas Markdown conservadoras y CSV con encabezados de ID y decision/tarea/objetivo. Alias pertinentes conservan datos originales. Estado, motivo, responsable, dependencia, criterio y evidencia se muestran si estan declarados; un estado ausente no se rellena. Columnas desconocidas se conservan, no se convierten en campos inventados.

Fences/comentarios no generan registros. Sintaxis no soportada, IDs duplicados o columnas ambiguas impiden escritura estructurada; el documento sigue accesible en su lector/editor. No se adapta todo Markdown o contenido narrativo al esquema. La adopcion es por documento completo, no se seleccionan secciones/filas por heuristica de texto.

El cambio localizado conserva parrafos, columnas ajenas, BOM y finales de linea. La alta solo procede en tabla inequivoca sin columnas desconocidas, con ID unico y descripcion; no crea archivo. Identidad estable no se modifica en edicion rapida. Declarar acuerdo/logro requiere evidencia en una columna reconocida; su contenido no se verifica como aprobacion o realidad por el sistema. Formatos mas complejos se editan en su fuente con criterio profesional.

## Operaciones Y Fallos

`seguimiento-proyecto.mjs` lee/proyecta y prepara un documento completo sin escribir. `expectedHash`, ruta fuente, vinculacion de adopcion y localizador evitan recalcular sobre otra version. Un cambio observado de fuente/adopcion produce conflicto, no merge automatico. La comprobacion no es una transaccion de metadata y documento frente a un editor no cooperante.

El guardado usa `escribirArtefacto` existente con los bytes preparados, huella y operationId. Ante respuesta incierta se reenvia EXACTAMENTE esa peticion, sin reproyectar o generar otro ID; despues se relee. No se modifica el writer FIAB ni se acepta hash nulo para crear. Cancelar una navegacion no deshace un envio ya emitido. Borradores permanecen en memoria, no se promete recuperarlos tras cierre forzado.

## Privacidad

La fuente bajo negocio permanece sensible: sin consentimiento no se abre, devuelve ruta/nombre, ID, filas o contadores. Revelar temporalmente permite solo lectura; la edicion estructurada tambien se deniega. Ocultar elimina proyecciones/DOM sensibles y descarta lecturas tardias. Metadata no rebaja esa politica. Fuentes publicas no deben contener cifras/citas sensibles; adoptarlas no las anonimiza ni sanea.

No se copia contenido a contexto, estado o perfil. El registro opcional no es configuracion de runtime. La UI no programa eventos, conecta agentes o convierte un estado declarado en aceptacion humana. Encargos y journal tecnico son consumidores distintos, no sustitutos de decisiones/prioridades.
