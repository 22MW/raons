<?php
/**
 * Home · Un equip plural (.reixa--persones, .persona). Persona `tipus` = equip, orden nativo (A55).
 * Solo LinkedIn (F09, H1); sin LinkedIn, la variante sin enlace del framework.
 */
$raons_persones = raons_entrades( 'persona', array( 'meta_key' => 'tipus', 'meta_value' => 'equip' ) );
if ( ! $raons_persones ) {
	return;
}
$raons_intro = raons_opcio( 'equip_intro' );
?>
<section class="seccio seccio--pagina seccio--pb-gran" aria-labelledby="equip-titol">
  <div class="contenidor">
    <h2 class="t-portada" id="equip-titol">Un equip plural</h2>
    <?php if ( $raons_intro ) : ?>
    <p class="seccio__intro t-entradeta"><?php echo esc_html( $raons_intro ); ?></p>
    <?php endif; ?>
    <ul class="seccio__cos reixa reixa--persones">
      <?php foreach ( $raons_persones as $raons_p ) :
        $raons_nom      = get_the_title( $raons_p );
        $raons_foto     = get_the_post_thumbnail_url( $raons_p, 'large' );
        $raons_linkedin = raons_camp( $raons_p->ID, 'linkedin' );
        ?>
      <li class="persona">
        <div class="persona__foto"><?php if ( $raons_foto ) : ?><img src="<?php echo esc_url( $raons_foto ); ?>" width="230" height="269" alt="" loading="lazy"><?php endif; ?></div>
        <div class="persona__peu">
          <p class="t-cos t-cos-gran@d tinta-secundaria"><?php echo esc_html( $raons_nom ); ?></p>
          <?php if ( $raons_linkedin ) : ?>
          <a class="persona__xarxa" href="<?php echo esc_url( $raons_linkedin ); ?>" aria-label="<?php echo esc_attr( 'LinkedIn de ' . $raons_nom ); ?>"><?php echo raons_icona( 'linkedin' ); ?><span class="cercle cercle--sm" aria-hidden="true"><?php echo raons_icona( 'fletxa-diagonal' ); ?></span></a>
          <?php endif; ?>
        </div>
      </li>
      <?php endforeach; ?>
    </ul>
    <div class="seccio__peu">
      <a class="boto-fletxa" href="<?php echo esc_url( home_url( '/transparencia/#equip' ) ); ?>"><span class="boto boto--fosc t-cos">Més sobre l’equip</span><span class="cercle" aria-hidden="true"><?php echo raons_icona( 'fletxa' ); ?></span></a>
    </div>
  </div>
</section>
