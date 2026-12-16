<?php
/**
 * Forma 3 · Etiqueta i valor (`etiqueta_valor`): `etiqueta`, `valor` → .fila--dues.
 */
$raons_files = array_filter( $args['files'], function ( $f ) {
	return '' !== trim( (string) ( $f['etiqueta'] ?? '' ) ) || '' !== trim( (string) ( $f['valor'] ?? '' ) );
} );
if ( ! $raons_files ) {
	return;
}
?>
<ul class="llista-files">
	<?php foreach ( $raons_files as $raons_f ) : ?>
	<li class="fila fila--dues"><p class="fila__nom t-etiqueta t-etiqueta--majuscules tinta-ocre"><?php echo esc_html( $raons_f['etiqueta'] ?? '' ); ?></p><p class="fila__text t-entradeta t-cos-gran@d tinta-secundaria@d"><?php echo esc_html( $raons_f['valor'] ?? '' ); ?></p></li>
	<?php endforeach; ?>
</ul>
