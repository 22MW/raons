---
name: 22mw-back
description: El admin (backend) de los plugins 22MW usa siempre el 22MW Admin Kit, con copia maestra en lmb. Usar al crear, rediseñar o cambiar pantallas de administración de un plugin 22MW, al llevar el kit a un plugin o al mejorar el kit. Planifica y fija las reglas; no implementa.
---

# 22MW-BACK

El admin de los plugins 22MW se hace siempre con el **22MW Admin Kit**. No hay otro sistema visual de admin.

**Quién la ejecuta:** la sesión principal para el plan. Las decisiones técnicas (pantallas, piezas, AJAX, seguridad admin y límites del piloto) las cierra el subagente `arquitecto`; la aplicación al plugin, el subagente `desarrollador` con `implementar-incremento` (LMB); y la validación, `validar-cambio` (subagente `desarrollador` en una sesión nueva si es amplia).

Normalmente se encadena desde el plan acordado con el Jefe o desde `plan-backend-plugin`. No aplicar a frontend público salvo petición explícita.

Relevo mínimo: plugin, pantallas, versión del kit, piezas que faltan, AJAX, seguridad admin, fases y criterios.

---

## La fuente: el README del kit

Todo lo del kit está en [22mw-framework-kit/README.md](22mw-framework-kit/README.md). Esta skill no lo repite: se lee allí.

| Para | Apartado del README |
|---|---|
| Qué trae la carpeta | [1. Qué hay en la carpeta](22mw-framework-kit/README.md#1-qué-hay-en-la-carpeta) |
| Reglas de diseño | [2. Reglas de diseño](22mw-framework-kit/README.md#2-reglas-de-diseño-2026-12-12) |
| Qué sí y qué no | [3. Qué sí y qué no](22mw-framework-kit/README.md#3-qué-sí-y-qué-no) |
| Cabecera, menú, paneles, móvil, pantalla sin menú | [4. Estructura de la pantalla](22mw-framework-kit/README.md#4-estructura-de-la-pantalla) |
| Piezas y sus ayudantes de `VF_Admin_Kit` | [5. Las piezas](22mw-framework-kit/README.md#5-las-piezas) |
| Comportamiento (`vfKit`) | [6. Comportamiento](22mw-framework-kit/README.md#6-comportamiento-vfkit) |
| AJAX | [7. AJAX](22mw-framework-kit/README.md#7-ajax-todo-lo-que-se-pueda-sin-recargar) |
| Usarlo en un plugin | [8. Usarlo en otro plugin](22mw-framework-kit/README.md#8-usarlo-en-otro-plugin) |
| Otra marca | [9. Otra marca](22mw-framework-kit/README.md#9-otra-marca-colores-nombre-versión-y-logo) |
| Día y noche | [10. Modo día y modo noche](22mw-framework-kit/README.md#10-modo-día-y-modo-noche) |
| Pieza nueva | [11. Añadir una pieza nueva](22mw-framework-kit/README.md#11-añadir-una-pieza-nueva) |
| Nombres antiguos de VFWoo | [12. Nombres del plugin de hoy y nombres del kit](22mw-framework-kit/README.md#12-nombres-del-plugin-de-hoy-y-nombres-del-kit) |

Cómo se ve cada pieza: el [catálogo](22mw-framework-kit/catalogo.html). Si una pantalla no se parece al catálogo, la pantalla está mal.

---

## Copia maestra

- **La copia maestra del kit está en `22mw/skills/plugins/22mw-back/22mw-framework-kit/`**, en `lmb`. Los plugins llevan copias.
- **Nombre de la carpeta:** en `lmb` se llama `22mw-framework-kit/`; en el plugin se copia con el nombre `22mw-admin-kit/`.
- **Una pieza que falta o una mejora se hace primero en el kit maestro de `lmb`**, siguiendo el [punto 11](22mw-framework-kit/README.md#11-añadir-una-pieza-nueva): catálogo regenerado y versión del kit subida. Después se copia a los plugins.
- **Nunca se cargan archivos desde `22mw/` en runtime.** Cada plugin carga su propia copia.
- **Si un plugin tiene una copia más nueva que la maestra, se trae primero a `lmb`** y desde ahí pasa a los demás.

## Llevar el kit a un plugin

Como dice el [punto 8](22mw-framework-kit/README.md#8-usarlo-en-otro-plugin):

1. Copiar la carpeta maestra al plugin con el nombre `22mw-admin-kit/`, **sin `example/` ni los `catalogo*.html`**.
2. `require_once` de [admin-kit.php](22mw-framework-kit/admin-kit.php) y `VF_Admin_Kit::setup()` con `base_url`, `pages` y `labels` (los textos los pasa el plugin, ya traducidos).
3. Cargar el archivo pronto (al cargarse el plugin) y usar la clase después (`admin_init`, `admin_menu`…).
4. Varias copias del kit en la misma web: gana la de versión más alta.
5. Otra marca: solo las variables que cambian, en el CSS del plugin, después del kit ([punto 9](22mw-framework-kit/README.md#9-otra-marca-colores-nombre-versión-y-logo)). No se toca `admin-kit.css` en el plugin.

---

## Reglas de seguridad

Antes de implementar:

- Confirmar capabilities.
- Confirmar nonces.
- Confirmar sanitización por campo.
- Confirmar escaping en admin.
- Confirmar que AJAX no expone datos sensibles.
- Confirmar que no se cambian opciones reales fuera de scope.

En AJAX: `wp_ajax_*` solo para usuarios autenticados, y en cada acción nonce, permiso y respuesta, en ese orden ([punto 7](22mw-framework-kit/README.md#7-ajax-todo-lo-que-se-pueda-sin-recargar)).

---

## Flujo

- La sesión principal clasifica el modo y confirma si la tarea supera un ajuste menor.
- Subagente `arquitecto`: pantallas, piezas del kit que se usan, piezas que faltan, AJAX, seguridad admin y límites del piloto.
- Subagente `desarrollador`: copia el kit al plugin, escribe las pantallas con los ayudantes y, si hace falta, la marca en el CSS del plugin. Una pieza que falta va antes al kit maestro.
- `validar-cambio`: criterios de aceptación de abajo, guardados, CodeMirror/WP Editor si aplica y que no haya estilos nativos rotos.
- `preparar-release` solo si hay versión, changelog, ZIP, tag o publicación.
- La sesión principal actualiza `roadmap.md` y `visual.html` cuando cambian fases visuales (`gestionar-memoria`).

## Fases

1. **Kit en el plugin:** copiar y cargar (punto 8). Marca, si cambia (punto 9).
2. **Piezas que faltan:** al kit maestro de `lmb` (punto 11) y de ahí al plugin.
3. **Pantallas:** adaptar las pantallas reales con los ayudantes. Mantener los settings existentes.
4. **AJAX:** guardar y actuar sin recargar con `vfKit.ajax` o `data-vf-ajax` (punto 7). Validar guardado y seguridad.

---

## Criterios de aceptación

- La pantalla se parece al [catálogo](22mw-framework-kit/catalogo.html).
- Cada pieza sale de su ayudante de `VF_Admin_Kit`; nada de HTML de pieza a mano, colores, tamaños ni `style=""` fuera de las variables `--vf-*` (punto 3).
- Ventanas, mensajes, confirmaciones y llamadas al servidor solo con `vfKit` (punto 6).
- Día y noche funcionan (punto 10).
- En tablet y móvil, sin desplazamiento horizontal (punto 4).
- El CSS del plugin no copia estilos del kit: solo cambia variables.
- El kit del plugin es copia de la maestra, sin `example/` ni `catalogo*.html`, y nada se carga desde `22mw/`.

---

## Plantilla del plan

```md
# Plan 22MW-BACK

## Objetivo admin

## Plugin piloto

## Versión del kit (maestra y del plugin)

## Pantallas afectadas

## Piezas del kit que se usan

## Piezas que faltan (van al kit maestro)

## AJAX admin

## Marca y día/noche (si cambia algo)

## Seguridad WordPress admin

## Fases de implementación

## Criterios de aceptación

## Riesgos

## Pendientes de decisión
```
