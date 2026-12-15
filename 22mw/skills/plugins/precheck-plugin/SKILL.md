---
name: precheck-plugin
description: Precheck antes de tocar un plugin: confirmar plugin objetivo, ruta, repo propio, rama, cambios pendientes y memoria _dev, clasificar tamaño y riesgo, y dejar el scope lock. Usar siempre antes de cualquier cambio en un plugin. Si el plugin es nuevo para ti o hace falta un inventario completo, usar auditar-plugin. Solo lectura.
---

# Precheck Plugin

Lo mínimo que hay que saber antes de tocar un plugin, y el alcance bloqueado. Sin modificar nada.

**Quién la ejecuta:** la sesión principal.

**No es una auditoría.** Mira lo justo para el cambio que viene. Para conocer un plugin entero: `auditar-plugin`.

---

## Reglas

- Solo lectura. No modificar archivos, no activar/desactivar plugins, no tocar base de datos.
- Plugin objetivo identificado; si hay ambigüedad, preguntar antes.
- Ruta esperada: `app/public/wp-content/plugins/[plugin]/`.
- No usar el repo del proyecto LMB como repo del plugin. Los plugins propios viven en `web/wp-content/plugins/[slug]/`, cada uno con su repo.
- No repetir investigación que ya esté en `No volver a investigar` de `_dev/`.
- Separar hechos confirmados, hipótesis y pendiente de validar.
- Sin evidencia: `No puedo confirmarlo con seguridad con los datos actuales`.

---

## Qué leer (solo lo necesario)

1. `_dev/contexto-activo.md` si existe.
2. Archivo principal del plugin.
3. Archivos relacionados con la tarea.
4. Git status y rama.

Ampliar a `roadmap.md` o `decisiones.md` solo si el contexto activo no basta o hay contradicción.

---

## Pasos

1. Identificar plugin objetivo.
2. Confirmar que está dentro de `app/public/wp-content/plugins/[plugin]/`.
3. Confirmar si tiene `.git/` propio dentro de su carpeta.
4. Revisar rama actual y cambios pendientes del repo del plugin.
5. Revisar archivo principal: versión y text domain.
6. Revisar si existe `_dev/` y su memoria relevante.
7. Clasificar tamaño, riesgo y modo recomendado.
8. Detectar riesgos de alcance.
9. Preparar el scope lock.

---

## Git

- `git status --short` en la carpeta del plugin. Avisar si hay muchos cambios sin commit o cambios no relacionados.
- **Rama `main`:** parar, no cambiar código, proponer rama dev (`dev-[plugin]` o `[plugin]-dev`) y esperar permiso.
- **El único repo es el del proyecto LMB:** no es el repo del plugin. Recomendar repo propio; no inicializarlo sin permiso.
- **Sin Git:** avisar como limitación.

---

## Cuándo parar

- Plugin objetivo ambiguo.
- Ruta fuera de `app/public/wp-content/plugins/`.
- Rama `main` antes de cambios.
- Cambios pendientes no relacionados que puedan mezclarse.
- Falta evidencia crítica para fijar el alcance.

---

## Relevo

Si aporta continuidad, en `_dev/contexto-activo.md` solo: plugin, ruta, rama, riesgos y scope lock.

---

## Output

```md
# Precheck
## Plugin objetivo
## Ruta
## Repo / rama / cambios pendientes
## `_dev/` y memoria detectada
## Archivos relevantes
## Clasificación
- Tamaño: pequeño / medio / grande
- Riesgo: bajo / medio / alto
- Modo recomendado: ahorro / estándar / completo
## Riesgos de alcance
## Scope lock
- Objetivo:
- Archivos exactos:
- Motivo:
- Riesgo:
- Validación:
- Rollback:
## Permiso necesario
```

---

## Frase guía

Identifica → Revisa estado → Bloquea alcance → Espera permiso.
