<?php
/**
 * Dibujos en las opciones `forma` (Subapartat, 11) y `fons` (Apartat, 3) (A52), solo con estilos de admin
 * sobre el radio de JetEngine (`input.cx-radio-input[name=…][value=…] + label`). No lee ni escribe campos:
 * si JetEngine cambia su HTML, queda el texto de la opción.
 */

defined( 'ABSPATH' ) || exit;

/**
 * Hoja de los dibujos en la edición de Apartat y Subapartat (los dibujos son SVG de assets/img/formes/).
 */
function raons_fn_formes_css() {
	$screen = get_current_screen();
	if ( $screen && 'post' === $screen->base && in_array( $screen->post_type, array( 'apartat', 'subapartat' ), true ) ) {
		wp_enqueue_style( 'raons-fn-admin', RAONS_FN_URL . 'assets/css/admin.css', array(), RAONS_FN_VERSION );
	}
}
add_action( 'admin_enqueue_scripts', 'raons_fn_formes_css' );
