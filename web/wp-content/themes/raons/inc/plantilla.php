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

/**
 * ¿Página de la zona Monogràfics? (listado y fichas): cabecera y menú móvil amarillos con el menú «Monogràfics» (A30, A31).
 */
function raons_zona_monografics() {
	return is_post_type_archive( 'monografic' ) || is_singular( 'monografic' );
}

/**
 * Anterior y siguiente en círculo (A17) dentro de una lista de entradas ya ordenada. Con una sola, vacío.
 */
function raons_veins( $entrades, $id ) {
	$ids = wp_list_pluck( $entrades, 'ID' );
	$n   = count( $ids );
	$pos = array_search( $id, $ids, true );
	if ( $n < 2 || false === $pos ) {
		return array();
	}
	return array( 'anterior' => $entrades[ ( $pos - 1 + $n ) % $n ], 'seguent' => $entrades[ ( $pos + 1 ) % $n ] );
}

/**
 * Imagen de un adjunto (ID) con srcset; sin adjunto, cadena vacía.
 */
function raons_imatge( $id, $mida = 'large', $attr = array() ) {
	$id = absint( $id );
	return $id ? wp_get_attachment_image( $id, $mida, false, array_merge( array( 'alt' => '', 'loading' => 'lazy' ), $attr ) ) : '';
}

/**
 * Gráfico de la Memòria en SVG (A10, A20, A33; stack.md §Funcionamiento): la misma geometría que el módulo 5 de framework.js.
 * $valors: «52; 38; 27» (decimal con coma o punto). Donut: base 100 si la cifra lleva «%»; si no, la suma.
 * Barras: alto proporcional al mayor. Valores ilegibles o que no cuadran: cadena vacía (el dato queda en texto).
 */
function raons_grafic_svg( $tipus, $valors, $xifra ) {
	$llista = array();
	foreach ( explode( ';', (string) $valors ) as $part ) {
		$part = str_replace( ',', '.', trim( $part ) );
		if ( ! preg_match( '/^\d+(\.\d+)?$/', $part ) ) {
			return '';
		}
		$llista[] = (float) $part;
	}
	$suma = array_sum( $llista );
	if ( $suma <= 0 ) {
		return '';
	}
	$num = function ( $n ) {
		return rtrim( rtrim( number_format( $n, 3, '.', '' ), '0' ), '.' );
	};
	if ( 'donut' === $tipus ) {
		$base = false !== strpos( (string) $xifra, '%' ) ? 100 : $suma;
		if ( $suma > $base + 0.001 ) {
			return '';
		}
		$c   = 80;
		$attr = 'cx="80" cy="80" r="65" stroke-width="30"';
		$out = '<svg class="grafic__dibuix" viewBox="0 0 160 160" aria-hidden="true" focusable="false"><circle class="grafic__fons" ' . $attr . '></circle><g transform="rotate(-90 ' . $c . ' ' . $c . ')">';
		$inici = 0;
		foreach ( $llista as $v ) {
			$out   .= '<circle class="grafic__segment" ' . $attr . ' pathLength="' . $num( $base ) . '" stroke-dasharray="' . $num( $v ) . ' ' . $num( $base ) . '" stroke-dashoffset="' . $num( -$inici ) . '"></circle>';
			$inici += $v;
		}
		return $out . '</g></svg>';
	}
	if ( 'barres' === $tipus ) {
		$amplada = 138;
		$alcada  = 102;
		$gap     = 17;
		$maxim   = max( $llista );
		$barra   = ( $amplada - $gap * ( count( $llista ) - 1 ) ) / count( $llista );
		$out     = '<svg class="grafic__dibuix" viewBox="0 0 ' . $amplada . ' ' . $alcada . '" aria-hidden="true" focusable="false"><g>';
		foreach ( $llista as $i => $v ) {
			$h    = $v / $maxim * $alcada;
			$out .= '<rect class="grafic__segment" x="' . $num( $i * ( $barra + $gap ) ) . '" y="' . $num( $alcada - $h ) . '" width="' . $num( $barra ) . '" height="' . $num( $h ) . '"></rect>';
		}
		return $out . '</g></svg>';
	}
	return '';
}
