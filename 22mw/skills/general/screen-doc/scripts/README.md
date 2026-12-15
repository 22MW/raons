# Plantillas de screen-doc

> **Vigente · 2026-12-14 · Nuevo.** Plantillas de la skill [screen-doc](../SKILL.md). Normas de cada captura: [capturas.md](../references/capturas.md); escritorio de WordPress y 22MW Admin Kit: [wordpress.md](../references/wordpress.md); guías y copia web: [documentacion.md](../references/documentacion.md).

| Archivo | Qué hace |
|---|---|
| [lanzador.mjs](lanzador.mjs) | Abre Chrome sin ventana con el lanzador base de Playwright y, si `sitio.login` es `true`, entra con el usuario de pruebas de su `.env`. |
| [capturas.mjs](capturas.mjs) | Hace las capturas (o las medidas) según `config.json`. No lleva datos de ningún proyecto. |
| [config.ejemplo.json](config.ejemplo.json) | Dos casos inventados: plugin en el escritorio de WordPress y web pública. |
| [docs-web.py](docs-web.py) | Copia para la web de las guías, con las capturas en WebP (camino D). |

## Preparar

1. Copiar `lanzador.mjs`, `capturas.mjs` y `config.ejemplo.json` (como `config.json`) a `temp/capturas-<tarea>/` del proyecto.
2. Rellenar `config.json`: un solo caso (o dejar `casos` y elegir con `--caso`). Las rutas del ordenador (MySQL y socket de Local, wp-cli) van ahí, nunca en el código. Ni claves ni datos de usuarios.
3. Requisitos: Node 22 o más y el lanzador base en `~/.claude/tools/playwright/` (o `lanzador.carpeta`). Su `.env` no se abre ni se copia.

## Lanzar (desde `temp/capturas-<tarea>/`)

```
node lanzador.mjs capturas.mjs config.json --comprobar        # revisa la config; no abre el navegador
node lanzador.mjs capturas.mjs config.json --medir            # escribe medidas.txt para decidir los cortes
node lanzador.mjs capturas.mjs config.json --prueba [id…]     # 2 o 3 de prueba en prueba/
node lanzador.mjs capturas.mjs config.json [id…]              # tanda completa (o solo esas pantallas)
```

Salen en la carpeta de `config.json` (o en `salida`), con una subcarpeta por tamaño si hay varios. Para siempre al primer fallo (aviso de PHP, error de JavaScript, zona o botón que no aparece) y no deja esa captura. Límite por tanda: 100 capturas y 10 minutos (`limite`, `limiteMinutos`).

## Opciones de `config.json`

- `entorno`: `local`, `staging` o `produccion` (producción solo con orden expresa y `--si-produccion`).
- `sitio`: `url`, `login` y, si el sitio tiene entrada propia, `loginPropio` (selectores; por defecto, AuthGate).
- `tamanos`: `nombre`, `ancho`, `alto`, `escala` (2) y `movil`.
- `tema.modos`: `ninguno`, `alternar`, `dia` o `noche`; `tema.aplicar`: `localStorage` (`clave`, `dia`, `noche`), `prefers-color-scheme` o `clase` (`elemento`, `clase`). Con `adminKit.activo`, `vfKitTheme` y la cabecera `.vf-app__header`.
- `wordpress.activo`: corte bajo la barra (`barra`, `sinBarra`), menú plegado y fijo (`menuPlegadoFijo`) y sin pie (`quitarPie`). `idiomaUsuario.cambiarA` y `opcionesQueSeDevuelven` se copian antes y se devuelven en un `finally`, con `baseDatos` (`mysql` o `wp-cli`). Si el sitio tiene caché de objetos, vaciarla después.
- `pantallas` (en orden): `id`, `url`, `zona` (`arriba`; `selector` con `primerNivel`, `contiene`, `indice`, `hasta`, `desde`, `cortes`; o `centro` con `elemento`), `max`, `abrir`, `rellenar`, `difuminar`, `marca`, `paso`, `tamanos`, `espera`.
- Elementos (`marca`, `abrir`, `elemento`, `desde`): `selector`, `texto` (exacto) o `textoRegex`, y `donde`. Por texto, solo botones.
- `limpieza`: `ocultar`, `tapar`, `difuminar`, `subirArriba`, `reemplazos` y `nombreUsuario` (`null` para no tocarlo).
- `animacion`: `{ "tema": "dia", "marcar": false }` → numeradas `01-id.png`, sin trozos y en un solo modo.
- `seguridad.permitirEnvios`: expresiones de envíos que sí se dejan pasar (por defecto, ninguno).

## Copia para la web

```
python3 docs-web.py --salida RUTA/docs-web --guias es=RUTA/docs --guias en=RUTA/docs/en_US --capturas temp/capturas-<tarea>/escritorio
```

Necesita Pillow (`pip install Pillow`) para convertir a WebP. Sale con error si alguna nota no tiene imagen.
