# Actualizar 22LMB: `actualizar-lmb.sh`

Sustituye **solo las piezas del sistema** por la versión nueva y deja intacto todo lo demás.

Sirve para dos cosas:

| Para qué | Comando |
|---|---|
| Instalar o actualizar el sistema en un **proyecto** | `scripts/actualizar-lmb.sh "/ruta/al/proyecto"` |
| Traer a `lmb` un **CORE nuevo de Kilo** | `scripts/actualizar-lmb.sh --core-kilo "/ruta/al/CORE-Kilo"` |

Se ejecuta siempre desde la carpeta `lmb`, o desde las tareas del workspace de VS Code (ver más abajo).

---

## Qué sustituye

| Pieza | En un proyecto | Con `--core-kilo` |
|---|---|---|
| CORE: `sistema-lmb/`, `.kilo/`, `vendor/design-skills/`, `tools/`, `guia/`, `AGENTS.md`, `kilo.example.jsonc`, `MANIFIESTO-PAQUETE.json` | Sí (ver «El CORE en un proyecto») | Sí |
| Capa Claude: `CLAUDE.md`, `.claude/agents/`, `.claude/hooks/`, `.claude/settings.json` (fusionado con el del proyecto) | Sí | No |
| Capa Codex: `AGENTS.override.md`, `.codex/agents/` | Sí | No |
| Datos: `.env.example`, `.mcp.example.json`, `scripts/` | Sí | No |
| Capa personal: `22mw/` y manuales `help/` | Sí | No |
| Enlaces `.claude/skills` y `.agents/skills` → `.kilo/skills` | Se crean o reparan | No |

Si el proyecto aún tiene carpetas del montaje antiguo (`opcionales/`, ahora `22mw/`, y las reglas viejas `.claude/rules/` y `.codex/rules/`), retira cada una solo si no tiene cambios tuyos: compara cada archivo con todas las versiones que ha tenido en `lmb`. Si alguno no coincide, conserva esa carpeta y lo avisa.

Esas versiones las saca del git de `lmb`. Sin git (por ejemplo, desde una copia de la plantilla en otro ordenador) las lee de `scripts/lmb-huellas.txt`, que el script regenera en `lmb` cada vez que actualiza un proyecto desde allí, solo en la rama `main` (la de Misha, P32): en la base de un compañero (rama `equipo/NOMBRE`) no se toca. Si avisa de que lo ha regenerado, haz commit en `lmb` y refresca la plantilla.

Dentro de esas carpetas, quita los archivos que la versión nueva ya no trae (por ejemplo, una skill retirada), para que no queden restos. En las carpetas de la capa (`.claude/agents`, `.claude/hooks`, `.codex/agents`, `scripts`, `22mw`, `help`) solo quita lo que alguna vez estuvo en `lmb`: un archivo propio del proyecto (un script, un agente o una nota tuya) se conserva, y el plan lo avisa con «se conserva (es del proyecto)». No borra los archivos locales de Kilo en `.kilo/` (`package.json`, `package-lock.json`, `.gitignore`, `agent-manager.json`).

## Carpeta personal (`misha/`)

Es la carpeta que dice `capa-activa.md` del origen (`@misha/CAPA.md`), en la raíz. Solo se copia si existe y está fuera de git (la de Misha está en el `.gitignore` de `lmb`); la de un compañero va a git en su rama y no se copia: el script no hace ni avisa de nada. Si se copia:

- **Va a la raíz de cada proyecto como espejo** (lo que sobre en la copia se retira, como en la capa). Sale en el plan, entra en la copia de seguridad si sustituye algo y respeta `--si`.
- **`capa-activa.md`** se crea con `@misha/CAPA.md` solo si el proyecto no lo tiene. Si ya tiene uno, no se toca; si no apunta a esa carpeta, el plan lo avisa.
- **Sus skills** (`misha/skills/`, como `admin-kit`) las conecta `scripts/lmb-skills.sh` en `.claude/skills` y `.agents/skills`, y esos accesos se ignoran en `.git/info/exclude`.
- **Nunca va a git:** en un proyecto con git se añaden `/misha/` y `/capa-activa.md` a `.git/info/exclude` (local; el `.gitignore` del proyecto no se toca). Sin git, el plan lo recuerda.
- **No va a la plantilla:** un destino cuya carpeta empiece por `_plantilla` (`_plantilla-lmb`) la salta.
- No deja huella en `scripts/lmb-huellas.txt`: no es carpeta de la capa del sistema.

**Montaje anterior (22MW 1.21):** si el proyecto tiene `capas/misha/` o `capas/activa.md` (con `@capas/misha/CAPA.md`), se retiran con copia de seguridad, y `capas/` si queda vacía; sus líneas de `.git/info/exclude` también se quitan. Todo sale en el plan. Un `capas/activa.md` con otro contenido se conserva y el plan lo avisa. La skill vieja `22mw/skills/plugins/admin-kit/` se retira por espejo de `22mw/`, y sus accesos se rehacen.

## El CORE en un proyecto

| El proyecto… | El CORE se aplica… |
|---|---|
| Tiene base registrada (`.lmb/manifiesto-instalado.json`) | Con el actualizador por huellas de Kilo (`scripts/lmb-base.mjs`): conserva ediciones locales y **para sin tocar nada** si hay conflictos |
| No tiene base (proyecto antiguo o nuevo) | Por copia completa y, al terminar, **registra la base** |

La capa (Claude, Codex, datos, `help/`) se copia siempre con `rsync`. Las huellas necesitan Node 22 o posterior: sin Node, un proyecto sin base se copia igualmente pero queda sin registrar, y uno con base no se actualiza. Con `--core-kilo`, antes de copiar se comprueba que el paquete coincide con su manifiesto.

Los casos completos (versión nueva, proyecto ya migrado, proyecto antiguo) están en `help/ACTUALIZACIONES.md`.

## Protecciones: se para sin tocar nada

- **Destino que es una base LMB, no un proyecto.** Es una base el origen marcado en `~/.lmb/config.json` o un clon del repositorio `lmb` en la rama `main` o `equipo/NOMBRE`. Un proyecto lleva su propia rama (`proyecto/NOMBRE`) o su propio repositorio. Una base se actualiza con `/22lmb-update`. `lmb-global.sh anadir` y `registrar` aplican el mismo criterio (`lmb-global.sh es-base RUTA` lo comprueba). Una base sin git que no esté marcada como origen (por ejemplo, un zip descomprimido) no se puede distinguir de un proyecto.
- **Destino con la capa 22MW más nueva que el origen** (`22mw/VERSION`): se pararía bajando de versión. Si el destino no tiene versión legible, sigue como siempre.

## `.claude/settings.json`: se fusiona, no se pisa

Queda como el de `lmb` (hooks y permisos del sistema) más lo que el proyecto tenía y `lmb` no: las entradas de `permissions` (`allow`, `deny`, `ask`, `additionalDirectories`, sin duplicados) y las claves de primer nivel propias. Si hay conflicto en una misma clave, gana `lmb`. El plan indica cuántas entradas propias se conservan. Si el JSON del proyecto no se puede leer, avisa y usa el de `lmb` (el original queda en la copia de seguridad). Hace falta `python3`.

---

## Qué NO toca nunca

Todo lo que no está en la tabla. Por ejemplo: `web/`, `00-proyecto/lmb/`, `negocio/`, las carpetas de fase (`01-consultoria/`...), `.env.local`, `.mcp.json`, `kilo.local.jsonc`, `.claude/settings.local.json`, `estado-proyecto.md`, `.git/` y los `node_modules/` instalados.

---

## Cómo funciona

1. **Muestra el plan** sin cambiar nada: por cada pieza, cuántos archivos son nuevos, cuáles cambian y cuáles se retiran.
2. **Pide confirmación:** `¿Aplicar N cambios? [s/N]`. Cualquier respuesta que no sea `s` cancela sin tocar nada.
3. **Hace una copia de seguridad** de lo que va a sustituir en `~/.lmb-backups/[carpeta]-[fecha].tar.gz`, fuera del proyecto.
4. **Aplica** los cambios.

Si todo está al día, lo dice y no hace nada.

Para no pedir confirmación (por ejemplo, en varios proyectos seguidos), añade `--si`:

```bash
scripts/actualizar-lmb.sh "/ruta/al/proyecto" --si
```

---

## Ejemplos

**Instalar el sistema en un proyecto nuevo:**

```bash
cd "/Users/22mw/Local Sites/lmb"
scripts/actualizar-lmb.sh "/Users/22mw/Local Sites/mi-proyecto"
```

Después, sigue con los pasos 2 a 5 de `help/INSTALAR.md`: datos, MCP y estado.

**Actualizar un proyecto que ya tenía el sistema:** el mismo comando. Solo cambia lo que haya cambiado.

**Traer una versión nueva de Kilo:**

```bash
cd "/Users/22mw/Local Sites/lmb"
scripts/actualizar-lmb.sh --core-kilo "/Users/22mw/Downloads/SISTEMA-LMB-CORE"
git diff --stat
```

Revisa el `git diff`, pasa `help/PRUEBA.md` y haz el commit en `main`. Después actualiza los proyectos con el primer comando.

---

## Desde VS Code

En el workspace `lmb.code-workspace` hay dos tareas: **Terminal → Ejecutar tarea…**

- **LMB: instalar o actualizar en un proyecto** — pide la ruta del proyecto.
- **LMB: traer CORE nuevo de Kilo** — usa la carpeta `SISTEMA-LMB-CORE` del workspace.

Las dos muestran el plan y piden confirmación en la terminal.

---

## Lista global de proyectos: `lmb-global.sh`

Cada ordenador tiene **un origen** (la carpeta `lmb` o la plantilla descomprimida) y una lista de sus proyectos, en `~/.lmb/config.json` (otra ruta con la variable `LMB_CONFIG`): `{"version": 1, "origen": "/ruta/al/origen", "proyectos": ["/ruta/a", "/ruta/b"]}`.

| Comando | Qué hace |
|---|---|
| `scripts/lmb-global.sh estado` | Origen marcado, proyectos y cuáles ya no existen |
| `scripts/lmb-global.sh marcar-origen [RUTA]` | Marca el origen (por defecto, este `lmb`) |
| `scripts/lmb-global.sh buscar CARPETA...` | Busca proyectos LMB (2-3 niveles) y enseña su versión. Solo mira |
| `scripts/lmb-global.sh anadir RUTA...` / `quitar RUTA...` / `lista` | Gestionan la lista |

Con la lista y este `lmb` como origen: `--todos` usa la lista (avisa de las rutas que ya no existen) y cada proyecto instalado o actualizado con `--si` se añade solo. Sin config, `--todos` busca en la carpeta que contiene a `lmb`, como antes. Con `--todos CARPETA` se busca siempre en esa carpeta.

---

## Deshacer

Restaura la copia de seguridad en la carpeta del proyecto:

```bash
tar -xzf ~/.lmb-backups/[carpeta]-[fecha].tar.gz -C "/ruta/al/proyecto"
```

Con esto se restauran los archivos sustituidos. Si el CORE se aplicó por huellas, el actualizador deja además su propio respaldo en `.lmb/respaldos/`, y una actualización cortada se recupera con `node tools/proyecto-local.mjs recuperar` desde el proyecto. Si la versión nueva añadió archivos, no se borran: elimínalos a mano si hace falta. En `lmb`, también puedes deshacer con git.
