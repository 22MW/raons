<?php
/**
 * Ayudas de la página Transparència (E10–E15, arquitectura-datos.md).
 * Apartat → Subapartat (`subapartat.apartat`) → filas según `forma`, una plantilla parcial por forma
 * en template-parts/files/[forma].php (stack.md, Prompt §5.3). Orden nativo (A55).
 */

defined( 'ABSPATH' ) || exit;

/**
 * Formas de fila que tienen plantilla (lista cerrada de arquitectura-datos.md).
 */
function raons_formes() {
	return array( 'dues_columnes', 'tres_columnes', 'etiqueta_valor', 'llista_numerada', 'taula', 'missio_visio_valors', 'eixos', 'premis', 'persones', 'memories', 'documents' );
}

/**
 * Subapartados publicados de un apartado, en su orden nativo.
 */
function raons_subapartats( $apartat_id ) {
	return raons_entrades( 'subapartat', array(
		'meta_query' => array( array( 'key' => 'apartat', 'value' => (string) absint( $apartat_id ) ) ),
	) );
}

/**
 * Líneas no vacías de un textarea (un ítem por línea).
 */
function raons_linies( $text ) {
	return array_values( array_filter( array_map( 'trim', preg_split( '/\R/', (string) $text ) ) ) );
}

/**
 * ¿Switcher de JetEngine activo?
 */
function raons_actiu( $valor ) {
	return filter_var( $valor, FILTER_VALIDATE_BOOLEAN );
}

/**
 * Icono de plegar del acordeón (mes / menys).
 */
function raons_icones_plegar() {
	return raons_icona( 'mes', 'icona icona--mes' ) . raons_icona( 'menys', 'icona icona--menys' );
}

/**
 * HTML de las filas de un subapartado (su parcial de forma). Vacío si la forma no tiene plantilla o no hay filas.
 */
function raons_files_html( $sub ) {
	$forma = (string) raons_camp( $sub->ID, 'forma' );
	if ( ! in_array( $forma, raons_formes(), true ) ) {
		return '';
	}
	ob_start();
	get_template_part( 'template-parts/files/' . $forma, null, array(
		'sub'   => $sub,
		'files' => raons_files( raons_camp( $sub->ID, $forma ) ),
	) );
	return trim( ob_get_clean() );
}

/**
 * HTML de un subapartado: con cabecera plegable o «sense capçalera» (A07). Sin filas, vacío.
 */
function raons_subapartat_html( $sub, $apartat_slug ) {
	$files = raons_files_html( $sub );
	if ( '' === $files ) {
		return '';
	}
	$forma = (string) raons_camp( $sub->ID, 'forma' );
	// Memòries: las tarjetas y su pie van directas en el apartado, como la maqueta.
	if ( 'memories' === $forma ) {
		return $files;
	}
	if ( raons_actiu( raons_camp( $sub->ID, 'sense_capcalera' ) ) ) {
		return '<div class="subapartat subapartat--sense-capcalera">' . $files . '</div>';
	}
	$cos   = $apartat_slug . '-' . $sub->post_name . '-cos';
	$intro = raons_camp( $sub->ID, 'intro' );
	$html  = '<div class="subapartat" data-acordio="obert">';
	$html .= '<h3 class="t-subtitol tinta-ocre"><button class="subapartat__boto" type="button" aria-expanded="true" aria-controls="' . esc_attr( $cos ) . '" data-acordio-boto><span>' . esc_html( get_the_title( $sub ) ) . '</span><span class="cercle cercle--md cercle--ocre" aria-hidden="true">' . raons_icones_plegar() . '</span></button></h3>';
	$html .= '<div class="subapartat__cos" id="' . esc_attr( $cos ) . '">';
	if ( $intro ) {
		$html .= '<p class="subapartat__intro t-cos-gran t-entradeta@d tinta-secundaria@d">' . esc_html( $intro ) . '</p>';
	}
	return $html . $files . '</div></div>';
}

/**
 * Apartados que se pintan, con el HTML de sus subapartados. Un apartado sin subapartados con filas no se pinta.
 */
function raons_apartats_transparencia() {
	$out = array();
	foreach ( raons_entrades( 'apartat' ) as $apartat ) {
		$subs = '';
		foreach ( raons_subapartats( $apartat->ID ) as $sub ) {
			$subs .= raons_subapartat_html( $sub, $apartat->post_name );
		}
		if ( '' !== $subs ) {
			$out[] = array( 'post' => $apartat, 'html' => $subs );
		}
	}
	return $out;
}
