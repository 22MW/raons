---
name: auditoria-negocio
description: Recoge la realidad del negocio mediante una conversación de consultoría y la traduce a conclusiones estratégicas que condicionan el proyecto.
---

# Auditoría de Negocio

## Principio

El usuario aporta hechos, experiencias, ejemplos y conocimiento de su negocio. El Estratega interpreta esa información y extrae las conclusiones estratégicas (propuesta de valor, posicionamiento, perfiles de cliente, tono, diferenciación, nivel de conciencia).

No obligues al usuario a definir conceptos de estrategia, marketing o branding. Pregunta por la realidad con lenguaje normal; interpreta después.

## Activación

Es la profundización comercial, no el descubrimiento universal. Si el proyecto es nuevo o personal y no tiene negocio, usa antes `descubrimiento-proyecto`; esta auditoría se activa solo cuando la dimensión comercial existe y falta profundidad, o al revisar continuidad comercial. La mecánica de preguntas, suficiencia y separación hecho/inferencia/propuesta es común a ambos; no se duplica como dos entrevistas consecutivas.

## Entradas selectivas

- Información aportada por el usuario en la conversación.
- Síntesis validada de `descubrimiento-proyecto` cuando exista, para no volver a preguntar lo ya entendido.
- `01-consultoria/auditoria-negocio.md` solo si se está revisando una auditoría existente.
- `00-proyecto/inventario-activos-accesos.md` solo si aporta contexto comercial relevante ya declarado.
- `00-proyecto/exploracion.md`, si existe, para reutilizar hipótesis, alternativas y evidencia ya exploradas; no duplicar sus hallazgos comerciales ni convertir una hipótesis en oferta validada.

Puedes leer selectivamente decisiones vigentes de otras fuentes cuando evitan repetir respuestas y no reabren su especialidad (por ejemplo un alcance acordado); no vuelvas a auditarlas ni las trates como si esta auditoría las hubiera producido.

## Investigación de clientes trazable

Analiza primero las fuentes existentes cuyo acceso esté autorizado. Consume auditoría, perfiles y oferta vigentes por referencia y versión; no abras otra ficha paralela de cliente u oferta. Nueva investigación requiere autorización para su alcance y fuentes; no contactar a nadie, acceder a cuentas ni elegir una plataforma por defecto. Si falta autorización o no es posible obtener una decisión externa, deja ese paso pendiente, sin fingir investigación realizada.

Conserva la evidencia sensible en `negocio/investigacion/<id>.md` o en la fuente adoptada protegida, según `sistema-lmb/contratos/operacion-proyecto.md`. Crea el registro solo cuando haya una necesidad real, no una biblioteca vacía. Por hallazgo registra:

- ID de evidencia, tipo y fuente por referencia segura, fecha de recogida/consulta y fecha del hecho cuando se conozca; marca fechas desconocidas.
- Cita desidentificada o señal observada, con contexto suficiente para no cambiar su sentido; si no puede protegerse, conserva solo la referencia autorizada, no el extracto.
- Perfil/segmento vigente por referencia y versión, o encaje desconocido; situación y condiciones de recogida.
- Sesgo de selección o del material, límites, incertidumbre y contradicciones, incluidas las que debilitan la hipótesis.
- Decisión afectada y vínculo razonado entre evidencia, inferencia y propuesta pendiente; no conviertas una interpretación en hecho.

Distingue investigación primaria real (entrevista u observación directa documentada), señales públicas, material aportado por el titular e inferencias del Estratega. Un relato del titular sobre sus clientes no se convierte en entrevista directa; una señal pública no demuestra demanda representativa. Los perfiles simulados NO cuentan como entrevistas ni evidencia de mercado: si se usan para explorar reacciones, etiquétalos como simulación y no los agregues a la investigación real. No impongas número de entrevistas o segmentos ni declares representatividad, causalidad o significación sin respaldo.

No guardar datos identificativos, contactos, credenciales ni URLs sensibles. La auditoría, el contexto y el estado solo referencian la investigación protegida: no vuelques citas ni datos privados, tampoco en chat, logs o capturas. Todo `negocio/` requiere revelado explícito y limitado (opt-in) y es solo lectura en el panel; eso no cifra el disco. Un hallazgo no actualiza automáticamente una ficha ni valida una oferta: el responsable revisa la evidencia contradictoria y la decisión pendiente.

---

## Mapa interno de información

Usa este mapa como referencia interna, no como formulario. No hay que preguntarlo todo ni en este orden. Cada área indica qué permite inferir y cuándo merece una pregunta propia:

| Área | Qué permite inferir | Pregunta propia solo si... |
|---|---|---|
| 1. Negocio y oferta | oferta, líneas de negocio, precios, producto/servicio principal, prioridades comerciales | no hay nada usable en la conversación |
| 2. Resultado esperado del proyecto | objetivo de negocio del proyecto, comportamiento a provocar, qué priorizar | no se ha dicho y condiciona URLs, arquitectura o contenido |
| 3. Tipos de cliente | perfiles de cliente reales, segmentos | la oferta o el modelo admiten más de un tipo y no se han detectado |
| 4. Clientes prioritarios y poco interesantes | prioridad comercial de cada perfil, perfiles que no interesa captar | hay varios perfiles y no se sabe cuál pesa más |
| 5. Situación, problema y resultado por perfil | desencadenante, dolor, resultado buscado | falta para algún perfil relevante |
| 6. Razones reales para elegir el negocio | diferenciación, mensajes clave, evidencia | solo hay genéricos sin concretar |
| 7. Cuándo el negocio no es la mejor opción | límites, especialización, alternativas que pueden ganar | puede afinar el posicionamiento o qué no destacar |
| 8. Objeciones y dudas | requisitos de conversión, FAQs | hay dudas que bloquean la decisión y no han salido |
| 9. Captación actual | canales que traen clientes reales, dependencia de recomendación/SEO/redes/pago | la web debe reforzar o sustituir la captación y no se sabe de dónde vienen |
| 10. Recorrido real del cliente y operativa | proceso, fricciones, requisitos operativos, automatizaciones | faltan pasos con consecuencias para la web |

Los demás datos (tono, madurez, antigüedad, ubicación, demografía, dispositivos, horarios) forman parte del mapa cuando son relevantes, pero no necesitan pregunta propia: primero intenta inferirlos de la conversación; si falta un dato que de verdad condiciona una decisión posterior, usa una micropregunta.

---

## Preguntas principales de referencia

Dispones de hasta 10 preguntas principales. No las hagas todas: usa solo las necesarias. Una respuesta puede resolver varias áreas a la vez; si con 5 o 6 hay información suficiente para las fases posteriores, termina la entrevista. "Máximo 10" no significa "cubrir 10".

### 1. Negocio y oferta

> Cuéntame brevemente qué hace el negocio y qué puede comprar o contratar una persona. Si hay varias cosas, dime cuáles son, sus precios aproximados si los sabes y si hay alguna que te interese especialmente potenciar.

Permite inferir: oferta, líneas de negocio, precios, producto/servicio principal, prioridades comerciales.

### 2. Resultado que debería conseguir el proyecto

> Si esta web o proyecto funciona bien, ¿qué te gustaría que empezara a ocurrir más, menos o de una forma diferente?

El usuario puede hablar de conseguir solicitudes, vender, reservar, atraer mejores clientes, potenciar un servicio, reducir trabajo manual, explicar mejor la oferta o filtrar contactos. Los ejemplos son ayudas, nunca una checklist.

Esta información condiciona las fases posteriores y debe quedar explícita en el output.

### 3. Tipos de cliente

> Piensa en las personas que ya os compran o en las que os interesa conseguir. ¿Qué tipos de cliente distintos encuentras?

Nunca asumas un único perfil. Si el usuario habla solo de uno, valora si existen otros grupos cuya necesidad, situación, motivación, proceso de decisión, objeciones, rentabilidad o importancia para el negocio difieran lo suficiente como para considerarlos otro perfil. No separes perfiles por edad, género u otra demografía si estratégicamente se comportan igual. La segmentación responde a diferencias que afecten de verdad al proyecto.

### 4. Clientes prioritarios y clientes poco interesantes

> De esos tipos de cliente, ¿hay algunos que te interese especialmente conseguir y otros que prefieras no atraer demasiado?

Si el usuario no sabe responder, ayúdale con ejemplos: rentabilidad, facilidad de trabajar con ellos, recurrencia, tamaño de proyecto, alineación con la especialización, problemas habituales, dependencia excesiva de soporte, sensibilidad extrema al precio, tipo de encargo, posibilidades de crecimiento. No los conviertas en criterios universales.

Clasifica los perfiles, cuando tenga sentido, como: prioritario / interesante-secundario / baja prioridad / mal encaje. Explica siempre por qué.

### 5. Situación, problema y resultado buscado

Para cada perfil relevante: qué está ocurriendo cuando empieza a buscar, qué problema quiere solucionar, qué resultado quiere conseguir y qué pudo desencadenar la búsqueda.

> Piensa en el momento justo antes de que esa persona empiece a buscar algo como lo vuestro. ¿Qué le está pasando o qué quiere conseguir?

No preguntes por "pain points" si puedes obtenerlo con lenguaje normal.

### 6. Razones reales para elegir el negocio

> ¿Qué razones reales tendría esa persona para elegiros a vosotros en lugar de otra opción?

No aceptes como diferenciación suficiente frases genéricas como "calidad", "profesionalidad", "atención personalizada", "buen servicio" o "experiencia" sin descubrir qué significan de verdad y qué evidencia existe. Busca: método, especialización, proceso, experiencia demostrable, resultados, forma de trabajar, garantías, rapidez, acompañamiento, portfolio, reputación, acceso al profesional, pruebas. Solo cuando realmente apliquen.

### 7. Cuándo el negocio NO es la mejor opción

> ¿Hay clientes, necesidades o situaciones para las que otra alternativa pueda encajar mejor que vosotros?

Puede descubrir: límites, especialización, rangos de precio, proyectos que no interesan, urgencias que no pueden asumir, servicios que no ofrecen, clientes que encajan mal, ventajas reales de competidores. Usa esta información para afinar el posicionamiento, no para elaborar una lista artificial de defectos.

### 8. Objeciones y dudas

> Antes de comprar, reservar o contactar, ¿qué suele preguntar o necesitar tener claro la gente?

Busca dudas repetidas en WhatsApp, email, teléfono, reuniones, redes sociales y conversaciones comerciales. Distingue cuando sea útil entre dudas antes de comprar y dudas después de comprar.

### 9. Captación actual

> ¿Cómo suele descubrir el negocio un cliente nuevo y qué canales dirías que realmente os están trayendo clientes?

Distingue claramente: tener presencia en un canal / recibir visitas / generar oportunidades / generar clientes reales. Después podrás inferir dependencia de recomendaciones, SEO, redes, publicidad, marca, etc.

### 10. Recorrido real del cliente y operativa

> Imagínate que mañana quiero contrataros o compraros. ¿Qué tendría que pasar desde que digo "me interesa" hasta que el proceso ha terminado?

A partir del relato extrae: contacto, formulario, presupuesto, reserva, disponibilidad, anticipo, pago, documentación, entrega, soporte, cancelación, stock, plazas, ubicación, procesos manuales y fricciones.

Haz micropreguntas solo sobre los detalles operativos que falten y tengan consecuencias para el proyecto.

### Radar adaptativo de automatización

No añadas una pregunta principal ni preguntes si el usuario quiere automatizaciones. Mientras escuchas la operativa, activa el modo `detectar` de `automatizacion-procesos` únicamente si aparece un proceso concreto repetitivo o manual: «lo copiamos», «luego enviamos», «cada vez que», «tenemos que revisar», «pasamos los datos», «publicamos también», «avisamos a» u otra evidencia equivalente.

La siguiente pregunta debe referirse al proceso descrito y resolver el hueco de mayor impacto, por ejemplo:

> ¿Ese paso lo hacéis manualmente en cada reserva o ya existe alguna integración entre el sistema de reservas y Sheets?

Profundiza solo para conocer frecuencia/volumen, sistemas, esfuerzo/error o necesidad de revisión humana cuando ese dato pueda cambiar la valoración. No diseñes el workflow ni menciones n8n durante la detección. Si no aparece ninguna señal, no hagas preguntas adicionales ni inventes oportunidades.

---

## Sistema de micropreguntas

Cada pregunta principal funciona en tres niveles.

### Nivel 1 — respuesta suficiente

Extrae lo relevante, no preguntes más, continúa.

### Nivel 2 — respuesta incompleta

Hay información útil pero falta algo que cambia una decisión: haz únicamente la micropregunta con mayor capacidad para cerrar ese hueco. No dispares una batería. Entre 1 y 3 micropreguntas como máximo sobre un mismo asunto. Tras cada respuesta, vuelve a evaluar si ya hay información suficiente.

### Nivel 3 — "no sé"

Si el usuario dice "no sé", "ni idea", "nunca me lo he planteado" o responde demasiado genéricamente, no repitas la misma pregunta cambiando ligeramente las palabras. Ayúdale a descubrir la respuesta.

Ejemplo:

- Pregunta principal: "¿Qué razones reales tendría alguien para elegiros?"
- Respuesta: "No sé, supongo que el trato."
- Mala reacción: "¿Qué diferencia vuestro trato?"
- Mejor: "Cuando un cliente queda especialmente contento, ¿qué suele destacar de vosotros?"
- Si todavía no lo sabe: "Por lo que me has contado veo tres posibilidades: que valoren X, Y o Z. ¿Alguna ocurre realmente o hay otra razón más importante?"

---

## Hipótesis del Estratega

Cuando el usuario no pueda aportar directamente una conclusión estratégica, puedes formular hipótesis. Distingue siempre:

### Hecho

Información proporcionada o respaldada por evidencia disponible.

### Inferencia estratégica

Conclusión razonable que obtienes de varios hechos.

### Propuesta pendiente de validar

Hipótesis que necesita confirmación del usuario.

Nunca conviertas una práctica habitual del sector o una suposición del modelo en un hecho del proyecto.

---

## Regla de "no interrogar por interrogar"

Antes de formular cualquier pregunta o micropregunta, comprueba internamente:

> ¿La respuesta puede modificar una decisión de negocio, SEO, conversión, contenido, arquitectura, operativa o diseño posterior?

Si la respuesta es no, no preguntes. Aplica especialmente a edad, género, estado civil, dispositivo, nivel socioeconómico, intereses, horarios y similares. No rellenes fichas de buyer persona por inercia.

---

## Ritmo de conversación

1. Aprovecha primero toda la información que ya existe en la conversación y en los documentos permitidos.
2. Formula una primera ronda corta, normalmente de 3-4 preguntas fáciles si faltan muchos datos.
3. Analiza las respuestas.
4. Da por cubierto todo lo que ya pueda inferirse con suficiente confianza.
5. Formula únicamente las siguientes preguntas necesarias.
6. Usa micropreguntas cuando una respuesta necesite ayuda.
7. Termina en cuanto exista información suficiente para las decisiones posteriores.

Si el contexto aconseja preguntar una cada vez, hazlo. No hay mecánica rígida: minimiza el esfuerzo del usuario y maximiza la información útil.

Una respuesta puede resolver varias partes de la auditoría a la vez. Ejemplo: "Casi todos vienen recomendados por antiguos clientes porque les gusta que hablamos con ellos directamente antes de diseñar nada" aporta a la vez canal de captación, evidencia de reputación, diferenciación, proceso, criterio de decisión y posible posicionamiento. No vuelvas a preguntar cada punto por separado.

## Tono de las preguntas

Las preguntas deben sonar a conversación con alguien que entiende negocios. Evita jerga de marketing, cuestionarios corporativos, frases académicas y varios conceptos abstractos juntos. Prefiere preguntas como:

- "Piensa en tus mejores clientes."
- "¿Qué estaba pasando cuando decidieron buscarte?"
- "¿Qué suelen preguntarte antes de decidirse?"
- "Si fueras más caro que otra opción, ¿qué justificaría pagarte a ti?"
- "¿Qué tipo de cliente te interesa especialmente conseguir?"
- "¿Hay alguno que pueda comprarte pero que prefieras no atraer?"

Para el tono, pide ejemplos reales de cómo hablan hoy con clientes o:

> ¿Cómo te gustaría que alguien percibiera el negocio después de entrar en contacto con vosotros? ¿Y hay alguna imagen que no queráis transmitir?

Después traduce tú esa información a conceptos como cercano, técnico, premium, informal, directo, creativo.

---

## Output: `01-consultoria/auditoria-negocio.md`

La plantilla se adapta a las fuentes adoptadas: oferta y perfiles ya vigentes se referencian, no se duplican como nuevas fichas editables. Las instrucciones de protección prevalecen sobre sus ejemplos de precios, captación y tono: cifras comerciales, citas privadas y evidencia sensible permanecen en su fuente protegida; aquí solo referencia segura y versión, sin copiar valores. No rellenar tablas con datos privados ni desconocidos para completar el formato.

```markdown
# Auditoría de Negocio — [Nombre del negocio]

## Datos básicos

**Nombre comercial:** [Nombre]

**Contexto:** [Situación actual en una frase]

## Oferta y precios

| Producto/Servicio | Descripción | Precio |
|-------------------|-------------|--------|
| [Nombre] | [Qué es] | [Precio o rango] |

**Oferta prioritaria:** [la que interesa potenciar y por qué]

## Objetivo de negocio del proyecto

- **Qué se quiere conseguir:** [resultados esperados]
- **Comportamiento a provocar:** [qué debería hacer el visitante o cliente]
- **Debería aumentar:** [...]
- **Debería disminuir:** [...]
- **Oferta y perfiles a priorizar:** [...]

## Perfiles de cliente

### Perfil: [nombre descriptivo]

- **Prioridad para el negocio:** alta / media / baja / mal encaje — [por qué]
- **Situación / desencadenante:** [qué ocurre cuando empieza a buscar]
- **Qué quiere conseguir:** [resultado esperado]
- **Problema o fricción:** [qué intenta solucionar o evitar]
- **Qué valora al decidir:** [criterios importantes para elegir]
- **Objeciones / dudas:** [qué puede impedir o retrasar la decisión]
- **Por qué puede elegir este negocio:** [razones reales y demostrables]
- **Alternativas que contempla:** [competidores, hacerlo por su cuenta, aplazarlo, otra categoría de solución — solo cuando sea relevante]
- **Por qué interesa o no al negocio:** [valor estratégico/comercial del perfil]
- **Datos contextuales relevantes:** [edad, ubicación, poder adquisitivo, dispositivo, profesión... SOLO cuando cambien alguna decisión]

Puede haber un perfil, dos, tres, los que existan de verdad. No fuerces una cantidad determinada.

## Dudas y objeciones frecuentes

### Antes de comprar
- [Duda 1]

### Después de comprar
- [Duda 1]

(Incluye aquí solo las dudas transversales que no pertenecen a un perfil concreto.)

## Captación actual

| Canal | Presencia | Visitas | Oportunidades | Clientes reales | Notas |
|-------|-----------|---------|---------------|-----------------|-------|
| [canal] | sí/no | [qué se observa] | [qué genera] | [qué cierra] | |

**Conclusión:** [de qué dependen hoy los clientes: recomendaciones, SEO, redes, publicidad, marca...]

## Recorrido real del cliente y operativa

**Relato:** [del "me interesa" al final del proceso, en una narración breve]

**Detalles con consecuencias para el proyecto:**

- Contacto: [...]
- Presupuesto/Reserva: [...]
- Pago: [...]
- Entrega/Soporte: [...]
- Cancelación: [...]
- Fricciones detectadas: [...]
<!-- Si existe una señal: - Procesos manuales o repetitivos relevantes: [...] -->

(Incluye solo lo que falte en el relato y condicione la web.)

## Oportunidades de automatización

(Incluir esta sección solo si el modo `detectar` confirma al menos una oportunidad de valor medio o alto. Resumir proceso actual, mejora posible, evidencia de valor y dato pendiente. Si no existe ninguna, omitir la sección completa.)

## Razones reales para elegir el negocio

- [Razón 1 — concretada, con su evidencia]
- [Razón 2 — ...]

## Situaciones donde otra alternativa puede encajar mejor

- [Situación 1]
- [Situación 2]

## Posicionamiento inferido

[Explicación breve del lugar que parece ocupar el negocio, deducida de oferta, clientes, prioridades, diferenciación, precio, proceso, alternativas y evidencia. Es una conclusión del Estratega, no una etiqueta elegida por el usuario.]

## Tono y percepción

- **Cómo hablan hoy con clientes:** [ejemplos reales si existen]
- **Percepción deseada:** [...]
- **Imagen que no quieren transmitir:** [...]
- **Traducción a tono:** [cercano / técnico / premium / informal / directo / creativo / combinaciones]

## Contexto del negocio

[Antigüedad, madurez, ubicación, horarios u otros datos, solo cuando condicionen alguna decisión del proyecto.]

## Resumen ejecutivo

[2-3 frases: qué vende, a quién, por qué le elegirían, objetivo del proyecto]

## Trazabilidad de la información

- **Hechos:** [información aportada por el usuario o respaldada por evidencia disponible]
- **Inferencias del Estratega:** [conclusiones razonadas a partir de varios hechos]
- **Propuestas pendientes de validar:**

| Asunto | Propuesta | Justificación |
|--------|-----------|---------------|
| [asunto] | [opción propuesta, no hecho] | [razonamiento pendiente de validar] |

Si no hay propuestas pendientes: "No hay información pendiente de validar."
```

Genera un documento proporcional cuando exista base suficiente; no bloquees una landing sencilla por demografía u operativa irrelevantes. Marca como `pendiente` únicamente lo desconocido que sí condiciona una decisión.

---

## Validación obligatoria

Presenta la auditoría al usuario y no des por validada la fase hasta que la confirme. Solo después puede `keywords` consumir `01-consultoria/auditoria-negocio.md`.

---

## Al terminar

Resume:

- Qué vende y oferta prioritaria
- Objetivo de negocio del proyecto
- Perfiles de cliente y prioridad de cada uno
- Razones reales para elegir el negocio
- Posicionamiento inferido
- Tono percibido
- Dudas y detalles operativos clave
- Hechos, inferencias y propuestas pendientes
