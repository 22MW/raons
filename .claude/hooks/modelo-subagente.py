#!/usr/bin/env python3
"""Hook PreToolUse sobre Agent: no deja lanzar arquitecto ni desarrollador sin `model`.

Lee los modelos por defecto de 22mw/modelos.json y, si existe, 00-proyecto/modelos.json
(solo lo que cambia en el proyecto). Apunta cada lanzamiento en
$TMPDIR/lmb-subagentes.log para poder comprobar qué modelo se usó.
"""
import datetime
import json
import os
import sys
import tempfile

ROLES = ("arquitecto", "desarrollador")


def config(raiz):
    datos = {"preguntar": True, "roles": {}}
    for ruta in ("22mw/modelos.json", "00-proyecto/modelos.json"):
        try:
            with open(os.path.join(raiz, ruta), encoding="utf-8") as f:
                extra = json.load(f)
        except (OSError, ValueError):
            continue
        datos["roles"].update(extra.get("roles", {}))
        if "preguntar" in extra:
            datos["preguntar"] = extra["preguntar"]
    return datos


def main():
    try:
        evento = json.load(sys.stdin)
    except ValueError:
        return 0
    if evento.get("tool_name") not in ("Agent", "Task"):
        return 0
    entrada = evento.get("tool_input") or {}
    rol = entrada.get("subagent_type") or "-"
    modelo = entrada.get("model") or ""
    raiz = os.environ.get("CLAUDE_PROJECT_DIR") or evento.get("cwd") or "."

    try:
        with open(os.path.join(tempfile.gettempdir(), "lmb-subagentes.log"), "a", encoding="utf-8") as f:
            f.write(f"{datetime.datetime.now():%Y-%m-%d %H:%M:%S}\t{os.path.basename(raiz)}\t{rol}\t"
                    f"model={modelo or '-'}\teffort={entrada.get('effort') or '-'}\n")
    except OSError:
        pass

    if rol in ROLES and not modelo:
        cfg = config(raiz)
        def linea(nombre):
            r = cfg["roles"].get(nombre, {})
            return f"{r.get('model', '?')} · esfuerzo {r.get('effort', '?')}"
        extra = f"; si el cambio es delicado: {linea('desarrollador-delicado')}" if rol == "desarrollador" else ""
        modo = ("propón al usuario el modelo en una línea con el motivo y espera su OK"
                if cfg["preguntar"] else "modo sin preguntar: usa el de por defecto")
        print(f"LMB: falta `model` al lanzar {rol}. Por defecto: {linea(rol)}{extra}. "
              f"Antes de lanzar, {modo}; después vuelve a lanzarlo con `model`.", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
