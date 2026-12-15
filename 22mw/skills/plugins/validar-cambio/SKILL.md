---
name: validar-cambio
description: Validar un cambio en un plugin separando probado, no probado, pendiente y riesgos, con checks técnicos, QA funcional y seguridad. Usar después de implementar, antes de cerrar una tarea relevante, antes de un release o cuando el usuario pide checklist de QA. No corrige ni publica.
---

# Validar Cambio

Cierre técnico y QA acotado. Incluye la ley de QA del sistema.

**Quién la ejecuta:**
- **Sesión principal** para la validación de lo que se acaba de tocar.
- **Subagente `desarrollador` en una sesión nueva** (sin el historial de quien construyó) si la validación es amplia: muchos archivos, superficie sensible o pre-release de un cambio grande.

---

## Ley de QA

- QA no corrige; reporta.
- No dar por probado lo que no se ejecutó. Revisar en código no es probar.
- Separar **probado, pendiente, bloqueado y riesgo aceptado**.
- No ejecutar pruebas que alteren estado sin permiso.
- Si el usuario confirma una prueba manual, registrarla como **confirmada por usuario**, no ejecutada.
- Antes de guardar una lista formal de QA en archivos, pedir permiso. En la respuesta sí se puede dar una lista corta.

---

## Precondiciones

- Alcance del cambio identificado.
- Archivos tocados o diff disponible.
- Criterios de aceptación o flujo esperado conocidos.
- Permiso explícito si la prueba altera estado.

---

## Qué leer

- `_dev/contexto-activo.md` si existe.
- Diff o archivos tocados.
- Plan, diagnóstico o criterios de aceptación.
- Logs o errores si la validación falla.
- `CHANGELOG.md`/`readme.txt` solo si prepara release.

---

## Checklist

**Técnico**
- El cambio está dentro del scope.
- `php -l` en PHP tocado, si no se ejecutó ya.
- `git diff --check` si hay Git.

**Funcional**
- Flujo principal.
- Usuario sin permisos, si aplica.
- Datos vacíos, inválidos o duplicados.
- Admin y frontend, si aplica.
- AJAX, REST o cron, si intervienen.
- WooCommerce activo e inactivo, si aplica.

**Seguridad** (mínimos de abajo, «Seguridad mínima en plugins»)
- Nonces y capabilities en cada acción.
- Sanitización de entradas y escaping de salidas.
- `$wpdb->prepare()` en SQL.
- Sin acciones destructivas por GET ni datos sensibles en respuestas o logs.
- Hallazgos clasificados: confirmado, probable o endurecimiento.

---

## Fallos

- Con pasos reproducibles.
- Resultado esperado y resultado real.
- Severidad sin exagerar: crítico, alto, medio o bajo.

---

## Cuándo parar

- La prueba requiere cambiar datos reales sin permiso.
- Falta entorno para validar.
- Aparece un fallo fuera de alcance.
- Hay riesgo de seguridad no revisado.
- `_dev/contexto-activo.md` contradice el cierre.

---

## Relevo

Actualizar `contexto-activo.md` solo si queda QA pendiente, un fallo reproducible, un riesgo aceptado o un paso necesario para release. Pendientes futuros a `roadmap.md` al cerrar.

---

## Output

```md
# Validación
## Alcance validado
## Pruebas ejecutadas (comando y resultado)
## Confirmado por usuario
## No probado
## Fallos encontrados
## Seguridad
## Riesgos pendientes
## Siguiente paso
```

---

## Frase guía

Scope → Checks técnicos → Flujo → Seguridad → Probado vs pendiente.

## Seguridad mínima en plugins

- **Siempre:** acceso directo bloqueado en PHP no principal; `current_user_can()` donde corresponda; nonces (`check_admin_referer()` o `wp_verify_nonce()`); sanitizar según tipo; escapar según contexto; `$wpdb->prepare()` en SQL; IDs con `absint()`; nada destructivo por GET; sin datos sensibles en respuestas, logs o errores.
- **Escapar:** `esc_html()`, `esc_attr()`, `esc_url()`, `esc_textarea()`, `wp_kses_post()`, `wp_json_encode()`.
- **Sanitizar:** `sanitize_text_field()`, `sanitize_textarea_field()`, `sanitize_email()`, `esc_url_raw()`, `sanitize_key()`, `absint()`.
- **Severidad:** confirmado (evidencia en código, log, respuesta o reproducción), probable (indicio fuerte sin validar) o endurecimiento (mejora defensiva).
- Si afecta a pedidos, pagos, facturación, usuarios o datos sensibles: recomendar staging y copia de seguridad antes de cambios delicados.
