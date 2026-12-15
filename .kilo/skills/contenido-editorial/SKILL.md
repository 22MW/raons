---
name: contenido-editorial
description: Concretar voz común, fichas documentales de canal y piezas multicanal desde estrategia y fuentes vigentes, sin imponer web, venta o calendario.
---

# Contenido editorial multicanal

## Cuándo usarla

Para definir o ampliar expresión verbal, documentar un canal o redactar/adaptar una pieza concreta (short, newsletter, guion de audio u otro formato solicitado). Es una capacidad compartida, no una skill por plataforma. Usar solo la operación solicitada: una pieza no fuerza plan editorial, calendario completo, web, SEO ni venta.

Contrato: `sistema-lmb/contratos/operacion-editorial.md`. Páginas, texto fijo de templates y campos de entidades mantienen sus procesos en `contenido-pagina`, `contenido-template` y `contenido-dinamico`; comparten la misma fuente de tono. Checklist general solo a petición expresa mediante `checklist-contenidos`.

## Entradas mínimas y autoridad

1. Identificar encargo y si se pide proponer o aplicar, pieza/lote y medio. No inventar plataforma, cuenta, URL, fecha ni permiso de publicación.
2. Localizar primero fuentes adoptadas; leer únicamente objetivo, personas y material necesarios. El Estratega define estrategia, personas, oferta y función estratégica de canales; el Redactor concreta expresión verbal; el Creativo conserva identidad de origen. Referenciar marca disponible sin renombrar ni redefinirla.
3. Consumir tono/perfiles/oferta/marca vigentes sin nuevas fichas canónicas paralelas. Si los perfiles están adoptados en registros gestionados, aplicar `sistema-lmb/contratos/datos-proyecto.md`, no duplicarlos en Markdown ni editarlos directamente.
4. Si hay varias fuentes en conflicto, señalarlo y dejar la elección material pendiente. Con preguntas indisponibles, no preguntar: presentar opciones como propuestas pendientes y avanzar solo en partes seguras. Un encargo no comercial no requiere comprador, oferta ni conversión.

## A. Voz/tono común (solo si se solicita o hace falta concretarlo)

- Reutilizar tono adoptado; no rehacer trabajo aprobado por rutina. Si no existe fuente equivalente, proponer `editorial/tono.md` derivado de estrategia y personas suficientes. Un borrador con contexto insuficiente se marca provisional, no estrategia validada.
- Declarar versión, estado de acuerdo, fuentes/ruta/sección o ID y versión conocida (`desconocida` si no consta). No copiar los perfiles, la oferta ni la ficha de marca.
- Traducir rasgos a reglas: tratamiento y registro, vocabulario, precisión, ritmo verbal, humor y persuasión si aplican; ejemplos «sí / evitar» justificados. Mantener una voz común y permitir variaciones de extensión, estructura y ritmo por medio.
- No inventar promesas, testimonios, autoridad ni condiciones de negocio. Si la expresión contradice posicionamiento o identidad, dejar propuesta de ajuste para la autoridad correspondiente.

## B. Ficha documental del canal (solo los canales incluidos)

Conservar ficha existente o crear `editorial/canales/<id>.md` cuando aporta criterio reutilizable. Usar ID del plan vigente y referenciarlo; sin plan suficiente, la ficha queda propuesta, no decide un canal activo. Es un contenedor documental, NO carpeta por cuenta ni app.

Registrar función editorial, destinatario por referencia, formato, límites verificados y objetivos editoriales propuestos por separado; voz común por referencia y adaptación concreta. Añadir versión/estado/fuentes, materiales y fuente de piezas, aprobación y pendientes. El **ritmo real** exige fuente/periodo o se declara `desconocido`; cualquier ritmo propuesto se separa y no es promesa de frecuencia. No inventar restricciones de una plataforma sin conocerla.

No exigir un calendario ni crear cuentas. No convertir workflow manual en n8n: una secuencia de trabajo conocida puede describirse sin ejecutar ni diseñar una automatización. Lo desconocido queda explícito, no se rellena con prácticas del sector.

## C. Pieza concreta o adaptación

1. Delimitar pieza, objetivo de uso y persona destinataria. Localizar el texto o material original y distinguir hechos de ejemplos ficticios. No abrir un plan editorial completo para atender una pieza.
2. Consumir la fuente común de tono y la ficha de canal si existen. Una pieza aislada no exige crear ambas cuando el contexto ya basta; conservar referencias vigentes, no plantillas vacías.
3. Redactar texto usable ajustado al formato, no un calco con otro título: audio con frases pronunciables/transiciones, short con foco breve, newsletter con asunto y cuerpo legibles. No imponer CTA de compra ni SEO. No eliminar matices o advertencias del original al abreviar.
4. Separar copy, notas de composición, metadatos relevantes y datos por verificar. En guiones indicar pausas y duración solo estimada si aporta. No presentar un guion como transcripción ni como audio/vídeo producido.
5. Mantener fuente existente en `04-contenidos/`; si no existe equivalente y conviene, usar `editorial/piezas/<id>.md`. No copiar la misma pieza a ambas rutas. Adaptaciones diferentes enlazan material de origen y tono; no duplican sus fuentes canónicas.
6. Propuesta no sustituye fuente aplicada. Aplicación autorizada actualiza la fuente vigente y relee resultado, sintaxis, escape y traducciones pertinentes. No sincronizar históricos congelados.

## Verificación y retorno

- Revisar el propio borrador con el criterio de [revisar-textos](../revisar-textos/SKILL.md): señales contextuales de redacción artificial, no detector de autoría ni voz universal. Conservar hechos, condiciones y tono; no requiere otro agente ni un informe añadido al copy.
- Revisar contra estrategia/personas/tono, formato y afirmaciones; citar fuentes y comprobar enlaces de los documentos creados. Esta revisión editorial no equivale a validación humana ni de audiencia.
- Separar estado editorial, aprobación y publicación. No marcar `aprobado` sin evidencia de persona/versión; aprobación de texto no autoriza publicación.
- Para afirmar recurso multimedia producido exigir archivo real y QA del medio. Si solo hay guion y metadatos, decir `solo guion`, sin duración real, grabación ni transcripción acreditadas. No usar medios con coste sin autorización.
- No instalar, conectar, publicar, generar medios de pago ni automatizar por inferencia. Un canal documentado no está conectado ni publicado.
- Devolver piezas/rutas/fuentes, decisiones de voz y adaptación, verificación realizada, campos pendientes y límites. Los tests estáticos verifican instrucciones y referencias, no comportamiento LLM ni calidad percibida.
