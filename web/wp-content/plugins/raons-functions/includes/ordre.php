<?php
/**
 * Ordenar arrastrando, también con teclado (A48, A55, A56):
 * - Listas de Apartats, Subapartats (filtradas por apartado), Serveis y Persones → «Ordre» nativo (`menu_order`).
 * - Lista de Grups de documents → metadato oculto del término `_raons_ordre` (A71; WordPress no tiene orden de términos).
 * Solo reordena las filas visibles. Seguridad: nonce, capacidad del tipo o de la taxonomía y comprobación de cada fila.
 */

defined( 'ABSPATH' ) || exit;

/** Metadato oculto del orden de los grupos de documentos (A71). */
const RAONS_FN_ORDRE_TERME = '_raons_ordre';

/**
 * ¿La lista actual deja arrastrar? Sin búsqueda, sin otro orden y, en Subapartats, filtrada por un apartado.
 */
function raons_fn_ordre_actiu( $post_type ) {
	// phpcs:disable WordPress.Security.NonceVerification.Recommended -- solo lectura de la vista.
	if ( ! empty( $_GET['s'] ) || ( ! empty( $_GET['orderby'] ) && 'menu_order' !== $_GET['orderby'] ) ) {
		return false;
	}
	if ( 'subapartat' === $post_type && empty( $_GET['raons_apartat'] ) ) {
		return false;
	}
	// phpcs:enable
	$pto = get_post_type_object( $post_type );
	return $pto && current_user_can( $pto->cap->edit_others_posts );
}

/**
 * Orden por defecto de las listas arrastrables y filtro de Subapartats por apartado.
 */
function raons_fn_ordre_consulta( $query ) {
	if ( ! is_admin() || ! $query->is_main_query() || ! function_exists( 'get_current_screen' ) ) {
		return;
	}
	$screen = get_current_screen();
	if ( ! $screen || 'edit' !== $screen->base || ! in_array( $screen->post_type, RAONS_FN_ARROSSEGAR, true ) ) {
		return;
	}
	if ( ! $query->get( 'orderby' ) ) {
		$query->set( 'orderby', array( 'menu_order' => 'ASC', 'title' => 'ASC' ) );
	}
	$apartat = isset( $_GET['raons_apartat'] ) ? absint( $_GET['raons_apartat'] ) : 0; // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- filtro de la vista.
	if ( 'subapartat' === $screen->post_type && $apartat ) {
		$query->set( 'meta_query', array( array( 'key' => 'apartat', 'value' => (string) $apartat ) ) );
	}
}
add_action( 'pre_get_posts', 'raons_fn_ordre_consulta' );

/**
 * Desplegable «Apartat» en la lista de Subapartats.
 */
function raons_fn_ordre_filtre( $post_type ) {
	if ( 'subapartat' !== $post_type ) {
		return;
	}
	$actual = isset( $_GET['raons_apartat'] ) ? absint( $_GET['raons_apartat'] ) : 0; // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- filtro de la vista.
	$apartats = get_posts( array( 'post_type' => 'apartat', 'post_status' => 'any', 'numberposts' => -1, 'orderby' => array( 'menu_order' => 'ASC', 'title' => 'ASC' ) ) );
	echo '<label class="screen-reader-text" for="raons-apartat">Apartat</label><select name="raons_apartat" id="raons-apartat"><option value="0">Tots els apartats</option>';
	foreach ( $apartats as $a ) {
		echo '<option value="' . esc_attr( $a->ID ) . '"' . selected( $actual, $a->ID, false ) . '>' . esc_html( get_the_title( $a ) ) . '</option>';
	}
	echo '</select>';
}
add_action( 'restrict_manage_posts', 'raons_fn_ordre_filtre' );

/**
 * Columna «Ordre» con la nansa de arrastre.
 */
function raons_fn_ordre_columnes( $cols ) {
	$out = array();
	foreach ( $cols as $k => $v ) {
		$out[ $k ] = $v;
		if ( 'cb' === $k ) {
			$out['raons_ordre'] = 'Ordre';
		}
	}
	return isset( $out['raons_ordre'] ) ? $out : array_merge( array( 'raons_ordre' => 'Ordre' ), $cols );
}

/**
 * Nansa (si se puede arrastrar) o el número «Ordre».
 */
function raons_fn_ordre_cela_post( $col, $post_id ) {
	if ( 'raons_ordre' !== $col ) {
		return;
	}
	$post = get_post( $post_id );
	if ( raons_fn_ordre_actiu( $post->post_type ) ) {
		echo '<button type="button" class="raons-asa" aria-label="' . esc_attr( 'Mou «' . get_the_title( $post ) . '». Fletxes amunt i avall per canviar l’ordre' ) . '">⋮⋮</button>';
	} else {
		echo esc_html( $post->menu_order );
	}
}

foreach ( RAONS_FN_ARROSSEGAR as $raons_fn_tipus ) {
	add_filter( "manage_{$raons_fn_tipus}_posts_columns", 'raons_fn_ordre_columnes' );
	add_action( "manage_{$raons_fn_tipus}_posts_custom_column", 'raons_fn_ordre_cela_post', 10, 2 );
}
unset( $raons_fn_tipus );

/**
 * Columna «Ordre» en la lista de Grups de documents.
 */
add_filter( 'manage_edit-grup_document_columns', 'raons_fn_ordre_columnes' );
add_filter(
	'manage_grup_document_custom_column',
	function ( $out, $col, $term_id ) {
		if ( 'raons_ordre' !== $col ) {
			return $out;
		}
		$term = get_term( $term_id );
		return '<button type="button" class="raons-asa" aria-label="' . esc_attr( 'Mou «' . $term->name . '». Fletxes amunt i avall per canviar l’ordre' ) . '">⋮⋮</button>';
	},
	10,
	3
);

/**
 * Grupos de documentos en su orden (A71) en el admin; los nuevos van al final.
 */
function raons_fn_ordre_termes( $terms, $taxonomies, $args ) {
	if ( ! is_admin() || ! in_array( 'grup_document', (array) $taxonomies, true ) || ! empty( $args['orderby'] ) && 'name' !== $args['orderby'] || ( isset( $_GET['orderby'] ) ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- solo lectura.
		return $terms;
	}
	if ( ! is_array( $terms ) || ! $terms || ! is_object( reset( $terms ) ) ) {
		return $terms;
	}
	usort(
		$terms,
		function ( $a, $b ) {
			$oa = get_term_meta( $a->term_id, RAONS_FN_ORDRE_TERME, true );
			$ob = get_term_meta( $b->term_id, RAONS_FN_ORDRE_TERME, true );
			$oa = '' === $oa ? PHP_INT_MAX : (int) $oa;
			$ob = '' === $ob ? PHP_INT_MAX : (int) $ob;
			return $oa === $ob ? strcmp( $a->name, $b->name ) : $oa <=> $ob;
		}
	);
	return $terms;
}
add_filter( 'get_terms', 'raons_fn_ordre_termes', 10, 3 );

add_action(
	'created_grup_document',
	function ( $term_id ) {
		$max = 0;
		foreach ( get_terms( array( 'taxonomy' => 'grup_document', 'hide_empty' => false, 'fields' => 'ids' ) ) as $id ) {
			$max = max( $max, (int) get_term_meta( $id, RAONS_FN_ORDRE_TERME, true ) );
		}
		update_term_meta( $term_id, RAONS_FN_ORDRE_TERME, $max + 1 );
	}
);

/**
 * JS del arrastre en las listas que lo tienen.
 */
function raons_fn_ordre_js() {
	$screen = get_current_screen();
	if ( ! $screen ) {
		return;
	}
	$dades = null;
	if ( 'edit' === $screen->base && in_array( $screen->post_type, RAONS_FN_ARROSSEGAR, true ) && raons_fn_ordre_actiu( $screen->post_type ) ) {
		$dades = array( 'accio' => 'raons_fn_ordre', 'objecte' => $screen->post_type );
	} elseif ( 'edit-tags' === $screen->base && 'grup_document' === $screen->taxonomy && current_user_can( get_taxonomy( 'grup_document' )->cap->manage_terms ) ) {
		$dades = array( 'accio' => 'raons_fn_ordre_termes', 'objecte' => 'grup_document' );
	}
	if ( ! $dades ) {
		return;
	}
	wp_enqueue_style( 'raons-fn-admin', RAONS_FN_URL . 'assets/css/admin.css', array(), RAONS_FN_VERSION );
	wp_enqueue_script( 'raons-fn-ordre', RAONS_FN_URL . 'assets/js/ordre.js', array( 'jquery', 'jquery-ui-sortable' ), RAONS_FN_VERSION, true );
	wp_localize_script( 'raons-fn-ordre', 'raonsOrdre', array_merge( $dades, array(
		'ajax'  => admin_url( 'admin-ajax.php' ),
		'nonce' => wp_create_nonce( 'raons_fn_ordre' ),
		'desat' => 'Ordre desat.',
		'error' => 'No s’ha pogut desar l’ordre. Torna a carregar la pàgina.',
	) ) );
}
add_action( 'admin_enqueue_scripts', 'raons_fn_ordre_js' );

/**
 * IDs enteros y únicos de la petición.
 */
function raons_fn_ordre_ids() {
	$ids = isset( $_POST['ids'] ) ? (array) wp_unslash( $_POST['ids'] ) : array(); // phpcs:ignore WordPress.Security.NonceVerification.Missing -- comprobado antes.
	return array_values( array_unique( array_filter( array_map( 'absint', $ids ) ) ) );
}

/**
 * AJAX: guarda el «Ordre» nativo de las entradas visibles, reutilizando sus mismos huecos de orden.
 */
function raons_fn_ordre_ajax() {
	check_ajax_referer( 'raons_fn_ordre', 'nonce' );
	$post_type = isset( $_POST['objecte'] ) ? sanitize_key( wp_unslash( $_POST['objecte'] ) ) : '';
	$pto       = get_post_type_object( $post_type );
	if ( ! $pto || ! in_array( $post_type, RAONS_FN_ARROSSEGAR, true ) || ! current_user_can( $pto->cap->edit_others_posts ) ) {
		wp_send_json_error( 'permis', 403 );
	}
	$ids = raons_fn_ordre_ids();
	if ( count( $ids ) < 2 || count( $ids ) > 500 ) {
		wp_send_json_error( 'ids', 400 );
	}
	$posts   = array();
	$apartat = null;
	foreach ( $ids as $id ) {
		$p = get_post( $id );
		if ( ! $p || $p->post_type !== $post_type || ! current_user_can( 'edit_post', $id ) ) {
			wp_send_json_error( 'fila', 400 );
		}
		if ( 'subapartat' === $post_type ) {
			$a = (string) get_post_meta( $id, 'apartat', true );
			if ( null !== $apartat && $a !== $apartat ) {
				wp_send_json_error( 'apartat', 400 );
			}
			$apartat = $a;
		}
		$posts[ $id ] = (int) $p->menu_order;
	}
	$forats = array_values( $posts );
	sort( $forats );
	if ( count( array_unique( $forats ) ) < count( $forats ) ) {
		$forats = range( $forats[0], $forats[0] + count( $forats ) - 1 );
	}
	global $wpdb;
	foreach ( $ids as $i => $id ) {
		if ( $posts[ $id ] !== $forats[ $i ] ) {
			// Directo a la tabla: wp_update_post dispararía los guardados de JetEngine sin sus campos en la petición.
			$wpdb->update( $wpdb->posts, array( 'menu_order' => $forats[ $i ] ), array( 'ID' => $id ), array( '%d' ), array( '%d' ) );
			clean_post_cache( $id );
		}
	}
	wp_send_json_success( array_combine( array_map( 'strval', $ids ), $forats ) );
}
add_action( 'wp_ajax_raons_fn_ordre', 'raons_fn_ordre_ajax' );

/**
 * AJAX: guarda el orden de los grupos de documentos en su metadato oculto (A71).
 */
function raons_fn_ordre_termes_ajax() {
	check_ajax_referer( 'raons_fn_ordre', 'nonce' );
	$tax = get_taxonomy( 'grup_document' );
	if ( ! $tax || ! current_user_can( $tax->cap->manage_terms ) ) {
		wp_send_json_error( 'permis', 403 );
	}
	$ids = raons_fn_ordre_ids();
	if ( count( $ids ) < 2 || count( $ids ) > 200 ) {
		wp_send_json_error( 'ids', 400 );
	}
	foreach ( $ids as $id ) {
		$t = get_term( $id, 'grup_document' );
		if ( ! $t || is_wp_error( $t ) ) {
			wp_send_json_error( 'fila', 400 );
		}
	}
	$out = array();
	foreach ( $ids as $i => $id ) {
		update_term_meta( $id, RAONS_FN_ORDRE_TERME, $i + 1 );
		$out[ (string) $id ] = $i + 1;
	}
	wp_send_json_success( $out );
}
add_action( 'wp_ajax_raons_fn_ordre_termes', 'raons_fn_ordre_termes_ajax' );
