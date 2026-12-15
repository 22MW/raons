---
name: diagnosticar-bug
description: Diagnosticar un error, warning, fatal, regresión o comportamiento inesperado en un plugin hasta su causa, sin aplicar cambios. Usar ante cualquier fallo antes de tocar código. Propone el fix mínimo, pero no lo aplica.
---

# Diagnosticar Bug

Causa raíz o hipótesis probable, con evidencia. Incluye la ley de debug del sistema.

**Quién la ejecuta:** la sesión principal, porque suele necesitar tus pasos de reproducción y tus logs. No se lanza una cadena de subagentes por cada bug: la seguridad y la arquitectura se revisan aquí mismo (mínimos en «Seguridad mínima en plugins» de `validar-cambio`). Solo si el diagnóstico exige leer mucho código se apoya en el subagente `desarrollador`, en una sesión nueva.

---

## Ley de debug

- Diagnóstico antes de fix. Todo error no diagnosticado pasa por aquí antes de `implementar-incremento` (LMB).
- No inventar causa ni solución. Síntoma no es causa raíz.
- No tapar errores con silencios.
- No refactorizar ni corregir hallazgos secundarios.
- No modificar código, ni siquiera para instrumentar, sin permiso.
- No pedir pruebas repetidas al usuario sin revisar antes la causa probable disponible.
- Sin evidencia: `No puedo confirmarlo con seguridad con los datos actuales`, y pedir **solo** el dato que desbloquea.
- Instrumentación temporal solo si aporta evidencia y con permiso.

---

## Información mínima

Pedir solo lo necesario:

- Mensaje exacto del error.
- Pasos para reproducir.
- Versión del plugin, de WordPress y de PHP si afectan.
- WooCommerce activo y versión, si aplica.
- Tema activo si afecta al frontend.
- Plugins relacionados.
- Logs relevantes.
- Entorno: local, staging o producción.

---

## Dónde mirar

- `_dev/contexto-activo.md` y `No volver a investigar`.
- `wp-content/debug.log`, logs PHP o `error.log`.
- Consola del navegador y Network (AJAX/REST).
- Cron si hay tareas programadas.
- Logs de WooCommerce si aplica.
- Base de datos solo si el error depende de datos, en solo lectura.

Entorno y MCP: skill `verificar-wordpress` (LMB).

---

## Secuencia

1. Entender el error.
2. Reproducir o pedir pasos.
3. Localizar símbolos y archivos afectados.
4. Leer el flujo real.
5. Identificar causa probable.
6. Proponer descarte rápido.
7. Revisar si el fix toca **seguridad** (permisos, nonces, SQL, datos sensibles, superficie pública) o **arquitectura** (hooks, estructura, AJAX/REST, cron, datos, compatibilidad). Si es así, indicarlo en el fix propuesto.
8. Proponer fix mínimo.
9. Esperar permiso. El fix se aplica con `implementar-incremento` (LMB) y se cierra con `validar-cambio`.

---

## Relevo

En `contexto-activo.md` solo: síntoma, causa confirmada o hipótesis, archivos implicados, descartes y fix mínimo propuesto. Si deja aprendizaje que no debe reinvestigarse, a `No volver a investigar`.

---

## Output

```md
# Diagnóstico
## Error
## Contexto (entorno, versiones)
## Hechos confirmados
## Hipótesis probable
## Archivos implicados
## Descartes
## Toca seguridad / arquitectura
## Fix mínimo propuesto
## Validación necesaria
## Información pendiente
## No volver a investigar
```

---

## Frase guía

Error → Reproducción → Flujo real → Causa → Fix mínimo → Permiso.
