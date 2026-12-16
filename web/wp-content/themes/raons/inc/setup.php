<?php
/**
 * Lista base del tema (03-arquitectura/stack.md §Tema): soportes, editor y menús.
 */

defined( 'ABSPATH' ) || exit;

add_action( 'after_setup_theme', 'raons_setup', 20 );
function raons_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'script', 'style' ) );
	add_theme_support( 'responsive-embeds' );

	// El editor se ve como la web: solo framework.css, sin la hoja de editor de GeneratePress.
	add_theme_support( 'editor-styles' );
	remove_editor_styles();
	add_editor_style( 'framework.css' );

	// La paleta del editor de GeneratePress no es la de Raons.
	remove_theme_support( 'editor-color-palette' );

	// Menús de la lista base (5). El «primary» de GeneratePress no se usa.
	unregister_nav_menu( 'primary' );
	register_nav_menus(
		array(
			'principal'   => 'Principal',
			'monografics' => 'Monogràfics',
			'peu'         => 'Peu',
			'legal'       => 'Legal',
		)
	);
}
