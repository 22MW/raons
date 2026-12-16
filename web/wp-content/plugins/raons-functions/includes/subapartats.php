<?php
/**
 * Lista de los subapartados del apartado en su pantalla de edición (A60): enlaces y orden, solo para ver.
 */

defined( 'ABSPATH' ) || exit;

/**
 * Caja «Subapartats d’aquest apartat».
 */
function raons_fn_subapartats_caixa() {
	add_meta_box( 'raons-subapartats', 'Subapartats d’aquest apartat', 'raons_fn_subapartats_render', 'apartat', 'normal', 'low' );
}
add_action( 'add_meta_boxes_apartat', 'raons_fn_subapartats_caixa' );

/**
 * Pinta la lista (todos los estados, en el orden nativo).
 */
function raons_fn_subapartats_render( $post ) {
	$subs = get_posts( array(
		'post_type'   => 'subapartat',
		'post_status' => array( 'publish', 'draft', 'pending', 'private', 'future' ),
		'numberposts' => -1,
		'orderby'     => array( 'menu_order' => 'ASC', 'title' => 'ASC' ),
		'meta_query'  => array( array( 'key' => 'apartat', 'value' => (string) $post->ID ) ),
	) );
	if ( ! $subs ) {
		echo '<p>Encara no té subapartats.</p>';
	} else {
		echo '<ol class="raons-subapartats">';
		foreach ( $subs as $i => $sub ) {
			$forma  = (string) get_post_meta( $sub->ID, 'forma', true );
			$estat  = 'publish' === $sub->post_status ? '' : ' · ' . get_post_status_object( $sub->post_status )->label;
			$titol  = get_the_title( $sub ) ?: '(sense títol)';
			$enllac = current_user_can( 'edit_post', $sub->ID ) ? get_edit_post_link( $sub->ID ) : '';
			echo '<li><span class="raons-subapartats__ordre">' . esc_html( $i + 1 ) . '.</span><span>';
			echo $enllac ? '<a href="' . esc_url( $enllac ) . '">' . esc_html( $titol ) . '</a>' : esc_html( $titol );
			echo ' <span class="raons-subapartats__forma">' . esc_html( ( $forma ? '· ' . $forma : '' ) . $estat ) . '</span></span></li>';
		}
		echo '</ol>';
	}
	$llista = add_query_arg( array( 'post_type' => 'subapartat', 'raons_apartat' => $post->ID ), admin_url( 'edit.php' ) );
	echo '<p><a href="' . esc_url( $llista ) . '">Ordenar els subapartats</a> · <a href="' . esc_url( admin_url( 'post-new.php?post_type=subapartat' ) ) . '">Afegir un subapartat</a></p>';
}
