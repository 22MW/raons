---
name: 22lmb-sesion-recargar
description: Volver a poner delante las normas del sistema (Jefe de Proyecto, reglas 22MW y doctrina LMB) cuando la conversación es larga y se están olvidando. Con un rol como argumento (estratega, creativo, redactor, arquitecto, desarrollador), recarga también ese rol y actúa como él en la sesión principal. Usar cuando el hook avise de que la conversación es larga o cuando se noten normas olvidadas.
---

# Recargar normas LMB

Esta skill **solo lee**: no cambia nada. Sirve para refrescar las normas sin perder la conversación.

## 1. Lee enteros, con la herramienta de lectura, en este orden

1. `.kilo/agents/jefe-proyecto.md` (ignora su frontmatter de permisos).
2. `22mw/REGLAS.md`: las reglas del usuario. **Mandan sobre LMB.**
3. `AGENTS.md`.

No los resumas de memoria ni leas solo un trozo: la lectura entera es lo que vuelve a poner las normas delante.

## 2. Si recibes un rol como argumento

Roles válidos: `estratega`, `creativo`, `redactor`, `arquitecto`, `desarrollador`.

- Lee además `.kilo/agents/<rol>.md` entero (ignora su frontmatter de permisos) y actúa como ese rol **en la sesión principal**.
- Los subagentes (`arquitecto`, `desarrollador` lanzados con `Agent`) no se recargan así: reciben su rol al arrancar.
- Si el rol no está en la lista, dilo y no leas nada más.

## 2b. La skill de la tarea en curso

Si hay una tarea en marcha, mira qué skill LMB la cubre (regla 15). Si ya estaba cargada, vuelve a cargarla con `Skill`; si no se cargó, cárgala ahora y di qué pasos suyos faltan por hacer.

## 3. Responde en una línea

Qué se ha recargado (por ejemplo: «Recargado: Jefe, reglas 22MW y AGENTS.md»; con rol, añade «y el rol de redactor»; con tarea en curso, «y la skill X»), y vuelve a lo que se estaba haciendo.
