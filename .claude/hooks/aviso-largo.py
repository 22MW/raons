#!/usr/bin/env python3
"""Hook UserPromptSubmit: avisa cuando la conversación se hace muy larga.

Lee el transcript de la sesión, toma el uso de la última respuesta del asistente
(input_tokens + cache_creation_input_tokens + cache_read_input_tokens) como tamaño de
la conversación y, si pasa un umbral, añade un contexto para que Claude pregunte al
usuario si recarga las normas (/22lmb-sesion-recargar) o cierra y abre otra (/22lmb-sesion-cerrar).

Umbrales: `aviso_conversacion` de 22mw/modelos.json (lo que cambie el proyecto, en
00-proyecto/modelos.json). Por defecto, primero a 150000 y luego cada 100000 más.
Cada umbral avisa una sola vez por sesión: el estado se guarda en $TMPDIR.
Ante cualquier error, sale sin avisar y sin bloquear.

Modo sin parar (/22lmb-sesion-sin-parar): si temp/sin-parar.json está activo, en lugar de
preguntar dice a Claude que recargue él mismo las normas y siga con el plan.
"""
import json
import os
import re
import sys
import tempfile

PRIMERO = 150000
CADA = 100000
COLA = 2 * 1024 * 1024  # bytes del final del transcript que se miran


def umbrales(raiz):
    """Lee primero y cada de modelos.json; el del proyecto manda sobre el del sistema."""
    primero, cada = PRIMERO, CADA
    for ruta in (os.path.join(raiz, "22mw", "modelos.json"),
                 os.path.join(raiz, "00-proyecto", "modelos.json")):
        try:
            with open(ruta, encoding="utf-8") as f:
                datos = (json.load(f).get("aviso_conversacion") or {})
            primero = int(datos.get("primero", primero))
            cada = int(datos.get("cada", cada))
        except Exception:
            continue
    return (primero if primero > 0 else PRIMERO), (cada if cada > 0 else CADA)


def modo_sin_parar(raiz):
    """Modo sin parar activo (dict) o None. Ante cualquier error, None."""
    try:
        sys.dont_write_bytecode = True
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import sin_parar
        return sin_parar.modo(raiz)
    except Exception:
        return None


def tamano(transcript):
    """Tokens de la última respuesta del asistente con uso, o None si no hay."""
    with open(transcript, "rb") as f:
        f.seek(0, os.SEEK_END)
        fin = f.tell()
        f.seek(max(0, fin - COLA))
        lineas = f.read().decode("utf-8", errors="ignore").splitlines()
    for linea in reversed(lineas):
        try:
            reg = json.loads(linea)
        except ValueError:
            continue
        if not isinstance(reg, dict) or reg.get("isSidechain"):
            continue
        msg = reg.get("message")
        uso = msg.get("usage") if isinstance(msg, dict) else None
        if reg.get("type") != "assistant" or not isinstance(uso, dict):
            continue
        return sum(int(uso.get(k) or 0) for k in
                   ("input_tokens", "cache_creation_input_tokens", "cache_read_input_tokens"))
    return None


def main():
    try:
        evento = json.load(sys.stdin)
        transcript = evento.get("transcript_path") or ""
        sesion = re.sub(r"[^\w.-]", "_", str(evento.get("session_id") or ""))
        if not transcript or not sesion:
            return 0
        raiz = os.environ.get("CLAUDE_PROJECT_DIR") or evento.get("cwd") or "."
        primero, cada = umbrales(raiz)
        tokens = tamano(transcript)
        if tokens is None or tokens < primero:
            return 0
        umbral = primero + ((tokens - primero) // cada) * cada  # el más alto superado
        estado = os.path.join(tempfile.gettempdir(), f"lmb-aviso-largo-{sesion}.json")
        try:
            with open(estado, encoding="utf-8") as f:
                avisado = int(json.load(f).get("umbral", 0))
        except Exception:
            avisado = 0
        if umbral <= avisado:
            return 0
        with open(estado, "w", encoding="utf-8") as f:
            json.dump({"umbral": umbral}, f)
    except Exception:
        return 0
    if modo_sin_parar(raiz):
        texto = (f"LMB · la conversación ocupa unos {tokens} tokens y estás en modo sin parar. "
                 "No preguntes al usuario: recarga tú las normas releyendo "
                 ".kilo/agents/jefe-proyecto.md, 22mw/REGLAS.md, AGENTS.md y "
                 "22mw/comandos/22lmb-sesion-sin-parar/SKILL.md, y sigue con el plan.")
    else:
        texto = (f"LMB · la conversación ocupa unos {tokens} tokens. Antes de seguir con lo "
                 "pedido, pregunta al usuario en una línea si quiere /22lmb-sesion-recargar (vuelve a "
                 "poner delante las normas) o cerrar con /22lmb-sesion-cerrar y abrir otra.")
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "UserPromptSubmit",
                                             "additionalContext": texto}},
                     ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
