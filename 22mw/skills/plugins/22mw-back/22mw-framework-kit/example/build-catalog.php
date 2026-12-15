<?php
/**
 * 22MW Admin Kit — genera el catálogo que se abre sin WordPress.
 *
 * Uso:  php 22mw-admin-kit/example/build-catalog.php
 * Escribe catalogo.html (componentes), catalogo-ajustes.html, catalogo-lista.html y catalogo-foco.html (pantalla sin menú)
 * en la carpeta del kit.
 * Se vuelve a lanzar cada vez que cambia una pieza. Solo es una herramienta: no se copia a ningún plugin.
 *
 * @package VF_Admin_Kit
 */

if ( 'cli' !== PHP_SAPI ) {
	exit;
}

define( 'ABSPATH', __DIR__ . '/' );

// Lo mínimo de WordPress que usan los ayudantes, para poder escribir el HTML desde la consola.
// phpcs:disable -- Dobles de las funciones de WordPress, solo para esta herramienta.
function esc_html( $t ) { return htmlspecialchars( (string) $t, ENT_QUOTES, 'UTF-8' ); }
function esc_attr( $t ) { return htmlspecialchars( (string) $t, ENT_QUOTES, 'UTF-8' ); }
function esc_textarea( $t ) { return htmlspecialchars( (string) $t, ENT_QUOTES, 'UTF-8' ); }
function esc_url( $t ) { return htmlspecialchars( (string) $t, ENT_QUOTES, 'UTF-8' ); }
function esc_url_raw( $t ) { return (string) $t; }
function wp_kses_post( $t ) { return (string) $t; }
function wp_kses( $t, $allowed = array() ) { return (string) $t; }
function trailingslashit( $t ) { return rtrim( (string) $t, '/' ) . '/'; }
function wp_json_encode( $d ) { return json_encode( $d ); }
function wp_create_nonce( $a ) { return 'catalogo'; }
function wp_nonce_field( $a, $n = '_wpnonce', $r = true ) { echo '<input type="hidden" name="' . esc_attr( $n ) . '" value="catalogo">'; }
function selected( $a, $b = true ) { if ( (string) $a === (string) $b ) { echo ' selected="selected"'; } }
function checked( $a, $b = true ) { if ( (string) $a === (string) $b ) { echo ' checked="checked"'; } }
function disabled( $a, $b = true ) { if ( (string) $a === (string) $b ) { echo ' disabled="disabled"'; } }
// phpcs:enable

require dirname( __DIR__ ) . '/admin-kit.php';
require __DIR__ . '/example-page.php';

$views = array(
	'components' => 'catalogo.html',
	'settings'   => 'catalogo-ajustes.html',
	'list'       => 'catalogo-lista.html',
	'focus'      => 'catalogo-foco.html',
);

foreach ( $views as $view => $file ) {
	ob_start();
	vf_admin_kit_example_page(
		array(
			'view'     => $view,
			'urls'     => $views,
			'logo_url' => 'example/logo-example.svg',
			'logo_dark_url' => 'example/logo-example-night.svg',
			'icons'    => array(
				'view' => 'example/icon-view-example.svg',
				'file' => 'example/icon-file-example.svg',
			),
		)
	);
	$page = (string) ob_get_clean();

	$html  = "<!doctype html>\n<html lang=\"es\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n";
	$html .= "<title>22MW Admin Kit " . VF_Admin_Kit::VERSION . " — catálogo</title>\n";
	$html .= "<link rel=\"stylesheet\" href=\"css/admin-kit.css\">\n<link rel=\"stylesheet\" href=\"example/example.css\">\n</head>\n";
	$html .= "<body class=\"vf-kit-page ex-static\">\n<!-- Generado con example/build-catalog.php. No se edita a mano. -->\n";
	$html .= $page . "\n<script src=\"js/admin-kit.js\"></script>\n<script src=\"example/example.js\"></script>\n</body>\n</html>\n";

	file_put_contents( dirname( __DIR__ ) . '/' . $file, $html );
	echo $file . ' (' . strlen( $html ) . " bytes)\n";
}
