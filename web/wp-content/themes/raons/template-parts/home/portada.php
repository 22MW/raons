<?php
/**
 * Home · Hero (.portada). Opcions globals › Home (A08) y Contacte › email. Ilustración fija del tema (E20).
 */
$raons_context = raons_opcio( 'hero_context' );
$raons_titular = raons_opcio( 'hero_titular' );
$raons_intro   = raons_opcio( 'hero_intro' );
$raons_email   = raons_opcio( 'email' );
?>
<section class="portada" aria-labelledby="portada-titol">
  <div class="contenidor portada__interior">
    <div class="portada__text">
      <?php if ( $raons_context ) : ?>
      <p class="t-cos-gran t-entradeta@d"><?php echo esc_html( $raons_context ); ?></p>
      <?php endif; ?>
      <h1 class="portada__titol t-portada" id="portada-titol"><?php echo esc_html( $raons_titular ); ?></h1>
      <?php if ( $raons_intro ) : ?>
      <p class="portada__intro t-entradeta"><?php echo esc_html( $raons_intro ); ?></p>
      <?php endif; ?>
      <?php if ( $raons_email ) : ?>
      <a class="boto-fletxa portada__accio" href="<?php echo esc_url( 'mailto:' . $raons_email ); ?>"><span class="boto boto--fosc t-cos">Explica’ns el teu projecte</span><span class="cercle" aria-hidden="true"><?php echo raons_icona( 'fletxa' ); ?></span></a>
      <?php endif; ?>
    </div>
    <img class="portada__il-lustracio" src="<?php echo raons_uri( 'assets/img/home-hero-ilustracion.svg' ); ?>" width="452" height="450" alt="">
  </div>
</section>
