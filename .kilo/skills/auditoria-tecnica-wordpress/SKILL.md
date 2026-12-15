---
name: auditoria-tecnica-wordpress
description: Auditar en solo lectura el stack y la deuda técnica de un WordPress heredado para planificar una intervención.
---

# Auditoría Técnica WordPress

Aplica al modo web existente. No compara contra arquitectura LMB futura (`verificar-wordpress`) ni evalúa seguridad en profundidad. No modifica WordPress, servidor o código auditado; sí guarda su informe local.

## Inputs

- URL y accesos de lectura.
- Inventario de activos, si existe.
- Escenario/alcance del sitio heredado.
- Configuración MCP activa, solo para detectar canales disponibles.

Leer referencias MCP operativas únicamente para el stack detectado; `sistema-lmb/documentos/operativa/mcp-modular-ds.md` cuando el encargo incluya caracterizar el mantenimiento.

## Read-only estricto

Usar HTTP, REST de lectura, admin de lectura, filesystem de lectura, WP-CLI de lectura o abilities declaradas read-only. No usar `execute-php`, archivos temporales, activaciones, limpiezas ni “pruebas” de escritura. Cada dato lleva método (`mcp`, `wp-cli`, `filesystem`, `rest`, `admin`, `http`, `declaracion_usuario`) y confianza (`confirmado`, `inferido`, `no_verificado`).

## Inventario selectivo

- Core: WP/PHP/DB, multisite, locale y constantes observables.
- Tema/builder y uso real por tipos de contenido.
- Plugins activos/inactivos, versiones, duplicidad y código propio/mu-plugins.
- CPTs, CCTs, taxonomías, campos y origen.
- Cron, autoload, tablas/logs/caché con consultas acotadas.
- Shortcodes, templates, integraciones y endpoints relevantes.
- Capacidades: MCP, WP-CLI, filesystem, REST, admin, staging, backup y mantenimiento (Modular DS u otro canal disponible).

Si Bricks está presente, paginar inventario de documentos/templates y leer globals/dynamic providers de forma incremental; cobertura incompleta se declara.

## Deuda

Clasificar `critico`, `alto`, `medio`, `bajo` y separar fallo de mejora. No afirmar abandono, versión disponible o causa sin evidencia. Consultas grandes usan límites; SQL solo de lectura, acotado y preparado.

## Output

`00-proyecto/auditoria-web-existente/auditoria-tecnica.md`:

- alcance, métodos y cobertura;
- resumen ejecutivo;
- inventario por bloque con evidencia/confianza;
- deuda ordenada;
- capacidades;
- bloqueos, advertencias y limitaciones;
- inputs técnicos para el plan, sin ejecutar correcciones.

No decide URLs, copy, identidad visual ni prioridades finales del plan.
