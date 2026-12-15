---
name: elementor-setup
description: Arranque de un proyecto nuevo en Elementor Pro vía MCP (Novamira, emcp-tools, o equivalente) — child theme, fuentes custom, Global Colors, Global Typography y página de Design System de referencia con hooks dinámicos. Úsala al empezar un proyecto o rediseño, antes de construir ninguna página real.
---


# Arranque de proyecto Elementor

Sigue también `elementor-dev` para la disciplina de controles nativos/permisos/qué servidor MCP usar para qué durante todo lo que hagas aquí.

**Valores numéricos de dimensiones (padding/margin/border-width/etc.) SIEMPRE como texto entre comillas.** Al escribir controles tipo `dimensions` (padding, margin, border_width, gap...) por API, manda cada número como **string** (`"top":"14"`), nunca como número JSON puro (`"top":14`). El CSS compilado en PHP renderiza igual en ambos casos, pero el editor visual de Elementor guarda estos valores como texto (así los escribe su propio JS al arrastrar un slider o teclear), y si recibe un número sin comillas no lo reconoce como "puesto" — lo muestra como vacío/0 en el panel del editor aunque el valor exista y se vea bien en la web real. Verifica el edit releyendo el elemento y comprobando que el JSON guardado tiene las comillas, no solo que el CSS servido se ve bien.

## 0. Origen del sistema de diseño — nunca inventar

- Si el usuario ha pasado un diseño/sistema de estilos ya hecho (HTML de referencia, tokens CSS, Figma exportado, etc.), úsalo como fuente de verdad para todo lo de abajo — colores, tipografía, espaciados, radios, sombras exactos, no aproximados.
- Si el usuario **no** ha pasado nada, **pregunta dónde coger los estilos** antes de crear un solo color o fuente. No inventes una paleta, una escala tipográfica, ni valores de espaciado/radio/sombra por tu cuenta.

## 1. Child theme

- Comprueba el tema padre activo. Crea un child theme (`style.css` con cabecera `Template: <padre>` + `functions.php` que encola el estilo padre y luego el del child).
- Actívalo y verifica que el page builder sigue operativo sin errores tras el cambio.

## 2. Fuentes custom

- Para cada fuente del sistema de diseño, comprueba en la fuente origen (ej. Google Fonts) si tiene eje de peso y/o tamaño óptico continuo (variable font).
  - Si es variable: un único WOFF2 variable por estilo (normal/italic), **el binario real servido por el CDN de origen** (para Google Fonts: pedir la API CSS2 con User-Agent de navegador moderno y copiar la URL de `fonts.gstatic.com` del subset que cubra el idioma del proyecto) — no un release de terceros aunque declare los mismos ejes, no garantiza el mismo resultado visual.
  - Si no es variable: un archivo estático por peso/estilo necesario.
- Sube los WOFF2 al child theme (`wp-content/themes/<child>/fonts/<fuente>/`) con un endpoint de subida + `curl PUT` (son binarios, no base64) — herramienta de este tipo suele vivir en el servidor MCP general (tipo Novamira), no en el especializado en Elementor.
- Regístralas como Custom Fonts del page builder. Si no hay ability MCP dedicada, inspecciona el código fuente del plugin para replicar su estructura exacta (CPT/meta/taxonomía según corresponda) en vez de improvisar un formato — usa el método propio del plugin para generar el CSS `@font-face` si existe, no lo escribas a mano.
- Registra también los archivos como adjuntos reales de la Media Library (no solo rutas en el filesystem) para que el panel de edición de fuentes del builder los reconozca.
- Verifica que las fuentes aparecen en el selector de fuentes del builder antes de continuar.

## 3. Global Colors

- Lee la paleta completa del sistema de diseño (regla 0).
- Los colores "de sistema" del builder que no se puedan eliminar vía API: renómbralos y recoloréalos para ocupar los primeros puestos en vez de dejarlos con nombre genérico.
- Borra los colores personalizados preexistentes que no pertenezcan al sistema nuevo (con confirmación si no es evidente que son basura de una sesión/diseño anterior).
- Verifica el resultado final listando los estilos del Kit (o el equivalente "global settings" del servidor MCP especializado en Elementor) y comparando contra la paleta origen, uno a uno.
- Nunca crear un color nuevo a mitad de proyecto sin pedir permiso antes — ver `elementor-dev` regla 0/5.

## 4. Global Typography

- Lee la escala tipográfica completa del sistema de diseño (todos los niveles: display, headings, body, overline/label, etc.).
- Si algún nivel de la escala coincide con un slot "de sistema" del builder, renómbralo con el nombre real del token en vez de dejarlo genérico — no lo dupliques como estilo personalizado.
- Crea como tipografía personalizada los niveles que no tengan hueco en los slots de sistema.
- Verifica fuente, peso, tamaño, line-height y letter-spacing/transform de cada nivel contra el origen.

## 5. Página de Design System (referencia)

Construir una página (privada o borrador) con secciones que documenten el sistema en vivo. Las secciones de **Colores** y **Tipografía** deben ser dinámicas: leen el Kit activo en tiempo real y se repintan solas cuando cambian los Global Colors/Typography, en vez de contenido estático que haya que reconstruir a mano.

**Antes de crear este código pregunta al usuario dos cosas**: (1) autorización explícita — es código personalizado, excepción a "solo widgets nativos"; (2) dónde debe vivir — `functions.php`/una plantilla del child theme, o un snippet en el gestor de código del proyecto (WPCodeBox2 u equivalente) si existe uno. No lo decidas tú.

Patrón ya probado (adapta los nombres de shortcode al proyecto): dos shortcodes PHP, uno por sección, que leen `_elementor_page_settings` del Kit activo:

```php
// [proyecto_colors] — pinta los Global Colors del Kit activo en vivo
$kit_id = \Elementor\Plugin::$instance->kits_manager->get_active_id();
$settings = get_post_meta( $kit_id, '_elementor_page_settings', true );

$system_colors = $settings['system_colors'] ?? [];
$custom_colors = $settings['custom_colors'] ?? [];

foreach ( array_merge( $system_colors, $custom_colors ) as $color ) {
    // cada $color trae: _id, title, color (hex)
    printf(
        '<div class="ds-color-card"><div class="ds-swatch" style="background:%1$s"></div><span>%2$s</span><code>%1$s</code></div>',
        esc_attr( $color['color'] ),
        esc_html( $color['title'] )
    );
}
```

```php
// [proyecto_typography] — pinta la escala tipográfica del Kit activo en vivo, ordenada por tamaño desc
$kit_id = \Elementor\Plugin::$instance->kits_manager->get_active_id();
$settings = get_post_meta( $kit_id, '_elementor_page_settings', true );

$system_typo = $settings['system_typography'] ?? [];
$custom_typo = $settings['custom_typography'] ?? [];
$all = array_merge( $system_typo, $custom_typo );

usort( $all, fn( $a, $b ) => ( $b['typography_font_size']['size'] ?? 0 ) <=> ( $a['typography_font_size']['size'] ?? 0 ) );

foreach ( $all as $t ) {
    printf(
        '<div class="ds-type-row" style="font-family:%1$s; font-weight:%2$s; font-size:%3$spx; line-height:%4$s; text-transform:%5$s; letter-spacing:%6$s;">%7$s — %3$s/%4$s</div>',
        esc_attr( $t['typography_font_family'] ?? 'inherit' ),
        esc_attr( $t['typography_font_weight'] ?? 400 ),
        esc_attr( $t['typography_font_size']['size'] ?? 16 ),
        esc_attr( $t['typography_line_height']['size'] ?? 1.4 ),
        esc_attr( $t['typography_text_transform'] ?? 'none' ),
        esc_attr( $t['typography_letter_spacing']['size'] ?? 'normal' ),
        esc_html( $t['title'] )
    );
}
```

Si va en WPCodeBox2 (u otro gestor con hook de shortcode dedicado), regístralo con su hook nativo de shortcode (suele envolver el código en `add_shortcode()` automáticamente). Si va en `functions.php` del child theme, envuélvelo tú mismo en `add_shortcode( 'proyecto_colors', function() { ob_start(); ?> ... <?php return ob_get_clean(); } )`.

Secciones adicionales útiles en la misma página: botones (variantes), tarjetas (con los efectos/hover del sistema), y una sección de "efectos y utilidades CSS" si el proyecto ya tiene clases de utilidad reutilizables — documentar ahí cómo aplicarlas en el builder (qué clase, en qué campo). Cualquier clase de utilidad CSS nueva que se cree durante el proyecto se añade a esta página como referencia.

## 6. Conexión MCP especializada en Elementor (si el sitio ya tiene un plugin de este tipo instalado)

Antes de asumir que el único camino es un servidor MCP genérico tipo Novamira, comprueba si el sitio ya tiene un plugin MCP dedicado a Elementor instalado (busca en plugins activos algo como "elementor-mcp"/"emcp-tools" o similar) — si existe, es preferible para construir/editar páginas (ver `elementor-dev` regla -1). Para conectarlo:

- Revisa qué transportes soporta el entorno de Codex actual — en VSCode + Codex, el formato `command`/`args`/`env` (proceso `npx` local) es el que funciona de forma fiable; el transporte remoto directo `url`/`streamable-http` puede no conectar aunque el endpoint esté bien.
- Application Password de WordPress (Ajustes de usuario → Application Passwords) suele ser suficiente como autenticación, sin necesidad de montar un flujo OAuth completo si el proxy del plugin lo soporta.
- Añádelo en `.mcp.json` del proyecto para que quede documentado junto al repo.
- Tras crear/editar `.mcp.json`, reinicia la sesión de Codex para que recoja el servidor.
- Si da `HTTP 429` en el handshake, sospecha primero de un firewall/plugin de seguridad de hosting (tipo Imunify) antes que de la configuración del MCP.

## 7. Antes de dar el arranque por terminado

- Confirma que fuentes, colores y tipografía se ven correctos en un widget de prueba real (no solo en el panel de ajustes del Kit).
- Confirma con el usuario que la paleta/escala final coincide con el sistema de diseño origen antes de empezar a construir páginas reales sobre ella.
- Documenta en las reglas del proyecto (por ejemplo, `AGENTS.md`) qué servidores MCP quedaron conectados y para qué se usa cada uno — la próxima sesión no debería tener que redescubrirlo.
