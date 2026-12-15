#!/usr/bin/env python3
"""Carga los datos reales de .env.local para Claude, Codex y Kilo.

Uso (desde la raíz del proyecto):
  python3 scripts/lmb-env.py check          # qué datos están rellenos (sin mostrar valores)
  python3 scripts/lmb-env.py check-wp       # prueba de verdad el acceso a WordPress (200 / 401)
  python3 scripts/lmb-env.py claude         # genera .mcp.json con los datos ya puestos
  python3 scripts/lmb-env.py codex          # genera los MCP, con los datos, en .codex/config.toml
  python3 scripts/lmb-env.py sftp           # escribe la conexión SSH o FTP en .vscode/sftp.json
  python3 scripts/lmb-env.py run -- codex   # arranca un programa con los datos cargados

Los MCP salen de .mcp.example.json: solo se incluyen los que tienen todos sus datos en .env.local.
"""
import base64
import json
import os
import re
import subprocess
import sys
import urllib.error
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENV_FILE = os.path.join(ROOT, ".env.local")
CLAUDE_FILE = os.path.join(ROOT, ".claude", "settings.local.json")
MCP_FILE = os.path.join(ROOT, ".mcp.json")
MCP_TEMPLATE = os.path.join(ROOT, ".mcp.example.json")
VAR = re.compile(r"\$\{([A-Za-z_][A-Za-z0-9_]*)\}")
SFTP_FILE = os.path.join(ROOT, ".vscode", "sftp.json")
CODEX_FILE = os.path.join(ROOT, ".codex", "config.toml")
PREFIX = "LMB_"
BEGIN = "# >>> LMB MCP (generado por scripts/lmb-env.py codex; no editar a mano) >>>"
END = "# <<< LMB MCP <<<"


def read_env():
    """Lee .env.local: líneas CLAVE=valor; ignora vacías y comentarios de línea completa."""
    if not os.path.isfile(ENV_FILE):
        sys.exit("No existe .env.local. Cópialo desde .env.example y rellénalo.")
    data = {}
    with open(ENV_FILE, encoding="utf-8") as fh:
        for n, line in enumerate(fh, 1):
            line = line.strip()
            if not line or line.startswith("#"):
                continue
            if "=" not in line:
                sys.exit(".env.local, línea %d: falta '='." % n)
            key, value = line.split("=", 1)
            key, value = key.strip(), value.strip()
            if len(value) >= 2 and value[0] == value[-1] and value[0] in "'\"":
                value = value[1:-1]
            if value:
                data[key] = value
    # Dato calculado: la cabecera Basic de WordPress sale de usuario + application password.
    data.pop("LMB_WP_BASIC_AUTH", None)
    if data.get("LMB_WP_USUARIO") and data.get("LMB_WP_APP_PASSWORD"):
        raw = "%s:%s" % (data["LMB_WP_USUARIO"], data["LMB_WP_APP_PASSWORD"])
        data["LMB_WP_BASIC_AUTH"] = base64.b64encode(raw.encode("utf-8")).decode("ascii")
    return data


def resolve(value, data):
    return VAR.sub(lambda m: data.get(m.group(1), ""), value)


def needed_vars(cfg):
    return set(VAR.findall(json.dumps(cfg)))


def build_servers(data):
    """MCP de la plantilla con los datos puestos (solo los completos) + los propios del proyecto."""
    with open(MCP_TEMPLATE, encoding="utf-8") as fh:
        template = json.load(fh).get("mcpServers", {})
    servers, skipped = {}, {}
    for name, cfg in template.items():
        missing = sorted(needed_vars(cfg) - set(data))
        if missing:
            skipped[name] = missing
        else:
            servers[name] = json.loads(resolve(json.dumps(cfg), data))
    # Los MCP que el proyecto añadió a mano en .mcp.json (no están en la plantilla) se conservan.
    if os.path.isfile(MCP_FILE):
        with open(MCP_FILE, encoding="utf-8") as fh:
            current = json.load(fh).get("mcpServers", {})
        for name, cfg in current.items():
            if name not in template:
                servers[name] = cfg
    return servers, skipped


def print_skipped(skipped):
    for name, missing in skipped.items():
        print("  sin datos, no se incluye: %s (falta %s)" % (name, ", ".join(missing)))


def cmd_check():
    data = read_env()
    with open(os.path.join(ROOT, ".env.example"), encoding="utf-8") as fh:
        keys = [l.split("=", 1)[0].strip() for l in fh if "=" in l and not l.lstrip().startswith("#")]
    for key in keys:
        print(("  [ok]    " if key in data else "  [vacío] ") + key)
    extra = sorted(set(data) - set(keys) - {"LMB_WP_BASIC_AUTH"})  # el Basic es calculado
    for key in extra:
        print("  [extra] " + key)


def cmd_check_wp():
    data = read_env()
    if not data.get("LMB_DOMINIO") or not data.get("LMB_WP_BASIC_AUTH"):
        sys.exit("Faltan en .env.local: LMB_DOMINIO, LMB_WP_USUARIO y LMB_WP_APP_PASSWORD.")
    url = "https://%s/wp-json/wp/v2/users/me" % data["LMB_DOMINIO"]
    req = urllib.request.Request(url, headers={"Authorization": "Basic " + data["LMB_WP_BASIC_AUTH"],
                                               "User-Agent": "lmb-env/1"})
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            user = json.loads(resp.read().decode("utf-8"))
            print("200 OK: WordPress acepta el acceso como '%s'." % user.get("name", "?"))
    except urllib.error.HTTPError as e:
        print("%d: WordPress rechaza el acceso." % e.code)
        if e.code == 401:
            print("Revisa LMB_WP_USUARIO y LMB_WP_APP_PASSWORD. Si son correctos, mira si un plugin de"
                  " seguridad (Wordfence...) bloquea las application passwords.")
        sys.exit(1)
    except urllib.error.URLError as e:
        sys.exit("No se puede conectar con %s: %s" % (url, e.reason))


def cmd_claude():
    data_all = read_env()
    servers, skipped = build_servers(data_all)
    with open(MCP_FILE, "w", encoding="utf-8") as fh:
        json.dump({"mcpServers": servers}, fh, indent=2, ensure_ascii=False)
        fh.write("\n")
    os.chmod(MCP_FILE, 0o600)
    print("Escritos %d MCP en .mcp.json, con los datos ya puestos." % len(servers))
    print_skipped(skipped)

    # Los datos también quedan disponibles como variables en las sesiones de Claude.
    data = {k: v for k, v in data_all.items() if k.startswith(PREFIX)}
    settings = {}
    if os.path.isfile(CLAUDE_FILE):
        with open(CLAUDE_FILE, encoding="utf-8") as fh:
            settings = json.load(fh)
    env = {k: v for k, v in settings.get("env", {}).items() if not k.startswith(PREFIX)}
    env.update(data)
    settings["env"] = env
    with open(CLAUDE_FILE, "w", encoding="utf-8") as fh:
        json.dump(settings, fh, indent=2, ensure_ascii=False)
        fh.write("\n")
    os.chmod(CLAUDE_FILE, 0o600)
    print("Copiados %d datos a .claude/settings.local.json. Reinicia Claude Code para que los use." % len(data))


def toml_str(value):
    return json.dumps(value, ensure_ascii=False)  # cadena básica TOML válida


def toml_table(items):
    return "{ " + ", ".join("%s = %s" % (toml_str(k), toml_str(v)) for k, v in items.items()) + " }"


def cmd_codex():
    servers, skipped = build_servers(read_env())

    def fill(value):
        return value  # build_servers ya ha puesto los datos

    lines = [BEGIN]
    for name, cfg in servers.items():
        if not re.match(r"^[A-Za-z0-9_-]+$", name):
            sys.exit("Nombre de MCP no válido para Codex: %s" % name)
        lines.append("")
        lines.append("[mcp_servers.%s]" % name)
        if cfg.get("url"):
            lines.append("url = %s" % toml_str(fill(cfg["url"])))
            if cfg.get("headers"):
                lines.append("http_headers = %s" % toml_table({k: fill(v) for k, v in cfg["headers"].items()}))
        else:
            lines.append("command = %s" % toml_str(fill(cfg.get("command", ""))))
            if cfg.get("args"):
                lines.append("args = [%s]" % ", ".join(toml_str(fill(a)) for a in cfg["args"]))
            if cfg.get("env"):
                lines.append("env = %s" % toml_table({k: fill(v) for k, v in cfg["env"].items()}))
    lines.append(END)
    block = "\n".join(lines) + "\n"

    current = ""
    if os.path.isfile(CODEX_FILE):
        with open(CODEX_FILE, encoding="utf-8") as fh:
            current = fh.read()
    pattern = re.compile(re.escape(BEGIN) + r".*?" + re.escape(END) + r"\n?", re.S)
    if pattern.search(current):
        content = pattern.sub(lambda m: block, current)
    else:
        content = (current.rstrip() + "\n\n" if current.strip() else "") + block
    os.makedirs(os.path.dirname(CODEX_FILE), exist_ok=True)
    with open(CODEX_FILE, "w", encoding="utf-8") as fh:
        fh.write(content)
    os.chmod(CODEX_FILE, 0o600)

    print("Escritos %d MCP en .codex/config.toml. Reinicia Codex para que los use." % len(servers))
    print_skipped(skipped)


def cmd_sftp():
    """Conexión para la extensión SFTP de VS Code. SSH primero; FTP solo si no hay SSH."""
    data = read_env()
    conf = {}
    base = SFTP_FILE if os.path.isfile(SFTP_FILE) else SFTP_FILE.replace("sftp.json", "sftp.example.json")
    if os.path.isfile(base):
        with open(base, encoding="utf-8") as fh:
            current = json.load(fh)
        if isinstance(current, dict):
            conf = current
    if conf.get("name") == "[proyecto]":
        conf.pop("name")
    for key in ("host", "protocol", "port", "username", "password", "privateKeyPath", "secure", "remotePath"):
        conf.pop(key, None)

    if data.get("LMB_SSH_HOST"):
        conf.update({"host": data["LMB_SSH_HOST"], "protocol": "sftp"})
        if data.get("LMB_SSH_PUERTO"):
            conf["port"] = int(data["LMB_SSH_PUERTO"])
        if data.get("LMB_SSH_USUARIO"):
            conf["username"] = data["LMB_SSH_USUARIO"]
        if data.get("LMB_SSH_CLAVE"):
            conf["privateKeyPath"] = os.path.expanduser(data["LMB_SSH_CLAVE"])
        remote, canal = data.get("LMB_SSH_RUTA_REMOTA"), "SSH"
    elif data.get("LMB_FTP_HOST"):
        proto = data.get("LMB_FTP_PROTOCOLO", "ftp")
        conf.update({"host": data["LMB_FTP_HOST"], "protocol": "sftp" if proto == "sftp" else "ftp"})
        if proto == "ftps":
            conf["secure"] = True
        if data.get("LMB_FTP_PUERTO"):
            conf["port"] = int(data["LMB_FTP_PUERTO"])
        for env_key, key in (("LMB_FTP_USUARIO", "username"), ("LMB_FTP_PASSWORD", "password")):
            if data.get(env_key):
                conf[key] = data[env_key]
        remote, canal = data.get("LMB_FTP_RUTA_REMOTA"), proto.upper()
    else:
        sys.exit("Falta LMB_SSH_HOST (o LMB_FTP_HOST) en .env.local.")

    conf["remotePath"] = remote or "/"
    conf.setdefault("name", data.get("LMB_DOMINIO") or os.path.basename(ROOT))
    conf["context"] = "web"          # solo se puede subir lo que está dentro de web/
    conf["uploadOnSave"] = False     # nada se sube sin validar el deploy

    os.makedirs(os.path.dirname(SFTP_FILE), exist_ok=True)
    with open(SFTP_FILE, "w", encoding="utf-8") as fh:
        json.dump(conf, fh, indent=2, ensure_ascii=False)
        fh.write("\n")
    os.chmod(SFTP_FILE, 0o600)
    print("Escrita la conexión %s en .vscode/sftp.json (subir al guardar: desactivado)." % canal)
    if not remote:
        print("Aviso: falta la ruta remota en .env.local; se ha puesto '/'.")


def cmd_run(args):
    if args and args[0] == "--":
        args = args[1:]
    if not args:
        sys.exit("Indica el programa. Ejemplo: python3 scripts/lmb-env.py run -- codex")
    env = dict(os.environ)
    env.update(read_env())
    sys.exit(subprocess.call(args, env=env, cwd=ROOT))


def main():
    if len(sys.argv) < 2 or sys.argv[1] not in ("check", "check-wp", "claude", "codex", "sftp", "run"):
        sys.exit(__doc__)
    {"check": lambda: cmd_check(), "check-wp": lambda: cmd_check_wp(),
     "claude": lambda: cmd_claude(), "codex": lambda: cmd_codex(),
     "sftp": lambda: cmd_sftp(),
     "run": lambda: cmd_run(sys.argv[2:])}[sys.argv[1]]()


if __name__ == "__main__":
    main()
