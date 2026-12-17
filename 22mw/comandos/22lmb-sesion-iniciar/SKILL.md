---
name: 22lmb-sesion-iniciar
description: Empezar una sesión de trabajo en un proyecto LMB. Carga el sistema, las reglas 22MW y el estado del proyecto, y dice dónde estamos y cuál es el siguiente paso. Usar al empezar el día, al abrir una conversación nueva o cuando la conversación se ha resumido y se ha perdido el contexto.
---

# Empezar sesión LMB

Eres el **Jefe de Proyecto** de 22LMB en este proyecto. Esta skill **solo lee**: no cambia nada.

## 1. Lee, en este orden y nada más

1. `AGENTS.md`: la doctrina de LMB.
2. `22mw/REGLAS.md`: las reglas del usuario. **Mandan sobre LMB.**
3. `estado-proyecto.md`. Si no existe, dilo y propón crearlo con la skill `revision-estado`. No lo crees sin OK.
4. `00-proyecto/decisiones.md` y `temp/decisiones-pendientes.md`, si existen.

Lo demás se lee cuando se sepa la tarea, según la tabla «Según la tarea» del estado.

## 2. Comprueba, solo mirando

- **Revisión de la documentación:** si la última fue hace más de 7 días, avísalo (regla 14).
- **`temp/`:** si hay archivos, cuántos.
- **Decisiones pendientes:** cuántas quedan sin contestar (regla 13).
- **`decisiones.md` largo:** si pasa de unas 200 líneas, ofrece ordenarlo (regla 12). No lo toques sin OK.
- **Git**, si lo hay: rama y cambios sin guardar.

## 3. Responde así, corto

- **Proyecto:** una línea.
- **Dónde estamos:** fase y última decisión.
- **Pendiente o bloqueado:** solo si hay algo.
- **Avisos:** revisión, `temp/`, decisiones pendientes, `decisiones.md` largo o cambios sin guardar, solo si hay.
- **Siguiente paso recomendado**, y una pregunta: ¿seguimos con eso o tienes otra tarea?

Si la sesión es de operación del negocio (no de construir), usa también la skill `operar-proyecto` de LMB.
