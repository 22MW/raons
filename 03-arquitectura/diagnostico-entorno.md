> **Vigente · 2026-12-15 · No sustituye a nada.**

# Diagnóstico y preparación del staging · Raons

Entorno de trabajo de la web nueva. Lo lee el arquitecto para [stack.md](stack.md) y el desarrollador antes de implementar. Sin credenciales: están configuradas externamente en `.env.local`.

## 1. Entorno

| Dato | Valor | Cómo se comprobó |
| --- | --- | --- |
| Tipo | staging (sin datos vivos: 1 usuario, 1 entrada y 2 páginas de ejemplo) | WP-CLI |
| URL | `https://raons.construccio.link` (`siteurl` y `home` iguales) | WP-CLI y curl |
| Acceso | SSH con el alias `arnau-root` (root) y WP-CLI `wp --allow-root` | conexión real |
| Carpeta | `/var/www/vhosts/construccio.link/raons.construccio.link/` (propietario `construccio:psacln`) | `ls -la` |
| Panel | Plesk, con WP Toolkit (añade reglas de seguridad al vhost) | configuración del vhost |
| Producción | sin definir; raons.coop no se toca | declaración |

## 2. Versiones

| Pieza | Versión |
| --- | --- |
| WordPress | 7.2 (idioma `ca`) |
| PHP | 8.3.37 por PHP-FPM (`/opt/plesk/php/8.3`) |
| Base de datos | MariaDB 10.11.20 |
| Servidor web | nginx 1.30.8 delante, Apache 2.4.62 detrás (proxy a Apache; PHP por `proxy_fcgi`) |
| Sistema | AlmaLinux 9 (kernel 5.14) |
| Tema activo | Ipsum 1.0 (tema por defecto de WordPress 7.2, de bloques) |
| Temas inactivos | Twenty Twenty-Five, Twenty-Four y Twenty-Three |
| Plugins activos | JetEngine 3.9.3, Novamira 2.0.3, Novamira Pro 2.0.0 |
| Plugins inactivos | Akismet 5.7.2, Hello Dolly 1.7.2 |
| `mu-plugins` | no existe |

Módulos de Apache cargados: `rewrite`, `headers`, `setenvif`, `proxy_fcgi`. El vhost permite `.htaccess` (`AllowOverride AuthConfig FileInfo …`).

## 3. Ajustes relevantes

- Zona horaria: vacía, desfase 0 (UTC). Para Barcelona sería `Europe/Madrid`.
- `blog_public = 1`: el staging **es indexable** por buscadores.
- `WP_DEBUG` definido y vacío (apagado); sin `WP_ENVIRONMENT_TYPE`, así que WordPress se cree en `production`.
- Sin `DISALLOW_FILE_EDIT`: el editor de archivos del panel está activo.
- WP Toolkit bloquea `wp-config.php`, archivos sensibles y PHP en carpetas `cache`.
- Disco del servidor al 82 % (326 GB libres).

## 4. Qué pasaba (diagnóstico, antes de cambiar)

1. **Enlaces permanentes «simples» y sin `.htaccess`.** `/wp-json/` devolvía 404 (lo daba Apache); `/?rest_route=/` respondía 200.
2. **API autenticada en 401.** Con y sin la contraseña de aplicación la respuesta era la misma (`rest_not_logged_in`): la cabecera `Authorization` no llegaba a PHP. Si hubiera llegado con una clave mala, el código sería `incorrect_password`. Causa: Apache no pasa esa cabecera a PHP-FPM por `proxy_fcgi` sin una regla. El usuario técnico existe, es administrador y tiene 1 contraseña de aplicación.
3. **Novamira sin MCP.** El plugin solo registra su servidor MCP si está activado su interruptor «AI Abilities» (opciones `novamira_ai_abilities_enabled` y `novamira_ai_abilities_domain`, que fija el dominio). No existían.

## 5. Cambios hechos (solo staging)

| Cambio | Cómo |
| --- | --- |
| Copia de la base de datos | `wp db export` → `/root/backups/raons/raons-staging-20261215-1406.sql` (2,3 MB, 15 tablas, volcado completo, permisos 600) |
| Copia de `.htaccess` | en la raíz **no había**. Se copió el único existente, el del sandbox de Novamira, a `/root/backups/raons/raons-staging-20261215-1406.novamira-sandbox.htaccess` (no se ha tocado) |
| Enlaces permanentes `/%postname%/` | `wp rewrite structure '/%postname%/'` |
| `.htaccess` de WordPress | generado por el propio WordPress (`wp rewrite flush --hard`, indicando a WP-CLI que `mod_rewrite` está cargado); propietario `construccio:psacln`, 644 |
| Paso de la cabecera `Authorization` | ya lo incluye el bloque estándar de WordPress: `RewriteRule .* - [E=HTTP_AUTHORIZATION:%{HTTP:Authorization}]`. No hizo falta nada más |
| MCP de Novamira | activado su interruptor «AI Abilities» para `raons.construccio.link` (las mismas dos opciones que guarda su página de configuración) |

Nota: con WP-CLI como root, `--hard` no escribe `.htaccess` porque desde la consola no detecta Apache. Para regenerarlo: crear un `wp-cli.yml` temporal con `apache_modules: [mod_rewrite]` y usarlo con `WP_CLI_CONFIG_PATH`, o guardar los enlaces permanentes desde el panel.

## 6. Comprobación (después)

| Prueba | Resultado |
| --- | --- |
| `/` y `/hello-world/` | 200 |
| `/wp-json/` | 200 JSON |
| `/wp-admin/` | 302 a la entrada (normal) |
| `python3 scripts/lmb-env.py check-wp` | 200: WordPress acepta el acceso |
| `/wp-json/wp/v2/users/me` | sin clave 401; con clave 200 |
| Sandbox de Novamira (`.php`) | sigue en 403 |
| MCP Novamira `/wp-json/mcp/novamira` | sin clave 401; con clave `initialize` 200 (servidor «Novamira», sesión MCP) y `tools/list` 200 con 4 herramientas: `mcp-adapter-discover-abilities`, `mcp-adapter-get-ability-info`, `mcp-adapter-execute-ability`, `novamira-confirmation-status` |
| MCP JetEngine `/wp-json/jet-engine/v1/mcp/` | sin clave 401; con clave `initialize` 200 («Crocoblock Client MCP Server») y `tools/list` 200 con 11 herramientas (CPT, CCT, taxonomías, meta boxes, listings, queries, glosarios, módulos y configuración) |
| Log de errores | sin errores PHP; solo los avisos de permiso de las pruebas sin clave |

Rutas MCP de Novamira: `/wp-json/mcp/novamira` (con contraseña de aplicación), `/wp-json/mcp/mcp-adapter-default-server` (alias antiguo, mismas herramientas) y `/wp-json/mcp/novamira-oauth` (OAuth). Modos de Novamira: lectura (`read-mode`) apagado y `ghost-mode` apagado.

No comprobado: que el cliente MCP de Claude Code se conecte. `.mcp.json` no existe todavía en el proyecto: se genera con `python3 scripts/lmb-env.py claude`.

## 7. Cómo deshacer

```bash
ssh arnau-root
cd /var/www/vhosts/construccio.link/raons.construccio.link
wp --allow-root db import /root/backups/raons/raons-staging-20261215-1406.sql   # enlaces simples y Novamira apagado
rm .htaccess                                                              # antes no existía
```

Solo Novamira: `wp --allow-root option update novamira_ai_abilities_enabled 0` y `wp --allow-root option delete novamira_ai_abilities_domain`.

## 8. Veredicto

```yaml
modo: preparacion_staging
listo_para_php: si        # WP-CLI y SSH reales; Novamira puede ejecutar habilidades
listo_para_implementacion: no   # falta stack.md validado y la unidad propia en web/ con su mapeo
bloqueos: []
advertencias:
  - staging indexable (blog_public=1)
  - WordPress se considera production (sin WP_ENVIRONMENT_TYPE)
  - zona horaria UTC
  - Novamira activado da a un agente con la contraseña de aplicación poder sobre todo el sitio
  - .mcp.example.json lleva "wordpress" y "novamira": en este sitio apuntan al mismo servidor
preparacion_requerida:
  - stack.md (arquitecto): tema, constructor o no, y unidad propia
  - generar .mcp.json y probar la conexión desde Claude Code
```

## Cambios del 2026-12-15 · N05–N07

Aplica las decisiones N05, N06 y N07 de [decisiones.md](../00-proyecto/decisiones.md). Resuelve las tres primeras advertencias del punto 8.

| Cambio | Antes → después |
| --- | --- |
| N05 · No indexar | `blog_public` 1 → 0. La web sirve `<meta name='robots' content='noindex, nofollow'>` (WordPress ya no lo pone en `robots.txt`) |
| N06 · Entorno | `WP_ENVIRONMENT_TYPE` sin definir → `staging` (en `wp-config.php`, antes de «stop editing») |
| N06 · Zona horaria | `timezone_string` vacío (UTC) → `Europe/Madrid` (desfase actual +1) |
| N06 · Editor de archivos | sin definir → `DISALLOW_FILE_EDIT` `true` |
| N07 · MCP local | `.mcp.json` generado con `python3 scripts/lmb-env.py claude` y dejado con solo `novamira` y `jetengine`; se quitaron `wordpress` (duplica Novamira) y `bricks-wordpress` (Bricks no está en el stack). Permisos 600, fuera de git |

`wp-config.php` sigue como `construccio:psacln` 600, sin errores de sintaxis; WP Toolkit no revirtió el cambio. Comprobado: `/` y `/wp-json/` 200, `check-wp` 200, MCP Novamira y JetEngine sin clave 401 y con clave `initialize` 200. No comprobado: la conexión desde Claude Code (hace falta reiniciarlo).

**Aviso:** `lmb-env.py claude` vuelve a añadir `wordpress` y `bricks-wordpress` cada vez que se ejecuta, porque salen de la plantilla. Tras regenerarlo hay que quitarlos otra vez. El mismo comando copia también los datos `LMB_` al bloque `env` de `.claude/settings.local.json` (fuera de git, 600).

Copias: `/root/backups/raons/raons-staging-20261215-1839.sql` y `/root/backups/raons/raons-staging-20261215-1839.wp-config.php` (600).

Cómo deshacer:

```bash
ssh arnau-root
cd /var/www/vhosts/construccio.link/raons.construccio.link
wp --allow-root db import /root/backups/raons/raons-staging-20261215-1839.sql          # blog_public y zona horaria
cp -p /root/backups/raons/raons-staging-20261215-1839.wp-config.php wp-config.php     # quita las dos constantes
```

En local: borrar `.mcp.json`. Solo las constantes: `wp --allow-root config delete WP_ENVIRONMENT_TYPE` y `... config delete DISALLOW_FILE_EDIT`.

## 9. Riesgos y avisos para implementar

- **Indexación:** resuelto con N05 (`blog_public = 0`, sin contraseña en Plesk).
- **Novamira es potente:** sus habilidades permiten cambiar casi todo el sitio. Para tareas de solo consulta se puede activar su modo lectura (`wp novamira read-mode enable`). Tiene un sistema de confirmaciones (`novamira-confirmation-status`).
- **Duplicado en la plantilla MCP:** la entrada `wordpress` de `.mcp.example.json` apunta a `mcp-adapter-default-server`, que aquí es el alias de Novamira. Conviene usar solo `novamira` para no tener las mismas herramientas dos veces. Aplicado con N07; ver el aviso sobre regenerar `.mcp.json`.
- **Archivos creados como root:** todo archivo nuevo en el sitio debe quedar como `construccio:psacln`; si no, WordPress no podrá cambiarlo.
- **Configuración del vhost:** la generan Plesk y WP Toolkit; no se edita a mano.
- **Tema:** Ipsum es el tema de serie, de bloques. El tema definitivo lo decide [stack.md](stack.md).
