---
name: plan-backend-plugin
description: Planificar cambios en el backend/admin de un plugin: pantallas de ajustes, menús, tabs, formularios, switches, AJAX admin, dark/light y sistema visual reutilizable. Usar cuando el foco del cambio es la experiencia de administración. No implementa.
---

# Plan Backend Plugin

Skill especializada de backend/admin. Normalmente se encadena desde el plan acordado con el Jefe. No implementa ni modifica settings reales.

**Quién la ejecuta:** la sesión principal para el plan. Si hay uso del 22MW Admin Kit, navegación, settings o guardado, la decisión técnica la cierra el subagente `arquitecto` antes de desarrollar. El admin usa siempre el 22MW Admin Kit: se encadena `22mw-back`.

Relevo minimo: pantallas afectadas, navegacion, carga de contenido, datos, permisos, criterios y riesgos.

---

Usa esta skill antes de diseñar arquitectura o escribir código para cambios en el backend/admin de un plugin WordPress.

No sustituye al plan general del cambio (lo acuerda el Jefe): se usa cuando el foco es la experiencia de administración, pantallas de ajustes, navegación interna, UI, formularios, AJAX admin o sistema visual del panel.

---

## Objetivo

Convertir una idea de backend/admin en un alcance claro, seguro y ejecutable, separando diseño de interfaz, flujo de administración, datos, permisos y riesgos técnicos.

---

## Reglas

- No programar.
- No mezclar frontend público con backend/admin salvo que el usuario lo pida explícitamente.
- No cambiar lógica funcional del plugin si el objetivo es solo interfaz de administración.
- AJAX: lo fija el 22MW Admin Kit, guardar y actuar sin recargar siempre que se pueda ([punto 7](../22mw-back/22mw-framework-kit/README.md#7-ajax-todo-lo-que-se-pueda-sin-recargar), vía `22mw-back`).
- No tocar settings reales, base de datos ni permisos sin plan y permiso explícito.
- Mantener cambios por fases pequeñas.
- Separar visual, arquitectura, implementación y QA.
- Backend/admin no trivial: `arquitecto` → `desarrollador` → `validar-cambio` → la sesión principal consolida.
- Si hay uso del 22MW Admin Kit, estructura de navegación, settings o guardado, el `arquitecto` cierra la decisión antes de desarrollar.
- Si el plugin ya tiene `_dev/` y se cierran decisiones, prioridades o roadmap, consolidar memoria operativa solo dentro de `_dev/`.
- Si se usan fases o bloques con códigos (`B1`, `A1`, `QA1`, etc.), deben quedar definidos en tabla consultable dentro de `_dev/roadmap.md` y reflejados en `_dev/visual.html`.
- No usar códigos en respuestas si no existen o no se acaban de registrar en `_dev/roadmap.md`.

---

## Analizar

- Qué pantalla o área admin se quiere mejorar.
- Qué problema de administración resuelve.
- Quién usa el backend: administrador, editor, cliente, soporte o equipo interno.
- Qué secciones, menús o tabs existen actualmente.
- Qué campos, formularios, switches, editores o acciones aparecen.
- Qué datos se leen o guardan.
- Qué permisos/capabilities protegen cada acción.
- Si hay nonces, sanitización y escaping adecuados.
- Si hay AJAX admin o si debe añadirse.
- Si hay dependencias como WooCommerce, CodeMirror, WP Editor u otros plugins.
- Si el sistema visual debe ser reutilizable en otros plugins.

---

## Decisiones de UI admin

Definir siempre:

- Navegación: la fija el 22MW Admin Kit ([punto 4](../22mw-back/22mw-framework-kit/README.md#4-estructura-de-la-pantalla), vía `22mw-back`).
- Carga de contenido: sin recargar siempre que se pueda ([punto 7](../22mw-back/22mw-framework-kit/README.md#7-ajax-todo-lo-que-se-pueda-sin-recargar)).
- Día y noche: lo hace el kit, con el botón de la cabecera y la elección recordada en el navegador; con qué modo se abre se elige con `theme` en `setup()` ([punto 10](../22mw-back/22mw-framework-kit/README.md#10-modo-día-y-modo-noche)).
- Componentes: header, menú, cards, formularios, switches, botones, avisos, editores.
- Densidad visual: compacta, estándar o amplia.
- Fallback si falla JS/AJAX.

---

## Seguridad WordPress admin

Revisar siempre:

- Capability check para ver y guardar ajustes.
- Nonces en formularios y acciones AJAX.
- Sanitización por tipo de campo.
- Escaping en toda salida admin.
- Acciones AJAX registradas solo para usuarios autenticados si son admin.
- No exponer datos sensibles en respuestas AJAX.
- Mensajes de error seguros y claros.

---

## Casos límite

Revisar siempre:

- Usuario sin permisos.
- Nonce caducado.
- AJAX falla o devuelve error.
- JS desactivado o bloqueado.
- Datos incompletos o inválidos.
- Guardado parcial.
- Cambio repetido de sección o doble submit.
- WooCommerce u otro plugin dependiente inactivo.
- Editor CodeMirror/WP Editor no disponible.
- Pantalla móvil o admin estrecho.
- Multisitio si aplica.

---

## Output

```md
# Plan Backend Plugin

## Objetivo

## Usuario administrador afectado

## Problema que resuelve

## MVP

## Alcance incluido

## Alcance excluido

## Pantallas o secciones admin afectadas

## Navegación propuesta

## Carga de contenido

## Sistema visual

## Dark/light

## Formularios, switches y componentes

## Datos necesarios

## Permisos y seguridad

## Reglas de negocio admin

## Casos límite

## Criterios de aceptación

## Riesgos

## Pendientes de decisión

## Plan operativo con códigos, si aplica

| Código | Nombre | Estado | Prioridad | Qué contiene | Pantallas/archivos probables | Validación prevista | Bloqueos |
|---|---|---|---|---|---|---|---|
```

---

## Flujo

Para cambios de backend/admin medianos o grandes:

1. Subagente `arquitecto`: estructura, uso del 22MW Admin Kit (`22mw-back`), navegación, datos, seguridad y riesgos.
2. Subagente `desarrollador`: solo el alcance aprobado, con `implementar-incremento` (LMB).
3. `validar-cambio`: visual, guardado, navegación, responsive y regresiones cercanas.
4. La sesión principal consolida memoria con `gestionar-memoria`: `roadmap.md`, `decisiones.md` y `visual.html`.

Si se usan códigos de plan (`B1`, `A1`, `QA1`…), quedan en tabla en `_dev/roadmap.md` y reflejados en `_dev/visual.html`. Lo no aprobado va a `Futuro` o `Pendiente de decisión`.

---

## Frase guía

Admin real → Pantallas → Datos → Seguridad → UI → AJAX solo si aporta.
