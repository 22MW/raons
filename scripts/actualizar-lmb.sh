#!/bin/bash
# Sustituye solo las piezas de 22LMB por la versión nueva, sin tocar el resto.
#
# Uso:
#   scripts/actualizar-lmb.sh PROYECTO            instala o actualiza el sistema de lmb en un proyecto
#   scripts/actualizar-lmb.sh --core-kilo ORIGEN  trae a lmb un CORE nuevo de Kilo (solo el CORE)
#   scripts/actualizar-lmb.sh --todos [CARPETA]   lista los proyectos LMB y su estado: los de la lista global
#                                                 (scripts/lmb-global.sh) si lmb es el origen marcado; si no, los de CARPETA
#                                                 (por defecto, la carpeta que contiene a lmb)
#   Añade --si para no pedir confirmación.
#
# CORE en un proyecto:
#   - con base registrada (.lmb/manifiesto-instalado.json): actualizador por huellas de Kilo,
#     que conserva ediciones locales y para si hay conflictos.
#   - sin base (proyecto antiguo o nuevo): copia completa y después registra la base.
# La capa Claude/Codex siempre se copia con rsync. Las huellas necesitan Node 22+.
# Carpeta personal (la que dice capa-activa.md del origen, p. ej. misha/): si existe y está fuera de git,
# se copia como espejo a la raíz de los proyectos (no a la plantilla _plantilla*) y se crea capa-activa.md si falta.
# En un proyecto con git se ignoran en .git/info/exclude, sin tocar su .gitignore. La de un compañero va a git
# en su rama: no se copia. Además retira el montaje anterior (capas/misha/ y capas/activa.md) de los proyectos.
#
# Guía: scripts/README-actualizar-lmb.md
set -euo pipefail

LMB="$(cd "$(dirname "$0")/.." && pwd)"
BACKUPS="$HOME/.lmb-backups"
EXCLUDES=(--exclude .DS_Store --exclude node_modules/ --exclude agent-manager.json --exclude worktrees/
          --exclude /package.json --exclude /package-lock.json --exclude /.gitignore
          --exclude /kilo.jsonc --exclude /kilo.local.jsonc)  # locales de Kilo en .kilo/ (kilo.jsonc es del proyecto: lleva sus MCP)

# Piezas del sistema. Todo lo que no esté aquí no se toca.
CORE_DIRS=(sistema-lmb .kilo vendor/design-skills tools guia)
CORE_FILES=(AGENTS.md kilo.example.jsonc MANIFIESTO-PAQUETE.json)
CAPA_DIRS=(.claude/agents .claude/hooks .codex/agents scripts 22mw help)
RETIRADAS=(opcionales .claude/rules .codex/rules)   # carpetas antiguas de la capa: se retiran solo si no tienen cambios
CAPA_FILES=(CLAUDE.md AGENTS.override.md .codex/hooks.json .env.example .mcp.example.json .vscode/sftp.example.json)
FUSION_FILES=(.claude/settings.json)    # se copian fusionando: lo del sistema manda y se conserva lo propio del proyecto
IF_MISSING=(.gitignore)                 # solo se copian si el proyecto no tiene uno
LINKS=(.claude/skills .agents/skills)   # carpetas de accesos: las rehace scripts/lmb-skills.sh
ACTIVA_MD=capa-activa.md                # qué carpeta personal carga el proyecto («@NOMBRE/CAPA.md»); se crea solo si falta
VIEJO_DIR=capas/misha                   # montaje anterior (22MW 1.21): se retira de los proyectos
VIEJO_ACTIVA=capas/activa.md
VIEJO_LINEA="@capas/misha/CAPA.md"

die() { echo "ERROR: $*" >&2; exit 1; }
GLOBAL_SH="$LMB/scripts/lmb-global.sh"
FUSION=(); FUSION_TMP=()
limpiar() { local t; for t in ${FUSION_TMP[@]+"${FUSION_TMP[@]}"}; do rm -f "$t"; done; }
trap limpiar EXIT

# Fusiona un JSON del sistema (ORIGEN) con el del proyecto (DESTINO) y escribe el resultado en SALIDA.
# Gana el sistema; se suman las listas de permissions sin duplicados y las claves que solo tiene el proyecto.
# Imprime cuántas entradas propias del proyecto se conservan. Si el del proyecto no se lee, usa el del sistema.
fusionar_json() {
  python3 - "$1" "$2" "$3" <<'PY'
import json, os, sys
o, d, salida = sys.argv[1:4]
txt = open(o, encoding="utf-8").read()
res = json.loads(txt)
def escribir(t):
    with open(salida, "w", encoding="utf-8") as f: f.write(t)
if not os.path.isfile(d):
    escribir(txt); print(0); sys.exit(0)
try:
    pr = json.load(open(d, encoding="utf-8"))
    if not isinstance(pr, dict): raise ValueError("no es un objeto JSON")
except Exception as e:
    print("AVISO: %s del proyecto no se puede leer (%s): se usa el del sistema; el del proyecto queda en la copia de seguridad." % (os.path.basename(d), e), file=sys.stderr)
    escribir(txt); print(0); sys.exit(0)
n = 0
for k, v in pr.items():
    if k == "permissions" and isinstance(v, dict) and isinstance(res.get(k), dict):
        rp = res[k]
        for pk, pv in v.items():
            if pk not in rp:
                rp[pk] = pv; n += len(pv) if isinstance(pv, list) else 1
            elif isinstance(pv, list) and isinstance(rp[pk], list):
                for e in pv:
                    if e not in rp[pk]: rp[pk].append(e); n += 1
    elif k not in res:
        res[k] = v; n += 1
escribir(txt if n == 0 else json.dumps(res, ensure_ascii=False, indent=2) + "\n")
print(n)
PY
}
BASE_JS="$LMB/scripts/lmb-base.mjs"
SKILLS_SH="$LMB/scripts/lmb-skills.sh"   # accesos de .claude/skills y .agents/skills

# Historial de lmb: cada versión de cada archivo que ha estado en la capa o en una carpeta retirada.
# Con git se lee del repositorio; sin git (una copia de la plantilla) se lee de lmb-huellas.txt,
# que el script regenera en lmb (rama main, la de Misha) cada vez que actualiza un proyecto desde allí.
HUELLAS="$LMB/scripts/lmb-huellas.txt"
CON_GIT=0
command -v git >/dev/null 2>&1 && git -C "$LMB" rev-parse --git-dir >/dev/null 2>&1 && CON_GIT=1
historial() {   # salida: «hash<TAB>ruta» de las carpetas pedidas
  if [ "$CON_GIT" = 1 ]; then
    git -C "$LMB" log --all --format= --raw --no-abbrev -- "$@" |
      awk -F'\t' '{split($1, m, " "); r = ($3 != "") ? $3 : $2; if (m[4] !~ /^0+$/) print m[4] "\t" r}'
  elif [ -f "$HUELLAS" ]; then
    local d; for d in "$@"; do awk -F'\t' -v d="$d/" 'index($2, d) == 1' "$HUELLAS"; done
  fi
}
hash_git() {    # huella git de un archivo, con o sin git instalado
  if command -v git >/dev/null 2>&1; then git hash-object "$1"
  else { printf 'blob %s\0' "$(wc -c < "$1" | tr -d ' ')"; cat "$1"; } | shasum | cut -d' ' -f1; fi
}

# Archivos de una carpeta retirada que no coinciden con ninguna versión que haya tenido en lmb.
cambios_propios() {
  local dir="$1" rel="$2" conocidos f n=0
  conocidos="$(historial "$rel" | cut -f1 | sort -u)"
  while IFS= read -r -d '' f; do
    printf '%s\n' "$conocidos" | grep -qxF "$(hash_git "$f")" || n=$((n + 1))
  done < <(find "$dir" -type f ! -name .DS_Store -print0)
  echo "$n"
}
# Archivos que se borrarían en una carpeta de la capa y que nunca han estado en lmb
# (ni por ruta ni por contenido): son del proyecto y se conservan.
propios_en() {
  local d="$1" hist rutas hashes f
  hist="$(historial "$d")"
  rutas="$(printf '%s\n' "$hist" | cut -f2 | sort -u)"
  hashes="$(printf '%s\n' "$hist" | cut -f1 | sort -u)"
  rsync -ani --delete "${EXCLUDES[@]}" "$ORIGEN/$d/" "$DESTINO/$d/" 2>/dev/null | sed -n 's/^\*deleting //p' |
  while IFS= read -r f; do
    case "$f" in */) continue ;; esac
    printf '%s\n' "$rutas" | grep -qxF "$d/$f" && continue
    printf '%s\n' "$hashes" | grep -qxF "$(hash_git "$DESTINO/$d/$f")" && continue
    printf '%s\n' "$f"
  done
}
es_capa() { local c; for c in "${CAPA_DIRS[@]}"; do [ "$c" = "$1" ] && return 0; done; return 1; }
PROPIOS=()   # rutas "carpeta/archivo" del proyecto que se conservan

NODE_OK=0
if command -v node >/dev/null 2>&1 && [ "$(node -p 'process.versions.node.split(".")[0]')" -ge 22 ]; then NODE_OK=1; fi

# --- Argumentos ---
MODO=proyecto; CONFIRMAR=1; ARG=""
for a in "$@"; do
  case "$a" in
    --core-kilo) MODO=core ;;
    --todos) MODO=todos ;;
    --si) CONFIRMAR=0 ;;
    -h|--help) sed -n '2,12p' "$0"; exit 0 ;;
    *) [ -z "$ARG" ] && ARG="$a" || die "Sobra el argumento: $a" ;;
  esac
done
# --- Todos: lista los proyectos y su estado, solo mirando ---
if [ "$MODO" = todos ]; then
  GLOBAL_SH="$LMB/scripts/lmb-global.sh"
  PROYS=()
  if [ -z "$ARG" ] && [ -x "$GLOBAL_SH" ] && "$GLOBAL_SH" es-origen 2>/dev/null; then
    echo "Proyectos de la lista global (solo mirando: no cambia nada)"
    while IFS= read -r p; do
      [ -n "$p" ] || continue
      if [ -d "$p" ]; then PROYS+=("$p"); else echo "AVISO: ya no existe, se salta: $p"; fi
    done < <("$GLOBAL_SH" lista)
  else
    RAIZ="${ARG:-$(dirname "$LMB")}"
    [ -d "$RAIZ" ] || die "No existe la carpeta: $RAIZ"
    echo "Proyectos con LMB en $RAIZ (solo mirando: no cambia nada)"
    for p in "$RAIZ"/*/; do PROYS+=("${p%/}"); done
  fi
  echo "Origen: LMB $(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' "$LMB/MANIFIESTO-PAQUETE.json" | head -1) · 22MW $(cat "$LMB/22mw/VERSION" 2>/dev/null || echo "?")"
  echo
  printf '%-3s %-26s %-9s %-6s %-14s %s\n' "#" "Proyecto" "LMB" "22MW" "Estado" "Avisos"
  i=0
  for p in ${PROYS[@]+"${PROYS[@]}"}; do
    [ -f "$p/sistema-lmb/SISTEMA.md" ] || continue
    [ "$(cd "$p" && pwd)" = "$LMB" ] && continue
    i=$((i + 1))
    ver="antigua"
    [ -f "$p/.lmb/manifiesto-instalado.json" ] &&
      ver="$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' "$p/.lmb/manifiesto-instalado.json" | head -1)"
    plan="$(bash "$LMB/scripts/actualizar-lmb.sh" "$p" < /dev/null 2>&1 || true)"
    n="$(printf '%s\n' "$plan" | sed -n 's/.*Aplicar \([0-9]*\) cambios.*/\1/p')"
    if printf '%s\n' "$plan" | grep -q "Todo está al día"; then est="al día"
    elif [ -n "$n" ]; then est="$n cambios"
    else est="ERROR"; fi
    av=""
    np="$(printf '%s\n' "$plan" | grep -c "se conserva (es del proyecto)\|AVISO: se conserva" || true)"
    [ "$np" -gt 0 ] && av="$av${av:+; }se conservan $np propios"
    if [ -e "$p/.git" ] && [ -n "$(git -C "$p" status --porcelain -- CLAUDE.md AGENTS.override.md AGENTS.md .claude .codex 22mw scripts help 2>/dev/null)" ]; then
      av="$av${av:+; }cambios sin commit en archivos del sistema"
    fi
    [ "$est" = ERROR ] && av="$av${av:+; }$(printf '%s\n' "$plan" | grep -m1 'ERROR' | cut -c1-70)"
    v22="$(cat "$p/22mw/VERSION" 2>/dev/null || echo -)"
    printf '%-3s %-26s %-9s %-6s %-14s %s\n' "$i" "$(basename "$p")" "$ver" "$v22" "$est" "${av:--}"
  done
  [ "$i" -gt 0 ] || echo "(ninguno)"
  echo
  echo "Para actualizar uno: scripts/actualizar-lmb.sh CARPETA (enseña el plan) y después con --si."
  exit 0
fi

[ -n "$ARG" ] || { sed -n '2,12p' "$0"; exit 1; }
[ -d "$ARG" ] || die "No existe la carpeta: $ARG"
ARG="$(cd "$ARG" && pwd)"

if [ "$MODO" = core ]; then
  ORIGEN="$ARG"; DESTINO="$LMB"
  DIRS=("${CORE_DIRS[@]}"); FILES=("${CORE_FILES[@]}"); LNKS=(); MISS=()
  [ -f "$ORIGEN/sistema-lmb/SISTEMA.md" ] && [ -d "$ORIGEN/.kilo/agents" ] \
    || die "$ORIGEN no parece un CORE de Kilo (falta sistema-lmb/SISTEMA.md o .kilo/agents)."
else
  ORIGEN="$LMB"; DESTINO="$ARG"
  DIRS=("${CORE_DIRS[@]}" "${CAPA_DIRS[@]}"); FILES=("${CORE_FILES[@]}" "${CAPA_FILES[@]}"); LNKS=("${LINKS[@]}")
  MISS=("${IF_MISSING[@]}"); FUSION=("${FUSION_FILES[@]}")
fi

[ "$ORIGEN" != "$DESTINO" ] || die "Origen y destino son la misma carpeta."
case "$DESTINO" in /|"$HOME"|"$HOME/") die "Destino no permitido: $DESTINO" ;; esac

# --- Protecciones del destino (no cambian nada) ---
if [ "$MODO" = proyecto ]; then
  command -v python3 >/dev/null 2>&1 || die "Hace falta python3 para actualizar un proyecto."
  # Una base LMB (otro clon de lmb, como la rama equipo/NOMBRE de un compañero) no es un proyecto.
  if [ -f "$GLOBAL_SH" ] && motivo="$(bash "$GLOBAL_SH" es-base "$DESTINO" 2>/dev/null)"; then
    die "El destino es una base LMB, no un proyecto ($motivo). No se ha cambiado nada: una base se actualiza con /22lmb-update, no con este script."
  fi
  # No se baja la versión de la 22MW: si el destino tiene una más nueva que el origen, se para.
  v_org="$(tr -d ' \t\r\n' < "$ORIGEN/22mw/VERSION" 2>/dev/null || true)"
  v_des="$(tr -d ' \t\r\n' < "$DESTINO/22mw/VERSION" 2>/dev/null || true)"
  if [ "$(printf '%s\n%s\n' "$v_org" "$v_des" | grep -Ecx '[0-9]+(\.[0-9]+)*')" -eq 2 ] &&
     awk -v a="$v_des" -v b="$v_org" 'BEGIN { n = split(a, x, "."); m = split(b, y, "."); if (m > n) n = m
       for (i = 1; i <= n; i++) { p = x[i] + 0; q = y[i] + 0; if (p > q) exit 0; if (p < q) exit 1 } exit 1 }'; then
    die "El destino tiene la capa 22MW $v_des, más nueva que la del origen ($v_org). No se ha cambiado nada: se bajaría de versión. Actualiza antes el origen."
  fi
fi

# --- Modo del CORE en el proyecto ---
CORE_MODO=""
if [ "$MODO" = proyecto ]; then
  if [ -f "$DESTINO/.lmb/manifiesto-instalado.json" ]; then
    [ "$NODE_OK" = 1 ] || die "El proyecto tiene base registrada: hace falta Node 22+ para actualizar su CORE por huellas."
    CORE_MODO=huellas
    DIRS=("${CAPA_DIRS[@]}"); FILES=("${CAPA_FILES[@]}")   # el CORE lo aplica el actualizador de Kilo
  else
    CORE_MODO=copia
  fi
fi

# --- Carpeta personal: la que dice capa-activa.md del origen, si existe y está fuera de git; nunca a la plantilla ---
MISHA=0; ACTIVA_ESTADO=""; MISHA_GIT=0; MISHA_DIR=""; ACTIVA_LINEA=""
if [ "$MODO" = proyecto ] && [ -f "$ORIGEN/$ACTIVA_MD" ]; then
  nom="$(sed -n 's#^@\([A-Za-z0-9][A-Za-z0-9._-]*\)/CAPA\.md[[:space:]]*$#\1#p' "$ORIGEN/$ACTIVA_MD" | head -1)"
  if [ -n "$nom" ] && [ -d "$ORIGEN/$nom" ] && [ "$CON_GIT" = 1 ] && git -C "$ORIGEN" check-ignore -q "$nom/CAPA.md"; then
    case "$(basename "$DESTINO")" in _plantilla*) ;; *) MISHA=1; MISHA_DIR="$nom"; ACTIVA_LINEA="@$nom/CAPA.md" ;; esac
  fi
fi
# --- Montaje anterior en el proyecto (capas/misha/, capas/activa.md y sus líneas de .git/info/exclude) ---
VIEJOS=(); VIEJO_EXCL=""
if [ "$MODO" = proyecto ]; then
  [ -d "$DESTINO/$VIEJO_DIR" ] && VIEJOS+=("$VIEJO_DIR")
  [ -f "$DESTINO/$VIEJO_ACTIVA" ] && [ "$(grep -v '^[[:space:]]*$' "$DESTINO/$VIEJO_ACTIVA")" = "$VIEJO_LINEA" ] && VIEJOS+=("$VIEJO_ACTIVA")
  if [ -e "$DESTINO/.git" ] && command -v git >/dev/null 2>&1; then
    e="$(git -C "$DESTINO" rev-parse --git-path info/exclude 2>/dev/null || true)"
    case "$e" in /*|"") ;; *) e="$DESTINO/$e" ;; esac
    [ -n "$e" ] && [ -f "$e" ] && grep -qxF -e "$VIEJO_DIR/" -e "$VIEJO_ACTIVA" "$e" && VIEJO_EXCL="$e"
  fi
fi

# --- Huellas para copias sin git (la plantilla): se regeneran solo en el lmb de Misha (P32) ---
# El de Misha es el único en la rama main. La base de un compañero (rama equipo/NOMBRE) no las toca:
# un cambio sin guardar ahí bloquearía su siguiente /22lmb-update.
RAMA_LMB=""
[ "$CON_GIT" = 1 ] && RAMA_LMB="$(git -C "$LMB" symbolic-ref --short -q HEAD 2>/dev/null || true)"
if [ "$MODO" = proyecto ] && [ "$CON_GIT" = 1 ] && [ "$RAMA_LMB" = main ]; then
  tmp="$(mktemp)"
  # Historial más las versiones actuales: así, al hacer commit, la lista no cambia. Nunca se incluye a sí misma.
  { historial "${CAPA_DIRS[@]}" "${RETIRADAS[@]}"
    for d in "${CAPA_DIRS[@]}"; do
      [ -d "$LMB/$d" ] || continue
      (cd "$LMB" && find "$d" -type f ! -name .DS_Store -print0) |
        while IFS= read -r -d '' f; do printf '%s\t%s\n' "$(hash_git "$LMB/$f")" "$f"; done
    done
  } | grep -v $'\tscripts/lmb-huellas.txt$' | sort -u > "$tmp"
  if ! cmp -s "$tmp" "$HUELLAS"; then
    mv "$tmp" "$HUELLAS"; chmod 644 "$HUELLAS"
    echo "AVISO: scripts/lmb-huellas.txt regenerado en lmb. Haz commit en lmb para que lo lleve la plantilla."
    echo
  else rm -f "$tmp"; fi
fi

# --- Plan (simulación, no cambia nada) ---
echo "Origen:  $ORIGEN"
echo "Destino: $DESTINO"
echo
TOTAL=0
if [ "$MODO" = core ] && [ -f "$ORIGEN/MANIFIESTO-PAQUETE.json" ]; then
  [ "$NODE_OK" = 1 ] || die "Hace falta Node 22+ para comprobar las huellas del paquete."
  node "$BASE_JS" paquete "$ORIGEN" || die "El paquete de origen no coincide con su manifiesto. No se ha cambiado nada."
  echo
fi
if [ "$CORE_MODO" = huellas ]; then
  set +e; plan="$(node "$BASE_JS" plan "$LMB" "$DESTINO" 2>&1)"; rc=$?; set -e
  printf '%s\n' "$plan"
  [ "$rc" -eq 3 ] && die "Hay conflictos en el CORE del proyecto. No se ha cambiado nada: revísalos primero."
  [ "$rc" -eq 0 ] || die "No se pudo planificar el CORE por huellas."
  printf '%s\n' "$plan" | grep -Eq 'añadir|actualizar|eliminar' && TOTAL=$((TOTAL + 1))
  echo
elif [ "$CORE_MODO" = copia ]; then
  if [ "$NODE_OK" = 1 ]; then echo "CORE por copia completa; después se registra la base (.lmb/manifiesto-instalado.json)."
  else echo "AVISO: sin Node 22+. El CORE se copia, pero no se registra la base."; fi
  [ "$NODE_OK" = 1 ] && TOTAL=$((TOTAL + 1))
  echo
fi
printf '%-26s %8s %10s %10s\n' "Pieza" "nuevos" "cambiados" "retirados"
for d in "${DIRS[@]}"; do
  [ -d "$ORIGEN/$d" ] || die "Falta en el origen: $d"
  out="$(rsync -ani --delete "${EXCLUDES[@]}" "$ORIGEN/$d/" "$DESTINO/$d/" 2>/dev/null || true)"
  if [ -d "$DESTINO/$d" ]; then
    n=$(printf '%s\n' "$out" | grep -c '^>f+++++++' || true)
    c=$(printf '%s\n' "$out" | grep '^>f' | grep -vc '^>f+++++++' || true)
  else
    # openrsync no marca como nuevos los archivos de una carpeta que aún no existe
    n=$(printf '%s\n' "$out" | grep -c '^>f' || true); c=0
  fi
  r=$(printf '%s\n' "$out" | grep -c '^\*deleting' || true)
  if [ "$MODO" = proyecto ] && es_capa "$d" && [ -d "$DESTINO/$d" ]; then
    pro="$(propios_en "$d")"
    if [ -n "$pro" ]; then
      while IFS= read -r f; do PROPIOS+=("$d/$f"); r=$((r - 1)); done <<< "$pro"
    fi
  fi
  printf '%-26s %8s %10s %10s\n' "$d/" "$n" "$c" "$r"
  TOTAL=$((TOTAL + n + c + r))
done
for p in ${PROPIOS[@]+"${PROPIOS[@]}"}; do printf '%-26s %s\n' "$p" "se conserva (es del proyecto)"; done
for f in "${FILES[@]}"; do
  [ -f "$ORIGEN/$f" ] || die "Falta en el origen: $f"
  if [ ! -e "$DESTINO/$f" ]; then estado="nuevo"; TOTAL=$((TOTAL + 1))
  elif cmp -s "$ORIGEN/$f" "$DESTINO/$f"; then estado="igual"
  else estado="cambiado"; TOTAL=$((TOTAL + 1)); fi
  printf '%-26s %s\n' "$f" "$estado"
done
for f in ${FUSION[@]+"${FUSION[@]}"}; do
  [ -f "$ORIGEN/$f" ] || die "Falta en el origen: $f"
  t="$(mktemp)"; FUSION_TMP+=("$t")
  n="$(fusionar_json "$ORIGEN/$f" "$DESTINO/$f" "$t")" || die "No se pudo preparar $f."
  if [ ! -e "$DESTINO/$f" ]; then estado="nuevo"; TOTAL=$((TOTAL + 1))
  elif cmp -s "$t" "$DESTINO/$f"; then estado="igual"
  else estado="cambiado"; TOTAL=$((TOTAL + 1)); fi
  [ "$n" -gt 0 ] && estado="$estado (se conservan $n entradas propias del proyecto)"
  printf '%-26s %s\n' "$f" "$estado"
done
if [ ${#LNKS[@]} -gt 0 ]; then
  faltan=0   # skills de la carpeta personal que el proyecto aún no tiene conectadas (--comprobar mira el proyecto de hoy)
  if [ "$MISHA" = 1 ] && [ -d "$ORIGEN/$MISHA_DIR/skills" ]; then
    for d in "$ORIGEN/$MISHA_DIR"/skills/*/; do
      [ -f "$d/SKILL.md" ] || continue
      [ "$(readlink "$DESTINO/.claude/skills/$(basename "$d")" 2>/dev/null)" = "../../$MISHA_DIR/skills/$(basename "$d")" ] || faltan=1
    done
  fi
  if [ "$faltan" = 0 ] && [ -d "$DESTINO/.kilo/skills" ] && "$SKILLS_SH" --comprobar "$DESTINO"; then estado="igual"
  else estado="se rehacen los accesos (skills de Kilo, 22mw y carpeta personal)"; TOTAL=$((TOTAL + 1)); fi
  printf '%-26s %s\n' "skills (Claude y Codex)" "$estado"
fi
if [ "$MISHA" = 1 ]; then
  out="$(rsync -ani --delete --exclude .DS_Store "$ORIGEN/$MISHA_DIR/" "$DESTINO/$MISHA_DIR/" 2>/dev/null || true)"
  if [ -d "$DESTINO/$MISHA_DIR" ]; then
    n=$(printf '%s\n' "$out" | grep -c '^>f+++++++' || true)
    c=$(printf '%s\n' "$out" | grep '^>f' | grep -vc '^>f+++++++' || true)
  else n=$(printf '%s\n' "$out" | grep -c '^>f' || true); c=0; fi
  r=$(printf '%s\n' "$out" | grep -c '^\*deleting' || true)
  printf '%-26s %s\n' "$MISHA_DIR/" "carpeta personal, espejo de lmb: $n nuevos, $c cambiados, $r retirados"
  TOTAL=$((TOTAL + n + c + r))
  if [ ! -e "$DESTINO/$ACTIVA_MD" ]; then ACTIVA_ESTADO="nuevo"; TOTAL=$((TOTAL + 1))
  elif grep -qxF "$ACTIVA_LINEA" "$DESTINO/$ACTIVA_MD"; then ACTIVA_ESTADO="igual (ya carga $ACTIVA_LINEA)"
  else ACTIVA_ESTADO="se conserva el del proyecto (AVISO: no carga $ACTIVA_LINEA)"; fi
  printf '%-26s %s\n' "$ACTIVA_MD" "$ACTIVA_ESTADO"
  if [ -e "$DESTINO/.git" ] && command -v git >/dev/null 2>&1; then
    if git -C "$DESTINO" check-ignore -q "$MISHA_DIR/CAPA.md" && git -C "$DESTINO" check-ignore -q "$ACTIVA_MD"; then
      printf '%-26s %s\n' "git del proyecto" "ya los ignora"
    else
      MISHA_GIT=1; TOTAL=$((TOTAL + 1))
      printf '%-26s %s\n' "git del proyecto" "se ignoran en .git/info/exclude (local; su .gitignore no se toca)"
    fi
  else
    printf '%-26s %s\n' "git del proyecto" "sin git: si lo creas, ignora $MISHA_DIR/ y $ACTIVA_MD"
  fi
fi
for v in ${VIEJOS[@]+"${VIEJOS[@]}"}; do
  TOTAL=$((TOTAL + 1))
  if [ "$v" = "$VIEJO_DIR" ]; then printf '%-26s %s\n' "$v/" "se retira (montaje anterior; la carpeta personal va en la raíz)"
  else printf '%-26s %s\n' "$v" "se retira (montaje anterior; ahora $ACTIVA_MD)"; fi
done
if [ "$MODO" = proyecto ] && [ -f "$DESTINO/$VIEJO_ACTIVA" ] && [ -z "$(printf '%s\n' ${VIEJOS[@]+"${VIEJOS[@]}"} | grep -xF "$VIEJO_ACTIVA")" ]; then
  printf '%-26s %s\n' "$VIEJO_ACTIVA" "AVISO: se conserva, no es el de antes ($VIEJO_LINEA); ya no lo carga nadie: pásalo a $ACTIVA_MD"
fi
if [ -n "$VIEJO_EXCL" ]; then
  TOTAL=$((TOTAL + 1))
  printf '%-26s %s\n' "git del proyecto" "se quitan $VIEJO_DIR/ y $VIEJO_ACTIVA de .git/info/exclude"
fi
for f in ${MISS[@]+"${MISS[@]}"}; do
  if [ -e "$DESTINO/$f" ]; then estado="se conserva el del proyecto"
  else estado="nuevo"; TOTAL=$((TOTAL + 1)); fi
  printf '%-26s %s\n' "$f" "$estado"
done
RETIRAR=()
if [ "$MODO" = proyecto ]; then
  for r in "${RETIRADAS[@]}"; do
    [ -d "$DESTINO/$r" ] || continue
    n="$(cambios_propios "$DESTINO/$r" "$r")"
    if [ "$n" -eq 0 ]; then
      RETIRAR+=("$r"); TOTAL=$((TOTAL + 1))
      printf '%-26s %s\n' "$r/" "se retira (sin cambios propios)"
    else
      printf '%-26s %s\n' "$r/" "AVISO: se conserva, tiene $n archivos con cambios propios"
    fi
  done
fi
echo
echo "No se toca nada más (web/, carpetas de fase, .env.local, .mcp.json, estado-proyecto.md, .git...)."

# Lista global: si lmb es el origen marcado, el proyecto instalado o actualizado se añade (solo con --si).
registrar_global() {
  [ "$MODO" = proyecto ] && [ "$CONFIRMAR" -eq 0 ] && [ -x "$LMB/scripts/lmb-global.sh" ] || return 0
  "$LMB/scripts/lmb-global.sh" registrar "$DESTINO" || true
}

if [ "$TOTAL" -eq 0 ]; then echo "Todo está al día. No hay nada que cambiar."; registrar_global; exit 0; fi

if [ "$CONFIRMAR" -eq 1 ]; then
  printf '\n¿Aplicar %d cambios? [s/N] ' "$TOTAL"
  read -r resp
  case "$resp" in s|S|si|SI|sí|Sí) ;; *) echo "Cancelado. No se ha cambiado nada."; exit 0 ;; esac
fi

# --- Copia de seguridad de lo que se va a sustituir (fuera del proyecto) ---
mkdir -p "$BACKUPS"
BK="$BACKUPS/$(basename "$DESTINO")-$(date +%Y%m%d-%H%M%S).tar.gz"
existentes=()
TODO=("${DIRS[@]}" "${FILES[@]}" ${FUSION[@]+"${FUSION[@]}"})
[ "$CORE_MODO" = huellas ] && TODO+=("${CORE_DIRS[@]}" "${CORE_FILES[@]}")
TODO+=(${RETIRAR[@]+"${RETIRAR[@]}"})
[ "$MISHA" = 1 ] && TODO+=("$MISHA_DIR")
TODO+=(${VIEJOS[@]+"${VIEJOS[@]}"})
case "$VIEJO_EXCL" in "$DESTINO"/*) TODO+=("${VIEJO_EXCL#"$DESTINO"/}") ;; esac
for p in "${TODO[@]}" ${LNKS[@]+"${LNKS[@]}"}; do [ -e "$DESTINO/$p" ] || [ -L "$DESTINO/$p" ] && existentes+=("$p"); done
if [ ${#existentes[@]} -gt 0 ]; then
  tar -czf "$BK" -C "$DESTINO" "${existentes[@]}"
  echo "Copia de seguridad: $BK"
fi

# --- Aplicar ---
if [ "$CORE_MODO" = huellas ]; then
  # Finder deja .DS_Store en .lmb-locks/ y el actualizador de Kilo se para ante cualquier archivo desconocido.
  rm -f "$DESTINO/.lmb-locks/.DS_Store"
  set +e; node "$BASE_JS" instalar "$LMB" "$DESTINO"; rc=$?; set -e
  [ "$rc" -eq 0 ] || die "El CORE no se ha aplicado (código $rc). La capa tampoco se ha tocado."
fi
for d in "${DIRS[@]}"; do
  mkdir -p "$DESTINO/$d"
  keep=()
  for p in ${PROPIOS[@]+"${PROPIOS[@]}"}; do
    case "$p" in "$d"/*) keep+=(--exclude "/$(printf '%s' "${p#"$d"/}" | sed 's/[][*?\\]/\\&/g')") ;; esac
  done
  rsync -a --delete "${EXCLUDES[@]}" ${keep[@]+"${keep[@]}"} "$ORIGEN/$d/" "$DESTINO/$d/"
done
for f in "${FILES[@]}"; do
  mkdir -p "$DESTINO/$(dirname "$f")"
  cp -p "$ORIGEN/$f" "$DESTINO/$f"
done
if [ "$MISHA" = 1 ]; then
  mkdir -p "$DESTINO/$MISHA_DIR"
  rsync -a --delete --exclude .DS_Store "$ORIGEN/$MISHA_DIR/" "$DESTINO/$MISHA_DIR/"
  [ -e "$DESTINO/$ACTIVA_MD" ] || printf '%s\n' "$ACTIVA_LINEA" > "$DESTINO/$ACTIVA_MD"
  if [ "$MISHA_GIT" = 1 ]; then
    excl="$(git -C "$DESTINO" rev-parse --git-path info/exclude)"
    case "$excl" in /*) ;; *) excl="$DESTINO/$excl" ;; esac
    mkdir -p "$(dirname "$excl")"; touch "$excl"
    for ig in "/$MISHA_DIR/" "/$ACTIVA_MD"; do grep -qxF "$ig" "$excl" || printf '%s\n' "$ig" >> "$excl"; done
  fi
fi
for v in ${VIEJOS[@]+"${VIEJOS[@]}"}; do rm -rf "${DESTINO:?}/$v"; echo "Retirado: $v (montaje anterior; está en la copia de seguridad)"; done
if [ -d "$DESTINO/capas" ] && [ -z "$(find "$DESTINO/capas" -mindepth 1 ! -name .DS_Store -print -quit)" ]; then
  rm -rf "${DESTINO:?}/capas"; echo "Retirada: capas/ (vacía)"
fi
if [ -n "$VIEJO_EXCL" ]; then
  t="$(mktemp)"; grep -vxF -e "$VIEJO_DIR/" -e "$VIEJO_ACTIVA" "$VIEJO_EXCL" > "$t" || true
  cat "$t" > "$VIEJO_EXCL"; rm -f "$t"
fi
i=0
for f in ${FUSION[@]+"${FUSION[@]}"}; do
  mkdir -p "$DESTINO/$(dirname "$f")"
  cat "${FUSION_TMP[$i]}" > "$DESTINO/$f"
  i=$((i + 1))
done
for l in ${LNKS[@]+"${LNKS[@]}"}; do
  # Copia antigua de las skills (carpeta real sin accesos): se quita, está en la copia de seguridad.
  if [ -d "$DESTINO/$l" ] && [ ! -L "$DESTINO/$l" ] && [ -z "$(find "$DESTINO/$l" -maxdepth 1 -type l)" ]; then
    rm -rf "${DESTINO:?}/$l"
  fi
done
[ ${#LNKS[@]} -gt 0 ] && "$SKILLS_SH" "$DESTINO"
[ "$MODO" = core ] && "$SKILLS_SH" "$LMB"   # el CORE nuevo puede traer o quitar skills
if [ "$MODO" = core ]; then python3 "$LMB/scripts/lmb-guia.py" "$LMB" || echo "AVISO: no se pudo regenerar la guía 22MW."; fi

for f in ${MISS[@]+"${MISS[@]}"}; do
  [ -e "$DESTINO/$f" ] || cp -p "$ORIGEN/$f" "$DESTINO/$f"
done

for r in ${RETIRAR[@]+"${RETIRAR[@]}"}; do rm -rf "${DESTINO:?}/$r"; echo "Retirada: $r/ (está en la copia de seguridad)"; done
if [ "$CORE_MODO" = copia ] && [ "$NODE_OK" = 1 ]; then
  node "$BASE_JS" registrar "$DESTINO" || echo "AVISO: el sistema se ha copiado, pero no se pudo registrar la base. Revísalo antes de la próxima actualización."
fi
if [ "$MODO" = core ] && [ -f "$DESTINO/MANIFIESTO-PAQUETE.json" ] && [ "$NODE_OK" = 1 ]; then
  node "$BASE_JS" paquete "$DESTINO" || echo "AVISO: el CORE copiado no coincide con su manifiesto."
fi
echo "Hecho. Sistema actualizado en $DESTINO."
registrar_global
[ "$MODO" = core ] && echo "Revisa los cambios con: git -C \"$LMB\" diff --stat"
exit 0
