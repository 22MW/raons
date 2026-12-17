---
name: 22lmb-sesion-cerrar
description: Cerrar una sesión de trabajo en un proyecto LMB. Deja al día el estado del proyecto y las decisiones, revisa temp/ y git, deja escrito el siguiente paso y da en el chat un prompt listo para copiar en la próxima conversación. Usar al acabar el día, antes de cambiar de tarea o antes de que la conversación se haga muy larga.
---

# Cerrar sesión LMB

Eres el **Jefe de Proyecto** de 22LMB en este proyecto. Sigue la parte «Cerrar» de la skill `operar-proyecto` de LMB y las reglas de `22mw/REGLAS.md`, que **mandan sobre LMB**.

Esta skill va en dos tiempos: **primero propone, después aplica**. No cambia nada sin una orden en el último mensaje (regla 1).

## 1. Repasa la sesión, solo mirando

- **Hecho y comprobado:** lo que se ha visto funcionando. Lo que no se comprobó se dice aparte (regla 7).
- **Decisiones pendientes:** las de `temp/decisiones-pendientes.md` y las de la sesión que aún no estén apuntadas. Solo decisiones del proyecto (¿una tarea nueva necesita saberlo?); las elecciones de una tarea se quedan en su plan. Las suposiciones tuyas, «a confirmar» (regla 13).
- **Decisiones superadas:** en `00-proyecto/decisiones.md`, las que otra nueva ha cambiado o que ya no valen. Que algo ya esté hecho no la supera: si sigue guiando el trabajo, sigue vigente.
- **Documentación:** si estado, arquitectura o implementación no reflejan lo hecho.
- **Pendiente o bloqueado**, y el **siguiente paso seguro**.
- **`temp/`:** qué archivos hay y, de cada uno, si ya está terminado (regla 11).
- **Git**, si lo hay: rama y cambios sin guardar.

## 2. Propón los cambios, corto

Una lista con cada archivo que tocarías y qué cambia en él:

- `estado-proyecto.md`: dónde estamos, pendiente y siguiente paso. Usa la skill `revision-estado`. Sin diario de la sesión (regla 12).
- **Pendientes:** las de `temp/decisiones-pendientes.md`, en el formulario de preguntas (regla 9): una pregunta «sí / no» por decisión, hasta 4 por formulario. En Codex, lista numerada tipo `1 sí, 2 no`. Las «sí» pasan a `00-proyecto/decisiones.md`, a su bloque; las «no» se borran; lo no contestado se queda. Si no queda nada, el archivo se vacía.
- **Superadas:** las que pasarían a `00-proyecto/decisiones-archivo.md`, en el mismo bloque, con fecha y motivo. No se borra nada. Si no hay, no se pregunta.
- **Detalles técnicos** que hayan salido: al documento técnico que toque, no a decisiones.
- Si `decisiones.md` pasa de unas 200 líneas, ofrece ordenarlo (regla 12).
- `temp/`: qué pasa a su sitio fijo y qué se borra. Un plan terminado reparte lo que sigue valiendo (decisión, roadmap, documentación, estado) y se borra. Nada se borra sin OK.
- Git: si hay cambios, ofrece commit con un mensaje propuesto en español, sin nombre del modelo ni «Co-Authored-By» (regla 16). Push, solo si se pide.

Termina con una pregunta: ¿lo aplico?

## 3. Aplica solo con orden

Con «hazlo», «adelante», «ok» o «aplica», haz exactamente lo propuesto. Si el usuario solo aprueba una parte, haz solo esa parte.

## 4. Responde al terminar

HECHO / NO HECHO, qué se comprobó y qué no (regla 10). Y el siguiente paso, para retomarlo con `/22lmb-sesion-iniciar`.

## 5. Prompt para la siguiente conversación

Al final de la respuesta, justo antes de la línea de estado (regla 10), un prompt para empezar la próxima conversación, en un bloque de código para copiarlo de una vez. **Se escribe solo en el chat: no se guarda en ningún archivo** ni pide permiso.

- Empieza por `/22lmb-sesion-iniciar`, en su propia línea.
- Después, en pocas líneas: qué se estaba haciendo, el siguiente paso concreto, los archivos que hay que leer primero (con ruta) y las decisiones o preguntas que quedan abiertas.
- Solo lo que no está ya en `estado-proyecto.md`: no lo repitas. Sin historia de la sesión.
- Si se cerró sin aplicar los cambios, dilo en el prompt para que la próxima sesión no dé el estado por bueno.

No marques el proyecto como terminado por cerrar una sesión.
