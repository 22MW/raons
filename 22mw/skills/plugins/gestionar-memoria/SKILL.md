---
name: gestionar-memoria
description: Crear, revisar, actualizar o consolidar la memoria _dev de un plugin: contexto activo, roadmap, decisiones, release notes y vista visual. Usar al empezar una tarea con continuidad, al cerrar una tarea o decisión, tras un release, o cuando el usuario pide memoria. Las plantillas están en references/.
---

# Gestionar Memoria

Memoria breve, humana y útil para no repetir investigación. La regla base de `_dev/` está en «Regla base de `_dev/`», al final; aquí está el procedimiento. `_dev/` es la memoria **del plugin**; la del proyecto LMB sigue en `estado-proyecto.md` y `00-proyecto/decisiones.md`.

**Quién la ejecuta:** la sesión principal.

---

## Reglas

- Solo la carpeta `_dev/` del plugin objetivo. No mezclar memoria de varios plugins.
- No guardar secretos, claves, tokens, dumps ni datos privados.
- No convertir memoria en documentación pública.
- Actualizar archivos existentes antes de crear nuevos.
- No crear `_dev/` sin permiso, salvo petición explícita.
- `_dev/` nunca entra en ZIP, release ni deploy.
- No guardar como hecho algo no verificado. Lo no aprobado va a `Futuro` o `Pendiente de decisión`.
- No repetir investigación marcada en `No volver a investigar`.
- No escribir en muchos archivos por rutina.

---

## Archivos y prioridad de escritura

| # | Archivo | Uso |
|---|---|---|
| 1 | `contexto-activo.md` | Tarea activa. Primera lectura. Lo actual arriba. Se reescribe al iniciar y se limpia al cerrar |
| 2 | `roadmap.md` | Pendientes futuros, bloqueos y planes con códigos aprobados |
| 3 | `decisiones.md` | Decisiones permanentes o descartes que no se reabren sin evidencia |
| 4 | `CHANGELOG.md` / `readme.txt` (raíz del plugin) | Cambios de versión, push dev o release |
| 5 | `departamentos/[área].md` | Solo investigación grande o relevo duradero |
| — | `visual.html` | Vista opcional para QA, release o estado humano. Sin recursos remotos |
| — | `estado.md` | Snapshot estable opcional, no es memoria principal |

Áreas para `departamentos/`: `funcional`, `arquitectura`, `desarrollo`, `debug`, `qa-seguridad`, `release`, `soporte`, `documentacion`, `comercial`.

---

## Plantillas

En `references/`, junto a esta skill. Copiar y rellenar; no crear desde cero.

| Plantilla | Destino |
|---|---|
| `contexto-activo.md` | `_dev/contexto-activo.md` |
| `roadmap.md` | `_dev/roadmap.md` |
| `decisiones.md` | `_dev/decisiones.md` |
| `estado.md` | `_dev/estado.md` |
| `departamento.md` | `_dev/departamentos/[área].md` |
| `riesgos.md` | `_dev/tecnico/riesgos.md` |
| `tecnico-hooks.md` | `_dev/tecnico/hooks.md` |
| `visual.html` | `_dev/visual.html` |
| `estado-plugin-informe.md` | Informe puntual de auditoría, no memoria viva |

---

## Durante una tarea

- Hallazgos nuevos: arriba, en la sección actual.
- Bloqueos y pendientes: en su sección.
- Relevo para el siguiente paso: en «Relevo mínimo».
- En la conversación, solo una línea: «Actualizado `_dev/contexto-activo.md`». El contenido se revisa en el archivo.

---

## Al cerrar una tarea

- Pendientes futuros a `roadmap.md`.
- Decisiones permanentes a `decisiones.md`.
- Cambios de versión a `CHANGELOG.md`/`readme.txt`.
- Vaciar o reescribir `contexto-activo.md` para la próxima tarea.

Si durante la conversación se cierra un roadmap, una prioridad, una decisión funcional o un criterio de aceptación en un plugin que ya tiene `_dev/`, se consolida sin pedir permiso adicional, siempre que solo se escriba en `_dev/` y no implique código, settings reales, base de datos, pruebas con efecto, commit, push, release ni deploy.

---

## Consolidar

- Hechos estables a `No volver a investigar`.
- Sacar lo cerrado de urgente.
- Mantener solo bloqueos reales.
- Marcar hipótesis como hipótesis.
- Eliminar duplicados evidentes, sin borrar decisiones importantes.

Si el plugin está en QA, validación o pre-release, `visual.html` incluye checklist QA con estados.

---

## Output

```md
# Memoria
## Plugin objetivo
## Archivos leídos
## Archivos actualizados
## Estado resumido
## Urgente / Recomendado / Futuro
## No volver a investigar
## Próximo paso
```

---

## Frase guía

Leer memoria → Trabajar mínimo → Actualizar nota → No repetir investigación.

## Regla base de `_dev/`

`_dev/contexto-activo.md` es el documento temporal de la tarea activa.

- Leer primero si existe. Empezar limpio o reescribir al iniciar una tarea nueva.
- Guardar solo lo mínimo para continuar: confirmado, descartado, pendiente, siguiente paso e instrucciones vigentes.
- No guardar razonamiento interno, historial largo, secretos ni datos privados.
- Al cerrar la tarea: limpiar o dejar listo para la próxima; lo pendiente real a `roadmap.md`; las decisiones estables a `decisiones.md`; los cambios de versión a `CHANGELOG.md` y `readme.txt` (raíz del plugin).

Prioridad de escritura: `contexto-activo.md` → `roadmap.md` → `decisiones.md` → `visual.html` (si el plugin lo mantiene) → `departamentos/*.md` (solo investigación grande o relevo duradero). No escribir en muchos archivos por rutina.
