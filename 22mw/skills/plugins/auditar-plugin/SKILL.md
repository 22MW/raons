---
name: auditar-plugin
description: Auditoría de un plugin existente: inventario técnico completo (estructura, versión, dependencias, hooks, AJAX, REST, cron, memoria _dev) y riesgos visibles. Usar al traer un plugin hecho, cuando es desconocido o lleva tiempo sin tocarse, o cuando se pide su estado amplio. Para un cambio concreto basta precheck-plugin. Solo lectura.
---

# Auditar Plugin

Inventario técnico de un plugin y sus riesgos, sin modificarlo.

**Quién la ejecuta:** la sesión principal. En un plugin grande, se puede delegar en el subagente `desarrollador` en una sesión nueva, sin el historial de quien construyó.

**No sustituye al precheck.** Una auditoría se hace una vez al conocer el plugin; el precheck, antes de cada cambio.

---

## Reglas

- Solo lectura. No corregir hallazgos, no refactorizar.
- No crear documentación sin permiso explícito.
- No asumir dependencias no confirmadas.
- No repetir investigación que ya esté en `No volver a investigar` de `_dev/`.
- Separar hechos, hipótesis y recomendaciones. No presentar conclusiones como definitivas sin evidencia.
- Sin evidencia: `No puedo confirmarlo con seguridad con los datos actuales`.

---

## Qué revisar

- Ruta dentro de `app/public/wp-content/plugins/`.
- Archivo principal y cabecera: versión, text domain, requisitos.
- Dependencias WordPress, WooCommerce u otros plugins.
- Carpetas `includes/`, `assets/`, `templates/`, `languages/`, `tests/`.
- CSS y JS en `assets/`.
- Hooks principales, AJAX, REST, cron y settings.
- Funciones o helpers existentes.
- Seguridad visible.
- `readme.txt`, `README.md`, `CHANGELOG.md`, `composer.json`, `package.json`.
- `_dev/`: `contexto-activo.md`, `estado.md`, `roadmap.md`, `decisiones.md`.
- Git: repo propio, rama y cambios pendientes.
- Logs, configuración o MCP, solo si aportan evidencia (`verificar-wordpress` (LMB)).

---

## Riesgos a detectar

- Lógica duplicada o funciones muy largas.
- Acceso directo no bloqueado.
- Entradas sin sanitizar, salidas sin escapar.
- Nonces o capabilities ausentes.
- SQL sin `prepare()`.
- Dependencias no documentadas.
- Versionado desactualizado.
- `_dev/` mezclado o ausente.
- Plugin fuera de `app/public/wp-content/plugins/`.
- Estilos inline o `<style>` desde PHP sin justificación.
- Node.js añadido sin build real.

Detectar riesgos **sin corregirlos**.

---

## Relevo

Los hechos estables pasan a `No volver a investigar` de `_dev/` (`gestionar-memoria`), para no auditar dos veces lo mismo. Los riesgos que requieren trabajo, a `roadmap.md` si el usuario los aprueba.

---

## Output

```md
# Auditoría del plugin
## Resumen
## Datos detectados (versión, text domain, requisitos)
## Dependencias
## Estructura
## Hooks, AJAX, REST, cron
## Git
## `_dev/` y memoria
## Riesgos visibles
## No volver a investigar
## Supuestos
## Evidencia revisada
## Pendiente de validar
## Siguiente paso recomendado
```

---

## Frase guía

Inventario real → Riesgos → Siguiente paso seguro.
