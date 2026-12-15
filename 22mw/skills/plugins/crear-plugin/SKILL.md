---
name: crear-plugin
description: Crear la estructura base de un plugin nuevo desde cero, instalable y vacío de lógica, con repo propio y memoria _dev inicial. Usar solo cuando el funcional del plugin está validado y el usuario pide crearlo. No implementa funcionalidad.
---

# Crear Plugin

Estructura base de un plugin nuevo. Deja un plugin instalable, seguro y versionado, listo para que `implementar-incremento` (LMB) le añada funcionalidad.

**Quién la ejecuta:** el subagente `desarrollador`, con el funcional y la arquitectura validados. Para un plugin muy pequeño, la sesión principal.

---

## Precondiciones

- Funcional validado (plan acordado con el Jefe; si el plugin es un producto, con el Estratega).
- Arquitectura validada si el plugin tiene datos, admin, hooks propios o dependencias (`arquitecto`).
- Datos confirmados por el usuario:
  - **Nombre** del plugin
  - **Slug**: minúsculas y guiones; es la carpeta, el archivo principal y el text domain
  - **Prefijo** único para funciones, constantes, opciones y hooks (por ejemplo `mwxyz_`)
  - Descripción corta
  - Autor, URI y licencia
  - Versión mínima de WordPress y de PHP
  - Si depende de WooCommerce
- Permiso explícito para crear la carpeta.

Si falta un dato: parar y pedirlo. El subagente lo devuelve como bloqueo.

---

## Reglas

- Ubicación: `app/public/wp-content/plugins/[slug]/`. Si la carpeta ya existe, parar.
- Solo estructura: nada de funcionalidad de negocio.
- No crear carpetas vacías sin uso previsto (`assets/`, `templates/` solo si el funcional las necesita).
- No añadir Node.js ni Composer sin necesidad real de build o dependencias.
- No activar el plugin sin permiso.
- Git: `git init` dentro de la carpeta del plugin, nunca en el repo del proyecto LMB. El plugin se crea en `web/wp-content/plugins/[slug]/`.
- Commit inicial y creación de rama dev solo con permiso.

---

## Estructura

```
[slug]/
├── [slug].php              cabecera + bootstrap
├── uninstall.php           solo si el plugin guarda datos
├── includes/
│   └── class-[slug].php    clase principal (o funciones con prefijo)
├── languages/
├── assets/                 solo si hay interfaz
│   ├── css/
│   └── js/
├── readme.txt              solo si se va a distribuir
├── CHANGELOG.md
├── .gitignore
└── _dev/
    ├── contexto-activo.md
    ├── roadmap.md
    └── decisiones.md
```

---

## Archivo principal

**Cabecera** con: `Plugin Name`, `Plugin URI`, `Description`, `Version`, `Requires at least`, `Requires PHP`, `Author`, `Author URI`, `License`, `License URI`, `Text Domain`, `Domain Path: /languages`.

Si depende de WooCommerce: `Requires Plugins: woocommerce`, y declarar compatibilidad con HPOS en `before_woocommerce_init` si el plugin toca pedidos.

**Bootstrap:**

- `defined( 'ABSPATH' ) || exit;`
- Constantes con prefijo: `[PREFIJO]_VERSION`, `[PREFIJO]_FILE`, `[PREFIJO]_PATH`, `[PREFIJO]_URL`.
- `register_activation_hook` y `register_deactivation_hook`, aunque estén vacíos, si el plugin crea datos, roles o cron.
- Carga de la clase principal.
- Traducciones cargadas en `init`.
- Si depende de WooCommerce: comprobar que está activo antes de cargar lógica y avisar en admin si no lo está.

**Versión inicial:** `0.1.0`. El cuarto número se añade en el primer push a la rama dev (ver «Versiones», al final).

---

## Resto de archivos

- **`includes/` y cualquier PHP no principal:** `defined( 'ABSPATH' ) || exit;` en la primera línea.
- **`uninstall.php`:** `defined( 'WP_UNINSTALL_PLUGIN' ) || exit;` y borrar solo lo que el plugin creó (opciones, tablas, cron). Si no guarda datos, no se crea.
- **`.gitignore` del plugin:** `node_modules/`, `.DS_Store`, `*.log`, `.env*`. `_dev/` **sí** se versiona en el repo del plugin; lo que no hace es entrar en el ZIP ni en el deploy.
- **`_dev/`:** desde las plantillas de `22mw/skills/plugins/gestionar-memoria/references/`. `contexto-activo.md` con la tarea de creación.

---

## Pasos

1. Confirmar datos y permiso.
2. Comprobar que la carpeta no existe.
3. Crear estructura y archivos.
4. `php -l` en cada PHP creado.
5. `git init` en la carpeta del plugin.
6. Enseñar `git status` y proponer commit inicial: `init([slug]): estructura base`. Esperar permiso.
7. Proponer rama dev `dev-[slug]`. Esperar permiso.
8. Proponer activación en el sitio local para comprobar que carga sin errores. Esperar permiso.

---

## Validación

- `php -l` sin errores en todos los PHP.
- Ningún PHP sin la guarda de `ABSPATH` (salvo `uninstall.php`, con la suya).
- Text domain igual al slug en cabecera y en las cadenas.
- Si se activa con permiso: sin notices ni errores en `debug.log`.

---

## Output

```md
HECHO / NO HECHO

Plugin:
- Nombre / slug / prefijo:
- Ruta:

Archivos creados:
- ...

Validación:
- php -l: ...
- Guardas ABSPATH: ...

Git:
- Repo inicializado: sí / no
- Commit inicial: pendiente de permiso / hecho
- Rama dev: pendiente de permiso / hecha

Siguiente paso:
- `implementar-incremento` (LMB) con el primer bloque del plan
```

---

## Frase guía

Datos confirmados → Estructura mínima → Seguridad base → Repo propio → Validar.

## Versiones

- Versión dev: `MAJOR.MINOR.PATCH.DEV`. En cada push a la rama dev del plugin se sube solo el cuarto número, salvo que el usuario diga lo contrario.
- Sincronizar cabecera del plugin, constante si existe, `CHANGELOG.md` y `readme.txt`. No cambiar `Stable tag` en un push dev sin decisión explícita.
- Rollback: preferir `git revert`. Cualquier `git reset` necesita permiso explícito; `--hard` es destructivo y se avisa antes.
