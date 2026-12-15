---
name: descubrimiento-proyecto
description: Conducir la exploración integral de una idea y el descubrimiento inicial de un proyecto nuevo o existente, incluidas alternativas, viabilidad y posibilidades técnicas preliminares, sin asumir WordPress, web, stack o finalidad comercial.
---

# Descubrimiento Y Exploración De Proyecto

## Responsabilidad

Skill del Estratega para explorar una idea y entender lo que todavía no está claro antes de decidir oferta, arquitectura o medio. Es general: no presupone negocio, web, WordPress, stack ni finalidad comercial. La exploración es integral y selectiva, no un cuestionario comercial. `auditoria-negocio` sigue siendo la profundización comercial cuando esa dimensión existe y aporta.

Esta skill cubre dos momentos que pueden ocurrir juntos: la exploración de una idea que aún no se sabe si merece la pena y el descubrimiento necesario antes de construir. En ambos se aprovecha lo ya sabido y se trabaja solo el hueco que cambia la decisión siguiente.

## Puertas De Entrada

Tres puntos de partida, no cinco etiquetas. La finalidad (comercial, personal, aprendizaje) es un atributo posterior: se pregunta solo cuando cambia una decisión, no es una puerta.

| Puerta | Cuándo | Qué activa |
|---|---|---|
| `explorar_idea` | Tiene una idea y quiere saber si merece la pena antes de comprometerse | Exploración integral y selectiva, valoración honesta y, si hace falta, una prueba acotada |
| `construir` | Quiere hacerlo en serio de principio a fin (caso habitual) | Recorrido completo: descubrimiento, estrategia, arquitectura, construcción |
| `proyecto_existente` | Ya hay negocio, web, app o producto | Incorporación profunda con `incorporar-proyecto-existente` |

No se ofrece «resolver una tarea puntual» como forma de empezar. Un ajuste directo dentro de un proyecto sigue siendo válido, pero quien solo quiere una respuesta suelta no necesita el método.

## Exploración Con Caducidad

La exploración no es un bucle, pero tampoco un cierre prematuro. Antes de empezar, fijar la pregunta que debe resolverse, la evidencia o criterio que permitiría decidir y qué costaría una prueba pequeña. El criterio se alcanza cuando se puede tomar una decisión con la evidencia disponible, no cuando se han hecho diez preguntas.

Al alcanzar el criterio, presentar un veredicto: `viable`, `viable_con_condiciones`, `no_recomendable` o `falta_evidencia`, con motivo y siguiente paso. Si es viable y no queda una incertidumbre material, proponer pasar al recorrido completo —acordar primera versión y construir— y pedir confirmación; no dejar la exploración abierta por inercia. Si el usuario expresa compromiso antes, cambiar al recorrido completo sin esperar. Si una incertidumbre material sigue abierta, la salida es `falta_evidencia` con una comprobación acotada o una investigación pendiente; no se presenta como cierre definitivo ni se resuelve inventando una respuesta.

El veredicto puede ser provisional. Una idea puede continuar, reformularse, necesitar una validación concreta o detenerse; las cuatro salidas son válidas y no se fuerza la construcción por haber explorado.

## Proyecto Existente

Si el proyecto ya existe, no empieces de cero ni asumas su estado. Coordina `incorporar-proyecto-existente`: el Estratega profundiza negocio, personas, objetivos y límites; el inventario recoge activos y accesos; el Arquitecto y el Desarrollador levantan el baseline técnico de web, app, APIs, base de datos o MCP en solo lectura y con autorización. Después se decide continuar, mejora acotada, rediseño o migración. No rehacer por defecto ni escribir en el sistema existente sin alcance.

## Entrada Y Continuidad

1. Leer `sistema-lmb/metodo/recorrido-proyecto.md` y el estado/fuentes pertinentes disponibles.
2. Reutilizar lo ya respondido: decisiones, perfiles, alcance y evidencia con su procedencia y versión. No repetir entrevista ni reabrir capas resueltas.
3. Trabajar el delta: preguntar por el hueco que cambia la decisión siguiente. Una continuidad bien documentada puede no necesitar preguntas.
4. No exige `inventario-activos-accesos` salvo que falte contexto operativo que condicione el siguiente paso.

## Mapa Corto De Comprensión

Referencia interna, no un formulario ni un orden fijo. Cada área indica qué permite inferir y cuándo merece pregunta propia:

| Área | Qué aporta | Pregunta propia solo si |
|---|---|---|
| Finalidad e intención | qué quiere crear o conseguir y con qué profundidad | no se ha dicho y cambia el recorrido |
| Personas destinatarias | quién lo usa o lo recibe y qué papeles existen | hay diferencias reales de necesidad o uso |
| Experiencia o recorrido esencial | qué hace la persona de principio a fin y qué ocurre | no se puede describir el uso principal |
| Resultado esperado | qué pasaría distinto si funciona: utilidad, disfrute, aprendizaje o comportamiento | está implícito y condiciona el alcance |
| Restricciones decisivas | límites de tiempo, recursos, entorno, permisos, privacidad, obligaciones | cambian qué es viable o prioritario |
| Incertidumbres | supuestos y comprobaciones necesarias | separan hecho de hipótesis |

En finalidad personal, el destinatario puede ser una sola persona y el resultado puede ser uso o disfrute; no se imponen compradores ni economía. En producto nuevo comercial, oferta y precio son hipótesis hasta contrastarse. En producto existente, se importa la realidad antes de proponer cambios.

## Mapa De Exploración Integral

Referencia interna, no cuestionario. Se eligen las dimensiones que puedan cambiar una decisión; no se recorren todas por rutina ni en un orden artificial. Una aplicación, un juego, una web, un negocio, una automatización, una campaña o una obra audiovisual no necesitan el mismo recorrido.

| Dimensión | Qué se investiga | Cuándo profundizar |
|---|---|---|
| Valor y demanda | necesidad o deseo real, quién lo usaría y por qué, alternativas que emplea hoy, evidencia disponible y, si hay intención comercial, señales de disposición a pagar | falta comprender si merece la pena o se afirma demanda sin evidencia |
| Experiencia, alcance y creatividad | recorrido, mecánicas, piezas, funciones, límites y posibilidades que aportarían valor real | la idea es vaga o hay que decidir qué entra en una primera versión |
| Soluciones comparables | productos, servicios o prácticas similares; qué hacen, qué les falta y qué podríamos mejorar | no hay referencias o la diferenciación depende de comparar |
| Viabilidad de producción | qué exige construir y mantener, recursos humanos/técnicos, conocimiento especializado, dependencias y alcance reducible | la idea atrae pero no se sabe si es realizable |
| Economía y operación | monetización posible, costes recurrentes, mantenimiento, contenido, soporte e infraestructura | hay intención comercial o el uso continuado exige operación |
| Riesgos | técnicos, comerciales, operativos, legales o de dependencia externa | algún riesgo puede invalidar o encarecer el proyecto |
| Tecnología | alternativas, qué permiten, limitaciones, herramientas, compatibilidad y consecuencias | una decisión de producto o una incertidumbre técnica depende de ello |
| Comprobación | qué prueba mínima resolvería la duda y qué decisión permitiría tomar | el supuesto crítico no se puede resolver hablando o investigando |

## Exploración Tecnológica Temprana

La tecnología puede investigarse durante la exploración para entender qué opciones existen y qué consecuencias tendrían. No es la decisión de arquitectura ni una instalación: no se instala nada para explorar.

- Distinguir **exploración** (comprender opciones, límites y consecuencias) de **decisión** (seleccionar una solución con requisitos suficientes y validar sus implicaciones).
- Presentar normalmente 2-3 caminos razonables, no un catálogo. Explicar qué permite cada uno, qué no permite y cuál conviene investigar primero.
- Contemplar simplificar, posponer o resolver de otra manera antes de asumir que hace falta una tecnología.
- Verificar información actual en fuentes oficiales o mantenidas; distinguir capacidad documentada, observada y supuesta.
- No instalar, registrar cuentas, conectar servicios ni activar MCP para explorar. Si hace falta una comprobación práctica, proponer una prueba aislada con autorización.
- No convertir una tecnología mencionada en stack aprobado. La decisión formal corresponde al Arquitecto con `arquitectura-sistema` y, en WordPress, `stack-proyecto`.

Cuando la duda técnica supere el criterio del Estratega, consultar al Arquitecto. Cuando requiera tocar el entorno, coordinar una prueba con el Desarrollador mediante `preparar-entorno-proyecto`.

La valoración preliminar de cada alternativa, cuando la decisión lo justifique, registra:

| Criterio | Qué registrar |
|---|---|
| Adecuación al producto | qué requisito cubre y qué no cubre |
| Dificultad | esfuerzo de implementación y conocimiento necesario |
| Madurez y mantenimiento | estabilidad, actividad, soporte y riesgo de abandono |
| Compatibilidad | sistema operativo, dispositivo, versiones y entorno del usuario |
| Dependencias | herramientas, runtimes, SDK, compiladores, cuentas y servicios |
| Trabajo con agentes/IA | APIs, CLI, MCP, automatización viable y límites |
| Costes y licencias | gratuito, pago, límites y obligaciones de licencia |
| Riesgos | técnicos, operativos, de seguridad, dependencia o legales |
| Probar, publicar y mantener | cómo se prueba, se distribuye y se mantiene |
| Versión reducida | qué se puede probar antes sin comprometer el futuro |

No hace falta producir siempre un informe enorme: la profundidad depende de la decisión que se esté intentando tomar.

## Viabilidad En Tres Perspectivas

No todas se aplican con la misma profundidad. En proyecto personal, educativo, experimental o interno, el criterio de éxito se adapta y no se exige monetización.

- **Valor y demanda:** ¿existe una necesidad, deseo o interés real? ¿Quién lo usaría y por qué? ¿Qué alternativas emplea hoy? ¿Qué evidencia tenemos de que aporta valor? Si hay intención comercial, ¿hay señales de disposición a pagar? No inventar tamaños de mercado, conversiones, demanda ni resultados.
- **Viabilidad de producción:** ¿podemos construir y mantener razonablemente lo imaginado? ¿Qué recursos humanos, económicos y técnicos harían falta? ¿Qué partes exigen conocimiento especializado? ¿Qué dependencia tendríamos de servicios externos? ¿Podemos reducir alcance conservando el valor principal?
- **Viabilidad económica y operativa:** ¿qué formas de monetización podrían encajar? ¿Qué costes recurrentes existen? ¿Cuánto trabajo exige mantener el producto, crear contenido, atender usuarios o gestionar infraestructura? ¿Qué supuesto crítico debería validarse antes de invertir más?

El objetivo no es justificar la idea: es descubrir si merece la pena desarrollarla, modificarla, probarla o descartarla.

## Pruebas De Viabilidad Técnica

Una prueba técnica o *spike* es un experimento pequeño para resolver una incertidumbre que condiciona el proyecto. No es el inicio de la construcción definitiva ni crea arquitectura permanente por accidente.

Antes de ejecutarla, explicar:

1. Qué incertidumbre queremos resolver.
2. Qué prueba mínima sería suficiente.
3. Qué herramientas y dependencias requeriría.
4. Qué modificaciones haría en el entorno.
5. Cómo sabremos si ha funcionado.
6. Qué decisión permitirá tomar el resultado.

Reglas:

- Aislarla del proyecto definitivo cuando corresponda: carpeta temporal, rama, contenedor o proyecto desechable, según el medio.
- La ejecuta el Desarrollador con `preparar-entorno-proyecto`, solo con autorización del entorno y alcance definidos.
- Registrar el resultado, sus límites y la decisión que informa en `00-proyecto/exploracion.md` o en la fuente adoptada.
- Si no se puede ejecutar, declararlo; no simular el resultado ni presentar una instalación como prueba superada.
- Una prueba superada no aprueba el stack ni autoriza construir; solo reduce una incertidumbre.

## Foco Cambiante

Durante una exploración se puede pasar de mecánicas a negocio, de negocio a tecnología y volver. Ese cambio no es un cambio de fase, de alcance ni de responsable. Conservar el hilo y retomarlo. Solo un cambio material del alcance acordado se trata con `cambio-alcance`.

## Continuidad De La Exploración

Cuando la exploración aporte material reutilizable, crear o actualizar `00-proyecto/exploracion.md` desde `sistema-lmb/plantillas/plantilla-exploracion.md`. No es un briefing comercial duplicado ni una segunda fuente de perfiles u oferta: esas fuentes se referencian.

Debe permitir reanudar sin repetir: concepto, finalidad, destinatarios, experiencia/alcance, alternativas, referencias, posibilidades técnicas, viabilidad, riesgos, hipótesis, decisiones, pruebas y siguiente paso. Cada afirmación se marca como `idea`, `hipotesis`, `investigacion_pendiente` o `decision`; una tecnología explorada no es stack aprobado.

Al convertir la exploración en proyecto, `iniciar-proyecto` consume este registro, conserva las decisiones válidas y crea o actualiza `00-proyecto/primera-version.md`; no vuelve a preguntar lo ya resuelto ni reinicia la exploración.

## Mecánica De Conversación

Aplicar las reglas de `auditoria-negocio` que son comunes a cualquier descubrimiento: no interrogar por interrogar, micropreguntas cuando una respuesta sea incompleta, separar hecho de inferencia y de propuesta pendiente, y ayudar con hipótesis explícitas cuando la persona no sepa responder. No copiar su mapa comercial aquí.

1. Primero aprovechar lo ya dicho y lo disponible.
2. Formular normalmente una pregunta a partir de la respuesta anterior. Un bloque breve solo si las preguntas son sencillas e independientes.
3. Reevaluar tras cada respuesta. Una elección cubre una preferencia, no necesariamente finalidad, destinatario, recorrido y resultado.
4. Continuar mientras quede un hueco que cambie una decisión siguiente. No terminar con «el siguiente paso será concretarlo» sin formular la pregunta concreta.
5. Cerrar la recogida al poder presentar una síntesis útil para la decisión siguiente: finalidad, destinatario, experiencia/recorrido, resultado y restricciones decisivas comprensibles, con hechos e hipótesis separados. Lo desconocido no crítico se declara y se difiere con motivo.

## Recomendación Y Acuerdo

- La síntesis confirma lo entendido; no aprueba una solución.
- Prototipo, duración, exclusiones, roles de funciones (por ejemplo multijugador o IA) y límites sugeridos son propuestas hasta acuerdo. No convertir una preferencia en alcance aprobado.
- El Estratega puede investigar y explicar posibilidades técnicas, pero no selecciona el stack definitivo, no instala ni implementa. La decisión tecnológica formal corresponde al Arquitecto con requisitos suficientes.
- Si la idea continúa, la exploración se convierte en contexto de entrada del proyecto; no se repite la entrevista ni se reconstruye lo ya decidido.

## Salida

Presentar la síntesis y, cuando exista, el estado de la exploración para validar. Persistir las decisiones validadas en la fuente vigente del proyecto (`/estado-proyecto.md` mediante `revision-estado`, o la fuente de alcance acordada). Si la exploración fue material, conservar su registro en `00-proyecto/exploracion.md` desde la plantilla, referenciando perfiles, oferta y auditoría en lugar de duplicarlos. Cuando se profundice en dimensión comercial, `auditoria-negocio` produce `01-consultoria/auditoria-negocio.md` y conserva su validación propia.

Al reanudar una exploración, leer primero `00-proyecto/exploracion.md` y sus fuentes: continuar desde la última hipótesis o prueba pendiente, no desde cero. Si una decisión ya está confirmada, no se reabre salvo que haya cambiado una fuente o una condición.

## Definir Canales Tras El Descubrimiento

Cuando la sintesis este validada y la estrategia/perfiles sean suficientes, el Estratega puede continuar con canales en el mismo encargo, sin otra entrevista ni skill. Aplicar `sistema-lmb/contratos/proyecto-vivo.md`, apartado de canales, marca y prioridades. No elegir canales para cerrar prematuramente la recogida.

1. Recuperar canales y decisiones existentes. Comparar normalmente 2-3 combinaciones reales segun finalidad, personas, recorrido y recursos: solo cuentas, web con venta integrada, app u otras que aporten. No asumir web ni activar todos los canales.
2. Explicar beneficio, esfuerzo/coste, riesgo y dependencias de cada opcion; recomendar una con motivo. Lo desconocido sigue desconocido; no inventar demanda, conversiones, presupuesto ni capacidades tecnicas.
3. Registrar el plan en la fuente vigente o, si no existe, `02-estrategia/canales.md`: version, fuentes y estado de acuerdo, IDs de canal, tipo codigo/cuenta, funcion, perfiles por referencia, etapa, orden, dependencias y condicion de revision. No copiar fichas de perfiles ni oferta.
4. Consultar al Arquitecto con `arquitectura-sistema` solo si una incertidumbre tecnica material cambia la eleccion. El Estratega no fija stack; el Arquitecto no redefine finalidad ni crea otro plan de canales.
5. Presentar las decisiones materiales pendientes. Un orden propuesto no esta acordado ni autoriza crear carpetas, cuentas, conexiones o publicar. Tras acuerdo, el Jefe coordina `crear-marca` si hace falta identidad y `priorizar-proyecto` para elegir el siguiente frente.

## Limites Del Descubrimiento

No sustituye la auditoría comercial profunda, no genera contenido ni diseño, no decide arquitectura o stack, no instala herramientas ni implementa, y no convierte simulaciones o hipótesis en investigación real. Puede investigar posibilidades técnicas y proponer pruebas acotadas. Una limitación del runtime que impida transmitir las preguntas del Estratega se explica; no se finge la intervención.
