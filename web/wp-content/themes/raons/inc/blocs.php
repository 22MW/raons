<?php
/**
 * Editor de bloques (03-arquitectura/stack.md §Editor de bloques, Paquete §3).
 *
 * - Lista cerrada de bloques: entradas (Artículo) y páginas (legales).
 * - Sin patrones, directorio de bloques, colores, tamaños ni espaciados libres.
 * - Cada bloque sale con las clases del framework (07-maquetacion/article.md §3 y legal.md §3):
 *   el HTML de Gutenberg se reescribe al de la maqueta en `render_block`. Ningún estilo propio.
 */

defined( 'ABSPATH' ) || exit;

/**
 * Bloques permitidos por tipo de contenido.
 */
function raons_blocs_permesos( $tipus ) {
	if ( 'post' === $tipus ) {
		return array(
			'core/paragraph',
			'core/heading',
			'core/image',
			'core/video',
			'core/embed',
			'core/quote',
			'core/columns',
			'core/column',
			'core/list',
			'core/list-item',
		);
	}
	return array( 'core/paragraph', 'core/heading', 'core/list', 'core/list-item' );
}

add_filter( 'allowed_block_types_all', 'raons_filtra_blocs', 10, 2 );
function raons_filtra_blocs( $permesos, $context ) {
	if ( empty( $context->post ) ) {
		return $permesos;
	}
	return raons_blocs_permesos( $context->post->post_type );
}

// Sin colores, tamaños, tipografías, espaciados ni bordes libres: el aspecto lo pone el framework.
add_action( 'after_setup_theme', 'raons_editor_sense_opcions', 21 );
function raons_editor_sense_opcions() {
	add_theme_support( 'editor-color-palette', array() );
	add_theme_support( 'editor-gradient-presets', array() );
	add_theme_support( 'editor-font-sizes', array() );
	add_theme_support( 'disable-custom-colors' );
	add_theme_support( 'disable-custom-gradients' );
	add_theme_support( 'disable-custom-font-sizes' );
	remove_theme_support( 'core-block-patterns' );
}

add_filter( 'wp_theme_json_data_theme', 'raons_editor_theme_json' );
function raons_editor_theme_json( $dades ) {
	return $dades->update_with(
		array(
			'version'  => 3,
			'settings' => array(
				'appearanceTools' => false,
				'color'           => array(
					'custom'          => false,
					'customGradient'  => false,
					'customDuotone'   => false,
					'defaultPalette'  => false,
					'defaultGradients' => false,
					'defaultDuotone'  => false,
					'palette'         => array(),
					'gradients'       => array(),
					'duotone'         => array(),
					'background'      => false,
					'text'            => false,
					'link'            => false,
				),
				'typography'      => array(
					'customFontSize'   => false,
					'defaultFontSizes' => false,
					'fontSizes'        => array(),
					'dropCap'          => false,
					'lineHeight'       => false,
					'fontStyle'        => false,
					'fontWeight'       => false,
					'letterSpacing'    => false,
					'textDecoration'   => false,
					'textTransform'    => false,
					'writingMode'      => false,
				),
				'spacing'         => array(
					'padding'  => false,
					'margin'   => false,
					'blockGap' => null,
				),
				'border'          => array(
					'color'  => false,
					'radius' => false,
					'style'  => false,
					'width'  => false,
				),
			),
		)
	);
}

// Sin patrones (ni los de WordPress.org) ni directorio de bloques.
add_filter( 'should_load_remote_block_patterns', '__return_false' );
remove_action( 'enqueue_block_editor_assets', 'wp_enqueue_editor_block_directory_assets' );

add_filter( 'block_editor_settings_all', 'raons_editor_sense_patrons' );
function raons_editor_sense_patrons( $ajustos ) {
	$ajustos['__experimentalBlockPatterns']          = array();
	$ajustos['__experimentalBlockPatternCategories'] = array();
	return $ajustos;
}

// Dos estilos de encabezado (Paquete §3): Subtítol (etiqueta ocre, por defecto) y Títol de secció.
add_action( 'init', 'raons_estils_de_bloc' );
function raons_estils_de_bloc() {
	register_block_style( 'core/heading', array( 'name' => 'subtitol', 'label' => 'Subtítol', 'is_default' => true ) );
	register_block_style( 'core/heading', array( 'name' => 'titol', 'label' => 'Títol de secció' ) );
}

// Ajustes del editor que solo existen en JS: columnas solo con imagen y vídeo, 2 o 3 columnas, vídeos de YouTube o Vimeo.
add_action( 'enqueue_block_editor_assets', 'raons_editor_js' );
function raons_editor_js() {
	$fitxer = get_stylesheet_directory() . '/editor/blocs.js';
	wp_enqueue_script( 'raons-editor-blocs', get_stylesheet_directory_uri() . '/editor/blocs.js', array( 'wp-blocks', 'wp-hooks', 'wp-dom-ready' ), (string) filemtime( $fitxer ), true );
}

/* Render: HTML de Gutenberg → HTML de la maqueta ---------------------------------------------------------- */

add_filter( 'render_block', 'raons_render_bloc', 10, 2 );
function raons_render_bloc( $html, $bloc ) {
	if ( is_admin() || '' === trim( (string) $html ) ) {
		return $html;
	}
	switch ( $bloc['blockName'] ) {
		case 'core/heading':
			$titol = false !== strpos( (string) ( $bloc['attrs']['className'] ?? '' ), 'is-style-titol' );
			return raons_bloc_classe( $html, null, 'lectura__encapcalament ' . ( $titol ? 't-titol tinta-ocre' : 't-etiqueta t-etiqueta--majuscules tinta-ocre' ) );
		case 'core/list':
			return raons_bloc_llista( $html, ! empty( $bloc['attrs']['ordered'] ) );
		case 'core/image':
			return raons_bloc_media( $html, '#(?:<a\b[^>]*>\s*)?<img\b[^>]*>(?:\s*</a>)?#is', '' );
		case 'core/video':
			return raons_bloc_media( $html, '#<video\b.*?</video>#is', ' media--video' );
		case 'core/embed':
			return raons_bloc_media( $html, '#<div class="wp-block-embed__wrapper">\s*(.*?)\s*</div>#is', ' media--video', 1 );
		case 'core/quote':
			return raons_bloc_cita( $html );
		case 'core/columns':
			return raons_bloc_columnes( $html, count( (array) ( $bloc['innerBlocks'] ?? array() ) ) );
	}
	return $html;
}

// Párrafo: WordPress 7 le añade `wp-block-paragraph` en `render_block_core/paragraph` (prioridad 10), después de
// `render_block`; por eso se trata aquí, detrás.
add_filter( 'render_block_core/paragraph', 'raons_render_paragraf', 20 );
function raons_render_paragraf( $html ) {
	return is_admin() || '' === trim( (string) $html ) ? $html : raons_bloc_classe( $html, 'P', 't-entradeta' );
}

/**
 * Pone la clase del framework al primer elemento (o al primero de la etiqueta dada), sin las de Gutenberg.
 */
function raons_bloc_classe( $html, $etiqueta, $classe ) {
	$p = new WP_HTML_Tag_Processor( $html );
	if ( $p->next_tag( $etiqueta ? array( 'tag_name' => $etiqueta ) : array() ) ) {
		$p->set_attribute( 'class', $classe );
	}
	return $p->get_updated_html();
}

/**
 * Lista numerada «Claus» (ol) o lista con viñetas del texto legal (ul).
 */
function raons_bloc_llista( $html, $numerada ) {
	$p      = new WP_HTML_Tag_Processor( $html );
	$primer = true;
	while ( $p->next_tag() ) {
		$tag = $p->get_tag();
		if ( $primer && in_array( $tag, array( 'OL', 'UL' ), true ) ) {
			$numerada ? $p->set_attribute( 'class', 'llista-numerada llista-numerada--lectura t-entradeta' ) : $p->remove_attribute( 'class' );
			$primer = false;
		} elseif ( 'LI' === $tag ) {
			$p->set_attribute( 'class', $numerada ? 'llista-numerada__element' : 't-entradeta' );
		}
	}
	return $p->get_updated_html();
}

/**
 * Imagen, vídeo o inserción con su pie: figure.media > .media__marc + figcaption.media__peu.
 */
function raons_bloc_media( $html, $patro, $modificador, $grup = 0 ) {
	if ( ! preg_match( $patro, $html, $m ) ) {
		return $html;
	}
	$peu = '';
	if ( preg_match( '#<figcaption\b[^>]*>(.*?)</figcaption>#is', $html, $c ) && '' !== trim( wp_strip_all_tags( $c[1] ) ) ) {
		$peu = '<figcaption class="media__peu t-etiqueta tinta-secundaria">' . trim( $c[1] ) . '</figcaption>';
	}
	return '<figure class="media' . $modificador . '"><div class="media__marc">' . $m[ $grup ] . '</div>' . $peu . '</figure>';
}

/**
 * Cita con atribución: figure.cita > blockquote > p.t-subtitol + figcaption.cita__autoria.
 */
function raons_bloc_cita( $html ) {
	$autoria = '';
	if ( preg_match( '#<cite\b[^>]*>(.*?)</cite>#is', $html, $c ) ) {
		$html = str_replace( $c[0], '', $html );
		if ( '' !== trim( wp_strip_all_tags( $c[1] ) ) ) {
			$autoria = '<figcaption class="cita__autoria t-etiqueta tinta-secundaria">' . trim( $c[1] ) . '</figcaption>';
		}
	}
	if ( ! preg_match( '#<blockquote\b[^>]*>(.*)</blockquote>#is', $html, $b ) ) {
		return $html;
	}
	$p = new WP_HTML_Tag_Processor( $b[1] );
	while ( $p->next_tag( array( 'tag_name' => 'P' ) ) ) {
		$p->set_attribute( 'class', 't-subtitol' );
	}
	return '<figure class="cita"><blockquote>' . trim( $p->get_updated_html() ) . '</blockquote>' . $autoria . '</figure>';
}

/**
 * Medios en columnas: 2 → .reixa--parella con .media--mitja; 3 → carrusel .carrusel--media con .media--terc.
 */
function raons_bloc_columnes( $html, $columnes ) {
	if ( ! preg_match_all( '#<figure class="media[^"]*">.*?</figure>#is', $html, $m ) ) {
		return '';
	}
	$terc = $columnes >= 3;
	$out  = '';
	foreach ( $m[0] as $figura ) {
		$figura = preg_replace( '#^<figure class="media[^"]*">#', '<figure class="media ' . ( $terc ? 'media--terc' : 'media--mitja' ) . '">', $figura );
		$out   .= $terc ? '<li>' . $figura . '</li>' : $figura;
	}
	return $terc ? '<ul class="carrusel carrusel--media">' . $out . '</ul>' : '<div class="reixa reixa--parella">' . $out . '</div>';
}
