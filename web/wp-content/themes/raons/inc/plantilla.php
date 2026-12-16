<?php
/**
 * Ayudas de plantilla.
 */

defined( 'ABSPATH' ) || exit;

/**
 * URL escapada de un archivo del tema.
 */
function raons_uri( $ruta ) {
	return esc_url( get_stylesheet_directory_uri() . '/' . ltrim( $ruta, '/' ) );
}

/**
 * Enlaces de primer nivel de un menú por ubicación: array de [ 'url', 'titol' ].
 * Sin menú asignado, vacío (el bloque no se pinta).
 */
function raons_menu( $ubicacio ) {
	$ubicacions = get_nav_menu_locations();
	$enllacos   = array();
	if ( empty( $ubicacions[ $ubicacio ] ) ) {
		return $enllacos;
	}
	foreach ( (array) wp_get_nav_menu_items( $ubicacions[ $ubicacio ] ) as $item ) {
		if ( 0 === (int) $item->menu_item_parent ) {
			$enllacos[] = array( 'url' => $item->url, 'titol' => $item->title );
		}
	}
	return $enllacos;
}

/**
 * Icono del sprite del framework.
 */
function raons_icona( $nom, $classe = 'icona' ) {
	return '<svg class="' . esc_attr( $classe ) . '" aria-hidden="true" focusable="false"><use href="' . raons_uri( 'assets/svg/icones.svg' ) . '#' . esc_attr( $nom ) . '"></use></svg>';
}

/**
 * Campo de la Options Page «Opcions globals» (JetEngine).
 */
function raons_opcio( $camp ) {
	if ( function_exists( 'jet_engine' ) ) {
		$valor = jet_engine()->listings->data->get_option( 'opcions-globals::' . $camp );
	} else {
		$opcions = get_option( 'opcions-globals' );
		$valor   = is_array( $opcions ) && isset( $opcions[ $camp ] ) ? $opcions[ $camp ] : '';
	}
	return is_string( $valor ) ? trim( $valor ) : $valor;
}

/**
 * Campo de una entrada (meta de JetEngine).
 */
function raons_camp( $post_id, $camp ) {
	$valor = get_post_meta( $post_id, $camp, true );
	return is_string( $valor ) ? trim( $valor ) : $valor;
}

/**
 * Filas de un repeater de JetEngine, en orden.
 */
function raons_files( $valor ) {
	return is_array( $valor ) ? array_values( $valor ) : array();
}

/**
 * Párrafos de un textarea (separados por línea en blanco).
 */
function raons_paragrafs( $text ) {
	return array_values( array_filter( array_map( 'trim', preg_split( '/\R\s*\R/', (string) $text ) ) ) );
}

/**
 * URL de un adjunto (campo media de JetEngine guardado como ID).
 */
function raons_adjunt_url( $id, $mida = 'full' ) {
	$id = absint( $id );
	return $id ? wp_get_attachment_image_url( $id, $mida ) ?: wp_get_attachment_url( $id ) : '';
}

/**
 * Entradas publicadas de un tipo en el orden nativo (A55).
 */
function raons_entrades( $tipus, $args = array() ) {
	return get_posts( array_merge( array( 'post_type' => $tipus, 'post_status' => 'publish', 'numberposts' => -1, 'orderby' => array( 'menu_order' => 'ASC', 'title' => 'ASC' ) ), $args ) );
}

/**
 * Proyectos de un servicio (`servei.projectes`, ordenados, máx. 3).
 */
function raons_projectes_servei( $servei_id ) {
	$ids = array_slice( array_filter( array_map( 'absint', (array) get_post_meta( $servei_id, 'projectes', true ) ) ), 0, 3 );
	$out = array();
	foreach ( $ids as $id ) {
		$p = get_post( $id );
		if ( $p && 'projecte' === $p->post_type && 'publish' === $p->post_status ) {
			$out[] = $p;
		}
	}
	return $out;
}
