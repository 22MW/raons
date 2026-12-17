#!/usr/bin/env bash
# Rehace .claude/skills y .agents/skills de un proyecto como carpetas de accesos directos:
# uno a cada skill de .kilo/skills (CORE), a cada comando de 22mw/comandos y skill de 22mw/skills/plugins y 22mw/skills/general (capa 22MW)
# a cada skill de skills-proyecto/ (propias de este proyecto), si existe, y a cada skill de la carpeta
# personal activa (NOMBRE/skills/, con NOMBRE leído de capa-activa.md: «@NOMBRE/CAPA.md»), si tiene.
# Los accesos a la carpeta personal se ignoran en .git/info/exclude: esa carpeta no va a main.
# Así Claude y Codex ven las dos cosas sin copiar ni duplicar nada.
#
# Uso:
#   scripts/lmb-skills.sh PROYECTO               rehace los accesos
#   scripts/lmb-skills.sh --comprobar PROYECTO   solo mira: 0 si están al día, 1 si no
# Volver a ejecutarlo cuando Kilo añada o quite skills, o cuando cambien los comandos.
set -euo pipefail

CARPETAS=(.claude/skills .agents/skills)
COMPROBAR=0
[ "${1:-}" = "--comprobar" ] && { COMPROBAR=1; shift; }
P="${1:?Falta la ruta del proyecto}"
P="$(cd "$P" && pwd)"
[ -d "$P/.kilo/skills" ] || { echo "ERROR: $P no tiene .kilo/skills" >&2; exit 1; }

# Carpeta personal activa con skills: el NOMBRE de «@NOMBRE/CAPA.md» en capa-activa.md, o nada.
PERSONAL=""
if [ -f "$P/capa-activa.md" ]; then
  PERSONAL="$(sed -n 's#^@\([A-Za-z0-9][A-Za-z0-9._-]*\)/CAPA\.md[[:space:]]*$#\1#p' "$P/capa-activa.md" | head -1)"
  [ -n "$PERSONAL" ] && [ -d "$P/$PERSONAL/skills" ] || PERSONAL=""
fi

# Accesos que deben existir: "nombre destino"
deseados() {
  local d
  for d in "$P"/.kilo/skills/*/; do [ -f "$d/SKILL.md" ] && echo "$(basename "$d") ../../.kilo/skills/$(basename "$d")"; done
  if [ -d "$P/22mw/comandos" ]; then
    for d in "$P"/22mw/comandos/*/; do [ -f "$d/SKILL.md" ] && echo "$(basename "$d") ../../22mw/comandos/$(basename "$d")"; done
  fi
  if [ -d "$P/22mw/skills/plugins" ]; then   # pack de plugins (capa 22MW); crocoblocks y elementor no se conectan
    for d in "$P"/22mw/skills/plugins/*/; do [ -f "$d/SKILL.md" ] && echo "$(basename "$d") ../../22mw/skills/plugins/$(basename "$d")"; done
  fi
  if [ -d "$P/22mw/skills/general" ]; then   # skills generales de la capa 22MW (sirven en cualquier proyecto)
    for d in "$P"/22mw/skills/general/*/; do [ -f "$d/SKILL.md" ] && echo "$(basename "$d") ../../22mw/skills/general/$(basename "$d")"; done
  fi
  if [ -d "$P/skills-proyecto" ]; then   # skills propias de este proyecto (no las toca ninguna actualización)
    for d in "$P"/skills-proyecto/*/; do [ -f "$d/SKILL.md" ] && echo "$(basename "$d") ../../skills-proyecto/$(basename "$d")"; done
  fi
  if [ -n "$PERSONAL" ]; then   # skills de la carpeta personal (solo de quien la tiene)
    for d in "$P/$PERSONAL"/skills/*/; do [ -f "$d/SKILL.md" ] && echo "$(basename "$d") ../../$PERSONAL/skills/$(basename "$d")"; done
  fi
  return 0
}

# Accesos que hay ahora en una carpeta: "nombre destino"
actuales() {
  local c="$1" e
  [ -d "$c" ] && [ ! -L "$c" ] || return 0
  for e in "$c"/*; do [ -L "$e" ] && echo "$(basename "$e") $(readlink "$e")"; done
  return 0
}

QUIERO="$(deseados | sort)"
[ -n "$QUIERO" ] || { echo "ERROR: no hay ninguna skill en $P/.kilo/skills" >&2; exit 1; }
for n in $(echo "$QUIERO" | awk '{print $1}' | sort | uniq -d); do
  echo "ERROR: hay dos skills o comandos con el nombre $n. Cámbiale el nombre a uno." >&2; exit 1
done

if [ "$COMPROBAR" -eq 1 ]; then
  for c in "${CARPETAS[@]}"; do
    [ "$(actuales "$P/$c" | sort)" = "$QUIERO" ] || exit 1
  done
  exit 0
fi

for c in "${CARPETAS[@]}"; do
  dir="$P/$c"
  [ -L "$dir" ] && rm "$dir"                     # acceso antiguo a toda la carpeta de Kilo
  mkdir -p "$dir"
  for e in "$dir"/*; do [ -L "$e" ] && rm "$e"; done   # solo se quitan accesos, nunca carpetas reales
  while read -r nombre destino; do
    if [ -e "$dir/$nombre" ]; then
      echo "AVISO: $c/$nombre es una carpeta real, no se toca." >&2; continue
    fi
    ln -s "$destino" "$dir/$nombre"
  done <<< "$QUIERO"
  echo "$c: $(actuales "$dir" | wc -l | tr -d ' ') accesos"
done

# Accesos a la carpeta personal: fuera de git (local, en .git/info/exclude; el .gitignore no se toca).
if [ -n "$PERSONAL" ] && [ -e "$P/.git" ] && command -v git >/dev/null 2>&1; then
  excl="$(git -C "$P" rev-parse --git-path info/exclude)"
  case "$excl" in /*) ;; *) excl="$P/$excl" ;; esac
  mkdir -p "$(dirname "$excl")"; touch "$excl"
  while read -r nombre destino; do
    case "$destino" in "../../$PERSONAL/skills/"*) ;; *) continue ;; esac
    for c in "${CARPETAS[@]}"; do
      grep -qxF "/$c/$nombre" "$excl" || printf '%s\n' "/$c/$nombre" >> "$excl"
      if git -C "$P" ls-files --error-unmatch "$c/$nombre" >/dev/null 2>&1; then
        echo "AVISO: $c/$nombre está en git y apunta a tu carpeta personal: sácalo con git rm --cached $c/$nombre" >&2
      fi
    done
  done <<< "$QUIERO"
fi
