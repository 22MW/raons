#!/usr/bin/env python3
"""Guardián LMB de deploy (versión ligera) para el hook PreToolUse de Claude Code.

Subidas (solo cuando la orden EJECUTA una transferencia, no cuando la menciona):
- Bloquea: origen en la raíz del proyecto, origen local fuera de web/, credenciales,
  repositorio y carpetas internas (.claude, .kilo, .vscode, node_modules).
- `_dev` (memoria de plugins): si la subida lo incluye, o sube una carpeta que lo
  contiene sin excluirlo, hace lo que diga el proyecto: preguntar (por defecto),
  bloquear o permitir. Git no se toca: `_dev` sigue en el repositorio.
WP-CLI que cambia WordPress (también por SSH): pide permiso con la ventana de Claude,
salvo que el proyecto lo apague.
Opciones del proyecto: 00-proyecto/guardian.json, por ejemplo
{"_dev": "preguntar", "wpcli": "preguntar", "web": "web"}  (_dev: preguntar|bloquear|permitir;
wpcli: preguntar|no; web: carpeta de la web, por ejemplo "app/public" en un sitio de Local). La validación del manifiesto es de validar-deploy.
Permiso `wpcli` (modo sin parar con "wpcli": true o temp/permisos.json, ver sin_parar.py):
el WP-CLI que cambia WordPress no pregunta. Las protecciones de subidas no cambian nunca.
"""
import json
import os
import re
import shlex
import sys

TRANSFER = {"rsync", "scp", "sftp", "lftp", "ncftpput", "ftp"}
SENSITIVE = re.compile(r"(^|/)(\.env[^/]*|[^/]+\.pem|[^/]+\.key|\.git(/|$)|settings\.local\.json|kilo\.local\.jsonc)")
INTERNAL = re.compile(r"(^|/)(\.claude|\.kilo|\.vscode|node_modules)(/|$)")
DEV = re.compile(r"(^|/)_dev(/|$)")
WP_INVOCATION = re.compile(r"(?:^|[;&|(]\s*|\s|[\"'])wp\s+([^;&|\"']*)")
WP_MUTATING = {
    "create", "delete", "update", "add", "remove", "set", "patch", "reset",
    "drop", "import", "clean", "query", "optimize", "repair", "install",
    "uninstall", "activate", "deactivate", "enable", "disable", "empty",
    "generate", "flush", "run", "schedule", "unschedule", "spam", "trash",
    "approve", "unapprove", "archive", "regenerate", "shuffle-salts",
    "update-db", "set-role", "add-role", "remove-role", "add-cap",
    "remove-cap", "reset-password", "replace", "move", "rename", "toggle",
    "auto-updates", "scaffold", "eval", "eval-file", "shell",
}


def permiso(clave):
    """¿Vale `clave` por el modo sin parar o por temp/permisos.json? Ante cualquier error, no."""
    try:
        sys.dont_write_bytecode = True
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import sin_parar
        return sin_parar.permiso(clave) is True
    except Exception:
        return False


def options(project):
    datos = {"_dev": "preguntar", "wpcli": "preguntar", "web": "web"}
    try:
        with open(os.path.join(project, "00-proyecto", "guardian.json"), encoding="utf-8") as f:
            datos.update(json.load(f))
    except (OSError, ValueError):
        pass
    return datos


def excludes(command, name):
    """¿La orden excluye la carpeta `name` (rsync --exclude, lftp -x / --exclude...)?"""
    return re.search(r"(--exclude(-glob)?[= ]\s*|(^|\s)-x\s+)['\"]?/?%s/?['\"]?(\s|$)" % re.escape(name), command) is not None


def command_from(payload):
    tool_input = payload.get("tool_input") or payload.get("input") or {}
    if isinstance(tool_input, dict):
        return tool_input.get("command") or tool_input.get("cmd") or ""
    return payload.get("command") or ""


def block(message):
    print("DEPLOY BLOQUEADO (Sistema LMB): " + message, file=sys.stderr)
    return 2


def segments(command):
    """Divide la orden en comandos simples (por ; && || | y saltos de línea)."""
    for part in re.split(r"\|\||&&|[;|\n]", command):
        try:
            words = shlex.split(part)
        except ValueError:
            words = part.split()
        while words and (words[0] in ("sudo", "env", "command", "nohup") or "=" in words[0]):
            words = words[1:]
        if words:
            yield words


# Opciones que llevan valor en el argumento siguiente (clave SSH, puerto, filtros...).
VALUE_OPTS = {
    "scp": {"-P", "-i", "-o", "-F", "-c", "-l", "-S", "-J", "-D"},
    "rsync": {"-e", "--rsh", "--exclude", "--include", "--exclude-from", "--include-from",
              "-f", "--filter", "--port", "--chmod", "--chown", "--files-from", "--password-file"},
}


def local_sources(tool, words):
    """Argumentos locales de rsync/scp: ni opciones, ni sus valores, ni destinos remotos."""
    args, skip = [], False
    for w in words[1:]:
        if skip:
            skip = False
        elif w in VALUE_OPTS[tool]:
            skip = True
        elif not w.startswith("-"):
            args.append(w)
    return [a for a in args[:-1] if ":" not in a]  # el último es el destino


def check(words, project, command, webdir="web"):
    """Devuelve (motivo, None) para bloquear, (None, "_dev") si incluye _dev, o (None, None)."""
    tool = os.path.basename(words[0])
    if tool not in TRANSFER and not (tool == "curl" and re.search(r"\s(-T|--upload-file)\s", " " + " ".join(words) + " ")):
        return None, None

    candidates = local_sources(tool, words) if tool in VALUE_OPTS else words[1:]
    # lftp -e "mirror -R origen destino": mirar también dentro del texto entre comillas
    tokens, skip = [], False
    for word in candidates:
        for t in (word.split() if " " in word else [word]):
            if skip:                      # valor de una exclusión: no se sube
                skip = False
            elif t in ("-x", "-X", "--exclude", "--exclude-glob"):
                skip = True
            elif not t.startswith("--exclude"):
                tokens.append(t)
    dev = False
    for word in tokens:
        if SENSITIVE.search(word):
            return "la orden incluye credenciales o el repositorio ('%s')." % word, None
        if INTERNAL.search(word):
            return "la orden incluye una carpeta interna ('%s'): .claude, .kilo, .vscode o node_modules no se publican." % word, None
        if DEV.search(word):
            dev = True
        path = os.path.normpath(os.path.join(project, word))
        if not word.startswith("-") and os.path.isdir(path):
            if os.path.isdir(os.path.join(path, ".git")) and not excludes(command, ".git"):
                return "la carpeta '%s' tiene .git y la orden no lo excluye (añade --exclude .git)." % word, None
            if os.path.isdir(os.path.join(path, "_dev")) and not excludes(command, "_dev"):
                dev = True

    if tool in VALUE_OPTS:
        for src in local_sources(tool, words):
            path = os.path.normpath(os.path.join(project, src))
            web = os.path.normpath(os.path.join(project, webdir))
            if path == project or src in ("*", "./*"):
                return "el origen es la raíz del proyecto. Usa una unidad dentro de %s/." % webdir, None
            if path.startswith(project) and not (path == web or path.startswith(web + os.sep)):
                return "el origen '%s' está fuera de %s/." % (src, webdir), None
    elif re.search(r"(^|\s)(\.|\./|\*)(\s|$)", " ".join(words[1:])):
        return "el origen parece ser la raíz del proyecto. Usa una unidad dentro de %s/." % webdir, None
    return None, ("_dev" if dev else None)


def check_wpcli(command):
    for match in WP_INVOCATION.finditer(command):
        tokens = [t for t in match.group(1).split() if not t.startswith("-")][:3]
        if not tokens:
            continue
        if tokens[0] == "search-replace":
            if "--dry-run" not in match.group(1):
                return "wp search-replace sin --dry-run"
            continue
        if any(t in WP_MUTATING for t in tokens):
            return "wp " + " ".join(tokens)
    return None


def ask(message):
    print(json.dumps({"hookSpecificOutput": {
        "hookEventName": "PreToolUse",
        "permissionDecision": "ask",
        "permissionDecisionReason": "Sistema LMB: " + message,
    }}, ensure_ascii=False))
    return 0


def main():
    try:
        payload = json.load(sys.stdin)
    except Exception:
        return 0
    command = command_from(payload)
    if not command:
        return 0
    project = os.path.realpath(payload.get("cwd") or os.getcwd())
    opts = options(os.environ.get("CLAUDE_PROJECT_DIR") or project)
    asks = []
    for words in segments(command):
        reason, aviso = check(words, project, command, str(opts.get("web") or "web").strip("/"))
        if reason:
            return block(reason)
        if aviso == "_dev" and opts.get("_dev") != "permitir":
            if opts.get("_dev") == "bloquear":
                return block("la subida incluye _dev (memoria del plugin) y este proyecto no la publica. "
                             "Exclúyela (--exclude _dev) o cambia 00-proyecto/guardian.json.")
            asks.append("la subida incluye _dev (memoria del plugin). ¿Publicarla en el servidor? "
                        "Para no preguntar más en este proyecto: 00-proyecto/guardian.json.")
    if opts.get("wpcli") != "no":
        wp = check_wpcli(command)
        if wp and not permiso("wpcli"):
            asks.append("'%s' cambia WordPress. ¿Ejecutarlo?" % wp)
    if asks:
        return ask(" · ".join(dict.fromkeys(asks)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
