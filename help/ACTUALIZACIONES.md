# Actualizaciones de 22LMB

Cómo llega una versión nueva de LMB a `lmb` y de `lmb` a los proyectos, sin romper los que ya están en marcha y manteniendo Claude, Codex y Kilo.

Herramienta: `scripts/actualizar-lmb.sh` (detalle técnico en `scripts/README-actualizar-lmb.md`).
Comando: `/22lmb-actualizar-proyectos` (ver el final).

**Dos versiones:** la de LMB (`0.4.1`) es la del CORE de Kilo y no se toca a mano: la cambia una versión nueva de Kilo. La de tu capa está en `22mw/VERSION` y se sube en cada commit que cambie la capa (22MW, Claude o Codex): un número más el segundo dígito; el primero, si cambia mucho. `scripts/actualizar-lmb.sh --todos` enseña las dos de cada proyecto.

---

## Idea

Hay tres capas y cada una se actualiza a su manera:

| Capa | Qué es | Quién la cambia | Cómo llega al proyecto |
|---|---|---|---|
| **CORE** | `sistema-lmb/`, `.kilo/`, `vendor/design-skills/`, `tools/`, `guia/`, `AGENTS.md`, `kilo.example.jsonc`, `MANIFIESTO-PAQUETE.json` | Solo el autor de LMB (Kilo). Aquí no se edita | Por **huellas** si el proyecto tiene base registrada; si no, por copia completa |
| **Capa de herramientas** | `CLAUDE.md`, `AGENTS.override.md`, `.claude/`, `.codex/`, `.agents/`, `scripts/`, `help/`, plantillas de datos | Nosotros, en `lmb` (`main`) | Copia con `rsync` |
| **Proyecto** | `web/`, carpetas de fase, `estado-proyecto.md`, `.env.local`, `.mcp.json`, `00-proyecto/lmb/`, `negocio/`… | El trabajo del proyecto | **Nunca** se toca |

La capa personal (reglas propias y nombre del sistema) irá como una pieza más de la capa de herramientas, separada del CORE, para que ninguna versión nueva de Kilo la pise.

### La base registrada

Desde la versión 0.4.1, el CORE trae `MANIFIESTO-PAQUETE.json`: versión y huella SHA-256 de cada archivo. Al instalarlo en un proyecto se guarda una copia en `.lmb/manifiesto-instalado.json`: es la **base**.

Con base, la siguiente actualización compara tres huellas por archivo (base, archivo actual y versión nueva):

| Situación | Qué hace |
|---|---|
| Archivo sin tocar en el proyecto | Lo actualiza |
| Editado en el proyecto y sin cambios en la versión nueva | Conserva la edición |
| Editado en el proyecto **y** cambiado en la versión nueva | **Conflicto:** para todo y no cambia nada |
| Retirado en la versión nueva y sin tocar en el proyecto | Lo borra |
| Archivo nuevo | Lo añade |

Hace su propio respaldo en `.lmb/respaldos/` y, si se corta, se recupera con `node tools/proyecto-local.mjs recuperar`. Necesita Node 22 o posterior.

---

## Caso A — Llega una versión nueva de LMB a `lmb`

1. Extraer el paquete en una carpeta aparte (por ejemplo, `lmb/__Sistema-LMB-NEW/`, que no se versiona).
2. Leer qué cambia **antes** de copiar: roles, skills, comandos, herramientas, rutas nuevas del proyecto. Dejarlo por escrito en `temp/` mientras dura la adaptación.
3. Rama nueva en `lmb` (por ejemplo, `sistema/lmb-X.Y.Z`).
4. `scripts/actualizar-lmb.sh --core-kilo RUTA_DEL_PAQUETE`. Antes de copiar, comprueba que el paquete coincide con su manifiesto; si no coincide, no cambia nada.
5. Adaptar solo la capa de herramientas: roles retirados o nuevos, comandos sin equivalente, rutas que proteger, `.gitignore`, guardián de deploy.
6. Probar sobre la **copia** de un proyecto real (`PRUEBA.md`), nunca sobre el original.
7. Commit y merge en `main` cuando la prueba pase.

## Desde dónde se actualiza un proyecto

Los archivos salen **siempre de `lmb`**; el script se ejecuta desde allí.

- **La primera vez** (proyecto viejo): desde `lmb`. Abre Claude o Codex en `lmb` y pide «actualiza el proyecto RUTA», o usa `/22lmb-actualizar-proyectos` y dale la ruta. El proyecto aún no tiene el comando.
- **Las siguientes:** desde `lmb` igual, o desde el proyecto con `/22lmb-actualizar-proyectos`, que pregunta dónde está `lmb`.

## Lista de proyectos del ordenador

Cada ordenador marca **un origen** y guarda la lista de sus proyectos en `~/.lmb/config.json` (fuera de cualquier proyecto). La gestiona `scripts/lmb-global.sh` (`estado`, `marcar-origen`, `buscar`, `anadir`, `quitar`, `lista`) y `/22lmb-inicio` la prepara abriendo el origen: marca, busca proyectos con LMB, enseña sus versiones y añade los elegidos. Con ella, «actualiza todos» (`actualizar-lmb.sh --todos`) recorre esa lista y no la carpeta padre; los proyectos que se actualizan desde el origen entran solos. Sin ese archivo, todo funciona como antes. Detalle: `scripts/README-actualizar-lmb.md`.

## Caso B — Proyecto que ya está en el sistema nuevo (con base)

1. Cerrar Kilo, el panel y cualquier agente que esté escribiendo en el proyecto.
2. `scripts/actualizar-lmb.sh RUTA_DEL_PROYECTO`: muestra el plan del CORE por huellas y el de la capa.
3. Si hay **conflictos**, no se ha cambiado nada. Ver qué archivo del CORE se editó en el proyecto y por qué: llevar la mejora a la capa o descartarla. Nunca se fuerza.
4. Confirmar. Aplica primero el CORE; si falla, la capa no se toca.
5. Abrir una sesión nueva de Claude o de Codex y comprobar que carga roles y skills.

## Caso C — Proyecto antiguo (instalado a mano, sin base)

1. Leer su `estado-proyecto.md` y localizar referencias a cosas que la versión nueva cambia (por ejemplo, Maquetador o Copywriter). **No se reescriben:** la capa ya trae la equivalencia.
2. Comprobar que no hay trabajo a medias que dependa de un rol o una skill retirados.
3. `scripts/actualizar-lmb.sh RUTA_DEL_PROYECTO`: hace una copia completa del CORE (deja copia de seguridad en `~/.lmb-backups/`) y después **registra la base**. A partir de aquí, el proyecto ya sigue el caso B.
4. Si hubo ediciones en su CORE antiguo, la copia de seguridad las conserva: revisarlas antes de darlas por perdidas.
5. Sin Node 22+, el CORE se copia, pero la base no se registra (el script lo avisa).
6. Sesión nueva de Claude o de Codex y comprobación de roles y skills.

Los proyectos se actualizan **de uno en uno**, nunca en bloque, y solo después de que el caso A esté en `main`.

---

## Deshacer

| Qué | Cómo |
|---|---|
| Todo lo que sustituyó el script | `tar -xzf ~/.lmb-backups/[carpeta]-[fecha].tar.gz -C RUTA_DEL_PROYECTO` |
| Solo el CORE aplicado por huellas | `node tools/proyecto-local.mjs recuperar` si se cortó; si terminó, el respaldo está en `.lmb/respaldos/` |
| En `lmb` | Git (la rama de la versión) |

---

## Comandos

- `/22lmb-actualizar-proyectos` ([22mw/comandos/22lmb-actualizar-proyectos/SKILL.md](../22mw/comandos/22lmb-actualizar-proyectos/SKILL.md)) hace los casos A, B y C en Claude y en Codex: enseña el plan, aplica con orden y comprueba.
- Prompts para pegar en sesiones nuevas: se generan con `/22lmb-prompt` cuando hagan falta.
