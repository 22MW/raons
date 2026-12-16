<?php
/**
 * Menú «Transparència» (A51, Prompt §5.1): agrupa Apartats, Subapartats, Persones, Memòries, Documents
 * y Grups de documents. Los tipos los registra JetEngine; aquí solo se cambia dónde salen en el menú.
 */

defined( 'ABSPATH' ) || exit;

/** Slug del menú padre: la lista de Apartats. */
const RAONS_FN_MENU = 'edit.php?post_type=apartat';

/**
 * Cuelga los tipos de Transparència del menú «Transparència».
 */
function raons_fn_menu_args( $args, $post_type ) {
	if ( in_array( $post_type, RAONS_FN_TRANSPARENCIA, true ) && ! empty( $args['show_ui'] ) ) {
		$args['show_in_menu'] = RAONS_FN_MENU;
	}
	return $args;
}
add_filter( 'register_post_type_args', 'raons_fn_menu_args', 20, 2 );

/**
 * Menú padre y entrada de los grupos de documentos.
 */
function raons_fn_menu() {
	if ( ! post_type_exists( 'apartat' ) ) {
		return;
	}
	add_menu_page( 'Transparència', 'Transparència', 'edit_posts', RAONS_FN_MENU, '', 'dashicons-visibility', 21 );
	if ( taxonomy_exists( 'grup_document' ) ) {
		$tax = get_taxonomy( 'grup_document' );
		add_submenu_page( RAONS_FN_MENU, $tax->labels->name, $tax->labels->name, $tax->cap->manage_terms, 'edit-tags.php?taxonomy=grup_document&post_type=document' );
	}
}
add_action( 'admin_menu', 'raons_fn_menu', 9 );

/**
 * Marca «Transparència» como abierto en la pantalla de los grupos de documentos.
 */
function raons_fn_menu_parent( $parent_file ) {
	$screen = get_current_screen();
	if ( $screen && 'grup_document' === $screen->taxonomy ) {
		return RAONS_FN_MENU;
	}
	return $parent_file;
}
add_filter( 'parent_file', 'raons_fn_menu_parent' );

/**
 * Submenú en el orden del Prompt §5.1 (Apartats, Subapartats, Persones, Memòries, Documents, Grups de documents),
 * sin la entrada repetida que WordPress crea con el nombre del menú padre.
 */
function raons_fn_menu_ordre() {
	global $submenu;
	if ( empty( $submenu[ RAONS_FN_MENU ] ) ) {
		return;
	}
	$ordre = array( 'edit.php?post_type=apartat', 'edit.php?post_type=subapartat', 'edit.php?post_type=persona', 'edit.php?post_type=memoria', 'edit.php?post_type=document', 'edit-tags.php?taxonomy=grup_document&post_type=document' );
	$items = array();
	foreach ( $submenu[ RAONS_FN_MENU ] as $item ) {
		if ( RAONS_FN_MENU === $item[2] && 'Transparència' === $item[0] ) {
			continue;
		}
		$pos     = array_search( $item[2], $ordre, true );
		$items[] = array( false === $pos ? 99 : $pos, $item );
	}
	usort(
		$items,
		function ( $a, $b ) {
			return $a[0] <=> $b[0];
		}
	);
	$submenu[ RAONS_FN_MENU ] = array_column( $items, 1 ); // phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited -- reordenar el submenú propio.
}
add_action( 'admin_menu', 'raons_fn_menu_ordre', 999 );
