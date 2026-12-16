<?php
/**
 * Duplicar un apartado copia también sus subapartados, en borrador y colgando de la copia (A54),
 * con Yoast Duplicate Post («Duplica», A47). Nunca en una copia de «Rewrite & Republish» (A63).
 */

defined( 'ABSPATH' ) || exit;

/**
 * Tras duplicar un Apartat: copia cada subapartado del original con Duplicate Post y lo cuelga de la copia.
 *
 * @param int     $new_id ID de la copia.
 * @param WP_Post $post   Original.
 */
function raons_fn_duplicar_apartat( $new_id, $post ) {
	if ( ! $post instanceof WP_Post || 'apartat' !== $post->post_type || ! function_exists( 'duplicate_post_create_duplicate' ) ) {
		return;
	}
	if ( 1 === (int) get_post_meta( $new_id, '_dp_is_rewrite_republish_copy', true ) || 'dp-rewrite-republish' === get_post_status( $new_id ) ) {
		return; // A63.
	}
	$pto = get_post_type_object( 'subapartat' );
	if ( ! $pto || ! current_user_can( $pto->cap->create_posts ) ) {
		return;
	}
	$subs = get_posts( array(
		'post_type'   => 'subapartat',
		'post_status' => array( 'publish', 'draft', 'pending', 'private', 'future' ),
		'numberposts' => -1,
		'orderby'     => array( 'menu_order' => 'ASC', 'title' => 'ASC' ),
		'meta_query'  => array( array( 'key' => 'apartat', 'value' => (string) $post->ID ) ),
	) );
	$errors = 0;
	foreach ( $subs as $sub ) {
		$copia = duplicate_post_create_duplicate( $sub, 'draft' );
		if ( is_wp_error( $copia ) || ! $copia ) {
			$errors++;
			continue;
		}
		update_post_meta( $copia, 'apartat', (string) $new_id );
	}
	if ( $errors ) {
		set_transient( 'raons_fn_duplicar_' . get_current_user_id(), $errors, 300 );
	}
}
add_action( 'duplicate_post_after_duplicated', 'raons_fn_duplicar_apartat', 60, 2 );

/**
 * Aviso si algún subapartado no se pudo copiar.
 */
function raons_fn_duplicar_avis() {
	$clau   = 'raons_fn_duplicar_' . get_current_user_id();
	$errors = get_transient( $clau );
	if ( $errors ) {
		delete_transient( $clau );
		echo '<div class="notice notice-warning"><p>' . esc_html( sprintf( 'L’apartat s’ha duplicat, però %d subapartats no s’han pogut copiar.', (int) $errors ) ) . '</p></div>';
	}
}
add_action( 'admin_notices', 'raons_fn_duplicar_avis' );
