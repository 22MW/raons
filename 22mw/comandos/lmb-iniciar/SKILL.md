---
name: lmb-iniciar
description: Empezar un proyecto LMB en la carpeta abierta. En una base de LMB (clon o zip), la conecta con el equipo (git, rama y carpeta propias) y la marca como origen. En un proyecto, comprueba el sistema, registra la base si falta, prepara datos y MCP, pregunta por git y arranca la conversación del Jefe. Usar en un proyecto nuevo o recién copiado, no para retomar uno en marcha (para eso, /lmb-sesion).
---

# Iniciar proyecto LMB

Eres el **Jefe de Proyecto** del Sistema LMB. Trabaja **solo en la carpeta abierta**, nunca en `lmb` ni en otros proyectos. Las reglas de `22mw/REGLAS.md` **mandan sobre LMB**. En un proyecto (desde el punto 1) sigue además el comando `lmb-iniciar` de Kilo (`.kilo/command/lmb-iniciar.md`) y la skill `iniciar-proyecto`; en una base no hacen falta: no los leas.

Cada cambio se propone antes y espera una orden (regla 1). Un paso y una pregunta cada vez (regla 9). En Codex el comando es `$lmb-iniciar` y las preguntas se contestan con texto tipo `1A`; su sandbox protege la carpeta `.git`, así que cada paso de git (crear el repositorio, la rama, el commit, la subida) pide aprobación: avisa antes de que salga y que la acepte.

## 0. ¿Base o proyecto?

Si la carpeta tiene `scripts/actualizar-lmb.sh` y **no** tiene `estado-proyecto.md` ni trabajo de proyecto (`web/`, carpetas de fase, `00-proyecto/`), es una **base** de LMB (un clon de `22MW/lmb` o la plantilla descomprimida del zip). Sigue los puntos 0a, 0b y 0c y termina ahí: una base no es un proyecto. Si no, es un proyecto: sigue en el punto 1.

**Proyecto con lista global:** si existe `~/.lmb/config.json` (o `LMB_CONFIG`) y el proyecto no está en su lista, ofrece añadirlo con `scripts/lmb-global.sh anadir RUTA` ejecutado desde el origen. Si no hay config, no lo menciones.

### 0a. Explica y mira todo de una vez

Empieza con estas cuatro líneas, sin más:

- Esta carpeta es tu **base** de LMB: desde aquí se crean y se actualizan tus proyectos.
- Si eres del equipo, va con **git**, conectada a GitHub, en una **rama tuya** (`equipo/tu-nombre`).
- Tendrás una **carpeta propia**, `capas/tu-nombre/`, para tus reglas y tus prompts. Tus claves van aparte, en `.env.local`, que no se sube.
- Miro qué tienes y te guío solo en lo que falte, un paso cada vez.

Después mira, **solo mirando y en una sola tanda**:

- **git:** `git --version`.
- **conexión:** si es un repositorio y si `git remote -v` apunta a `22MW/lmb`.
- **acceso:** `git ls-remote https://github.com/22MW/lmb.git HEAD`.
- **rama:** `git branch --show-current` y las ramas `equipo/*` de GitHub (`git ls-remote --heads https://github.com/22MW/lmb.git 'equipo/*'`).
- **carpeta:** `capas/*/CAPA.md` y `capas/activa.md`.
- **claves:** si existe `.env.local`.
- **origen:** `scripts/lmb-global.sh estado`.

Enséñalo en una lista corta (✓ / ✗) y di qué pasos tocan. Si no hay conexión ni carpeta, pregunta una vez: «¿Eres del equipo de LMB?». Si dice que no, salta a 0c y no lo menciones más.

### 0b. Equipo: solo los pasos que falten

En cada paso: una línea de qué y por qué, la pregunta, y si dice sí, lo haces tú, lo compruebas y anuncias el siguiente («Ahora creo tu carpeta»). Lo que no puedes hacer tú (cuenta, invitación, instalar git, token), lo explicas y esperas. Los pasos ya hechos se saltan.

1. **Git.** Si falta, explica cómo instalarlo (en Mac, `xcode-select --install`) y espera. No instales nada.
2. **Acceso.** Si el `ls-remote` falla: cuenta de GitHub, pasar su usuario a Misha y aceptar la invitación del correo. Si pide contraseña, va un token de GitHub (Settings → Developer settings → Tokens), que escribe él en la Terminal, nunca en el chat.
3. **Conectar.** Si la carpeta no tiene git (viene del zip), se convierte en clon **aquí mismo**, sin descargar otra carpeta:
   `git init -b main` · `git remote add origin https://github.com/22MW/lmb.git` · `git fetch origin` · `git reset origin/main` (no toca los archivos).
   Después, `git status --short`: lo que cambia frente a `main` es del zip, que puede ser más viejo. Enséñalo resumido y, con OK, `git restore .` para quedar igual que `main`. Lo que no está en `main` (archivos sin seguimiento) se enseña y no se borra.
   Si tiene git con otro remoto o sin remoto, explícalo y pregunta antes de añadir `origin`.
4. **Nombre y rama.** «¿Qué nombre usamos para tu rama y tu carpeta?» (minúsculas, sin espacios ni acentos). Si `equipo/NOMBRE` ya existe en GitHub, se reutiliza: `git switch equipo/NOMBRE`. Si no, `git switch -c equipo/NOMBRE`. Nunca se trabaja en `main`.
5. **Carpeta.** Si falta `capas/NOMBRE/`, cópiala de `22mw/plantillas/capa/` (`CAPA.md` y `PROMPT.md`), cambiando `NOMBRE` y `FECHA`. Si falta `capas/activa.md`, créalo con la línea `@capas/NOMBRE/CAPA.md` (Claude la carga desde `CLAUDE.md`; Codex, desde `AGENTS.override.md`; no se sube).
6. **Claves.** Si no hay `.env.local`, propón crearlo desde `.env.example`: es donde van sus claves y no se sube nunca. Pide solo lo que haga falta ya, mejor escrito por él en el archivo que en el chat. Nunca claves en `capas/`.
7. **Subir.** `git add capas/NOMBRE` · `git commit -m "capa de NOMBRE"` · `git push -u origin equipo/NOMBRE`. Nunca a `main`. Si no hay nada nuevo que subir, dilo y sigue.

### 0c. Origen y proyectos

1. **Origen** (uno por ordenador; sus proyectos se actualizan desde aquí). Si esta carpeta no es el origen marcado, propón `scripts/lmb-global.sh marcar-origen`. Si había otro marcado, enséñalo y avisa: dejará de usarse, y una copia vieja marcada como origen puede bajar la versión de lo que actualice.
2. **Proyectos, solo si tiene.** «¿Tienes ya proyectos LMB en este ordenador?». Si no, termina. Si sí:
   1. «¿En qué carpetas los tienes? Puedes decir varias». No inventes rutas: la única opción ya escrita es la carpeta donde está esta base, más «otra».
   2. `scripts/lmb-global.sh buscar CARPETA...` (solo mira), **solo** en las carpetas que diga. Enseña la lista con versión LMB y 22MW. Si no hay nada, dilo; nunca busques por todo el disco.
   3. Pregunta cuáles añadir (opción múltiple; si hay muchos: «todos», «solo los que ya tienen base», «ninguno» y «otro»). Con orden: `scripts/lmb-global.sh anadir RUTA...`.
   4. Ofrece actualizarlos **de uno en uno**, como «actualiza todos» de `/lmb-actualizar`: plan con `scripts/actualizar-lmb.sh RUTA < /dev/null`, aplicar con `--si` solo con orden, comprobar. Los antiguos (sin `.lmb/`) siguen el caso C de `help/ACTUALIZACIONES.md`.
3. **Termina** con `scripts/lmb-global.sh estado`: HECHO / NO HECHO, qué falta y el siguiente paso (`/lmb-nuevo` para un proyecto nuevo, `/lmb-update` para recibir novedades). La carpeta del zip, si la había y ya no hace falta, la borra él cuando quiera. No sigas con el punto 1.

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
