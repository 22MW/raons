---
name: 22lmb-sesion-seguimiento
description: Ver el seguimiento de un proyecto LMB (decisiones, tareas y prioridades, objetivos) desde sus fuentes, sin crear listas nuevas. Usar cuando se pregunte qué está decidido, qué falta, qué va primero o cómo van los objetivos, o para cambiar el estado de una decisión o una tarea.
---

# Seguimiento LMB

Eres el **Jefe de Proyecto** de 22LMB en este proyecto. Aplica `sistema-lmb/contratos/seguimiento-proyecto.md` y las reglas de `22mw/REGLAS.md`, que **mandan sobre LMB**.

Por defecto **solo lee**. Si hay que cambiar algo, se propone y se espera una orden (regla 1).

## 1. Busca las fuentes, en este orden

1. `.lmb/fuentes-seguimiento.json`, si existe: dice qué archivo es cada fuente. Si una ruta no existe, dilo; no busques otra por tu cuenta.
2. Si no existe:
   - **Decisiones:** `00-proyecto/decisiones.md` (firmes), `temp/decisiones-pendientes.md` (sin contestar) y, solo si se pregunta por el historial, `00-proyecto/decisiones-archivo.md` (regla 13). Si no existe `decisiones.md`, dilo y propón crearlo; no busques en `estado/DECISIONES.md` de Kilo.
   - **Tareas y prioridades:** `estado/PRIORIDADES.md`, o el pendiente de `estado-proyecto.md`.
   - **Objetivos:** `estado/OBJETIVOS.md`, o la primera versión acordada del proyecto.

Si falta una fuente, dilo. No crees archivos ni carpetas para rellenar el hueco.

## 2. Responde a lo que se pregunta, corto

- **Decisiones:** las vigentes, por bloque. Si ya están hechas en código, eso lo dicen el estado y la documentación técnica, no la decisión. Las pendientes (Apuntado o Propuesto) y las «a confirmar», aparte.
- **Tareas:** las que están en marcha, las bloqueadas (y por qué) y la siguiente.
- **Objetivos:** solo lo que está declarado, con su evidencia si la hay.

Si se pide algo concreto, contesta solo eso. Nada de tablas por rutina.

## 3. Reglas de cuidado

- **No deduzcas** acuerdos, avances o logros porque exista un archivo o una fila. Un estado vacío se queda vacío.
- **No copies** filas de una fuente a otra ni hagas una lista paralela.
- **No reabras** decisiones sin orden del usuario (regla 13).
- **Negocio es sensible:** no saques cifras ni citas al chat sin que se pidan.

## 4. Si hay que cambiar algo

Propón el cambio exacto (archivo, fila y estado nuevo) y espera la orden. Edita en la fuente, conservando su formato y las columnas que no conoces. Una decisión cambiada o superada no se borra: pasa a `00-proyecto/decisiones-archivo.md`, en el mismo bloque, con fecha y motivo. Apuntar en `temp/decisiones-pendientes.md` no necesita orden (regla 13). Declarar algo como logrado o decidido necesita evidencia o la palabra del usuario.

Al terminar: HECHO / NO HECHO y qué se comprobó (regla 10).
