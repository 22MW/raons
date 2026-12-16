<?php
/**
 * Forma 5 · Taula (`taula`): `any`, `administracio`, `concepte`, `import`. Cabecera fija en catalán.
 */
$raons_files = array_filter( $args['files'], function ( $f ) {
	return '' !== trim( implode( '', array_map( 'strval', array( $f['any'] ?? '', $f['administracio'] ?? '', $f['concepte'] ?? '', $f['import'] ?? '' ) ) ) );
} );
if ( ! $raons_files ) {
	return;
}
?>
<table class="taula" role="table">
	<thead class="taula__capcalera" role="rowgroup"><tr class="taula__fila" role="row"><th class="taula__any t-etiqueta t-etiqueta--majuscules tinta-ocre" role="columnheader" scope="col">Any</th><th class="taula__administracio t-etiqueta t-etiqueta--majuscules tinta-ocre" role="columnheader" scope="col">Administració</th><th class="taula__concepte t-etiqueta t-etiqueta--majuscules tinta-ocre" role="columnheader" scope="col">Concepte</th><th class="taula__import t-etiqueta t-etiqueta--majuscules tinta-ocre" role="columnheader" scope="col">Import</th></tr></thead>
	<tbody role="rowgroup">
		<?php foreach ( $raons_files as $raons_f ) : ?>
		<tr class="taula__fila" role="row"><td class="taula__any t-etiqueta tinta-ocre t-cos-gran@d tinta-secundaria@d" role="cell"><?php echo esc_html( $raons_f['any'] ?? '' ); ?></td><td class="taula__administracio t-entradeta t-cos-gran@d tinta-secundaria@d" role="cell"><?php echo esc_html( $raons_f['administracio'] ?? '' ); ?></td><td class="taula__concepte t-cos t-cos-gran@d tinta-secundaria" role="cell"><?php echo esc_html( $raons_f['concepte'] ?? '' ); ?></td><td class="taula__import t-cos t-cos-gran@d tinta-secundaria@d" role="cell"><?php echo esc_html( $raons_f['import'] ?? '' ); ?></td></tr>
		<?php endforeach; ?>
	</tbody>
</table>
