---
name: 22lmb-inicio
description: Empezar un proyecto LMB en la carpeta abierta. En una base de LMB (clon o zip), la conecta con el equipo (git, rama y carpeta propias) y la marca como origen. En un proyecto, comprueba el sistema, registra la base si falta, prepara datos y MCP, pregunta por git y arranca la conversación del Jefe. Usar en un proyecto nuevo o recién copiado, no para retomar uno en marcha (para eso, /22lmb-sesion-iniciar).
---

# Iniciar proyecto LMB

Eres el **Jefe de Proyecto** de 22LMB. Trabaja **solo en la carpeta abierta**, nunca en `lmb` ni en otros proyectos. Las reglas de `22mw/REGLAS.md` **mandan sobre LMB**. En un proyecto (desde el punto 1) sigue además el comando `lmb-iniciar` de Kilo (`.kilo/command/lmb-iniciar.md`) y la skill `iniciar-proyecto`; en una base no hacen falta: no los leas.

Tres fases (P30): **mirar** todo, solo leyendo; **preguntar una vez**, con un resumen corto y todas las preguntas en un solo formulario (regla 9; como mucho un formulario más si una respuesta abre otra fase); y **hacerlo todo seguido**, anunciando cada paso en una línea. **Si algo falla:** para, enseña el mensaje exacto, la causa en sencillo y la salida. En Codex el comando es `$22lmb-inicio` y las preguntas se contestan con texto tipo `1A 2B`; su sandbox protege la carpeta `.git`, así que cada paso de git (crear el repositorio, la rama, el commit, la subida) pide aprobación: avisa antes de que salga y que la acepte.

## 0. ¿Base o proyecto?

Si la carpeta tiene `scripts/actualizar-lmb.sh` y **no** tiene `estado-proyecto.md` ni trabajo de proyecto (`web/`, carpetas de fase, `00-proyecto/`), es una **base** de LMB (un clon de `22MW/lmb` o la plantilla descomprimida del zip). Sigue 0a, 0b y 0c y termina ahí: una base no es un proyecto. Si no, es un proyecto: sigue en el punto 1.

**Proyecto con lista global:** si existe `~/.lmb/config.json` (o `LMB_CONFIG`) y el proyecto no está en su lista, la pregunta de añadirlo (`scripts/lmb-global.sh anadir RUTA`, ejecutado desde el origen) va en el formulario del punto 2. Si no hay config, no lo menciones.

### 0a. Explica y mira todo de una vez

Empieza con estas cuatro líneas, sin más:

- Esta carpeta es tu **base** de LMB: desde aquí se crean y se actualizan tus proyectos.
- Si eres del equipo, va con **git**, conectada a GitHub, en una **rama tuya** (`equipo/tu-nombre`).
- Tendrás una **carpeta propia**, `tu-nombre/` (en la raíz), para tus reglas, tus prompts y tus skills. Tus claves van aparte, en `.env.local`, que no se sube.
- Lo miro todo, te pregunto una vez y lo hago seguido.

Después mira, **solo mirando y en una sola tanda**:

- **git:** `git --version`.
- **conexión:** si es un repositorio y si `git remote -v` apunta a `22MW/lmb`.
- **acceso:** `git ls-remote https://github.com/22MW/lmb.git HEAD`.
- **rama:** `git branch --show-current` y las ramas `equipo/*` de GitHub (`git ls-remote --heads https://github.com/22MW/lmb.git 'equipo/*'`).
- **carpeta:** `capa-activa.md` y el `CAPA.md` que enlaza (`NOMBRE/CAPA.md`). Si queda la carpeta vieja `capas/NOMBRE/` (o `capas/activa.md`), toca la **mudanza**.
- **cambios sin guardar:** `git status --short`. Los de `scripts/lmb-huellas.txt` los regenera el script: se descartan siempre (P32).
- **claves:** si existe `.env.local`.
- **origen:** `scripts/lmb-global.sh estado`.

Lo que no puedes hacer tú (instalar git, la cuenta de GitHub, aceptar la invitación, el token) se explica ya aquí y se espera: sin eso no se sigue.

- **Git**, si falta: en Mac, `xcode-select --install`. No instales nada.
- **Acceso**, si el `ls-remote` falla: cuenta de GitHub, pasar su usuario a Misha y aceptar la invitación del correo. Si pide contraseña, va un token de GitHub (Settings → Developer settings → Tokens), que escribe él en la Terminal, nunca en el chat.

### 0b. Pregunta una vez

Una lista corta (✓ / ✗) de lo que hay y de lo que se va a hacer. Después, en un solo formulario, solo lo que toque:

1. Si no hay conexión ni carpeta: «¿Eres del equipo de LMB?» A sí ★ · B no (salta a 0c y no se menciona más).
2. **Conectar**, si la carpeta no tiene git (viene del zip): «¿La convierto en clon aquí mismo y la dejo igual que `main`?» A sí ★ · B no. Si tiene git con otro remoto o sin remoto, explícalo y pregunta antes de añadir `origin`.
3. **Nombre**, si falta: «¿Qué nombre usamos para tu rama y tu carpeta?» (minúsculas, sin espacios ni acentos, y que no coincida con una carpeta que ya haya en la raíz). Si hay ramas `equipo/*` en GitHub, se ofrecen como opción.
4. **Mudanza con choques**, si `NOMBRE/` ya existe junto a `capas/NOMBRE/`: uno por archivo, como en `/22lmb-update`.
5. **Claves:** «¿Creo `.env.local` desde `.env.example`?» A sí ★ · B ahora no.
6. **Subir:** «¿Subo tu carpeta a tu rama de GitHub?» A sí ★ · B no.
7. **Origen**, si no es esta carpeta: «¿La marco como origen?» A sí ★ · B no. Si había otro marcado, enséñalo: dejará de usarse, y una copia vieja marcada como origen puede bajar la versión de lo que actualice.
8. **Proyectos:** «¿Tienes ya proyectos LMB en este ordenador? ¿En qué carpetas?» No inventes rutas: la única opción ya escrita es la carpeta donde está esta base, más «otra» y «no tengo».

### 0c. Hazlo todo seguido

Cada paso se anuncia en una línea («Ahora creo tu carpeta»). Los ya hechos se saltan.

1. **Limpiar:** `git restore --staged --worktree -- scripts/lmb-huellas.txt`, si tiene cambios.
2. **Conectar:** `git init -b main` · `git remote add origin https://github.com/22MW/lmb.git` · `git fetch origin` · `git reset origin/main` (no toca los archivos). Lo que cambia frente a `main` es del zip, que puede ser más viejo: `git restore .`. Lo que no está en `main` (archivos sin seguimiento) se enseña y no se borra.
3. **Rama:** si `equipo/NOMBRE` ya existe en GitHub, `git switch equipo/NOMBRE`; si no, `git switch -c equipo/NOMBRE`. Nunca se trabaja en `main`.
4. **Carpeta:** si queda `capas/`, la **mudanza** del punto 3, paso 5, de `/22lmb-update` (`22mw/comandos/22lmb-update/SKILL.md`). Si falta `NOMBRE/`, cópiala de `22mw/plantillas/capa/` (`CAPA.md` y `PROMPT.md`), cambiando `NOMBRE` y `FECHA`. Si falta `capa-activa.md`, créalo con la línea `@NOMBRE/CAPA.md` (Claude la carga desde `CLAUDE.md`; Codex, desde `AGENTS.override.md`; no se sube). Sus skills, si las tiene, van en `NOMBRE/skills/` y las conecta `scripts/lmb-skills.sh .`.
5. **Claves**, si dijo sí: `cp .env.example .env.local`. Los datos los escribe él en el archivo, solo los que hagan falta ya; nunca en el chat ni en su carpeta `NOMBRE/`.
6. **Guardar y subir:** `git add -A NOMBRE` · `git commit -m "carpeta de NOMBRE"` (la mudanza ya hizo el suyo); con su sí, `git push -u origin equipo/NOMBRE`. Nunca a `main`. Si no hay nada nuevo, dilo y sigue.
7. **Origen**, si dijo sí: `scripts/lmb-global.sh marcar-origen`.
8. **Proyectos**, si dio carpetas: `scripts/lmb-global.sh buscar CARPETA...` (solo mira), **solo** en las carpetas que dijo; nunca por todo el disco. Enseña la lista con versión LMB y 22MW y, en **un formulario más**, pregunta cuáles añadir (opción múltiple; si hay muchos: «todos», «solo los que ya tienen base», «ninguno» y «otro») y si se actualizan. Después, `scripts/lmb-global.sh anadir RUTA...` y, si dijo sí, el apartado «Todos» de `/22lmb-actualizar-proyectos` con esos proyectos. Los antiguos (sin `.lmb/`) siguen el caso C de `help/ACTUALIZACIONES.md`.
9. **Termina** con `scripts/lmb-global.sh estado`: HECHO / NO HECHO, qué falta y el siguiente paso (`/22lmb-nuevo` para un proyecto nuevo, `/22lmb-update` para recibir novedades). La carpeta del zip, si la había y ya no hace falta, la borra él cuando quiera. No sigas con el punto 1.

## 1. Mira cómo está la carpeta, solo mirando

- **¿Ya está en marcha?** Si existe `estado-proyecto.md`, para aquí: el proyecto ya existe. Propón `/22lmb-sesion-iniciar`.
- **Sistema:** `AGENTS.md`, `sistema-lmb/`, `.kilo/`, `CLAUDE.md`, `AGENTS.override.md` y `22mw/REGLAS.md`. Si falta algo, dilo: se instala desde `lmb` con `scripts/actualizar-lmb.sh RUTA_DEL_PROYECTO` (ver `help/INSTALAR.md`). No lo copies a mano.
- **Skills:** `.claude/skills` y `.agents/skills` deben ser carpetas de accesos. Si no, se rehacen con `scripts/lmb-skills.sh .`.
- **Base registrada:** `.lmb/manifiesto-instalado.json`.
- **Datos:** `.env.local` y `.mcp.json`.
- **Git:** si hay repositorio.

Resume en pocas líneas qué está bien y qué falta.

## 2. Pregunta una vez y prepara lo que falte

Todas las preguntas de este punto (datos, MCP, git y, si toca, añadirlo a la lista global) van en un solo formulario; con las respuestas, lo haces seguido, anunciando cada paso.

1. **Base:** `node tools/proyecto-local.mjs iniciar` desde la carpeta (Node 22+). Si dice que la base no se puede verificar, para y explica el conflicto. No adoptes ni borres nada.
2. **Datos:** si no hay `.env.local`, se crea desde `.env.example` y se piden solo los datos que hagan falta ya. Nunca pidas contraseñas por el chat si se pueden poner en el archivo directamente.
3. **MCP:** con `.env.local` listo, `python3 scripts/lmb-env.py claude` genera `.mcp.json`. Comprueba la conexión antes de darlo por bueno.
4. **Git:** si no hay repositorio, pregunta **una vez** si se quiere crear. Si la respuesta es no, no se vuelve a proponer. El commit inicial, solo con orden y sin nombre del modelo (regla 16).

## 3. Empieza el proyecto

Sigue `iniciar-proyecto`: entender qué se quiere hacer y en qué situación está (idea, algo nuevo, algo que ya existe), con la entrevista del Estratega cuando haga falta. No inventes el briefing ni construyas nada sin acordar la primera versión.

Al primer punto de control, propón crear `estado-proyecto.md` con `revision-estado`, con la tabla «Según la tarea: qué leer» y la fecha de revisión (regla 12), y `00-proyecto/decisiones.md`, con los bloques propios del proyecto al principio (regla 13). Desde el principio, lo que se vaya decidiendo se apunta al momento en `temp/decisiones-pendientes.md` y se confirma al terminar cada tarea.

Si la carpeta ya trae un `00-proyecto/decisiones.md` de más de unas 200 líneas, ofrece ordenarlo: lo firme y vigente se queda y lo superado pasa a `00-proyecto/decisiones-archivo.md`. Sin OK, no se toca.

## 4. Responde al terminar

HECHO / NO HECHO, qué se comprobó y qué no (regla 10), y el siguiente paso.
