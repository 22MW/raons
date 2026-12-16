<?php
/**
 * Forma 4 · Amb llista numerada (`llista_numerada`): `nom`, `descripcio`, `titol_llista`, `items` (un ítem por línea).
 * .fila--dues con ol.llista-numerada--fila; sin `items`, la fila se ve como la forma 1.
 */
$raons_files = array_filter( $args['files'], function ( $f ) {
	return '' !== trim( (string) ( $f['nom'] ?? '' ) ) || '' !== trim( (string) ( $f['descripcio'] ?? '' ) );
} );
if ( ! $raons_files ) {
	return;
}
?>
<ul class="llista-files">
	<?php
	foreach ( $raons_files as $raons_f ) :
		$raons_items = raons_linies( $raons_f['items'] ?? '' );
		$raons_titol = trim( (string) ( $raons_f['titol_llista'] ?? '' ) );
		?>
	<li class="fila fila--dues"><p class="fila__nom t-entradeta tinta-secundaria@d"><?php echo esc_html( $raons_f['nom'] ?? '' ); ?></p><?php if ( $raons_items ) : ?><div class="fila__text"><p class="t-cos t-cos-gran@d tinta-secundaria"><?php echo esc_html( $raons_f['descripcio'] ?? '' ); ?></p><?php if ( $raons_titol ) : ?><p class="fila__llista-titol t-etiqueta t-etiqueta--majuscules tinta-ocre"><?php echo esc_html( $raons_titol ); ?></p><?php endif; ?><ol class="llista-numerada llista-numerada--fila t-cos t-cos-gran@d tinta-secundaria"><?php foreach ( $raons_items as $raons_item ) : ?><li class="llista-numerada__element"><?php echo esc_html( $raons_item ); ?></li><?php endforeach; ?></ol></div><?php else : ?><p class="fila__text t-cos t-cos-gran@d tinta-secundaria"><?php echo esc_html( $raons_f['descripcio'] ?? '' ); ?></p><?php endif; ?></li>
	<?php endforeach; ?>
</ul>
