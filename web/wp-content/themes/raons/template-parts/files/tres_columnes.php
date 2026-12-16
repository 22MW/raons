<?php
/**
 * Forma 2 · 3 columnes (`tres_columnes`): `nom`, `etiqueta`, `descripcio` → .fila. Sin etiqueta, la columna queda vacía.
 */
$raons_files = array_filter( $args['files'], function ( $f ) {
	return '' !== trim( (string) ( $f['nom'] ?? '' ) ) || '' !== trim( (string) ( $f['descripcio'] ?? '' ) );
} );
if ( ! $raons_files ) {
	return;
}
?>
<ul class="llista-files">
	<?php foreach ( $raons_files as $raons_f ) : ?>
	<li class="fila"><p class="fila__nom t-entradeta tinta-secundaria@d"><?php echo esc_html( $raons_f['nom'] ?? '' ); ?></p><?php if ( '' !== trim( (string) ( $raons_f['etiqueta'] ?? '' ) ) ) : ?><p class="fila__etiqueta t-etiqueta t-etiqueta--majuscules tinta-ocre"><?php echo esc_html( $raons_f['etiqueta'] ); ?></p><?php endif; ?><p class="fila__text t-cos t-cos-gran@d tinta-secundaria"><?php echo esc_html( $raons_f['descripcio'] ?? '' ); ?></p></li>
	<?php endforeach; ?>
</ul>
