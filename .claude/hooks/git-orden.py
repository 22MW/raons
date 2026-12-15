#!/usr/bin/env python3
"""Hook PreToolUse sobre Bash: git commit y git push solo con orden del usuario.

Si la orden lleva `git commit` o `git push` (también con opciones antes, como
`git -C ruta commit`), pide confirmación al usuario (regla 16 de 22mw/REGLAS.md).
Ante cualquier error de lectura, deja pasar sin bloquear.

No pregunta si el permiso `git` vale: modo sin parar (temp/sin-parar.json con "git": true)
o permiso que dura (temp/permisos.json). La lectura está en sin_parar.py; ante cualquier
error, pregunta.
"""
import json
import os
import re
import sys

# git, opciones globales (con o sin argumento) y después commit o push.
GIT = re.compile(
    r"(?<![\w./-])git"
    r"(?:\s+(?:-C|-c|--git-dir|--work-tree|--namespace)\s+\S+|\s+-\S+)*"
    r"\s+(commit|push)\b"
)
MOTIVO = "LMB: commit y push solo con orden del usuario (regla 16)."


def permiso(clave):
    """¿Vale `clave` por el modo sin parar o por temp/permisos.json? Ante cualquier error, no."""
    try:
        sys.dont_write_bytecode = True
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import sin_parar
        return sin_parar.permiso(clave) is True
    except Exception:
        return False


def main():
    try:
        evento = json.load(sys.stdin)
        orden = (evento.get("tool_input") or {}).get("command") or ""
        if not GIT.search(orden):
            return 0
    except Exception:
        return 0
    if permiso("git"):
        return 0
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "PreToolUse",
                                             "permissionDecision": "ask",
                                             "permissionDecisionReason": MOTIVO}},
                     ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
