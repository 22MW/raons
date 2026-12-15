#!/usr/bin/env python3
"""Hook PostToolUse: avisa al Jefe en cada punto de control (regla 10 de 22mw/REGLAS.md).

Puntos de control: vuelve el arquitecto o el desarrollador; un git commit, push o init;
una subida al servidor (rsync, scp, sftp, lftp, ftp, curl -T). No escribe nada: solo
le recuerda a Claude que actualice estado y pendientes antes de seguir.
"""
import json
import os
import re
import sys

ROLES = ("arquitecto", "desarrollador")
GIT = re.compile(r"(^|[;&|(]\s*)git\s+(-C\s+\S+\s+)?(commit|push|init)\b")
SUBIDA = re.compile(r"(^|[;&|(]\s*)(sudo\s+)?(rsync|scp|sftp|lftp|ncftpput|ftp)\s|(^|\s)curl\s.*(\s-T\s|--upload-file)")


def motivo(evento):
    nombre = evento.get("tool_name")
    entrada = evento.get("tool_input") or {}
    if nombre in ("Agent", "Task"):
        rol = entrada.get("subagent_type") or ""
        return f"ha vuelto el {rol}" if rol in ROLES else None
    if nombre == "Bash":
        orden = entrada.get("command") or ""
        m = GIT.search(orden)
        if m:
            return f"git {m.group(3)}"
        if SUBIDA.search(orden):
            return "subida al servidor"
    return None


def main():
    try:
        evento = json.load(sys.stdin)
    except ValueError:
        return 0
    raiz = os.environ.get("CLAUDE_PROJECT_DIR") or evento.get("cwd") or "."
    if not (os.path.isfile(os.path.join(raiz, "22mw", "REGLAS.md"))
            and os.path.isfile(os.path.join(raiz, "estado-proyecto.md"))):
        return 0
    que = motivo(evento)
    if not que:
        return 0
    texto = (f"LMB · punto de control ({que}). Antes de seguir o de lanzar otro subagente: "
             "pon al día estado-proyecto.md y la documentación que toque, apunta lo decidido en "
             "temp/decisiones-pendientes.md y dilo en una línea (regla 10). "
             "Lo nuevo que pida el usuario va a la tarea siguiente.")
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "PostToolUse",
                                             "additionalContext": texto}}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
