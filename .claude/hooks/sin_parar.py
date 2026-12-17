#!/usr/bin/env python3
"""Lectura común del «modo sin parar» y de los «permisos que duran» para los hooks de LMB.

El modo lo activa el Jefe, con el OK del usuario, creando temp/sin-parar.json en la
raíz del proyecto, por ejemplo:
    {"plan": "temp/sin-parar-2026-12-12.md", "hasta": "2026-12-13", "git": true, "wpcli": false}

Está activo solo si el archivo existe, es un objeto JSON válido y `hasta` es una fecha
real AAAA-MM-DD entre hoy y hoy + 7 días (tope). Una clave (`git`, `wpcli`...) solo
cuenta si vale exactamente true.

Permisos que duran (P16): temp/permisos.json, un permiso por clave con su `hasta` y,
opcional, `tarea` (ruta del plan), por ejemplo:
    {"git": {"hasta": "2026-12-12"}, "subagentes": {"hasta": "2026-12-14", "tarea": "temp/plan-x.md"}}
Cada permiso vale con las mismas reglas de fecha. Claves: git, wpcli y codigo (las
respetan los hooks), subagentes y staging (las respeta Claude, por el recordatorio).
Las claves desconocidas se ignoran.

Ante cualquier error o duda: no vale (todo como siempre, se pregunta).

Uso desde un hook de Python (ver git-orden.py): importar `permiso(clave)` o `modo()`.
Uso desde sh (22mw/hooks/recordatorio.sh): `python3 .claude/hooks/sin_parar.py recordatorio`
escribe una línea por cada cosa vigente (modo, permisos) y nada si no hay ninguna.
"""
import datetime
import json
import os
import re
import sys

ARCHIVO = os.path.join("temp", "sin-parar.json")
PERMISOS = os.path.join("temp", "permisos.json")
CLAVES = ("git", "wpcli", "codigo", "subagentes", "staging")  # en este orden en el recordatorio
TOPE_DIAS = 7
FECHA = re.compile(r"^\d{4}-\d{2}-\d{2}$")


def raiz_proyecto():
    """CLAUDE_PROJECT_DIR o, si falta, la carpeta que contiene .claude/hooks/."""
    raiz = os.environ.get("CLAUDE_PROJECT_DIR")
    if raiz:
        return raiz
    return os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def vigente(hasta):
    """¿`hasta` es una fecha real AAAA-MM-DD entre hoy y hoy + TOPE_DIAS?"""
    if not isinstance(hasta, str) or not FECHA.match(hasta):
        return False
    hoy = datetime.date.today()
    return hoy <= datetime.date.fromisoformat(hasta) <= hoy + datetime.timedelta(days=TOPE_DIAS)


def leer(raiz, archivo):
    """Objeto JSON del archivo, o None si no existe, está roto o no es un objeto."""
    with open(os.path.join(raiz or raiz_proyecto(), archivo), encoding="utf-8") as f:
        datos = json.load(f)
    return datos if isinstance(datos, dict) else None


def texto(valor):
    """Texto corto de una línea para el recordatorio."""
    return re.sub(r"\s+", " ", valor).strip()[:200] if isinstance(valor, str) else ""


def modo(raiz=None):
    """Devuelve el modo si está activo, o None.

    Activo: {"plan": str, "hasta": "AAAA-MM-DD", "git": bool, "wpcli": bool}.
    """
    try:
        datos = leer(raiz, ARCHIVO)
        if datos is None or not vigente(datos.get("hasta")):
            return None
        activo = {"plan": texto(datos.get("plan")), "hasta": datos["hasta"]}
        for clave in CLAVES:
            activo[clave] = datos.get(clave) is True
        return activo
    except Exception:
        return None


def permisos(raiz=None):
    """Permisos vigentes de temp/permisos.json: {clave: {"hasta": ..., "tarea": ...}}.

    Cada clave se valida por separado: una entrada mal escrita no anula las demás.
    """
    try:
        datos = leer(raiz, PERMISOS)
    except Exception:
        return {}
    vigentes = {}
    for clave in CLAVES:
        try:
            entrada = (datos or {}).get(clave)
            if isinstance(entrada, dict) and vigente(entrada.get("hasta")):
                vigentes[clave] = {"hasta": entrada["hasta"], "tarea": texto(entrada.get("tarea"))}
        except Exception:
            continue
    return vigentes


def permiso(clave, raiz=None):
    """¿Vale `clave`? Sí si el modo sin parar la da (true) o si está vigente en permisos.json."""
    try:
        activo = modo(raiz)
        if activo and activo.get(clave) is True:
            return True
        return clave in permisos(raiz)
    except Exception:
        return False


def recordatorio(raiz=None):
    """Líneas para el recordatorio de cada mensaje, o "" si no hay nada vigente."""
    lineas = []
    activo = modo(raiz)
    if activo:
        lineas.append(
            "LMB · MODO SIN PARAR activo hasta el %s · plan: %s · para las tareas de ese plan "
            "valen las normas de la Parte 2 de 22mw/comandos/22lmb-sesion-sin-parar/SKILL.md (reglas 1, 2, 4, "
            "9, 10 y 16 aflojadas como dice allí); fuera del plan y en el resto de reglas, todo igual."
            % (activo["hasta"], activo["plan"] or "sin plan indicado"))
    partes = []
    for clave, datos in permisos(raiz).items():
        parte = "%s hasta %s" % (clave, datos["hasta"])
        if datos["tarea"]:
            parte += " (tarea %s)" % datos["tarea"]
        partes.append(parte)
    if partes:
        lineas.append("LMB · Permisos vigentes: " + " · ".join(partes) + ".")
    return "\n".join(lineas)


if __name__ == "__main__":
    try:
        if len(sys.argv) > 1 and sys.argv[1] == "recordatorio":
            linea = recordatorio()
            if linea:
                print(linea)
    except Exception:
        pass
    sys.exit(0)
