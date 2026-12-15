#!/usr/bin/env python3
"""Hook SubagentStart: da al arquitecto y al desarrollador su rol LMB al arrancar.

Lee .kilo/agents/<rol>.md, le quita el frontmatter (los permisos de Kilo no valen en
Claude Code) y lo inyecta como contexto inicial del subagente. Para otros tipos de
subagente, o si falta el archivo, no hace nada.
"""
import json
import os
import sys

ROLES = ("arquitecto", "desarrollador")


def sin_frontmatter(texto):
    """Quita el bloque --- ... --- del principio, si lo hay."""
    lineas = texto.splitlines(keepends=True)
    if not lineas or lineas[0].strip() != "---":
        return texto
    for i in range(1, len(lineas)):
        if lineas[i].strip() == "---":
            return "".join(lineas[i + 1:]).lstrip("\n")
    return texto


def main():
    try:
        evento = json.load(sys.stdin)
        rol = evento.get("agent_type") or ""
        if rol not in ROLES:
            return 0
        raiz = os.environ.get("CLAUDE_PROJECT_DIR") or evento.get("cwd") or "."
        with open(os.path.join(raiz, ".kilo", "agents", f"{rol}.md"), encoding="utf-8") as f:
            cuerpo = sin_frontmatter(f.read())
    except Exception:
        return 0
    texto = "Tu rol LMB (ignora permisos de Kilo):\n" + cuerpo
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "SubagentStart",
                                             "additionalContext": texto}},
                     ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
