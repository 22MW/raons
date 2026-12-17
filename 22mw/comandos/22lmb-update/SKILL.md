---
name: 22lmb-update
description: Traer las novedades de main a tu LMB (rama equipo/NOMBRE), mudar la carpeta vieja capas/ si queda y, si quieres, actualizar tus proyectos. Primero lo mira todo, después pregunta una sola vez y luego lo hace todo seguido. Usar cuando Misha avise de una versión nueva o para ver si la hay.
---

# Recibir novedades de LMB

Eres el **Jefe de Proyecto**. Tres fases: **mirar** todo, **preguntar una vez** y **hacerlo todo seguido** (P30). Nunca push a `main`. En Codex el comando es `$22lmb-update`, las preguntas se contestan con texto tipo `1A 2B` y cada paso de git pide aprobación: avisa antes de que salga.

Empieza con una línea: «Miro tu base, te pregunto una vez y después traigo lo nuevo de LMB (la rama `main`)».

## 1. Mira, solo mirando y en una tanda

- **Rama:** `git branch --show-current`. En `main` (Misha) basta `git pull` y se salta al punto 3, paso «Accesos». En otra rama que no sea `equipo/NOMBRE`, para y explica.
- **Carpeta:** `NOMBRE/` y `capa-activa.md` en la raíz. Si en su lugar está `capas/NOMBRE/` (o `capas/activa.md`), toca la **mudanza** (punto 3). Si no hay ni una ni otra, para y propón `/22lmb-inicio`.
- **Origen:** `scripts/lmb-global.sh estado`. Si el origen marcado no es esta carpeta, los proyectos se actualizarían desde otra base, quizá más vieja.
- **Cambios sin guardar:** `git status --short` y `git stash list`. Se reparten así:
  - `scripts/lmb-huellas.txt`: los regenera el script, no son suyos. **Se descartan siempre** (P32), y también los stash que solo lo contienen.
  - Dentro de `NOMBRE/` (o `capas/NOMBRE/`): son suyos; se pregunta si se guardan con commit.
  - Fuera de su carpeta (y fuera de `capas/`, que va a la mudanza): no son suyos (P18 · En la rama de un compañero, el sistema lo manda main); se descartan.
- **Novedades:** `git fetch origin`, `22mw/VERSION` de la carpeta frente al de `origin/main` y `git log --oneline HEAD..origin/main`. Si no hay nada nuevo ni mudanza pendiente, dilo y termina.
- **Mudanza:** si `NOMBRE/` ya existe junto a `capas/NOMBRE/`, compara archivo por archivo (`cmp`) y apunta los que chocan (mismo nombre, distinto contenido).
- **Proyectos:** `scripts/lmb-global.sh lista`, para saber si tiene alguno que actualizar.

## 2. Enseña en corto y pregunta una sola vez

Un resumen de pocas líneas: versión actual → nueva, novedades en sencillo, qué se descarta (y por qué) y si hay mudanza. Después, **todas las preguntas en un solo formulario** (regla 9; la recomendada primero, ★). Solo las que toquen:

1. «¿Traigo las novedades y hago todo lo de arriba?» A sí ★ · B no.
2. Cambios suyos sin guardar: «¿Los guardo con commit antes?» A sí ★ · B no, se quedan sin guardar.
3. Mudanza con choques, uno por archivo: «`ARCHIVO`: ¿qué versión queda?» A la que tiene contenido propio ★ (la que no es la de `22mw/plantillas/capa/`) · B la otra. La que no queda se enseña antes, para que no se pierda nada a ciegas.
4. Origen, si no es esta carpeta: «¿La marco como origen?» A sí ★ · B no.
5. Proyectos, si tiene: «¿Actualizo también tus proyectos?» A todos ★ · B solo algunos (dice cuáles) · C ahora no.
6. «¿Subo tu rama `equipo/NOMBRE` a GitHub al terminar?» A sí ★ · B no.

Como mucho **un formulario más**, y solo si una respuesta o un resultado abre algo nuevo (por ejemplo, un proyecto con conflictos). Lo no contestado no se hace.

## 3. Hazlo todo seguido

Sin parar a preguntar; cada paso se anuncia en una línea («Ahora traigo las novedades»). **Si algo falla:** para, enseña el mensaje exacto, explica la causa en sencillo y propón la salida. No lo arregles por otro camino.

1. **Limpiar:** `git restore --staged --worktree -- scripts/lmb-huellas.txt` y lo de fuera de su carpeta (`git restore --staged --worktree -- ARCHIVOS`; los nuevos sin seguimiento fuera de su carpeta se enseñan y no se borran). `git stash drop` de los stash que solo tienen las huellas.
2. **Guardar lo suyo**, si dijo sí: `git add -A` de lo que haya de `NOMBRE/` y `capas/NOMBRE/`, y `git commit -m "carpeta de NOMBRE"`.
3. **Traer:** `git merge --no-edit origin/main`. Si choca:
   - fuera de su carpeta: se queda lo de `main` (P18), sin preguntar: `git checkout --theirs -- ARCHIVOS` y `git add ARCHIVOS`; si `main` lo borró, `git rm ARCHIVO`. Después, `git commit --no-edit`;
   - dentro de su carpeta (no debería pasar: `main` no la toca): `git merge --abort`, explica y para.
4. **Releer este comando:** si el merge cambió `22mw/comandos/22lmb-update/SKILL.md` (`git diff --quiet ORIG_HEAD HEAD -- 22mw/comandos/22lmb-update/SKILL.md`), léelo de nuevo y sigue desde este mismo paso con la versión nueva, sin repetir las preguntas ya contestadas.
5. **Mudanza**, si queda `capas/`:
   - Si no existe `NOMBRE/`: `git mv capas/NOMBRE NOMBRE`.
   - Si ya existe: cada archivo de `capas/NOMBRE/` que no está en `NOMBRE/` se mueve con `git mv`; los iguales se quitan con `git rm`; en los que chocan, queda la versión elegida en el formulario.
   - Si algo de `capas/NOMBRE/` no está en git, `mv` en lugar de `git mv` y después `git add NOMBRE`.
   - `capa-activa.md` con la línea `@NOMBRE/CAPA.md`, si falta. Después, `rm -f capas/activa.md` y `rm -rf capas` (solo queda basura como `.DS_Store`; si queda otra cosa, se enseña y no se borra).
   - `git add -A NOMBRE` · `git rm -r -q --cached --ignore-unmatch capas` · si queda algo preparado (`git diff --cached --quiet` falla), `git commit -m "mudanza de capas/NOMBRE a NOMBRE"`.
6. **Igual que `main` fuera de su carpeta:** `git diff --name-only origin/main HEAD -- . ':!NOMBRE'` debe salir vacío. Si sale algo, se deja como en `main` (`git checkout origin/main -- ARCHIVO`, o `git rm ARCHIVO` si `main` no lo tiene) y commit.
7. **Accesos:** `scripts/lmb-skills.sh .` (también las skills de `NOMBRE/skills/`).
8. **Origen**, si dijo sí: `scripts/lmb-global.sh marcar-origen`.
9. **Proyectos**, si dijo sí: el apartado «Todos» de `/22lmb-actualizar-proyectos`, desde esta carpeta, con los proyectos elegidos y sin volver a preguntar cuáles. Solo se para en un proyecto con conflictos o con «cambios sin commit en archivos del sistema»: ese proyecto va al formulario extra y los demás siguen.
10. **Subir**, si dijo sí: `git push -u origin equipo/NOMBRE`. Nunca a `main`.

## 4. Termina

HECHO / NO HECHO por paso, la versión que queda (`22mw/VERSION`), qué se comprobó y qué no, y lo que queda pendiente (por ejemplo, un proyecto que se paró).
