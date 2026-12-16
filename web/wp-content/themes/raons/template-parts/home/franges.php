<?php
/**
 * Home · Franjas destacadas (.franja). Opcions globals › Franges (A21, A78): campos con prefijo
 * franja_groga_* y franja_fosca_*. Solo las activas, amarilla primero; en móvil, solo la primera (A09, por CSS).
 * Sin enlace, la franja va sin href.
 */
foreach ( array( 'franja_groga' => '', 'franja_fosca' => ' franja--fosca' ) as $raons_p => $raons_mod ) :
	if ( 'true' !== raons_opcio( $raons_p . '_activa' ) ) {
		continue;
	}
	$raons_etiqueta = raons_opcio( $raons_p . '_etiqueta' );
	$raons_text     = raons_opcio( $raons_p . '_text' );
	$raons_boto     = raons_opcio( $raons_p . '_text_boto' );
	$raons_enllac   = raons_opcio( $raons_p . '_enllac' );
	?>
<a class="franja<?php echo esc_attr( $raons_mod ); ?>"<?php echo $raons_enllac ? ' href="' . esc_url( $raons_enllac ) . '"' : ''; ?>>
  <span class="contenidor franja__interior">
    <span class="franja__text">
      <?php if ( $raons_etiqueta ) : ?>
      <span class="t-etiqueta t-etiqueta--majuscules t-cos@d"><?php echo esc_html( $raons_etiqueta ); ?></span>
      <span class="franja__separador t-cos" aria-hidden="true">—</span>
      <?php endif; ?>
      <span class="franja__titol t-cos"><?php echo esc_html( $raons_text ); ?></span>
    </span>
    <span class="franja__accio" aria-hidden="true">
      <?php if ( $raons_boto ) : ?>
      <span class="boto franja__boto t-cos"><?php echo esc_html( $raons_boto ); ?></span>
      <?php endif; ?>
      <span class="cercle<?php echo $raons_mod ? ' cercle--groc' : ''; ?>" aria-hidden="true"><?php echo raons_icona( 'fletxa' ); ?></span>
    </span>
  </span>
</a>
<?php endforeach; ?>
