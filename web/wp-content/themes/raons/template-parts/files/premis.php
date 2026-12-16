<?php
/**
 * Forma 8 · Premis per any (`premis`): `any`, `premis` (un premio por línea) → .fila--any con ul.fila__vinyetes.
 */
$raons_files = array_filter( $args['files'], function ( $f ) {
	return '' !== trim( (string) ( $f['any'] ?? '' ) ) && raons_linies( $f['premis'] ?? '' );
} );
if ( ! $raons_files ) {
	return;
}
?>
<ul class="llista-files">
	<?php foreach ( $raons_files as $raons_f ) : ?>
	<li class="fila fila--any"><p class="fila__nom t-entradeta tinta-ocre"><?php echo esc_html( $raons_f['any'] ); ?></p><ul class="fila__text fila__vinyetes t-cos t-cos-gran@d"><?php foreach ( raons_linies( $raons_f['premis'] ) as $raons_p ) : ?><li><?php echo esc_html( $raons_p ); ?></li><?php endforeach; ?></ul></li>
	<?php endforeach; ?>
</ul>
