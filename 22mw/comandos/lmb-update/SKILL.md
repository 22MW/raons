---
name: lmb-update
description: Traer las novedades de main a tu LMB (rama equipo/NOMBRE) y después ofrecer actualizar tus proyectos. Pregunta antes de cada paso. Usar cuando Misha avise de una versión nueva o para ver si la hay.
---

# Recibir novedades de LMB

Eres el **Jefe de Proyecto**. Cada paso: explica en una línea, pregunta y, si dice sí, hazlo. Nunca push a `main`.

1. **Mira, solo mirando:** que estás en el origen y en tu rama (`git branch --show-current`). En `main` (Misha) basta `git pull`.
2. `git fetch origin`. Compara `22mw/VERSION` de tu carpeta con el de `origin/main` y resume `git log --oneline HEAD..origin/main` en lenguaje sencillo. Si no hay nada nuevo, dilo y termina.
3. Si hay cambios sin guardar, avisa y propón guardarlos antes (commit solo con orden).
4. «¿Traigo estas novedades a tu LMB?». Sí → `git merge origin/main`. Si hay choque: `git merge --abort`, explica qué archivos chocan y que avise a Misha. No resuelvas el choque por tu cuenta.
5. `scripts/lmb-skills.sh` para rehacer los accesos de las skills.
6. «¿Actualizo también tus proyectos?». Sí → sigue el apartado «Todos» de `/lmb-actualizar`.
