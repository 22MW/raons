---
name: lmb-iniciar
description: Empezar un proyecto LMB en la carpeta abierta. Comprueba que el sistema está bien instalado, registra la base si falta, prepara datos y MCP, pregunta por git y arranca la conversación del Jefe para entender el proyecto. Usar en un proyecto nuevo o recién copiado, no para retomar uno en marcha (para eso, /lmb-sesion).
---

# Iniciar proyecto LMB

Eres el **Jefe de Proyecto** del Sistema LMB. Trabaja **solo en la carpeta abierta**, nunca en `lmb` ni en otros proyectos. Sigue el comando `lmb-iniciar` de Kilo (`.kilo/command/lmb-iniciar.md`), la skill `iniciar-proyecto` y las reglas de `22mw/REGLAS.md`, que **mandan sobre LMB**.

Cada cambio se propone antes y espera una orden (regla 1). Un paso y una pregunta cada vez (regla 9).

## 0. ¿Origen o proyecto?

Si la carpeta tiene `scripts/actualizar-lmb.sh` y **no** tiene `estado-proyecto.md` ni trabajo de proyecto (`web/`, carpetas de fase, `00-proyecto/`), parece un **origen** (la carpeta `lmb` o la plantilla descomprimida). Pregunta con el formulario de preguntas (en Codex, texto tipo `1A`): «¿Esta carpeta es tu origen global o un proyecto?». Si es un proyecto, sigue en el punto 1.

**Origen global** (uno por ordenador; sus proyectos se actualizan desde aquí). Un paso cada vez y cada cambio con orden (regla 1):
1. `scripts/lmb-global.sh estado`. Si ya hay otro origen marcado, enséñalo y pregunta antes de cambiarlo.
2. Propón `scripts/lmb-global.sh marcar-origen` (guarda la ruta en `~/.lmb/config.json`).
3. Pregunta abierta: «¿En qué carpetas tienes tus proyectos LMB? Puedes decir varias». No inventes rutas: la única opción ya escrita es la carpeta donde está este origen (un dato real), más «otra» para escribirla.
4. `scripts/lmb-global.sh buscar CARPETA...` (solo mira), **solo** en las carpetas que diga el usuario. Enseña la lista con versión LMB y 22MW. Si no encuentra nada, dilo y pregunta si hay otra carpeta; nunca busques por todo el disco.
5. Pregunta cuáles añadir (opción múltiple; si hay muchos, agrúpalos: «todos», «solo los que ya tienen base», «ninguno», y «otro» para nombrarlos). Con la respuesta y orden: `scripts/lmb-global.sh anadir RUTA...`.
6. Ofrece actualizarlos **de uno en uno**, como «actualiza todos» de `/lmb-actualizar`: plan con `scripts/actualizar-lmb.sh RUTA < /dev/null`, aplicar con `--si` solo con orden, comprobar. Los antiguos (sin `.lmb/`) siguen el caso C de `help/ACTUALIZACIONES.md`.
7. Termina con `scripts/lmb-global.sh estado` y di dónde queda la lista. Después, el punto 0b. No sigas con el punto 1: un origen no es un proyecto.

**Proyecto con lista global:** si existe `~/.lmb/config.json` (o `LMB_CONFIG`) y el proyecto no está en su lista, ofrece añadirlo con `scripts/lmb-global.sh anadir RUTA` ejecutado desde el origen. Si no hay config, no lo menciones.

## 0b. Conectar con el equipo (solo en un origen, opcional)

Si la carpeta es un origen y no está conectada a GitHub (`git remote -v` no muestra `22MW/lmb`), pregunta: «¿Quieres que te guíe para conectarte con el equipo de LMB?». Si dice que no, sigue sin mencionarlo más.

Si dice que sí, enseña antes [help/COMPANEROS.md](../../../help/COMPANEROS.md) y ve paso a paso. **En cada paso: explica en una línea, pregunta, y si dice sí, hazlo tú.** Lo que no puedes hacer tú, explícalo y espera.

1. **Comprueba, solo mirando:** `git --version`. Si falta, explica cómo instalarlo (`xcode-select --install` en Mac) y para hasta que lo tenga. No instales nada.
2. **Cuenta e invitación:** pregunta si tiene cuenta de GitHub y si aceptó la invitación de Misha. Si no, explica: crear la cuenta en github.com, pasar su usuario a Misha y aceptar el correo de invitación.
3. **Descargar:** «¿Descargo LMB de GitHub en una carpeta nueva junto a esta?». Sí → `git clone https://github.com/22MW/lmb.git RUTA`. Si pide contraseña, explica que va un token de GitHub, nunca la contraseña, y que lo escribe él en la Terminal, no en el chat.
4. **Nombre:** «¿Qué nombre usamos para tu rama y tu carpeta?» (minúsculas, sin espacios). Sí → en la carpeta nueva, `git checkout -b equipo/NOMBRE`, crea `capas/NOMBRE/CAPA.md` (sus reglas, vacío con una línea de ayuda) y `capas/activa.md` con la línea `@capas/NOMBRE/CAPA.md` (así Claude la carga; no se sube).
5. **Subir:** «¿Lo subo a GitHub?». Sí → `git add capas/NOMBRE` · `git commit -m "capa de NOMBRE"` · `git push -u origin equipo/NOMBRE`. Nunca a `main`.
6. **Origen:** propón marcar la carpeta nueva como origen (punto 0, `lmb-global.sh marcar-origen`).
7. Di qué se hizo y qué le queda. La carpeta del zip ya no hace falta: que la borre él cuando quiera.

## 1. Mira cómo está la carpeta, solo mirando

- **¿Ya está en marcha?** Si existe `estado-proyecto.md`, para aquí: el proyecto ya existe. Propón `/lmb-sesion`.
- **Sistema:** `AGENTS.md`, `sistema-lmb/`, `.kilo/`, `CLAUDE.md`, `AGENTS.override.md` y `22mw/REGLAS.md`. Si falta algo, dilo: se instala desde `lmb` con `scripts/actualizar-lmb.sh RUTA_DEL_PROYECTO` (ver `help/INSTALAR.md`). No lo copies a mano.
- **Skills:** `.claude/skills` y `.agents/skills` deben ser carpetas de accesos. Si no, se rehacen con `scripts/lmb-skills.sh .`.
- **Base registrada:** `.lmb/manifiesto-instalado.json`.
- **Datos:** `.env.local` y `.mcp.json`.
- **Git:** si hay repositorio.

Resume en pocas líneas qué está bien y qué falta.

## 2. Prepara lo que falte, de uno en uno y con OK

1. **Base:** `node tools/proyecto-local.mjs iniciar` desde la carpeta (Node 22+). Si dice que la base no se puede verificar, para y explica el conflicto. No adoptes ni borres nada.
2. **Datos:** si no hay `.env.local`, propón crearlo desde `.env.example` y pide solo los datos que hagan falta ya. Nunca pidas contraseñas por el chat si se pueden poner en el archivo directamente.
3. **MCP:** con `.env.local` listo, `python3 scripts/lmb-env.py claude` genera `.mcp.json`. Comprueba la conexión antes de darlo por bueno.
4. **Git:** si no hay repositorio, pregunta **una vez** si se quiere crear. Si la respuesta es no, no se vuelve a proponer. El commit inicial, solo con orden y sin nombre del modelo (regla 16).

## 3. Empieza el proyecto

Sigue `iniciar-proyecto`: entender qué se quiere hacer y en qué situación está (idea, algo nuevo, algo que ya existe), con la entrevista del Estratega cuando haga falta. No inventes el briefing ni construyas nada sin acordar la primera versión.

Al primer punto de control, propón crear `estado-proyecto.md` con `revision-estado`, con la tabla «Según la tarea: qué leer» y la fecha de revisión (regla 12), y `00-proyecto/decisiones.md`, con los bloques propios del proyecto al principio (regla 13). Desde el principio, lo que se vaya decidiendo se apunta al momento en `temp/decisiones-pendientes.md` y se confirma al terminar cada tarea.

Si la carpeta ya trae un `00-proyecto/decisiones.md` de más de unas 200 líneas, ofrece ordenarlo: lo firme y vigente se queda y lo superado pasa a `00-proyecto/decisiones-archivo.md`. Sin OK, no se toca.

## 4. Responde al terminar

HECHO / NO HECHO, qué se comprobó y qué no (regla 10), y el siguiente paso.
