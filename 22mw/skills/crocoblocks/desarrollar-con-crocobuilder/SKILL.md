---
name: desarrollar-con-crocobuilder
description: Desarrollar frontend WordPress con CrocoBuilder vía MCP a partir de un design-kit (HTML+CSS estático como fuente de verdad literal). Flujo disciplinado sección a sección, errores conocidos del contrato CrocoBuilder y verificación end-to-end en producción.
---


# Desarrollar con CrocoBuilder desde un design-kit

Skill genérica para cualquier proyecto WordPress cuya fuente de verdad visual sea un **design-kit estático** (maqueta HTML + framework CSS de referencia) creado fuera de CrocoBuilder, y cuya implementación se haga vía CrocoBuilder MCP.

Recoge los errores conocidos y las maneras de trabajar que funcionan, destiladas de experiencia real.

---

## Principio rector: el design-kit es literal

- **Copiar valores tal cual**, incluida la **AUSENCIA** de propiedades. Si el design-kit no declara `gap` en un contenedor flex/grid, la clase nueva tampoco lo lleva — nunca poner un valor "razonable" propio. Un gap inventado no falla ninguna validación estructural: solo se ve mal.
- El framework CSS de referencia **nunca se carga como hoja de estilos en producción** — dos sistemas de clases homónimas compitiendo generan bugs fantasma dependientes del orden de carga. El kit se traduce al Design System nativo de CrocoBuilder. Sí pueden copiarse sus **variables** (`:root`) al child theme; nunca sus clases de componente.
- **Ojo con la herencia asumida por el kit**: muchos kits confían en una clase base envolvente (tipo `.page` con `font-family`) de la que heredan los textos que no declaran la suya. Si el proyecto real no tiene esa base, la clase copiada hereda el default del navegador. Verificar contra el CSS realmente servido; si no existe base equivalente, declarar la propiedad explícitamente en la clase nueva.
- Desviaciones respecto al kit solo cuando un límite real de CrocoBuilder lo obligue — y siempre documentadas.

---

## Flujo operativo por sección

1. **Leer la sección del kit** (HTML de la maqueta + líneas exactas del framework CSS). Anotar la fuente (archivo + líneas).
2. **Mapear clases al Design System**: qué existe ya (reutilizar antes de crear), qué es nuevo, qué no es expresable en el contrato (ver "Límites").
3. **Crear/editar clases y variables** con `merge_styles`/`upsert`.
   - **NUNCA `update` (clases del Design System) ni `replace_styles` (documentos)**: ambos reemplazan el mapa de estilos COMPLETO y borran en silencio todo lo no incluido en el payload. `replace_styles` solo si se quiere de verdad reconstruir el mapa entero — y entonces enviar TODO el mapa, leído antes con `cb_get_document`.
4. **Construir los nodos** del documento/template (`cb_apply_document_change`, revisión protegida: leer la `rev_*` actual antes de mutar; no mezclar edición manual de interfaz y MCP sin releer estado entre medias).
5. **Validar**: `cb_validate_document` (sin errores) + `cb_preview_inspect` (selectores presentes, expectativas como `query_should_not_be_empty`).
6. **Verificar en producción real con `curl`**: el preview MCP solo aporta evidencia estructural — no evalúa cascada real entre hojas, `calc()` resueltos ni fidelidad visual. Cadena completa: BD → archivo físico compilado → URL enlazada en el HTML → contenido descargado de esa URL.
7. **Registrar** el lote (objetivo, fuente de valores, resultado, verificación, rollback) y **pedir validación del usuario** antes de la siguiente sección.

Ritmo: **sección por sección**, nunca en bloque. Cada escritura (incluidas "reversiones") con confirmación previa. Deploy SFTP solo con `validar-deploy` **y** autorización explícita del usuario nombrando el despliegue.

Ante una estructura dudosa: **prueba atómica** en un template desechable (crear → `cb_get_document` → borrar) antes de comprometerse.

---

## Design System: variables y cascada

- **Variables globales** (shell/ancho de página, colores, fuentes…) referenciadas con `var()` en todas las clases dependientes — nunca literales duplicados. Tipos válidos de variable: `color`, `size`, `font` (no hay tipo genérico para easing: valor literal dentro de las transiciones).
- **`%` dentro de `var()` no es portable**: una fórmula tipo `min(Npx, 100% - pad)` resuelve contra el containing block de cada nodo. En hijos de `display:grid`/`flex` con columnas fraccionadas, el `%` es el ancho de la columna, no de la página → resultados muy distintos a los esperados. Para esos casos, crear una variante con `100vw`. Antes de reutilizar una variable con `%` en un `calc()` nuevo, comprobar el containing block real y calcular a mano en dos anchos de viewport.
- **Espejo `:root` en el child theme**: si el child mantiene copia manual de las variables del Design System, un cambio vía MCP NO lo actualiza — y como el `style.css` del child suele cargar después del CSS global, gana la cascada con el valor viejo (empate 0-1-0 en `:root`, gana el que carga último). Sincronizar el espejo en el mismo lote y verificar con fetch directo a la URL servida del `style.css`.
- **El orden de creación de clases afecta la cascada** del CSS global generado. Si una regla posterior pisa una anterior de igual especificidad, fix puntual con `!important` (documentado) o reordenar.
- Estados del Design System: solo pseudo-clases del propio elemento (`&:hover`, `&:active`, `&:focus`, `&:focus-visible`, `&[aria-disabled="true"]`). Sin combinadores de ancestro, sin `:last-child`, sin `@media` en common styles (reduced-motion → child theme).

---

## Compilación del CSS físico

- Las clases globales compilan en `styles-global-*.css`; los estilos de documento/template en `styles-post-{id}-*.css` / `styles-theme_builder_template-{id}-*.css`. Verificar el archivo correcto según qué se editó.
- Hay un pequeño retraso asíncrono (<1s) tras escribir: re-comprobar un segundo después, sin escrituras artificiales.
- **Si el nombre del archivo compilado no cambia, CrocoBuilder no recompila** y sirve CSS stale. Fix verificado: borrar el archivo compilado stale (vía `execute-php`) para forzar la regeneración on-demand en la siguiente petición, y confirmar con `curl` que el CSS servido contiene los valores nuevos.

---

## Límites del contrato (y sus vías de escape)

| Límite | Solución |
|---|---|
| Whitelist de tags: no hay `details/summary/input/select/textarea/label` | Acordeones y formularios → `div`s + JS en **plugin propio** (nunca child theme ni snippets) |
| `::before`/pseudo-elementos no soportados | Patrón velo: contenedor con fondo + nodo real hijo (ej. `[prefijo]-bg` + `[prefijo]-bg__veil` con `position:absolute; inset:0`) y `z-index` explícito — no confiar en orden DOM: `move_nodes` con `placement.before` no reordena de forma fiable |
| Selectores con ancestro/estado (`.is-open .x`, `:last-child` descendiente) no expresables en el Design System | CSS en el child theme, **calculando la especificidad exacta** (contar literalmente cada clase, pseudo-clase, atributo y elemento del selector a superar; verificar con Computed real, no a ojo) |
| `cssChildren` solo admite los selectores de `css_children_defaults` — los custom se descartan **en silencio** al releer | Prueba atómica en template desechable; si no cabe en el contrato, child theme |
| El widget `nav_menu` ignora las clases CSS de los ítems de menú de WP y reconstruye su propio marcado `<ul>/<li>` | CSS del child (recordar `list-style: none`); usar los mismos atributos que CrocoBuilder (ej. `[data-depth="0"]`) para igualar/superar especificidad |
| Atributos HTML reales (`id` de anclas, `aria-*`) por nodo | `content.__attrs` (`[{"name":"id","value":"..."}]`) vía `update_nodes` — funciona sin UI. **`tabindex` no persiste en el render** aunque quede en el JSON: limitación conocida de accesibilidad |
| Antes de declarar algo "imposible" | Leer el JS/CSS fuente real del widget/plugin — lo que parece fijado por JS puede ser solo una clase CSS sobreescribible |

---

## Dinámico: queries, loops y tokens

- **`query-loop` es el único elemento dinámico** — solo layout `columns` (no slider). `collection` tiene slider nativo pero es 100% estático: no existe query dinámica + carrusel en CrocoBuilder.
- `bind_request_context` solo para **archives reales** (sigue el `current_wp_query` de la petición: filtros, paginación); NO sirve para "contenido relacionado en un single". Para eso: query guardada por término (`tax_query` fijo), una por caso.
- Tokens seguros: `{{ post:title }}`, `{{ post:excerpt }}` (texto plano incluso en CPTs sin `supports: excerpt`), `{{ post:meta(key="...") }}`, `{{ post:terms(taxonomy="...") }}`, `{{ post:featured_image_url(size="full") }}` — **argumentos siempre entre comillas** (`size=full` falla en silencio, sin error).
- **Evitar `{{ post:content }}`/`raw_content`**: inyectan `<p>` de bloque dentro del `<p>` propio → HTML inválido reinterpretado por el navegador; el estilo "parece no aplicarse".
- El wrapper `.cb-collection-item__content` que inserta el loop no expone `cssChildren` ni hereda el flex/gap de la tarjeta: corregir en el child scopeado a `[data-id="..."]` del nodo loop.
- Confirmar tokens con `cb_get_dynamic_context`, no inventarlos.

---

## Backend y media

- **JetEngine MCP**: `tool-add-cpt`/`tool-add-taxonomy` puede **duplicar filas en silencio** en las tablas `wp_jet_*` — verificar por id tras crear (`resource-get-configuration` o SQL). Comprobar también que no existe meta box previo antes de crear uno.
- **Imágenes grandes**: no pasan por base64 de `cb_manage_media`. Vía fiable: `create-upload-link` + `curl PUT` (redimensionar antes si el servidor rechaza PUT grandes con 413) + `wp_insert_attachment` + `wp_generate_attachment_metadata` vía `execute-php`. En nodos `image`, incluir **`id` y `url` juntos** en `content.image` — solo el `id` deja el editor visual con "No image selected".

---

## Child theme: reglas de convivencia

- El child es capa técnica (reset, reduced-motion, overrides fuera de contrato), nunca autoridad visual paralela a CrocoBuilder.
- Versionar `style.css` por `filemtime()` (filtro `style_loader_src`), no por versión estática de cabecera — si no, el navegador cachea una copia vieja indefinidamente.
- `overflow-x: clip` (no `hidden`) en `html`/`body` — `hidden` rompe `position: sticky` de cualquier descendiente.
- Copiar el bloque `:root` de tokens del kit completo de una vez (solo variables, nunca clases del kit).
- Lógica de negocio y JS de interacción → plugin propio, no child theme.

---

## Checklist de cierre por sección

- [ ] Valores contrastados línea a línea contra el design-kit (incluidas ausencias)
- [ ] Clases tipográficas con `font-family` explícito
- [ ] `cb_validate_document` sin errores + `cb_preview_inspect` OK
- [ ] `curl` a producción: HTML + CSS servido con los valores nuevos (hash recompilado, o archivo stale borrado)
- [ ] Espejo `:root` del child sincronizado si cambió alguna variable
- [ ] Lote registrado; validación del usuario recibida antes de la siguiente sección
