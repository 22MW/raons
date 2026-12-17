# Plugins con 22LMB

> **Vigente · 2026-12-04 · Sustituye a PluginSystem** (el sistema viejo queda archivado en cada espacio migrado).

No hay un sistema de plugins aparte. Es **LMB con 10 skills de plugins** ([22mw/skills/plugins/](../22mw/skills/plugins/)), que están en todos los proyectos y solo se usan cuando la tarea es de un plugin.

## Qué es un espacio de plugins

Un proyecto LMB cuya web es un sitio de Local con plugins dentro:

- WordPress en `app/public/` (lo crea Local).
- Cada plugin en `app/public/wp-content/plugins/[slug]/`, con **su propio git y su URL**. LMB no los toca.
- Cada plugin lleva su memoria en `_dev/` (va al git del plugin, pero no se publica en la web).
- Los releases salen como ZIP en `dist/`.

## Crear un espacio nuevo

1. En Local, crear el sitio (por ejemplo, `plugins-clientes`).
2. Desde `lmb`: «instala LMB en `/Users/22mw/Local Sites/plugins-clientes`» (`scripts/actualizar-lmb.sh CARPETA`).
3. Crear `00-proyecto/guardian.json` con `{"web": "app/public"}`.
4. Opcional: un `.code-workspace` con un acceso a cada plugin (como `plugins/plugins.code-workspace`).

Para traer un espacio con PluginSystem: archivar antes su sistema viejo (`.claude`, `.codex`, `.kilo`, `CLAUDE.md`, `AGENTS.md`…) y guardar su `.git` en `~/.lmb-backups/`.

## Qué skill usar

| Momento | Skill |
|---|---|
| Antes de tocar un plugin | `precheck-plugin` (siempre) |
| Plugin desconocido o heredado | `auditar-plugin` |
| Algo falla | `diagnosticar-bug` (no toca código) |
| Plugin nuevo | `crear-plugin` |
| Admin o ajustes del plugin | `plan-backend-plugin` y, si está disponible, `admin-kit` (22MW Admin Kit, solo en la carpeta propia de Misha) |
| Toca WooCommerce | `extender-woocommerce` |
| Hacer el cambio | `implementar-incremento` (LMB) |
| Comprobar el cambio | `validar-cambio` |
| Versión o ZIP | `preparar-release` |
| Git del plugin | `gestion-git` (LMB) |
| Memoria `_dev` | `gestionar-memoria` |

Basta con pedirlo en palabras («revisa AuthGate», «crea un plugin para…»): Claude carga la skill que toca.

## Protecciones

El guardián (ver [MIGRACION.md](MIGRACION.md), «Protecciones») pregunta antes de publicar `_dev` y antes de un `wp` que cambie WordPress. Se ajusta en `00-proyecto/guardian.json`.
