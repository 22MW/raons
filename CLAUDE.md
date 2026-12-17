# 22LMB — Capa Claude Code

Este proyecto usa **22LMB**: el Sistema LMB con la capa 22MW encima. LMB es uno solo y se mantiene en Kilo:

- **Doctrina común:** `AGENTS.md`, cargada abajo.
- **Metodología:** `sistema-lmb/SISTEMA.md`. Lee las secciones que pida la tarea.
- **Roles:** `.kilo/agents/*.md`. Ignora su frontmatter de permisos.
- **Skills:** `.claude/skills/`, que enlaza a `.kilo/skills/`.

@AGENTS.md

Este documento solo añade lo propio de Claude Code. Si contradice una skill o un agente de Kilo, **manda este documento**.

---

## Roles en Claude Code

- **La sesión principal es el Jefe de Proyecto.** Solo ella habla con el usuario. Su rol se carga aquí (ignora su frontmatter):

@.kilo/agents/jefe-proyecto.md

- **Quién lo hace:** código, maquetación y framework, el `desarrollador`; estructura, el `arquitecto`. El Jefe solo hace cambios literales (un texto, un enlace, un valor). Un hook pide permiso si el Jefe edita código.
- **Roles conversacionales en la sesión principal:** Estratega, Creativo y Redactor. Antes de actuar como uno de ellos, carga su rol con `/22lmb-sesion-recargar [rol]`. Necesitan diálogo, y los subagentes no lo tienen.
- **Subagentes** (`.claude/agents/`): `arquitecto` y `desarrollador`. Al delegar, anuncia en cuál y por qué. Pásales las fuentes concretas, la skill LMB que deben cargar (regla 15), lo que falta, las restricciones y el resultado esperado.
- **Los subagentes no preguntan:** devuelven bloqueos. Preguntar al usuario es tarea de la sesión principal, antes o después de delegar.
- **Roles retirados en el CORE:** el Maquetador ya no existe (framework, maquetas y presentación los hace el `desarrollador`) y el Copywriter se llama Redactor. Si un documento antiguo del proyecto los nombra, aplica esta equivalencia sin reescribirlo.

`task` de Kilo = `Agent` (nueva) o `SendMessage` (continuar). Sin board de Swarm ni delegación anidada.

### Reuso de sesión del especialista

Si varias tareas seguidas son del mismo subagente y el contexto no ha cambiado, se continúa su sesión con `SendMessage`. Se abre una sesión nueva al cambiar de especialista o si el contexto cambia materialmente.

**Excepción:** `revisar-fidelidad-visual` se hace siempre en una sesión nueva, sin el historial de quien construyó.

### Modelo al delegar

- **Todo plan dice quién lo hace y con qué modelo y esfuerzo** (por defecto `22mw/modelos.json` y `00-proyecto/modelos.json`). **Antes de lanzar o continuar un subagente, se pregunta** con el formulario: quién, modelo y esfuerzo, con la opción de cambiarlos (regla 1). También dentro de «haz todo el plan»; un lanzamiento por pregunta. La primera vez, el formulario ofrece además cuánto vale el sí (permisos que duran, regla 1).
- **Con permiso `subagentes` vigente o en modo sin parar** (`/22lmb-sesion-sin-parar`), no se pregunta: se lanza con el modelo por defecto o el del plan y se dice en una línea. Los permisos vigentes salen en el recordatorio de cada mensaje.
- El hook `.claude/hooks/modelo-subagente.py` bloquea `arquitecto` y `desarrollador` lanzados sin `model` o sin skill nombrada (o «sin skill: motivo»).

### Normas a la vista

- Cada subagente recibe su rol entero al arrancar (hook `rol-subagente.py`).
- `/22lmb-sesion-recargar` vuelve a poner delante rol, reglas 22MW y doctrina. Un hook avisa cuando la conversación se alarga y pregunta si recargar o cerrar.

---

## Reglas de trabajo (22MW)

Las reglas de trabajo del usuario están en `22mw/REGLAS.md` y se cargan aquí. **Mandan sobre el CORE de LMB.**

@22mw/REGLAS.md

### Capa personal (compañeros)

Si esta carpeta tiene carpeta personal (`misha/` o `NOMBRE/`, en la raíz), `capa-activa.md` (la crea `/22lmb-inicio` al conectar con el equipo, no se sube a git) se carga en la línea siguiente y carga su `CAPA.md`: se suma a las reglas 22MW y manda sobre ellas en lo que cambie. Si no existe, esa línea no carga nada.

@capa-activa.md

---

## Zona protegida

`sistema-lmb/`, `.kilo/`, `vendor/`, `tools/`, `guia/`, `AGENTS.md`, `kilo.example.jsonc` y `MANIFIESTO-PAQUETE.json` son el CORE de Kilo y son **de solo lectura**. Las mejoras del sistema se hacen en Kilo y se traen sustituyendo el CORE completo.

`22mw/` (reglas, comandos, hooks, skills y guía de la capa 22MW) **solo se cambia en `lmb`**, el proyecto base. En cualquier otro proyecto es de solo lectura: lo que deba cambiar ahí se apunta para llevarlo a `lmb` (regla 6).

---

## MCP y credenciales

- Los datos reales del proyecto van en `.env.local` (plantilla: `.env.example`), que nunca se versiona ni se despliega.
- **Todo MCP que deba persistir vive en `.mcp.json`.** Lo genera `python3 scripts/lmb-env.py claude` desde `.mcp.example.json` con los datos ya puestos; los MCP añadidos a mano en `.mcp.json` se conservan. Nunca dependas de un `claude mcp add` de una sesión suelta para algo que se necesite después; si se añade uno así, anótalo en `estado-proyecto.md` como temporal.
- `.mcp.json` lleva credenciales: nunca se versiona.
- Comprueba el archivo y la conexión antes de dar un MCP por disponible. Ante un `401` de WordPress, ejecuta primero `python3 scripts/lmb-env.py check-wp` antes de sospechar de un plugin de seguridad.
- Por SSH, usa siempre el alias de `LMB_SSH_HOST`, nunca la IP.

---

## Git y deploy

- **El proyecto no está conectado por git al repositorio del sistema.** El sistema se copia a mano a la carpeta del proyecto y se actualiza copiándolo de nuevo. Procedimiento: `help/INSTALAR.md`.
- **El git del proyecto es opcional** y versiona la web o el desarrollo, no el sistema. Si el proyecto no tiene repositorio, pregunta una vez si se quiere crear; si la respuesta es no, se trabaja sin git y no se vuelve a proponer.
- Commits, push y merges: regla 16 de 22MW.
- **Deploy:** solo unidades exactas dentro de `web/` y siempre tras `validar-deploy`. El hook `.claude/hooks/guardian-deploy.py` bloquea las transferencias inseguras.
