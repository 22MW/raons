<?php
/**
 * Forma 11 · Documents (`documents`): documentos por `grup_document`. Grupos por su orden oculto (A71, `_raons_ordre`,
 * lo guarda el arrastre de raons-functions) y documentos por «Ordre» nativo (A13). Grupo sin documentos, no se pinta.
 * Documento sin PDF: sin enlace (el paquete no trae los archivos).
 */
$raons_grups = get_terms( array( 'taxonomy' => 'grup_document', 'hide_empty' => true ) );
if ( is_wp_error( $raons_grups ) || ! $raons_grups ) {
	return;
}
usort( $raons_grups, function ( $a, $b ) {
	$oa = get_term_meta( $a->term_id, '_raons_ordre', true );
	$ob = get_term_meta( $b->term_id, '_raons_ordre', true );
	$oa = '' === $oa ? PHP_INT_MAX : (int) $oa;
	$ob = '' === $ob ? PHP_INT_MAX : (int) $ob;
	return $oa === $ob ? strcmp( $a->name, $b->name ) : $oa <=> $ob;
} );
$raons_blocs = array();
foreach ( $raons_grups as $raons_g ) {
	$raons_docs = raons_entrades( 'document', array( 'tax_query' => array( array( 'taxonomy' => 'grup_document', 'terms' => $raons_g->term_id ) ) ) );
	if ( $raons_docs ) {
		$raons_blocs[] = array( $raons_g, $raons_docs );
	}
}
if ( ! $raons_blocs ) {
	return;
}
?>
<ul class="llista-files">
	<?php foreach ( $raons_blocs as $raons_b ) : ?>
	<li class="fila fila--grup"><h3 class="fila__nom t-entradeta tinta-ocre tinta-secundaria@d"><?php echo esc_html( $raons_b[0]->name ); ?></h3><ul class="fila__text">
		<?php
		foreach ( $raons_b[1] as $raons_d ) :
			$raons_url = raons_adjunt_url( raons_camp( $raons_d->ID, 'fitxer' ) );
			?>
		<li><a class="recurs recurs--compacte"<?php echo $raons_url ? ' href="' . esc_url( $raons_url ) . '"' : ''; ?>><span class="recurs__titol t-cos-gran tinta-secundaria@d"><?php echo esc_html( get_the_title( $raons_d ) ); ?></span><span class="recurs__accio"><span class="pastilla pastilla--ocre t-etiqueta">PDF</span><span class="cercle cercle--md cercle--ocre" aria-hidden="true"><?php echo raons_icona( 'descarrega' ); ?></span></span></a></li>
		<?php endforeach; ?>
	</ul></li>
	<?php endforeach; ?>
</ul>
