<?php
/**
 * Forma 1 · 2 columnes (`dues_columnes`): `nom`, `descripcio` → .fila--dues.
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
	<li class="fila fila--dues"><p class="fila__nom t-entradeta tinta-secundaria@d"><?php echo esc_html( $raons_f['nom'] ?? '' ); ?></p><p class="fila__text t-cos t-cos-gran@d tinta-secundaria"><?php echo esc_html( $raons_f['descripcio'] ?? '' ); ?></p></li>
	<?php endforeach; ?>
</ul>
