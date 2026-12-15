# Datos del proyecto: `.env.local` y `lmb-env.py`

Los datos reales de cada proyecto se escriben en **un solo archivo**: `.env.local`, en la raíz del proyecto. Ahí van el dominio, SSH, FTP, WordPress y las claves de los MCP. **Es el único archivo que se rellena a mano.**

- Nunca se versiona ni se despliega.
- La plantilla, con un ejemplo de cada dato, es `.env.example`. Esa la sustituye el script de actualización: no escribas datos en ella.

El script `scripts/lmb-env.py` genera a partir de `.env.local` la configuración de cada herramienta.

---

## Comandos

| Comando | Qué hace |
|---|---|
| `python3 scripts/lmb-env.py check` | Dice qué datos están rellenos, sin mostrar los valores |
| `python3 scripts/lmb-env.py check-wp` | Prueba de verdad el acceso a WordPress: `200 OK` o `401` |
| `python3 scripts/lmb-env.py claude` | Genera `.mcp.json` con los datos ya puestos (y los copia también a `.claude/settings.local.json`). Reinicia Claude Code |
| `python3 scripts/lmb-env.py codex` | Genera los MCP con los datos en `.codex/config.toml`. Reinicia Codex |
| `python3 scripts/lmb-env.py sftp` | Genera `.vscode/sftp.json`: SSH primero, FTP si no hay SSH |
| `python3 scripts/lmb-env.py run -- kilo` | Arranca un programa (Kilo, o un comando suelto) con los datos cargados |

Vuelve a ejecutar `claude`, `codex` o `sftp` cada vez que cambies `.env.local`.

---

## Formato de `.env.local`

- Un dato por línea: `CLAVE=valor`.
- Si el valor lleva espacios, puedes ponerlo entre comillas: `LMB_WP_APP_PASSWORD="abcd EFGH 1234"`.
- Los comentarios van en su propia línea, empezando por `#`. No pongas comentarios al final de una línea con valor: el `#` se tomaría como parte del valor.

---

## WordPress: usuario + application password

Solo hacen falta dos datos: `LMB_WP_USUARIO` y `LMB_WP_APP_PASSWORD` (la contraseña de aplicación **en bruto**, tal como la da WordPress). El script calcula él mismo la cabecera `Basic` que usan los MCP de WordPress, JetEngine y Novamira. No hay que codificar nada.

Si un MCP de WordPress da `401`, ejecuta primero `check-wp`. Así se sabe en segundos si el fallo está en los datos o en otra cosa (por ejemplo, un plugin de seguridad).

---

## Cómo se generan los MCP

- Salen de `.mcp.example.json`.
- **Solo se incluyen los que tienen todos sus datos** en `.env.local`. Al ejecutar el comando, te dice cuáles se han quedado fuera y qué les falta.
- Los MCP que añadas a mano en `.mcp.json` (que no estén en la plantilla) se conservan. Codex los recibe también.
- `.mcp.json` y `.codex/config.toml` llevan las credenciales reales: nunca se versionan.

**Todo MCP que deba quedarse va en `.mcp.json`.** Uno añadido solo en una sesión (`claude mcp add`) desaparece al cerrar.

### Por qué se generan con los datos ya puestos

Claude Code no sustituye de forma fiable `${LMB_...}` en la `url` y las `headers` de los MCP `http` cuando los valores están en `settings.local.json`: en la extensión de VS Code se ha visto llegar `https://${LMB_DOMINIO}` literal. Por eso el script escribe `.mcp.json` ya resuelto, igual que hace para Codex.

### MCP concretos

- **WooCommerce:** antes de usarlo, comprueba que la web expone `/wp-json/woocommerce/mcp`; no todas lo hacen. Si usas Novamira, ya cubre WooCommerce (con variaciones), JetEngine y Elementor.
- **Modular DS:** no necesita datos (usa OAuth). Si lo usas, añádelo a mano en `.mcp.json`: `"modulards": { "type": "http", "url": "https://mcp.modulards.com/mcp" }`.

---

## Kilo

Kilo lee sus MCP de `kilo.local.jsonc` (desde `kilo.example.jsonc`), con los datos escritos como `{env:LMB_...}`. Arráncalo con `python3 scripts/lmb-env.py run -- kilo` para que los reciba.
