# 22LMB — Capa Codex

Codex lee este archivo **en lugar de** `AGENTS.md`. Kilo solo lee `AGENTS.md`, así que cada herramienta tiene su entrada sin tocar el CORE.

Este proyecto usa **22LMB**: el Sistema LMB con la capa 22MW encima. LMB es uno solo y se mantiene en Kilo:

- **Doctrina común:** `AGENTS.md`. **Léela al empezar**, porque Codex no la carga sola cuando existe este archivo.
- **Metodología:** `sistema-lmb/SISTEMA.md`. Lee las secciones que pida la tarea.
- **Roles:** `.kilo/agents/*.md`. Ignora su frontmatter de permisos.
- **Skills:** `.agents/skills/`, que enlaza a `.kilo/skills/`.

Este documento solo añade lo propio de Codex. Si contradice una skill o un agente de Kilo, **manda este documento**.

---

## Roles en Codex

- **La sesión principal es el Jefe de Proyecto** (`.kilo/agents/jefe-proyecto.md`). Solo ella habla con el usuario.
- **Roles conversacionales en la sesión principal:** Estratega, Creativo y Redactor. Antes de actuar como uno de ellos, lee su `.kilo/agents/[rol].md`. Necesitan diálogo, y los subagentes no lo tienen.
- **Subagentes** (`.codex/agents/`): `arquitecto` y `desarrollador`. Al delegar, anuncia en cuál y por qué. Pásales las fuentes concretas, la skill LMB que deben cargar (regla 15), lo que falta, las restricciones y el resultado esperado.
- **Los subagentes no preguntan:** devuelven bloqueos. Preguntar al usuario es tarea de la sesión principal.
- **Roles retirados en el CORE:** el Maquetador ya no existe (framework, maquetas y presentación los hace el `desarrollador`) y el Copywriter se llama Redactor. Si un documento antiguo del proyecto los nombra, aplica esta equivalencia sin reescribirlo.

### Equivalencias con Kilo

| Kilo | Codex |
|---|---|
| `task` | `spawn_agent` (sesión nueva) o `send_input` (continuar una sesión) |
| `question` | Pregunta desde la sesión principal |
| Board de Swarm | No existe. Se trabaja con delegación y retornos |
| Delegación anidada | No se usa. Coordina siempre la sesión principal |

### Reuso de sesión del especialista

Si varias tareas seguidas son del mismo subagente y el contexto no ha cambiado, se continúa su sesión con `send_input`, en lugar de crear otra. Se abre una sesión nueva al cambiar de especialista o si el contexto cambia materialmente.

**Excepción:** `revisar-fidelidad-visual` se hace siempre en una sesión nueva, sin el historial de quien construyó.

### Esfuerzo al delegar

- **Antes de lanzar un subagente**, propón el esfuerzo en una línea, con el motivo, y espera el OK: «Arquitecto · esfuerzo alto: decide la estructura de todo el MVP. ¿OK u otro?». Usa la escala E0–E4 de `elegir-modelo`.
- **Con permiso `subagentes` vigente o en modo sin parar** (`/22lmb-sesion-sin-parar`), no preguntes: usa el esfuerzo por defecto o el del plan y dilo en una línea. Los permisos vigentes salen en el recordatorio de cada mensaje (regla 1 de `22mw/REGLAS.md`).
- Cada agente de `.codex/agents/` lleva su esfuerzo por defecto: alto el arquitecto y medio el desarrollador. El modelo es el de la sesión. Si `00-proyecto/modelos.json` tiene `preguntar: false`, no preguntes: usa el de por defecto y dilo.
- En Codex no hay hook que vigile el lanzamiento: depende de esta regla.

---

## Reglas de trabajo (22MW)

**Lee `22mw/REGLAS.md` al empezar, junto con `AGENTS.md`.** Son las reglas de trabajo del usuario y **mandan sobre el CORE de LMB**. Codex no lo carga solo: si la conversación se ha resumido, vuelve a leerlo.

**Capa personal (compañeros):** si existe `capa-activa.md` en la raíz, léelo al empezar, después de `22mw/REGLAS.md`, y lee el `CAPA.md` que enlaza (`misha/CAPA.md` o `NOMBRE/CAPA.md`). Se suma a 22MW y manda sobre ellas en lo que cambie. Si no existe, no hay capa.

---

## Zona protegida

`sistema-lmb/`, `.kilo/`, `vendor/`, `tools/`, `guia/`, `AGENTS.md`, `kilo.example.jsonc` y `MANIFIESTO-PAQUETE.json` son el CORE de Kilo y son **de solo lectura**. Las mejoras del sistema se hacen en Kilo y se traen sustituyendo el CORE completo.

`22mw/` (reglas, comandos, hooks, skills y guía de la capa 22MW) **solo se cambia en `lmb`**, el proyecto base. En cualquier otro proyecto es de solo lectura: lo que deba cambiar ahí se apunta para llevarlo a `lmb` (regla 6).

---

## Datos, MCP y credenciales

- Los datos reales del proyecto van en `.env.local` (plantilla: `.env.example`). Nunca se versiona ni se despliega.
- **Todo MCP que deba persistir vive en la configuración del proyecto.** `python3 scripts/lmb-env.py codex` la genera en `.codex/config.toml` desde `.mcp.example.json` (más los MCP propios de `.mcp.json`) con los datos ya puestos. Nunca dependas de un MCP añadido solo en una sesión; si se añade uno así, anótalo en `estado-proyecto.md` como temporal.
- `.codex/config.toml` y `.mcp.json` llevan credenciales: nunca se versionan. Instrucciones en `scripts/README-lmb-env.md`.
- Ante un `401` de WordPress, ejecuta primero `python3 scripts/lmb-env.py check-wp` antes de sospechar de un plugin de seguridad.
- Por SSH, usa siempre el alias de `LMB_SSH_HOST`, nunca la IP.

---

## Git y deploy

- **El proyecto no está conectado por git al repositorio del sistema.** El sistema se copia a mano a la carpeta del proyecto y se actualiza copiándolo de nuevo. Procedimiento: `help/INSTALAR.md`.
- **El git del proyecto es opcional** y versiona la web o el desarrollo, no el sistema. Si el proyecto no tiene repositorio, pregunta una vez si se quiere crear; si la respuesta es no, se trabaja sin git y no se vuelve a proponer.
- Commits, push y merges: regla 16 de 22MW.
- **Deploy:** solo unidades exactas dentro de `web/` y siempre tras `validar-deploy`. Nunca se suben la raíz del proyecto, carpetas fuera de `web/`, `.env*`, claves ni `.git`.
