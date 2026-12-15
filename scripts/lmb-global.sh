#!/bin/bash
# Instalación global del ordenador: un «origen» LMB y la lista de sus proyectos.
#
# Uso:
#   scripts/lmb-global.sh estado                 origen marcado y proyectos (y cuáles ya no existen)
#   scripts/lmb-global.sh marcar-origen [RUTA]   marca el origen (por defecto, la carpeta lmb de este script)
#   scripts/lmb-global.sh buscar CARPETA...      busca proyectos LMB (2-3 niveles) y enseña versiones; solo mira
#   scripts/lmb-global.sh anadir RUTA...         añade proyectos a la lista
#   scripts/lmb-global.sh quitar RUTA...         quita proyectos de la lista
#   scripts/lmb-global.sh lista                  una ruta por línea
#
# Archivo: ~/.lmb/config.json (otra ruta con la variable LMB_CONFIG).
# Interno: es-origen (código 0 si el origen marcado es este lmb), es-base RUTA (código 0 y el motivo
# si la carpeta es una base LMB y no un proyecto) y registrar RUTA (añade el proyecto solo si el
# origen marcado es este lmb y la carpeta no es una base; lo usa actualizar-lmb.sh).
set -euo pipefail

LMB="$(cd "$(dirname "$0")/.." && pwd)"
CONFIG="${LMB_CONFIG:-$HOME/.lmb/config.json}"
command -v python3 >/dev/null 2>&1 || { echo "ERROR: hace falta python3." >&2; exit 1; }
[ $# -ge 1 ] || { sed -n '2,12p' "$0"; exit 1; }
CMD="$1"; shift
case "$CMD" in -h|--help) sed -n '2,12p' "$0"; exit 0 ;; esac

exec python3 - "$LMB" "$CONFIG" "$CMD" "$@" <<'PY'
import json, os, re, subprocess, sys

lmb, config, cmd, args = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4:]
SALTAR = {"node_modules", "app", ".git", "wp-content", "vendor", ".lmb-backups"}

def absoluta(r):
    return os.path.realpath(os.path.expanduser(r))

def cargar():
    if not os.path.isfile(config):
        return None
    try:
        with open(config, encoding="utf-8") as f:
            d = json.load(f)
        d.setdefault("version", 1); d.setdefault("proyectos", [])
        return d
    except Exception as e:
        sys.exit("ERROR: el archivo %s no se puede leer (%s). No se ha cambiado nada." % (config, e))

def guardar(d):
    os.makedirs(os.path.dirname(config), exist_ok=True)
    tmp = config + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(d, f, ensure_ascii=False, indent=2); f.write("\n")
    os.replace(tmp, config)

def es_lmb(p):
    return os.path.isfile(os.path.join(p, "sistema-lmb", "SISTEMA.md"))

def version_lmb(p):
    m = os.path.join(p, ".lmb", "manifiesto-instalado.json")
    try:
        with open(m, encoding="utf-8") as f:
            return str(json.load(f).get("version") or "antigua")
    except Exception:
        return "antigua"

def version_22(p):
    try:
        with open(os.path.join(p, "22mw", "VERSION"), encoding="utf-8") as f:
            return f.read().strip() or "-"
    except Exception:
        return "-"

def git(p, *a):
    try:
        r = subprocess.run(["git", "-C", p] + list(a), capture_output=True, text=True, timeout=15)
        return r.stdout.strip() if r.returncode == 0 else ""
    except Exception:
        return ""

def es_base(p, d):
    """Motivo (texto) si la carpeta es una base LMB y no un proyecto; None si es un proyecto.
    Base = el origen marcado, o un clon del repositorio «lmb» en la rama main o equipo/NOMBRE.
    Un proyecto nacido de un clon lleva su propia rama (proyecto/NOMBRE) o su propio repositorio."""
    r = absoluta(p)
    if d and d.get("origen") and absoluta(d["origen"]) == r:
        return "es el origen marcado en %s" % config
    remoto = git(r, "config", "--get", "remote.origin.url")
    rama = git(r, "symbolic-ref", "--short", "-q", "HEAD")
    if re.search(r"[:/]lmb(\.git)?/*$", remoto, re.I) and (rama == "main" or rama.startswith("equipo/")):
        return "es un clon del repositorio lmb en la rama %s" % rama
    return None

def es_este(d):
    return bool(d) and d.get("origen") and absoluta(d["origen"]) == lmb

def tabla(rutas):
    print("%-3s %-26s %-9s %-6s %s" % ("#", "Proyecto", "LMB", "22MW", "Ruta"))
    for i, p in enumerate(rutas, 1):
        print("%-3d %-26s %-9s %-6s %s" % (i, os.path.basename(p), version_lmb(p), version_22(p), p))

d = cargar()

if cmd == "estado":
    print("Config: %s" % config)
    if not d:
        print("Sin instalación global marcada (no hay config)."); sys.exit(0)
    o = d.get("origen")
    if o:
        ok = os.path.isdir(o) and es_lmb(absoluta(o))
        print("Origen: %s%s%s" % (o, "" if ok else "  (NO existe o no es un LMB)",
                                    "  (es este lmb)" if ok and es_este(d) else ""))
    else:
        print("Origen: sin marcar")
    ps = d["proyectos"]
    falta = [p for p in ps if not os.path.isdir(p)]
    print("Proyectos: %d%s" % (len(ps), " (%d ya no existen)" % len(falta) if falta else ""))
    for p in ps:
        print("  %s%s" % (p, "  <- NO existe" if p in falta else ""))

elif cmd == "marcar-origen":
    ruta = absoluta(args[0]) if args else lmb
    if not es_lmb(ruta) or not os.path.isfile(os.path.join(ruta, "scripts", "actualizar-lmb.sh")):
        sys.exit("ERROR: %s no parece un origen LMB (falta sistema-lmb/SISTEMA.md o scripts/actualizar-lmb.sh)." % ruta)
    d = d or {"version": 1, "proyectos": []}
    previo = d.get("origen")
    d["origen"] = ruta
    guardar(d)
    print("Origen marcado: %s" % ruta + ("  (antes: %s)" % previo if previo and previo != ruta else ""))

elif cmd == "buscar":
    if not args:
        sys.exit("ERROR: indica al menos una carpeta donde buscar.")
    origen = absoluta(d["origen"]) if d and d.get("origen") else lmb
    ya = {absoluta(p) for p in (d["proyectos"] if d else [])}
    hallados = []
    def recorrer(base, nivel):
        try:
            nombres = sorted(os.listdir(base))
        except OSError:
            return
        for n in nombres:
            if n in SALTAR or n.startswith("."):
                continue
            p = os.path.join(base, n)
            if os.path.islink(p) or not os.path.isdir(p):
                continue
            r = absoluta(p)
            if r == origen or r == lmb:
                continue
            if es_lmb(r):
                if r not in hallados:
                    hallados.append(r)
                continue
            if nivel < 3:
                recorrer(p, nivel + 1)
    for c in args:
        c = os.path.expanduser(c)
        if not os.path.isdir(c):
            print("AVISO: no existe la carpeta %s" % c, file=sys.stderr); continue
        if es_lmb(absoluta(c)) and absoluta(c) not in (origen, lmb):
            if absoluta(c) not in hallados: hallados.append(absoluta(c))
        recorrer(c, 1)
    print("Proyectos LMB encontrados (solo mirando: no cambia nada)")
    if hallados:
        tabla(hallados)
        print()
        print("En la lista: %s" % (", ".join(os.path.basename(p) for p in hallados if p in ya) or "ninguno"))
    else:
        print("(ninguno)")

elif cmd in ("anadir", "quitar"):
    if not args:
        sys.exit("ERROR: indica al menos una ruta.")
    if not d:
        sys.exit("ERROR: no hay config. Marca primero el origen con: scripts/lmb-global.sh marcar-origen")
    for a in args:
        r = absoluta(a)
        if cmd == "anadir":
            if not os.path.isdir(r) or not es_lmb(r):
                print("OMITIDO (no es un proyecto LMB): %s" % a); continue
            motivo = es_base(r, d)
            if motivo:
                print("OMITIDO (es una base LMB, no un proyecto: %s): %s" % (motivo, a)); continue
            if r in {absoluta(p) for p in d["proyectos"]}:
                print("Ya estaba: %s" % r); continue
            d["proyectos"].append(r); print("Añadido: %s" % r)
        else:
            antes = len(d["proyectos"])
            d["proyectos"] = [p for p in d["proyectos"] if absoluta(p) != r and p != a]
            print(("Quitado: %s" if len(d["proyectos"]) < antes else "No estaba: %s") % r)
    guardar(d)

elif cmd == "lista":
    if not d:
        sys.exit(0)
    for p in d["proyectos"]:
        print(p)

elif cmd == "es-origen":
    sys.exit(0 if es_este(d) else 1)

elif cmd == "es-base":
    if not args:
        sys.exit("ERROR: indica la carpeta.")
    motivo = es_base(args[0], d)
    if motivo:
        print(motivo); sys.exit(0)
    sys.exit(1)

elif cmd == "registrar":
    if not args or not es_este(d):
        sys.exit(0)
    r = absoluta(args[0])
    if r == lmb or not es_lmb(r) or es_base(r, d) or r in {absoluta(p) for p in d["proyectos"]}:
        sys.exit(0)
    d["proyectos"].append(r); guardar(d)
    print("Proyecto añadido a la lista global (%s): %s" % (config, r))

else:
    sys.exit("ERROR: subcomando desconocido: %s" % cmd)
PY
