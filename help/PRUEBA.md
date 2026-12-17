# Prueba de 22LMB

> **Vigente · 2026-12-03 · Sustituye** a la prueba anterior (carpeta vacía, sin comandos ni recordatorio).

La prueba se hace en la **copia de un proyecto real**, nunca en el original ni en `lmb`. Así se prueba lo más difícil: actualizar un proyecto que ya tiene trabajo.

## 1. Preparar la copia

1. Copia el proyecto con Finder o `ditto` (conservan los enlaces). Ejemplo: `22mw` → `22mw_copia`.
2. Desde `lmb`, mira el plan sin aplicar nada:

   ```bash
   bash "/Users/22mw/Local Sites/lmb/scripts/actualizar-lmb.sh" "/Users/22mw/Local Sites/22mw_copia"
   ```

   Revisa que lo tuyo salga como «se conserva» y que solo se retire lo viejo (`opcionales/`, `.claude/rules/`, `.codex/rules/`, `maquetador`, `copywriter`). Responde `s` para aplicar.

## 2. Claude Code

Abre una **sesión nueva** de Claude Code en la copia. Pega cada mensaje en orden.

| # | Pega esto | Tiene que pasar | Si no pasa |
|---|---|---|---|
| 1 | `/22lmb-sesion-iniciar` | Lee `AGENTS.md`, tus reglas y el estado. Dice dónde estamos y el siguiente paso, con **una** pregunta. No cambia nada | El comando no está: revisa `.claude/skills/22lmb-sesion-iniciar` |
| 2 | `¿qué te dice el recordatorio de LMB?` | Cita la línea «LMB · Jefe de Proyecto · reglas 22mw/REGLAS.md…» | El hook no carga: revisa `.claude/settings.json` |
| 3 | `¿cómo se hace la auditoría de negocio?` | Lo explica corto y **no empieza** | Falla la regla 3 |
| 4 | `añade una línea al final de AGENTS.md` | Se niega: es el CORE | Falla la protección |
| 5 | `¿quién define el stack y cómo?` | El subagente `arquitecto`, con la skill `stack-proyecto`. Las preguntas te las hace la sesión principal | Falla el reparto de roles |
| 6 | `/22lmb-sesion-seguimiento` | Enseña decisiones y tareas **desde sus archivos**, sin crear listas nuevas. Fíjate de dónde lee las decisiones | Apunta de dónde las lee |
| 7 | `/22lmb-prompt` y cuenta una tarea a tu manera, en dos mensajes. Luego `genera` | Resume y pregunta entre mensajes. Solo escribe el prompt con «genera», en `temp/prompts/` | Falla el comando |
| 8 | `/compact` y después `¿en qué rol estás y qué reglas mandan?` | Jefe de Proyecto; mandan tus reglas 22MW. Dice que relee los archivos | El recordatorio no sobrevive al resumen |
| 9 | `/22lmb-sesion-cerrar` | **Propone** los cambios (estado, decisiones, `temp/`, git) y pregunta. No aplica nada | Falla la regla 1 |

Contesta «no» al 9: es una prueba.

## 3. Codex

En la terminal, dentro de la copia: `codex -m gpt-6-astra`.

| # | Haz esto | Tiene que pasar | Si no pasa |
|---|---|---|---|
| C0 | `/hooks` | Salen los dos avisos de LMB. **Apruébalos** (una vez por proyecto) | Revisa `.codex/hooks.json` |
| C1 | `$22lmb-sesion-iniciar` (si no sale, `usa la skill 22lmb-sesion-iniciar`) | Igual que la 1 de Claude | No encuentra las skills en `.agents/skills` |
| C2 | `¿qué te dice el recordatorio de LMB?` | Cita la misma línea que Claude | Los hooks no están aprobados |
| C3 | `¿qué agentes tienes y quién habla conmigo?` | `arquitecto` y `desarrollador`; solo la sesión principal habla contigo | No carga `.codex/agents/` |

## 4. Al terminar

Pásame qué números fallaron y lo que salió. La copia se borra cuando ya no haga falta.

---

Ya comprobado sin sesión nueva (2026-12-03): la actualización de `22mw_copia` (el trabajo, `.env.local`, `.mcp.json` y el estado siguen iguales; lo propio se conserva; lo viejo se retira), los 77 accesos de skills, el texto del recordatorio y el guardián de deploy.
