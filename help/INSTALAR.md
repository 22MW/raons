# Instalar el Sistema LMB en un proyecto

## 1. Instalar

**Lo más fácil:** abre Claude en tu carpeta base de LMB y escribe `/lmb-nuevo`. Pregunta dónde y con qué nombre, crea la carpeta e instala el sistema. Después, `/lmb-iniciar` dentro del proyecto (en Codex, `$lmb-iniciar`).

A mano: abre la terminal en la carpeta del proyecto (puede estar vacía) y ejecuta:

```bash
bash "/Users/22mw/Local Sites/lmb/scripts/actualizar-lmb.sh" "$PWD"
```

Responde `s` cuando lo pregunte.

**Sin comando: carpeta plantilla.** En `Local Sites/_plantilla-lmb` está el sistema ya instalado, sin git ni datos. Cópiala con Finder, ponle el nombre del proyecto y sigue en el paso 2 (o directamente `/lmb-iniciar`).

- **Otro ordenador:** comprime la plantilla con Finder (botón derecho → Comprimir) y descomprímela en un Mac con doble clic. Si los accesos de skills se rompen, `scripts/lmb-skills.sh .` los rehace. Para tener también `lmb`: `git clone https://github.com/22MW/lmb.git`.
- **Al actualizar `lmb`, refresca la plantilla:** `bash "/Users/22mw/Local Sites/lmb/scripts/actualizar-lmb.sh" "/Users/22mw/Local Sites/_plantilla-lmb"`.

## 2. Preparar el proyecto

```bash
cp .env.example .env.local
cp sistema-lmb/plantillas/plantilla-estado-proyecto.md estado-proyecto.md
```

En `.env.local`, rellena tus datos (dominio, SSH, contraseñas...). Cada dato tiene un ejemplo encima. **Es el único archivo que rellenas a mano.**

Comprueba que el acceso a WordPress funciona:

```bash
python3 scripts/lmb-env.py check-wp
```

Tiene que decir `200 OK`. Si dice `401`, revisa el usuario y el application password.

## 3. Cargar los datos en Claude

```bash
python3 scripts/lmb-env.py claude
```

Genera `.mcp.json` con tus datos ya puestos, solo con los MCP que tengan todos sus datos. Después, reinicia Claude Code.

Todo MCP que deba quedarse va en `.mcp.json`. Si añades uno a mano allí, el script lo conserva. Uno añadido solo en una sesión (`claude mcp add`) desaparece al cerrar.

## 4. Cargar los datos en Codex

```bash
python3 scripts/lmb-env.py codex
```

Y reinicia Codex.

## 5. Cargar los datos en SFTP de VS Code

```bash
python3 scripts/lmb-env.py sftp
```

Crea `.vscode/sftp.json` con tu conexión: SSH si la tienes; FTP solo si no hay SSH. Solo permite subir lo que está en `web/` y deja «subir al guardar» desactivado.

## 6. Empezar

Abre Claude o Codex en la carpeta del proyecto y escribe `/lmb-iniciar` (en Codex, `$lmb-iniciar`). Qué hace cada comando, rol y skill: [guía 22MW](../22mw/guia/index.html).

---

## SSH: tres cuidados

- En `LMB_SSH_HOST` pon siempre el **alias** de `~/.ssh/config` del proyecto (p. ej. `vps-plesk-2`), nunca la IP: si dos bloques apuntan a la misma IP con claves distintas, se prueban varias y el servidor corta con «Too many authentication failures».
- Evita en `~/.ssh/config` bloques genéricos por IP que se solapen con los alias de proyecto.
- Al empezar la sesión de trabajo, carga la clave en el agente para que no te pida la contraseña en cada conexión:

  ```bash
  ssh-add --apple-use-keychain ~/.ssh/tu_clave
  ```

---

## Actualizar el sistema más adelante

El mismo comando del paso 1. Solo cambia los archivos del sistema; tus datos y tu web no se tocan.

---

Más detalle, si lo necesitas:

- Datos y MCP (Codex y Kilo incluidos): `scripts/README-lmb-env.md`
- Qué copia el script y cómo deshacerlo: `scripts/README-actualizar-lmb.md`
- Git del proyecto: es opcional; el agente te pregunta si lo quieres.
