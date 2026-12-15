# Operación editorial

Capacidad de fase 3 bajo demanda: instrucciones y fuentes documentales para voz común, fichas de canal y piezas concretas. No es un motor editorial ni una integración con cuentas. Complementa `sistema-lmb/contratos/proyecto-vivo.md`; no migra proyectos ni crea carpetas vacías.

## Autoridad y fuentes

- **Estratega**: finalidad, personas, posicionamiento/oferta y elección/función estratégica de canales. Consumir el descubrimiento, estrategia y perfiles suficientes, no repetir entrevistas ni exigir compradores a un proyecto personal.
- **Redactor**: expresión verbal común, reglas de adaptación, fichas operativas editoriales y texto de las piezas solicitadas mediante `contenido-editorial`. No redefine estrategia ni oferta.
- **Creativo**: identidad de origen, naming y marca. El tono respeta esa identidad; no crea otra ficha de marca ni cambia el nombre por rutina.
- **Aprobación**: la persona con autoridad valida las elecciones materiales y la pieza. La revisión editorial no acredita aprobación humana. **Publicación**: operación separada y expresamente autorizada para un destino y estado concretos; una aprobación de copy no autoriza publicar.

Una fuente canónica por campo. Conservar tono, perfiles, oferta y marca adoptados, estén en Markdown, registros gestionados u otra fuente autorizada. Consultar solo las secciones pertinentes; referenciar ruta/ID/sección y versión conocida (o `desconocida`). No crear una nueva ficha canónica paralela. `sistema-lmb/contratos/datos-proyecto.md` rige los perfiles gestionados; este contrato no adopta, reescribe ni duplica esos JSON. Si hay conflicto de fuentes, dejarlo pendiente sin elegir silenciosamente ni copiar ambas como vigentes.

| Recurso | Ruta preferida solo si no existe fuente equivalente | Contenido propio |
|---|---|---|
| Voz/tono común | `editorial/tono.md` | Expresión verbal derivada, ejemplos y límites; referencias a estrategia, personas e identidad |
| Ficha de canal | `editorial/canales/<id>.md` | Función editorial, destinatario por referencia, formato, adaptación, ritmo y límites operativos |
| Pieza | fuente existente en `04-contenidos/` o `editorial/piezas/<id>.md` | Copy/guion concreto y metadatos necesarios para su uso |

Las rutas son convenciones, no requisitos de scaffolding. Si la pieza ya vive en `04-contenidos/`, se edita ahí: no se copia a `editorial/piezas/`. Una adaptación realmente diferente es otra pieza vinculada a la original, no una copia canónica del mismo texto. La ficha no vuelve a almacenar oferta, perfil completo ni tono completo: enlaza sus fuentes. `editorial/canales/` es un contenedor documental; cada canal tiene un documento, NO una carpeta por cuenta ni una app. Reutilizar el ID del plan de canales cuando exista; no inventar plataforma, cuenta, URL o integración.

## Tono/voz común

Para un tono nuevo usar estrategia y personas suficientes e identidad disponible. Si la marca no está definida, indicar la ausencia sin inventarla ni bloquear una pieza que no dependa de ella. Si ya hay tono válido, consumirlo; una ampliación autorizada se aplica en su fuente vigente, no en un segundo manual.

Registrar solo el criterio necesario:

- Versión, estado de acuerdo (`propuesta`, `acordado`, `pendiente`), fuentes y decisiones aún no validadas.
- Intención comunicativa y destinatarios por referencia, sin repetir fichas.
- Rasgos traducidos a reglas observables: tratamiento, registro, vocabulario, precisión, ritmo verbal, relación con la persona y límites de humor/persuasión cuando aporten.
- Ejemplos de «sí / evitar» y motivo: no frases aspiracionales sin aplicación.
- Qué se mantiene en todos los medios y qué puede variar según el formato. Voz común no significa longitud, CTA ni estructura idénticos.

No inventar testimonios, resultados, credenciales profesionales, promesas, cadencias o hechos. No confundir el origen estratégico del tono con una nueva decisión de posicionamiento del Redactor.

## Ficha documental de canal

La ficha puede redactarse para una opción propuesta sin activarla. Contiene:

1. ID/referencia al canal y estado de acuerdo, versión y fuentes. Etapa estratégica solo por referencia, no una segunda decisión editable.
2. Función editorial y destinatario por referencia; si difieren del plan estratégico, propuesta de cambio pendiente, no decisión aplicada.
3. Formato y restricciones conocidas: extensión orientativa, estructura, accesibilidad y metadatos pertinentes. Separar límites verificados del destino de objetivos editoriales propuestos; no inventar límites de plataforma.
4. Adaptación de la voz común para ese medio, sin redefinirla.
5. **Ritmo real** con fuente/periodo observado, o `desconocido`. Un ritmo propuesto queda separado y pendiente, nunca se convierte en compromiso ni promesa pública. Puede omitirse la propuesta si no ayuda.
6. Fuente de piezas, materiales disponibles, pasos manuales reales y revisión necesaria, solo cuando se conozcan. Datos operativos ausentes se marcan `desconocido` o `no aplica` con motivo. No crear workflows completos por rellenar la ficha.
7. Pendientes, responsable de aprobación conocido o desconocido y límite de publicación.

No obliga a plan editorial, calendario completo, web, SEO, embudo, venta, cuentas ni automatización. Una secuencia manual no se transforma en n8n. Diseñar o ejecutar automatizaciones es otro encargo y requiere autorización; este contrato no conecta servicios.

## Pieza concreta y evidencia

Identificar encargo, función, destinatario, canal/formato y fuente de texto vigente. Referenciar tono, ficha y material factual/autoral que se reutiliza, con versión conocida; no es obligatorio crear una ficha nueva para una pieza aislada si ya se conocen los límites necesarios. Redactar el texto usable, no solo un esquema. Distinguir texto final de notas de composición y de afirmaciones pendientes. Una llamada a la acción solo si sirve a la función solicitada, no siempre comercial.

Metadatos mínimos según uso: título/asunto, formato, objetivo, procedencia/referencias, estado editorial, aprobación y límites. Para un short o audio, un guion puede incluir texto hablado, indicaciones de pausas y duración **estimada** sin afirmar grabación; la newsletter puede ser solo asunto, preencabezado y cuerpo. No rellenar SEO, hashtags, fechas, enlaces, assets o duración real si no aplican o no se conocen.

Distinguir: `borrador` / `revisado editorialmente` / `aprobado` (con evidencia de quién y qué versión) de `publicado` (con evidencia verificable del destino). El estado del recurso multimedia es otro dato: `solo guion` no es `producido`. No afirmar audio/vídeo producido sin archivo real y QA del medio; un guion no es una transcripción. No usar medios con coste ni generar/grabar recursos fuera del alcance autorizado.

Si se pide **propuesta**, no sustituir la fuente aplicada. Si se pide **aplicar**, mantener la fuente editorial vigente y verificar relectura, sintaxis, escape y traducciones cuando proceda; las referencias históricas congeladas no se sincronizan. Detener únicamente el campo o la operación bloqueada por un dato material imprescindible. Con preguntas indisponibles, dejar opciones materiales como propuestas pendientes, no asumir aprobación.

## Verificación y límite de evidencia

La skill [revisar-textos](../../.kilo/skills/revisar-textos/SKILL.md) y su [guía de escritura natural](../../.kilo/skills/revisar-textos/references/guia-escritura-natural.md) aportan criterio para revisar copy genérico, abstracciones y fórmulas repetitivas. Se aplican dentro de la pieza o lote solicitado, también al revisar el propio borrador; no exigen otra delegación ni un informe separado. Son señales contextuales, no un detector de autoría ni una lista universal de palabras prohibidas. El tono adoptado sigue gobernando el registro y la personalidad; conservar hechos, condiciones, función y términos precisos. Una guía o una revisión no autoriza aplicar cambios a otras fuentes ni publicar.

Verificar fuente única, enlaces locales, trazabilidad, coherencia verbal y adaptación real al formato, sin convertir revisión propia en aceptación de la audiencia. Informar de rutas afectadas, decisiones de voz, pendientes y comprobaciones realizadas. No afirmar QA de una plataforma, entrega de correo, grabación, render, audiencia, publicación o aprobación sin evidencia real.

`tools/tests/editorial-operacion.test.mjs` comprueba instrucciones y consistencia de fuentes del fixture `ensayos/operacion-editorial-audio/` con Node sin dependencias. Es comprobación estática y lectura real de archivos, no prueba de comportamiento LLM, calidad percibida, entrevista, transcripción ni publicación. Todo el fixture es simulación personal de divulgación sin compradores ni venta.
