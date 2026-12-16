<?php
/**
 * Forma 9 · Persones (`persones`): Persona por `persones_tipus`, orden nativo (A55). 3 columnas → .fila; 2 → .fila--dues.
 */
$raons_id   = $args['sub']->ID;
$raons_tipo = (string) raons_camp( $raons_id, 'persones_tipus' );
if ( '' === $raons_tipo ) {
	return;
}
$raons_persones = raons_entrades( 'persona', array( 'meta_query' => array( array( 'key' => 'tipus', 'value' => $raons_tipo ) ) ) );
if ( ! $raons_persones ) {
	return;
}
$raons_classe = '2' === (string) raons_camp( $raons_id, 'persones_columnes' ) ? 'fila fila--dues' : 'fila';
?>
<ul class="llista-files">
	<?php
	foreach ( $raons_persones as $raons_p ) :
		$raons_etiqueta = raons_camp( $raons_p->ID, 'etiqueta' );
		$raons_perfil   = raons_camp( $raons_p->ID, 'perfil' );
		?>
	<li class="<?php echo esc_attr( $raons_classe ); ?>"><p class="fila__nom t-entradeta tinta-secundaria@d"><?php echo esc_html( get_the_title( $raons_p ) ); ?></p><?php if ( $raons_etiqueta ) : ?><p class="fila__etiqueta t-etiqueta t-etiqueta--majuscules tinta-ocre"><?php echo esc_html( $raons_etiqueta ); ?></p><?php endif; ?><?php if ( $raons_perfil ) : ?><p class="fila__text t-cos t-cos-gran@d tinta-secundaria"><?php echo esc_html( $raons_perfil ); ?></p><?php endif; ?></li>
	<?php endforeach; ?>
</ul>
