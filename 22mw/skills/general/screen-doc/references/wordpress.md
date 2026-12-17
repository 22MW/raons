# Escritorio de WordPress y 22MW Admin Kit

> **Vigente · 2026-12-14 · Nuevo.** Sale de las capturas de AI Knowledge 2.3.0 (proyecto `plugins`). Solo al capturar el escritorio de WordPress; lo del Admin Kit, solo en sus plugins. Lo general está en [capturas.md](capturas.md).

## Escritorio de WordPress

- **Sin la barra de arriba:** ventana de 842 px de alto (810 + 32 de la barra) y el corte en y = 32.
- **Menú plegado** (clase `folded` en `body`), con **todas** sus entradas y **fijo arriba**: `#adminmenuwrap { position: fixed; top: 32px }`. Así siempre llega hasta el producto, marcado, aunque el trozo sea de más abajo. Si no se fija, al bajar WordPress lo mueve y se pierden los primeros iconos (pasa con menús largos, de unos 30 plugins).
- Las dos cosas, solo en el navegador de las capturas, con CSS.
- Quitar el pie de WordPress antes de cada captura.

## 22MW Admin Kit

- Tema: `localStorage.vfKitTheme` = `light` o `dark`, **antes** de abrir la página.
- La cabecera del plugin y su menú se quedan fijos al bajar (en AI Knowledge, 71 px): se tienen en cuenta al cortar los trozos.
- Apartados: `h2.vf-panel` y tarjetas `h3.vf-card`; sirven para medir y para buscar zonas por estructura.
- Identidad del admin: ver la skill `admin-kit`, si está disponible (solo en la carpeta propia de Misha, `misha/skills/admin-kit/`).

## Idioma

- El idioma del usuario de pruebas es su usermeta `locale`. Para capturar en otro idioma: se lee el valor, se pone el nuevo (por ejemplo, `en_US`) y **se devuelve en un `finally`**, aunque algo falle.
- Es el **único cambio en la base de datos**: se avisa al usuario antes.
- Las rutas (MySQL y socket de Local, o wp-cli) van en `wordpress.baseDatos` de `config.json`. La clave, en un archivo privado (`defaultsFile`) o en `MYSQL_PWD`, **nunca** en la configuración.
- Si el sitio tiene caché de objetos, vaciarla después.
- Si el producto no cambia de idioma, mira antes que nada si carga sus traducciones (en AI Knowledge fallaba desde WordPress 6.7).
- La fecha mezclada («14 de December de 2026») es lo normal con el sitio en castellano y el usuario en inglés. No es un fallo.

## Licencias

- Nunca se pulsa «Comprobar» en una licencia de producción.
- La clave se tapa entera antes de cada captura.

## Vistas por la dirección

- Pestañas y filtros que tienen parámetros en la dirección se abren por ella (en AI Knowledge: `lg_tab=…`, y el último año en los gráficos con `lg_p=custom&lg_f=AAAA-MM-DD&lg_t=AAAA-MM-DD`).
- Pasos de un asistente, igual (en AI Knowledge: `&step=welcome|mode|auto`), copiando antes la opción que podría cambiar y devolviéndola después.
