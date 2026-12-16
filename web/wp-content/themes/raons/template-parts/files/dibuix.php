<?php
/**
 * Filas con dibujo (formas 6 y 7): imagen a 165, título y texto. Sin imagen, la fila sale sin dibujo.
 */
$raons_files = array_filter( $args['files'], function ( $f ) {
	return '' !== trim( (string) ( $f['titol'] ?? '' ) );
} );
if ( ! $raons_files ) {
	return;
}
?>
<ul class="llista-files">
	<?php
	foreach ( $raons_files as $raons_f ) :
		$raons_img = raons_imatge( $raons_f['imatge'] ?? 0, 'medium', array( 'width' => 165, 'height' => 165, 'sizes' => '165px' ) );
		?>
	<li class="fila <?php echo esc_attr( $args['variant'] ); ?>"><?php if ( $raons_img ) : ?><div class="<?php echo esc_attr( $args['dibuix'] ); ?>"><?php echo $raons_img; // wp_get_attachment_image. ?></div><?php endif; ?><p class="fila__nom t-entradeta tinta-ocre"><?php echo esc_html( $raons_f['titol'] ); ?></p><p class="fila__text t-cos t-cos-gran@d"><?php echo esc_html( $raons_f['text'] ?? '' ); ?></p></li>
	<?php endforeach; ?>
</ul>
