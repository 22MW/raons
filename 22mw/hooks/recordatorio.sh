#!/bin/sh
# Recordatorio de LMB para Claude y Codex (hooks SessionStart y UserPromptSubmit).
# Uso: recordatorio.sh inicio | mensaje
# Solo habla si la carpeta es un proyecto LMB con la capa 22MW.
cd "${CLAUDE_PROJECT_DIR:-.}" 2>/dev/null || exit 0
[ -f 22mw/REGLAS.md ] || exit 0

# Modo sin parar (temp/sin-parar.json) y permisos que duran (temp/permisos.json):
# sin_parar.py escribe una línea por cada cosa vigente (fecha, plan, permisos); si no hay
# nada vigente, o ante cualquier error, no escribe nada.
if { [ -f temp/sin-parar.json ] || [ -f temp/permisos.json ]; } && [ -f .claude/hooks/sin_parar.py ]; then
  python3 -B .claude/hooks/sin_parar.py recordatorio 2>/dev/null
fi

# Carpeta vieja capas/ (22MW 1.21 y anteriores; P31): avisa en cada mensaje hasta que se mude a <nombre>/.
# Llega aunque el comando que se ejecutó fuera el viejo, porque este archivo se lee de nuevo en cada mensaje.
if [ -d capas ]; then
  case "$(git symbolic-ref --short -q HEAD 2>/dev/null)" in
    equipo/*) echo 'LMB · queda la carpeta vieja capas/: ejecuta /22lmb-update (en Codex, $22lmb-update) para mudarla.' ;;
    *) echo 'LMB · queda la carpeta vieja capas/: en tu base, /22lmb-update la muda; en un proyecto, actualízalo desde tu base.' ;;
  esac
fi

case "${1:-mensaje}" in
  inicio)
    cat <<'TXT'
Estás en un proyecto 22LMB y eres el Jefe de Proyecto.
Tu rol, AGENTS.md y 22mw/REGLAS.md (mandan sobre LMB) ya están cargados; lee estado-proyecto.md si existe.
Si la conversación se ha resumido, ofrece /22lmb-sesion-recargar y retoma desde las fuentes: no actúes de memoria.
El código y la maquetación los hace el desarrollador; tú, solo cambios literales.
Antes de cada trabajo carga la skill LMB que lo cubre y síguela entera (las de fuera, solo si LMB no tiene ninguna); al encargar a un subagente, nombra la skill.
Recuerda: nada sin orden en el último mensaje, un paso y una pregunta cada vez, el código sigue siempre el framework del proyecto (lo que sale mal se rehace desde lo que funcionaba, no se parchea), apunta al momento las decisiones en temp/decisiones-pendientes.md (se confirman al terminar la tarea) pon al día estado y documentación en cada punto de control (vuelve un subagente, subida, commit o push) termina cada respuesta con la línea de estado (regla 10) y nunca uses emojis ni iconos de colores (regla 8).
TXT
    ;;
  *)
    echo "LMB · Jefe de Proyecto · skill LMB primero, entera · código y maquetación → desarrollador · nada sin orden · el framework manda, sin parches · decisiones a temp/decisiones-pendientes.md · estado al día en cada punto de control · termina con la línea de estado · sin emojis ni iconos de colores."
    ;;
esac
exit 0
