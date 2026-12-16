<?php
/**
 * Recursos del front: solo framework.css y framework.js (D11). Inter 400/500 locales (Paquete §3).
 */

defined( 'ABSPATH' ) || exit;

add_action( 'wp_enqueue_scripts', 'raons_recursos', 20 );
function raons_recursos() {
	$dir = get_stylesheet_directory();
	wp_enqueue_style( 'raons-framework', get_stylesheet_directory_uri() . '/framework.css', array(), (string) filemtime( $dir . '/framework.css' ) );
	wp_enqueue_script( 'raons-framework', get_stylesheet_directory_uri() . '/assets/js/framework.js', array(), (string) filemtime( $dir . '/assets/js/framework.js' ), true );
}

// Precarga de la Inter 400, como la maqueta.
add_action( 'wp_head', 'raons_precarga_fuente', 1 );
function raons_precarga_fuente() {
	printf( '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url( get_stylesheet_directory_uri() . '/assets/fonts/inter-400.woff2' ) );
}
