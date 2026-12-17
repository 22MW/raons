# Guía: 22LMB para compañeros

> **Vigente · 2026-12-16 · Sustituye a la del 2026-12-15 (preguntar una vez, P30; mudanza de `capas/`, P31).** Explica lo que hace `/22lmb-inicio` al conectar con el equipo. Para recibir novedades: `/22lmb-update`. En Codex, `$22lmb-inicio` y `$22lmb-update`.

Un solo camino, vengas del zip o de un clon: abres tu carpeta de LMB y escribes `/22lmb-inicio`. Lo mira todo, te hace todas las preguntas de una vez y después lo hace todo seguido, diciendo cada paso. Si algo falla, para y te enseña el mensaje y la salida.

## A. Misha (una vez por compañero)

1. Pedirle su usuario de GitHub.
2. En GitHub: `22MW/lmb` → Settings → Collaborators → Add people → su usuario.
3. Avisarle de que tiene una invitación en su correo.

## B. Compañero (una vez)

Antes: una cuenta de GitHub, con tu usuario pasado a Misha, y la invitación aceptada (te llega al correo).

1. **Abre tu carpeta de LMB** en Claude o en Codex: la del zip descomprimido o la que clonaste.
2. **Escribe `/22lmb-inicio`** (en Codex, `$22lmb-inicio`). Te explica en cuatro líneas qué es tu base, mira todo de una vez, te pregunta en un solo formulario y hace solo lo que falte:
   1. **git**, si no lo tienes (en Mac, `xcode-select --install`; esto lo haces tú);
   2. **acceso** a GitHub (si pide contraseña, va un token de GitHub, que escribes tú en la Terminal, nunca en el chat);
   3. **conectar** la carpeta con GitHub (si viene del zip, se convierte en clon ahí mismo);
   4. **tu nombre y tu rama**, `equipo/tu-nombre` (si ya existe, la reutiliza);
   5. **tu carpeta**, `tu-nombre/` en la raíz (si aún tienes la vieja `capas/tu-nombre/`, la muda ahí con su contenido), con `CAPA.md` (tus reglas) y `PROMPT.md` (cómo organizarla y la opción de tu propia `guia.html`); tus skills, si las tienes, van en `tu-nombre/skills/`. La carga `capa-activa.md`, que no se sube;
   6. **tus claves**, en `.env.local`, que no se sube nunca;
   7. **subir** tu carpeta a tu rama;
   8. **marcar** esta carpeta como tu origen y, si ya tienes proyectos LMB, añadirlos a tu lista.
3. **Proyecto nuevo:** desde tu carpeta base, `/22lmb-nuevo`. Pregunta dónde y con qué nombre, y lo deja listo para `/22lmb-inicio`.
4. **Tarea grande sin estar delante:** `/22lmb-sesion-sin-parar`. Lo comprueba todo y pide los permisos antes; con un solo OK trabaja hasta el final, con vuelta atrás en cada paso.

## C. Recibir novedades de Misha

Escribe `/22lmb-update` (en Codex, `$22lmb-update`). Mira tu rama, tu carpeta y las novedades; te pregunta una vez (traer, guardar lo tuyo, actualizar tus proyectos, subir tu rama) y lo hace todo seguido. Si algo choca fuera de tu carpeta, se queda lo de `main` (P18) sin preguntar. Los cambios de `scripts/lmb-huellas.txt` los descarta siempre: son del script (P32). Si aún tienes la carpeta vieja `capas/`, la muda a `tu-nombre/` con un commit en tu rama; mientras quede, el recordatorio te lo avisa en cada mensaje.

## Reglas

- `main` solo lo toca Misha. Tú subes solo tu rama, y solo cambias lo tuyo, en `tu-nombre/`.
- Nunca pongas contraseñas ni tokens en el chat ni en archivos.
