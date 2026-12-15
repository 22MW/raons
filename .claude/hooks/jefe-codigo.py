#!/usr/bin/env python3
"""Hook PreToolUse sobre Edit, Write, MultiEdit y NotebookEdit: el Jefe no escribe código.

Solo actúa en la sesión principal (el Jefe de Proyecto). Si la llamada viene de un
subagente (la entrada trae `agent_id` o `agent_type`), no hace nada. Si el archivo es
de código y no está en temp/ del proyecto, pide confirmación al usuario: el código y
la maquetación los hace el desarrollador; el Jefe solo hace cambios literales.

Cambio literal (pasa sin pedir nada): en Edit, y en cada edición de MultiEdit, se quita
el prefijo y el sufijo comunes de old_string y new_string; lo que cambia en cada lado no
tiene salto de línea, mide 120 caracteres o menos y no lleva ninguno de `< > { } ;`.
Write de un archivo de código por el Jefe pide siempre.
No pide nada si el permiso `codigo` vale: modo sin parar (temp/sin-parar.json con
"codigo": true) o permiso que dura (temp/permisos.json); la lectura está en sin_parar.py.
Ante cualquier error de lectura, deja pasar sin bloquear.
"""
import json
import os
import sys

EXTENSIONES = {
    ".php", ".js", ".mjs", ".ts", ".css", ".scss", ".html", ".htm", ".py", ".sh",
    ".twig", ".vue", ".jsx", ".tsx",
}
MAX_LITERAL = 120
PROHIBIDOS = set("<>{};")
MOTIVO = ("LMB: el código y la maquetación los hace el desarrollador. El Jefe solo hace "
          "cambios literales (un texto, un enlace, un valor). Si es eso, el usuario lo "
          "aprueba; si no, delega en el desarrollador.")


def permiso(clave):
    """¿Vale `clave` por el modo sin parar o por temp/permisos.json? Ante cualquier error, no."""
    try:
        sys.dont_write_bytecode = True
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import sin_parar
        return sin_parar.permiso(clave) is True
    except Exception:
        return False


def en_temp(ruta, raiz):
    """True si la ruta está dentro de temp/ de la raíz del proyecto."""
    temp = os.path.realpath(os.path.join(raiz, "temp"))
    real = os.path.realpath(ruta)
    return real == temp or real.startswith(temp + os.sep)


def cambia(antes, despues):
    """Devuelve lo que cambia en cada lado, sin el prefijo ni el sufijo comunes."""
    i = 0
    tope = min(len(antes), len(despues))
    while i < tope and antes[i] == despues[i]:
        i += 1
    antes, despues = antes[i:], despues[i:]
    j = 0
    tope = min(len(antes), len(despues))
    while j < tope and antes[-1 - j] == despues[-1 - j]:
        j += 1
    if j:
        antes, despues = antes[:-j], despues[:-j]
    return antes, despues


def es_literal(antes, despues):
    """True si el cambio es un texto, un enlace o un valor: una línea corta y sin marcado."""
    if not isinstance(antes, str) or not isinstance(despues, str):
        return False
    for lado in cambia(antes, despues):
        if "\n" in lado or len(lado) > MAX_LITERAL or PROHIBIDOS & set(lado):
            return False
    return True


def todo_literal(herramienta, entrada):
    """Edit y MultiEdit: True si todas las ediciones son literales. Write nunca lo es."""
    if herramienta == "Edit":
        return es_literal(entrada.get("old_string"), entrada.get("new_string"))
    if herramienta == "MultiEdit":
        ediciones = entrada.get("edits") or []
        return bool(ediciones) and all(
            es_literal(e.get("old_string"), e.get("new_string")) for e in ediciones)
    return False


def main():
    try:
        evento = json.load(sys.stdin)
        if evento.get("agent_id") or evento.get("agent_type"):
            return 0
        entrada = evento.get("tool_input") or {}
        ruta = entrada.get("file_path") or entrada.get("notebook_path") or ""
        if not ruta:
            return 0
        if os.path.splitext(ruta)[1].lower() not in EXTENSIONES:
            return 0
        raiz = os.environ.get("CLAUDE_PROJECT_DIR") or evento.get("cwd") or "."
        base = evento.get("cwd") or raiz
        if not os.path.isabs(ruta):
            ruta = os.path.join(base, ruta)
        if en_temp(ruta, raiz):
            return 0
        if todo_literal(evento.get("tool_name"), entrada):
            return 0
    except Exception:
        return 0
    if permiso("codigo"):
        return 0
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "PreToolUse",
                                             "permissionDecision": "ask",
                                             "permissionDecisionReason": MOTIVO}},
                     ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
