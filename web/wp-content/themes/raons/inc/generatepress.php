<?php
/**
 * GeneratePress como base, sin nada visible (A64): sin CSS, JS ni microdatos en el front,
 * sin estilos en el editor, sin panel «Layout» y sin secciones de diseño en el Customizer.
 * Comprobado con GeneratePress 3.6.1.
 */

defined( 'ABSPATH' ) || exit;

// Microdatos: el único marcado es el de Rank Math (A03).
add_filter( 'generate_schema_type', '__return_empty_string' );

// Front: fuera los estilos y scripts del padre, incluido el CSS dinámico y las fuentes de Google.
add_action( 'after_setup_theme', 'raons_gp_sin_front', 20 );
function raons_gp_sin_front() {
	remove_action( 'wp_enqueue_scripts', 'generate_scripts' );
	remove_action( 'wp_enqueue_scripts', 'generate_enqueue_dynamic_css', 50 );
	remove_action( 'wp_enqueue_scripts', 'generate_enqueue_google_fonts', 0 );
	remove_action( 'wp_enqueue_scripts', 'generate_do_third_party_plugin_css', 50 );

	// Marcado que GeneratePress añade fuera de sus plantillas: viewport duplicado, script de accesibilidad,
	// navegación clonada, búsqueda modal y clases de body y de entrada.
	remove_action( 'wp_head', 'generate_add_viewport', 1 );
	remove_action( 'wp_footer', 'generate_do_a11y_scripts' );
	remove_action( 'wp_footer', 'generate_clone_sidebar_navigation' );
	remove_action( 'wp_footer', 'generate_do_search_modal' );
	remove_filter( 'body_class', 'generate_body_classes' );
	remove_filter( 'post_class', 'generate_post_classes' );
}

// Red de seguridad: cualquier recurso servido desde la carpeta del padre se quita del front.
add_action( 'wp_enqueue_scripts', 'raons_gp_quitar_restos', 999 );
function raons_gp_quitar_restos() {
	$padre = get_template_directory_uri();
	foreach ( array( wp_styles(), wp_scripts() ) as $cola ) {
		foreach ( (array) $cola->queue as $handle ) {
			$src = isset( $cola->registered[ $handle ] ) ? (string) $cola->registered[ $handle ]->src : '';
			if ( 0 === strpos( $handle, 'generate-' ) || ( $src && 0 === strpos( $src, $padre ) ) ) {
				$cola->dequeue( $handle );
			}
		}
	}
	wp_dequeue_style( 'font-awesome' );
}

// Editor de bloques: sin estilos, fuentes ni panel de diseño de GeneratePress.
add_action( 'after_setup_theme', 'raons_gp_sin_editor', 20 );
function raons_gp_sin_editor() {
	remove_filter( 'block_editor_settings_all', 'generate_add_inline_block_editor_styles' );
	remove_action( 'enqueue_block_editor_assets', 'generate_enqueue_google_fonts' );
	remove_action( 'enqueue_block_editor_assets', 'generate_enqueue_backend_block_editor_assets' );
	remove_action( 'add_meta_boxes', 'generate_register_layout_meta_box' );
	remove_action( 'save_post', 'generate_save_layout_meta_data' );
	remove_action( 'admin_enqueue_scripts', 'generate_enqueue_meta_box_scripts' );
}

// Customizer: fuera los paneles y secciones de GeneratePress; quedan los de WordPress (identidad, menús, portada).
add_action( 'customize_register', 'raons_gp_sin_customizer', 1000 );
function raons_gp_sin_customizer( $wp_customize ) {
	foreach ( $wp_customize->panels() as $id => $panel ) {
		if ( 0 === strpos( $id, 'generate' ) ) {
			$wp_customize->remove_panel( $id );
		}
	}
	foreach ( $wp_customize->sections() as $id => $section ) {
		if ( 0 === strpos( $id, 'generate' ) || ( $section->panel && 0 === strpos( $section->panel, 'generate' ) ) ) {
			$wp_customize->remove_section( $id );
		}
	}
}
