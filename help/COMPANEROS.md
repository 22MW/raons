# Guía: LMB para compañeros

> **Vigente · 2026-12-15 · Sustituye a la del 2026-12-08 (un solo camino, P17).** Explica lo que hace `/lmb-iniciar` al conectar con el equipo. Para recibir novedades: `/lmb-update`. En Codex, `$lmb-iniciar` y `$lmb-update`.

Un solo camino, vengas del zip o de un clon: abres tu carpeta de LMB y escribes `/lmb-iniciar`. Mira qué falta y te guía de uno en uno; cada paso lo pregunta antes y lo hace él.

## A. Misha (una vez por compañero)

1. Pedirle su usuario de GitHub.
2. En GitHub: `22MW/lmb` → Settings → Collaborators → Add people → su usuario.
3. Avisarle de que tiene una invitación en su correo.

## B. Compañero (una vez)

Antes: una cuenta de GitHub, con tu usuario pasado a Misha, y la invitación aceptada (te llega al correo).

1. **Abre tu carpeta de LMB** en Claude o en Codex: la del zip descomprimido o la que clonaste.
2. **Escribe `/lmb-iniciar`** (en Codex, `$lmb-iniciar`). Te explica en cuatro líneas qué es tu base, mira todo de una vez y solo te pide lo que falte:
   1. **git**, si no lo tienes (en Mac, `xcode-select --install`; esto lo haces tú);
   2. **acceso** a GitHub (si pide contraseña, va un token de GitHub, que escribes tú en la Terminal, nunca en el chat);
   3. **conectar** la carpeta con GitHub (si viene del zip, se convierte en clon ahí mismo);
   4. **tu nombre y tu rama**, `equipo/tu-nombre` (si ya existe, la reutiliza);
   5. **tu carpeta**, `capas/tu-nombre/`, con `CAPA.md` (tus reglas) y `PROMPT.md` (cómo organizarla y la opción de tu propia `guia.html`);
   6. **tus claves**, en `.env.local`, que no se sube nunca;
   7. **subir** tu carpeta a tu rama;
   8. **marcar** esta carpeta como tu origen y, si ya tienes proyectos LMB, añadirlos a tu lista.
3. **Proyecto nuevo:** desde tu carpeta base, `/lmb-nuevo`. Pregunta dónde y con qué nombre, y lo deja listo para `/lmb-iniciar`.
4. **Tarea grande sin estar delante:** `/lmb-sin-parar`. Lo comprueba todo y pide los permisos antes; con un solo OK trabaja hasta el final, con vuelta atrás en cada paso.

## C. Recibir novedades de Misha

Escribe `/lmb-update` (en Codex, `$lmb-update`). Comprueba que estás en tu rama y con tu carpeta, trae lo nuevo de `main` y te ofrece llevarlo a tus proyectos. Si algo choca fuera de tu carpeta, se queda lo de `main` (P18), con la lista a la vista y tu OK.

## Reglas

- `main` solo lo toca Misha. Tú subes solo tu rama, y solo cambias lo tuyo, en `capas/tu-nombre/`.
- Nunca pongas contraseñas ni tokens en el chat ni en archivos.
