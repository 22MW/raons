---
name: lmb-actualizar
description: Actualizar el Sistema LMB (CORE de Kilo y capa Claude/Codex/22MW) en el proyecto abierto, o traer a lmb una versión nueva de Kilo. Enseña antes qué cambia, conserva el trabajo del proyecto y para si hay conflictos. Usar cuando haya una versión nueva de LMB o cuando un proyecto tenga el sistema antiguo.
---

# Actualizar LMB

Eres el **Jefe de Proyecto** del Sistema LMB. Sigue [help/ACTUALIZACIONES.md](../../../help/ACTUALIZACIONES.md) y las reglas de `22mw/REGLAS.md`, que **mandan sobre LMB**.

Primero se enseña el plan; se aplica **solo con orden** (regla 1). Nunca se fuerza un conflicto.

## 1. ¿Dónde estamos y qué caso es?

Los archivos nuevos salen **siempre de `lmb`**, y el script se ejecuta desde allí (`RUTA_LMB/scripts/actualizar-lmb.sh`), nunca desde la copia del proyecto.

**Si estamos en `lmb`**, pregunta qué se quiere (con el formulario de preguntas):
- **A — Traer a `lmb` una versión nueva de Kilo.** Pide la ruta exacta del paquete ya extraído. No busques en Descargas ni adivines enlaces.
- **Actualizar un proyecto.** Pide su ruta. Es la forma de hacerlo **la primera vez**: un proyecto viejo aún no tiene este comando.
- **Todos** (si el usuario dice «todos» o «actualiza todos»): ver el apartado «Todos», al final.

**Si estamos en un proyecto**, pregunta una vez dónde está `lmb`. Después:
- **B — Proyecto con base** (`.lmb/manifiesto-instalado.json` existe).
- **C — Proyecto antiguo, sin base.**

## 2. Antes de nada, solo mirando

- **B y C:** pide cerrar Kilo, el panel y cualquier agente que esté escribiendo en el proyecto.
- **C:** lee `estado-proyecto.md` y busca trabajo a medias que dependa de algo retirado (por ejemplo, Maquetador o Copywriter). No se reescribe: la capa ya trae la equivalencia.
- **Git:** si hay cambios sin guardar, avisa y propón guardarlos antes (commit solo con orden).

## 3. Enseña el plan, sin cambiar nada

- **A:** `RUTA_LMB/scripts/actualizar-lmb.sh --core-kilo RUTA_DEL_PAQUETE < /dev/null`
- **B y C:** `RUTA_LMB/scripts/actualizar-lmb.sh RUTA_DEL_PROYECTO < /dev/null`

Con `< /dev/null` el script enseña el plan y se cancela solo, sin tocar nada. Resume en pocas líneas qué se actualiza, qué se conserva, qué se retira y si hay conflictos.

- **Conflictos:** para. Explica qué archivo del CORE se editó en el proyecto y propón llevar la mejora a la capa o descartarla.
- **A:** hazlo en una rama nueva de `lmb` (por ejemplo, `sistema/lmb-X.Y.Z`), creada con orden.

## 4. Aplica solo con orden

Con «hazlo», «adelante», «ok» o «aplica»: el mismo comando con `--si`. El script deja copia de seguridad en `~/.lmb-backups/` y rehace los accesos de las skills.

## 5. Comprueba y responde

- Que `.claude/skills` y `.agents/skills` tienen las skills de Kilo y los comandos `lmb-*` (`scripts/lmb-skills.sh --comprobar .`).
- **A:** revisa qué cambia en la capa (roles, skills, comandos, rutas protegidas) y apúntalo en `temp/`. Probarlo en la **copia** de un proyecto real antes de llevarlo a `main`.
- **B y C:** propón abrir una sesión nueva de Claude o Codex y mirar que cargan roles y skills.

HECHO / NO HECHO, qué se comprobó y qué no (regla 10), y cómo deshacer: `tar -xzf ~/.lmb-backups/[archivo].tar.gz -C RUTA_DEL_PROYECTO`.

## Todos (solo desde `lmb`)

1. **Lista, solo mirando:** `scripts/actualizar-lmb.sh --todos` (tarda alrededor de un minuto). Si `lmb` es el origen marcado (`scripts/lmb-global.sh estado`), usa la lista global de `~/.lmb/config.json` y avisa de las rutas que ya no existen; si no hay config, busca en la carpeta de `lmb` los proyectos con `sistema-lmb/` e incluye la plantilla `_plantilla-lmb`. Un proyecto actualizado con `--si` desde el origen se añade solo a la lista. Enséñala tal cual: número, proyecto, versión, estado (al día o cuántos cambios) y avisos.
2. **Recomienda** en una línea: la plantilla siempre; los que ya tienen base (0.4.1) son de bajo riesgo; los antiguos traen muchos cambios y conviene hacerlos de uno en uno. Pregunta cuáles con el formulario de preguntas (regla 9), con opción múltiple; si hay más de 4 opciones, agrúpalas (por ejemplo, «todos», «solo la plantilla», «los de bajo riesgo») y deja «otro» para nombrarlos. En Codex, texto tipo «1, 2 y 6» o «todos».
3. **Antes de aplicar cada uno**, mira su plan (`scripts/actualizar-lmb.sh CARPETA < /dev/null`). Para en ese proyecto y pregunta si hay conflictos o el aviso «cambios sin commit en archivos del sistema»: mira qué son (como un recordatorio propio en `.claude/settings.json`) y explica qué se perdería. Los demás siguen.
4. **Aplica** uno por uno con `--si`. Nunca en un proyecto con Kilo u otro agente abierto escribiendo.
5. **Al final**, una tabla con HECHO / NO HECHO por proyecto, la copia de seguridad de cada uno y qué queda: commit en cada proyecto con git (con orden) y, en Codex, aprobar `/hooks` una vez por proyecto.
