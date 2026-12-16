<?php
/**
 * Página «Documentació» (A49, A58, A59, A62): lee los `.md` de la carpeta `doc/` del plugin, con menú lateral,
 * buscador y el botón «Copiar el prompt» en la guía para IA. Aspecto de L'apòstrof (doc-viewer.php), sin 22MW Admin Kit.
 * `doc/` no se abre por URL (doc/.htaccess e index.php vacío; A57).
 */

defined( 'ABSPATH' ) || exit;

/** Capacidad para ver la documentación (Editor y Administrador). */
const RAONS_FN_DOC_CAP = 'edit_pages';

/** Documento con el prompt para copiar (A58). */
const RAONS_FN_DOC_PROMPT = '05-guia-ia.md';

/**
 * Carpeta `doc/` del plugin.
 */
function raons_fn_doc_dir() {
	return RAONS_FN_PATH . 'doc';
}

/**
 * Menú «Documentació».
 */
function raons_fn_doc_menu() {
	if ( is_dir( raons_fn_doc_dir() ) ) {
		add_menu_page( 'Documentació', 'Documentació', RAONS_FN_DOC_CAP, 'raons-documentacio', 'raons_fn_doc_render', 'dashicons-book-alt', 81 );
	}
}
add_action( 'admin_menu', 'raons_fn_doc_menu' );

/**
 * Documentos `.md` de `doc/`, por nombre de archivo; el título es su primer `# `.
 */
function raons_fn_doc_collect() {
	$docs  = array();
	$files = glob( raons_fn_doc_dir() . '/*.md' );
	sort( $files );
	foreach ( (array) $files as $file ) {
		$text  = (string) file_get_contents( $file ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents -- archivo local del plugin.
		$title = basename( $file );
		if ( preg_match( '/^#\s+(.+)$/m', $text, $m ) ) {
			$title = trim( $m[1] );
		}
		$docs[] = array( 'id' => basename( $file ), 'title' => $title, 'text' => $text );
	}
	return array( 'docs' => $docs, 'prompt' => RAONS_FN_DOC_PROMPT );
}

/**
 * Hoja y JS propios de la página.
 */
function raons_fn_doc_assets( $hook ) {
	if ( 'toplevel_page_raons-documentacio' !== $hook ) {
		return;
	}
	wp_enqueue_style( 'raons-fn-documentacio', RAONS_FN_URL . 'assets/css/documentacio.css', array(), RAONS_FN_VERSION );
	wp_enqueue_script( 'raons-fn-documentacio', RAONS_FN_URL . 'assets/js/documentacio.js', array(), RAONS_FN_VERSION, true );
}
add_action( 'admin_enqueue_scripts', 'raons_fn_doc_assets' );

/**
 * Pantalla «Documentació».
 */
function raons_fn_doc_render() {
	if ( ! current_user_can( RAONS_FN_DOC_CAP ) ) {
		return;
	}
	$json = wp_json_encode( raons_fn_doc_collect(), JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_UNESCAPED_UNICODE );
	?>
	<div id="raons-doc">
		<nav>
			<h1>Documentació</h1>
			<input id="raons-doc-q" type="search" placeholder="Cerca a tots els documents…" aria-label="Cerca a la documentació" />
			<div id="raons-doc-menu"></div>
		</nav>
		<main id="raons-doc-main"></main>
	</div>
	<script id="raons-doc-data" type="application/json"><?php echo $json; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- JSON con HEX_TAG/AMP/APOS/QUOT. ?></script>
	<?php
}
