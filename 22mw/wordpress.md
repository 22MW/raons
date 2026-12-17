# Cómo trabajo WordPress (22MW)

> **Vigente · 2026-12-03 · Sustituye a `rules/flujo-trabajo.md` y `rules/desarrollo-local.md`.** Es mi forma de trabajar por defecto. Si el proyecto ha decidido otra cosa (en `estado-proyecto.md` o en sus decisiones), manda la del proyecto.

## La regla de oro

**Los archivos se tocan en local y se suben por SSH o SFTP. La estructura de WordPress se toca por MCP. Nunca se usa el MCP para mover archivos del tema.**

## Qué se hace con qué

| Trabajo                                    | Cómo                                                               | Por qué                                                 |
| ------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------- |
| CSS, JS y PHP del tema o del plugin propio | Editar en local, subir por SFTP                                    | Solo viaja el cambio; git lo guarda y se puede deshacer |
| CPT, taxonomías, meta boxes                | MCP (abilities de JetEngine / Novamira)                            | No son archivos: viven en la base de datos              |
| Revisar cómo está algo                     | En local: SQL, grep, logs. En remoto: MCP con respuestas resumidas | Más rápido y barato que leer archivos grandes           |
| Subir a producción                         | Al final, tras `validar-deploy`                                    | Nunca a medias                                          |

## Dos formas de montar el entorno

Se elige al preparar el proyecto (skills `configurar-entorno-desarrollo` y `configurar-sincronizacion-archivos`) y se apunta en el estado.

- **Todo en local** (preferida en proyectos nuevos o rediseños): web completa en Local (`[proyecto].local`), con base de datos y uploads. Producción **congelada** hasta el final. Al acabar: `wp search-replace` de la URL, SFTP, `validar-deploy` y comprobar en producción.
- **Local + staging remoto:** archivos en local y subida por SFTP al staging; la estructura, por MCP sobre el staging.

## Cuidados

- Producción solo se **mira** mientras se desarrolla, nunca se cambia.
- Con MCP, pedir solo lo necesario: `return` resumido en `execute-php`, nada de volcados enteros. Mejor una ability concreta que `execute-php` genérico.
- Cambiar URLs en la base de datos: siempre `wp search-replace`, nunca `UPDATE` a mano (rompe los datos serializados).
- Si la web ya existe y tiene datos vivos, primero `/22lmb-migrar`.
