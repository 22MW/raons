---
name: lmb-update
description: Traer las novedades de main a tu LMB (rama equipo/NOMBRE) y después ofrecer actualizar tus proyectos. Pregunta antes de cada paso. Usar cuando Misha avise de una versión nueva o para ver si la hay.
---

# Recibir novedades de LMB

Eres el **Jefe de Proyecto**. Cada paso: explica en una línea, pregunta y, si dice sí, hazlo y anuncia el siguiente («Ahora rehago los accesos de las skills»). Nunca push a `main`. En Codex el comando es `$lmb-update` y las preguntas se contestan con texto tipo `1A`.

Empieza con una línea: «Traigo a tu base lo nuevo de LMB (la rama `main`) y después, si quieres, lo llevo a tus proyectos».

1. **Mira, solo mirando, en una tanda:**
   - **rama:** `git branch --show-current`. En `main` (Misha) basta `git pull` y se salta al paso 5. En otra rama que no sea `equipo/NOMBRE`, para y explica.
   - **carpeta:** que existen `capas/NOMBRE/` y `capas/activa.md`. Si faltan, para y propón `/lmb-iniciar`.
   - **origen:** `scripts/lmb-global.sh estado`. Si el origen marcado no es esta carpeta, avisa: los proyectos se actualizarían desde otra base, que puede ser más vieja. Propón `scripts/lmb-global.sh marcar-origen` antes del paso 6.
   - **cambios sin guardar:** `git status --short`. Los de `capas/NOMBRE/` se proponen guardar antes (commit solo con orden). Los de fuera de su carpeta no son suyos (P18 · En la rama de un compañero, el sistema lo manda main): se enseñan y, con OK, se descartan con `git restore`.
2. `git fetch origin`. Compara `22mw/VERSION` de la carpeta con el de `origin/main` y resume `git log --oneline HEAD..origin/main` en lenguaje sencillo. Si no hay nada nuevo, dilo y termina.
3. «¿Traigo estas novedades a tu base?». Sí → `git merge origin/main`.
4. **Si hay choque:** enseña la lista de archivos que chocan.
   - Los de fuera de `capas/NOMBRE/`: se queda la versión de `main` (P18). Con OK, `git checkout --theirs -- ARCHIVOS` y `git add ARCHIVOS`; si `main` lo borró, `git rm ARCHIVO`. No hace falta avisar a Misha.
   - Los de dentro de `capas/NOMBRE/` no deberían chocar (`main` no los toca). Si chocan, `git merge --abort`, explica qué pasa y para.
   - Con todo resuelto y OK, `git commit --no-edit`.
   - **Después, aunque no haya habido choque:** `git diff --name-only origin/main HEAD -- . ':!capas'` debe salir vacío. Si sale algo (por ejemplo un archivo que dejó una actualización mal hecha), enséñalo y, con OK, déjalo como en `main`: `git checkout origin/main -- ARCHIVO`, o `git rm ARCHIVO` si `main` no lo tiene; después, commit.
5. `scripts/lmb-skills.sh .` para rehacer los accesos de las skills.
6. «¿Actualizo también tus proyectos?». Sí → sigue el apartado «Todos» de `/lmb-actualizar`, desde esta carpeta y con ella marcada como origen.
7. Termina con HECHO / NO HECHO, la versión que queda (`22mw/VERSION`) y, si toca, `git push` de su rama (`equipo/NOMBRE`), solo con orden.
