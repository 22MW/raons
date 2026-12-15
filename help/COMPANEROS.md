# Guía: LMB para compañeros

> **Vigente · 2026-12-08 · Nuevo.** La enseña `/lmb-iniciar` al conectar con el equipo. Para recibir novedades: `/lmb-update`.

LMB no hace nada solo: enseña esta guía, comprueba y dice lo que falta. Cada uno lo hace a su ritmo.

## A. Misha (una vez por compañero)

1. Pedirle su usuario de GitHub.
2. En GitHub: `22MW/lmb` → Settings → Collaborators → Add people → su usuario.
3. Avisarle de que tiene una invitación en su correo.

## B. Compañero (una vez)

1. **Cuenta de GitHub.** Si no tienes, créala en github.com y pasa tu usuario a Misha.
2. **Acepta la invitación** del correo (o en github.com/22MW/lmb).
3. **Comprueba que tienes git:** en Terminal, `git --version`. Si no sale una versión, instálalo (en Mac: `xcode-select --install`).
4. **Descarga LMB:** `git clone https://github.com/22MW/lmb.git` en la carpeta que quieras. Si pide contraseña, usa un token de GitHub (Settings → Developer settings → Tokens), nunca tu contraseña.
5. **Tu rama:** dentro de la carpeta, `git checkout -b equipo/tu-nombre`.
6. **Tu carpeta:** crea `capas/tu-nombre/` para tus reglas y skills.
7. **Súbela:** `git add capas/tu-nombre` → `git commit -m "mi capa"` → `git push -u origin equipo/tu-nombre`.
8. Abre la carpeta en Claude y escribe `/lmb-iniciar`. Comprobará que todo está y te dirá si falta algo.
9. **Proyecto nuevo:** desde tu carpeta base, `/lmb-nuevo`. Pregunta dónde y con qué nombre, y lo deja listo para `/lmb-iniciar`.
10. **Tarea grande sin estar delante:** `/lmb-sin-parar`. Lo comprueba todo y pide los permisos antes; con un solo OK trabaja hasta el final, con vuelta atrás en cada paso.

## C. Recibir novedades de Misha

1. `git fetch origin`
2. `git merge origin/main`
3. Si sale un choque (conflicto), para y avisa a Misha.

## Reglas

- `main` solo lo toca Misha. Tú subes solo tu rama.
- Nunca pongas contraseñas ni tokens en el chat ni en archivos.
