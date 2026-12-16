<?php
/**
 * Nota «Què controla aquesta pantalla» (A53) en cada lista y pantalla de edición del panel de Raons,
 * con el mismo estilo en Transparència, Monogràfics y Opcions globals (A50).
 * Textos provisionales (2026-12-17): descriptivos y mínimos, hasta que Misha o Raons los revisen.
 */

defined( 'ABSPATH' ) || exit;

/**
 * Textos por pantalla: [ tipo|taxonomía|opciones ][ llista|edicio ].
 */
function raons_fn_notes() {
	return array(
		'apartat'         => array(
			'llista' => 'Els apartats de la pàgina Transparència, en l’ordre en què surten. Arrossega una fila (o fes servir les fletxes del teclat a la nansa) per canviar l’ordre: es desa sol.',
			'edicio' => 'Un apartat de Transparència: títol, entradeta, fons i etiqueta de l’índex. El contingut són els seus subapartats, que trobaràs a la llista de sota. «Duplica» copia també els subapartats, en esborrany.',
		),
		'subapartat'      => array(
			'llista' => 'Els subapartats de Transparència. Tria un apartat al filtre per veure’n només els seus i ordenar-los arrossegant.',
			'edicio' => 'Un bloc de files dins d’un apartat. Tria l’apartat, la forma (com es veuen les files) i omple les files d’aquesta forma.',
		),
		'persona'         => array(
			'llista' => 'Les persones de l’equip i les col·laboradores. L’ordre d’aquesta llista és el de la Home i Transparència: arrossega per canviar-lo.',
			'edicio' => 'Una persona: nom, foto, tipus (equip o col·laboradora), etiqueta i perfil. LinkedIn és opcional.',
		),
		'memoria'         => array(
			'llista' => 'Les memòries anuals. Per fer la d’un any nou, «Duplica» la de l’any anterior i canvia’n les dades.',
			'edicio' => 'La memòria d’un any: capçalera, dades amb gràfic, blocs A i B, projectes destacats, fites i agraïments.',
		),
		'document'        => array(
			'llista' => 'Els documents de l’apartat Documentació. L’ordre dins de cada grup és el número «Ordre».',
			'edicio' => 'Un document: títol, grup i fitxer PDF.',
		),
		'servei'          => array(
			'llista' => 'Els cinc serveis de la Home. L’ordre d’aquesta llista és el de les pestanyes: arrossega per canviar-lo.',
			'edicio' => 'Un servei: descripció, què oferim, il·lustració i els projectes que es mostren (màxim 3).',
		),
		'projecte'        => array(
			'llista' => 'Els projectes que s’obren al visor de la Home i de les memòries.',
			'edicio' => 'Un projecte: dades, imatge, repte, què vam fer i cita. Els camps buits no surten a la web.',
		),
		'monografic'      => array(
			'llista' => 'Els monogràfics, en l’ordre del número «Ordre».',
			'edicio' => 'Un monogràfic: subtítol, imatge, presentació, contingut destacat, continguts i recursos (màxim 8).',
		),
		'grup_document'   => array(
			'llista' => 'Els grups de l’apartat Documentació. Arrossega una fila per canviar l’ordre en què surten: es desa sol.',
			'edicio' => 'Un grup de documents. El nom és el títol del grup a la web.',
		),
		'opcions-globals' => array(
			'edicio' => 'Textos i enllaços que surten a tot el web: Home, franges destacades, contacte, arxius i capçalera de Monogràfics.',
		),
	);
}

/**
 * Clave y contexto de la pantalla actual, o null.
 */
function raons_fn_nota_actual() {
	$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;
	if ( ! $screen ) {
		return null;
	}
	$notes = raons_fn_notes();
	if ( false !== strpos( $screen->id, 'opcions-globals' ) ) {
		return array( 'opcions-globals', 'edicio' );
	}
	if ( 'edit-tags' === $screen->base && isset( $notes[ $screen->taxonomy ] ) ) {
		return array( $screen->taxonomy, 'llista' );
	}
	if ( 'term' === $screen->base && isset( $notes[ $screen->taxonomy ] ) ) {
		return array( $screen->taxonomy, 'edicio' );
	}
	if ( 'edit' === $screen->base && isset( $notes[ $screen->post_type ] ) ) {
		return array( $screen->post_type, 'llista' );
	}
	if ( 'post' === $screen->base && isset( $notes[ $screen->post_type ] ) ) {
		return array( $screen->post_type, 'edicio' );
	}
	return null;
}

/**
 * HTML de la nota.
 */
function raons_fn_nota_html( $text ) {
	return '<div class="raons-nota" role="note"><p class="raons-nota__titol">Què controla aquesta pantalla</p><p>' . esc_html( $text ) . '</p></div>';
}

/**
 * Nota en listas, términos y opciones (avisos del admin).
 */
function raons_fn_nota_avis() {
	$actual = raons_fn_nota_actual();
	if ( ! $actual || 'post' === get_current_screen()->base ) {
		return;
	}
	$notes = raons_fn_notes();
	if ( ! empty( $notes[ $actual[0] ][ $actual[1] ] ) ) {
		echo raons_fn_nota_html( $notes[ $actual[0] ][ $actual[1] ] ); // Escapado en raons_fn_nota_html().
	}
}
add_action( 'admin_notices', 'raons_fn_nota_avis' );

/**
 * Nota en las pantallas de edición (clásicas: los tipos de JetEngine no tienen editor de bloques).
 */
function raons_fn_nota_edicio( $post ) {
	$notes = raons_fn_notes();
	if ( ! empty( $notes[ $post->post_type ]['edicio'] ) ) {
		echo raons_fn_nota_html( $notes[ $post->post_type ]['edicio'] ); // Escapado en raons_fn_nota_html().
	}
}
add_action( 'edit_form_after_title', 'raons_fn_nota_edicio' );

/**
 * Estilos de admin del plugin (no los del framework del front) en las pantallas con nota.
 */
function raons_fn_admin_css() {
	if ( raons_fn_nota_actual() ) {
		wp_enqueue_style( 'raons-fn-admin', RAONS_FN_URL . 'assets/css/admin.css', array(), RAONS_FN_VERSION );
	}
}
add_action( 'admin_enqueue_scripts', 'raons_fn_admin_css' );
