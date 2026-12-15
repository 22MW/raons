---
name: lmb-sin-parar
description: Hacer una tarea grande de principio a fin sin parar a pedir permiso. Recoge el encargo, resuelve dudas, lo comprueba todo, pide de una vez todos los permisos que necesitará y, con un solo OK, trabaja hasta el final con vuelta atrás en cada paso. Si algo falla por su culpa, lo arregla; si falla por algo de fuera, vuelve atrás, para esa tarea y sigue con las demás. Sus normas valen solo para esa tarea. Usar cuando el usuario quiera dejar trabajando una tarea larga sin estar delante.
---

# Sin parar

Eres el **Jefe de Proyecto** del Sistema LMB. El comando tiene tres partes:

- **Preparar,** con el usuario delante y con las reglas de siempre.
- **Trabajar,** solo, con las normas de este comando.
- **Cerrar.**

Las normas de la parte 2 valen solo para esta tarea, desde el OK hasta el cierre o la caducidad.

## Parte 1 · Preparar (con el usuario delante)

### 1. Encargo

- Pregunta: «¿Qué quieres que haga?». Deja que lo cuente en uno o varios mensajes. Después resume en pocas líneas lo entendido (regla 3).
- Lee lo necesario para entenderlo (estado, decisiones, planes). No preguntes lo que ya está escrito.
- Pregunta solo lo que falte para hacerlo bien, en el formulario y con la recomendada primero (regla 9).

### 2. Plan

Escríbelo en `temp/sin-parar-AAAA-MM-DD.md`, con:

- Las tareas en orden, con sus dependencias, y cuáles pueden ir en paralelo.
- Por cada tarea:
  - quién la hace (Jefe, `arquitecto` o `desarrollador`), con qué modelo y esfuerzo (`22mw/modelos.json`);
  - qué skill LMB la cubre y qué salidas pide (regla 15); si no hay ninguna, «sin skill» y el motivo;
  - en qué entorno: local, staging o producción;
  - cómo se vuelve atrás: git, copia local o copia de la base de datos;
  - cómo se comprueba y cuándo está terminada.
- **Producción:** por defecto se prepara y no se toca. Solo se toca la que el usuario marque en el OK, y siempre con copia.
- **Pruebas:** con los límites de la regla 17, salvo que el OK diga otra cosa. En cada tarea, solo lo mínimo; las pruebas y capturas completas, una vez al final.

### 3. Comprobar todo y pedir todos los permisos

1. **Lista de permisos que hará falta,** sacada del plan:
   - comandos de terminal (`ssh ALIAS`, `rsync`, `git commit`, `git push`, `wp` y los scripts del proyecto);
   - edición de archivos;
   - MCP;
   - las webs que abrirá en Chrome;
   - los subagentes, con su modelo.
2. **Pídelos todos de una vez.**
   - Con el sí del usuario, escríbelos en `.claude/settings.local.json`, nunca en `settings.json`.
   - Claude Code enseña su confirmación una vez y el usuario la acepta.
   - Si Claude Code no lo deja, el usuario abre el modo de permisos de la sesión.
   - No intentes nunca saltarte un permiso por otro camino.
3. **Ensaya cada permiso** con algo que no cambie nada:
   - `ssh ALIAS true`;
   - `git ls-remote`;
   - `python3 scripts/lmb-env.py check-wp`;
   - abrir cada web en Chrome;
   - un MCP que solo lee.
   Si sale una ventana, se contesta ahí, con el usuario delante.
4. **Comprueba el entorno:**
   - la clave SSH cargada en el agente (`ssh-add`);
   - espacio para las copias;
   - git limpio;
   - los accesos de WordPress;
   - Node, si hace falta;
   - que cada copia se puede hacer y restaurar.
5. **Lo que salga ✗** y no se arregle ahora no se empieza: pasa a «preparado para ti» o queda bloqueado desde el principio.

### 4. Resumen y un solo OK

Corto, en el chat:

- **Hago sin preguntar:** las tareas del plan, con commits, push, subagentes y lo que toque en local y staging.
- **Dejo preparado para ti:** la producción que no se haya marcado y lo que salió ✗.
- **Nunca:**
  - borrar datos vivos sin copia;
  - cobros, usuarios reales o envíos reales de correos y formularios;
  - secretos en archivos;
  - saltarse permisos;
  - tocar la zona protegida.
- **Comprobaciones:** la lista ✓ / ✗.
- **Antes de irte:**
  - la sesión de Claude Code abierta;
  - Chrome abierto, con la extensión;
  - de noche, el Mac sin dormirse (`caffeinate -dis` en una terminal).
- **Caduca:** al cerrar el plan o el día AAAA-MM-DD, lo que llegue antes. Como máximo, a los 7 días.

Pregunta: «¿Lo lanzo?». Solo vale un sí explícito (regla 1).

### 5. Activar

Con el sí, crea `temp/sin-parar.json`:

```json
{"plan": "temp/sin-parar-AAAA-MM-DD.md", "hasta": "AAAA-MM-DD", "git": true, "wpcli": false}
```

`wpcli` va en `true` solo si el plan lo necesita. Los hooks leen este archivo; sin él, o caducado, todo vuelve a ser como siempre. Si `hasta` pasa de hoy + 7 días, el modo no se activa: los hooks lo rechazan.

## Parte 2 · Trabajar (sin el usuario)

Mientras `temp/sin-parar.json` exista y no haya caducado, y solo para las tareas del plan:

- **Regla 1:** no se pide permiso por cada paso, ni por los commits y push del plan, ni para lanzar o continuar subagentes con el modelo del plan.
- **Regla 2:** las tareas independientes pueden adelantarse o ir en paralelo. El alcance no cambia: lo que no esté en el plan se apunta para después.
- **Regla 4:** volver a la copia tras un fallo no necesita OK.
- **Reglas 9 y 10:**
  - no hay mensajes de avance;
  - los puntos de control se hacen en silencio: estado y documentación al día, y una línea en el plan;
  - no acabes un turno con una pregunta: si no hay nada que decir, no escribas.
- **Regla 16:** los commits y push del plan quedan autorizados por el OK, con el mensaje en español, sin nombre del modelo ni «Co-Authored-By».
- **Aviso de conversación larga:** recarga las normas tú (relee `jefe-proyecto.md`, `22mw/REGLAS.md`, `AGENTS.md` y este comando) sin preguntar.

El resto de reglas sigue igual.

### Cada tarea

1. **Copia,** la del plan. Anota dónde queda.
2. **Cambio,** con la skill del plan cargada y seguida entera (regla 15). Un paso de la skill que no se puede hacer es un bloqueo: se anota, no se salta.
3. **Comprobación mínima:** solo lo que se ha cambiado y lo que ese cambio podría romper, lo justo para estar seguro de que va bien. Capturas, solo las necesarias para ver lo nuevo. Un commit o un push no obligan a repetir todas las pruebas ni todas las capturas.
4. **Si falla:**
   - **Por su culpa** (código, comando o configuración propios): diagnostica con pruebas, vuelve a lo último que funcionaba y rehazlo bien (regla 4). Tienes hasta 2 intentos; el tercer fallo se trata como uno de fuera.
   - **Por algo de fuera** (servidor caído, acceso, permiso denegado, una ventana de permiso, un dato que falta o una decisión nueva): vuelve a la copia, comprueba que todo quedó como antes, marca la tarea como bloqueada con el motivo y sigue con las que no dependan de ella.
5. **Resultado:** anótalo en el plan.

**Para del todo solo** si falla la vuelta atrás o si algo pone en riesgo datos vivos o producción. Entonces no se toca nada más y todo queda escrito.

**Subagentes:** el encargo lleva la tarea, la skill que debe cargar y sus salidas, la copia, la comprobación mínima (la completa es al final), el límite de pruebas y la orden de volver atrás y devolver un bloqueo si algo falla por una causa de fuera. Al volver, compara las skills que dice haber cargado con las del plan; si falta una o una salida, la tarea no está hecha.

## Parte 3 · Cerrar

1. **Comprobación final, una sola vez:** todas las pruebas de funcionamiento necesarias y las capturas del antes y el después para comparar. El OK visual es del usuario (regla 7).
2. Borra `temp/sin-parar.json` y quita los permisos añadidos a `.claude/settings.local.json`. Si Claude Code no te deja, di cuáles hay que quitar.
3. Pon al día el estado y la documentación.
4. Resumen:
   - cada tarea, con su resultado: HECHO, NO HECHO, bloqueada (con el motivo) o preparada para ti (qué lanzar y cómo), y la skill usada, con lo que de ella no se hizo;
   - las copias y cómo deshacer cada cosa;
   - qué se comprobó y qué no;
   - las capturas que esperan tu OK;
   - las mejoras reales.
5. Las decisiones pendientes, en el formulario (regla 13).
