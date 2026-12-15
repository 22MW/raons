#!/usr/bin/env python3
"""Hook PreToolUse sobre Agent: no deja lanzar arquitecto ni desarrollador sin `model`
ni sin skill LMB nombrada en el encargo (regla 22MW 15).

Lee los modelos por defecto de 22mw/modelos.json y, si existe, 00-proyecto/modelos.json
(solo lo que cambia en el proyecto).

Skill nombrada: una entrada de .claude/skills/ escrita entre comillas invertidas
(`crear-framework-ui`) o justo después de la palabra «skill»/«skills»
(«skill crear-framework-ui»). Suelta no cuenta: hay skills que son palabras corrientes
(desplegar, keywords, wireframes). También vale «sin skill: motivo».
Si no puede leer el evento o la carpeta de skills, no bloquea por skill.

Apunta cada lanzamiento en $TMPDIR/lmb-subagentes.log, con el modelo y las skills
encontradas (o `sin-skill`), para poder comprobar qué se usó.
"""
import datetime
import json
import os
import re
import sys
import tempfile

ROLES = ("arquitecto", "desarrollador")
ENTRE_COMILLAS = re.compile(r"`/?([A-Za-z0-9_.:-]+)`")
TRAS_SKILL = re.compile(r"\bskills?\s*:?\s*[`\"'«]?/?([A-Za-z0-9_.:-]+)", re.IGNORECASE)
SIN_SKILL = re.compile(r"\bsin\s+skill\s*:\s*\S", re.IGNORECASE)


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


def skills_validas(raiz):
    """Nombres de .claude/skills/; None si no se puede leer."""
    try:
        nombres = set(os.listdir(os.path.join(raiz, ".claude", "skills")))
    except OSError:
        return None
    return nombres or None


def skills_nombradas(texto, validas):
    encontradas = []
    for patron in (ENTRE_COMILLAS, TRAS_SKILL):
        for nombre in patron.findall(texto):
            nombre = nombre.lower().rstrip(".:")
            if nombre in validas and nombre not in encontradas:
                encontradas.append(nombre)
    return encontradas


def main():
    try:
        evento = json.load(sys.stdin)
    except ValueError:
        return 0
    if not isinstance(evento, dict) or evento.get("tool_name") not in ("Agent", "Task"):
        return 0
    entrada = evento.get("tool_input") or {}
    if not isinstance(entrada, dict):
        return 0
    rol = entrada.get("subagent_type") or "-"
    modelo = entrada.get("model") or ""
    encargo = entrada.get("prompt") if isinstance(entrada.get("prompt"), str) else ""
    raiz = os.environ.get("CLAUDE_PROJECT_DIR") or evento.get("cwd") or "."

    validas = skills_validas(raiz)
    nombradas = skills_nombradas(encargo, validas) if validas else []
    sin_skill = bool(SIN_SKILL.search(encargo))
    if validas is None:
        registro = "?"
    else:
        registro = ",".join(nombradas) or "sin-skill"

    try:
        with open(os.path.join(tempfile.gettempdir(), "lmb-subagentes.log"), "a", encoding="utf-8") as f:
            f.write(f"{datetime.datetime.now():%Y-%m-%d %H:%M:%S}\t{os.path.basename(raiz)}\t{rol}\t"
                    f"model={modelo or '-'}\teffort={entrada.get('effort') or '-'}\tskills={registro}\n")
    except OSError:
        pass

    if rol not in ROLES:
        return 0

    avisos = []
    if not modelo:
        cfg = config(raiz)
        def linea(nombre):
            r = cfg["roles"].get(nombre, {})
            return f"{r.get('model', '?')} · esfuerzo {r.get('effort', '?')}"
        extra = f"; si el cambio es delicado: {linea('desarrollador-delicado')}" if rol == "desarrollador" else ""
        modo = ("propón al usuario el modelo en una línea con el motivo y espera su OK"
                if cfg["preguntar"] else "modo sin preguntar: usa el de por defecto")
        avisos.append(f"LMB: falta `model` al lanzar {rol}. Por defecto: {linea(rol)}{extra}. "
                      f"Antes de lanzar, {modo}; después vuelve a lanzarlo con `model`.")
    if validas and not nombradas and not sin_skill:
        avisos.append(f"LMB: el encargo a {rol} no nombra ninguna skill LMB (regla 15). "
                      "Nombra entre comillas invertidas la que cubre el trabajo, o escribe "
                      "\"sin skill: motivo\". Pide también que devuelva qué skills cargó y "
                      "qué paso o salida no hizo.")
    if avisos:
        print("\n".join(avisos), file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception:  # un fallo del hook no debe parar el trabajo
        sys.exit(0)
