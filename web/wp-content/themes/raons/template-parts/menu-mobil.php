<?php
/**
 * Menú móvil (dialog.menu-mobil). Menú «Principal» y Opcions globals › Contacte (email, telefon).
 * En Monogràfics, amarillo y con el menú «Monogràfics» (A31).
 */
$raons_mono    = raons_zona_monografics();
$raons_email   = raons_opcio( 'email' );
$raons_telefon = raons_opcio( 'telefon' );
?>
<dialog class="menu-mobil<?php echo $raons_mono ? ' zona-groga' : ''; ?>" id="menu-mobil" aria-label="Menú">
  <div class="capcalera menu-mobil__capcalera">
    <div class="capcalera__interior">
      <a class="capcalera__marca" href="<?php echo esc_url( home_url( '/' ) ); ?>" aria-label="Raons, inici">
        <svg class="capcalera__logo" aria-hidden="true" focusable="false"><use href="<?php echo raons_uri( 'assets/svg/icones.svg' ); ?>#logo"></use></svg>
      </a>
      <button class="boto boto--contorn t-cos" type="button" data-menu-tancar>Tancar</button>
    </div>
  </div>
  <ul class="menu-mobil__llista">
    <?php foreach ( raons_menu( $raons_mono ? 'monografics' : 'principal' ) as $raons_enllac ) : ?>
    <li><a class="menu-mobil__enllac t-titol" href="<?php echo esc_url( $raons_enllac['url'] ); ?>"><?php echo esc_html( $raons_enllac['titol'] ); ?><span class="cercle" aria-hidden="true"><svg class="icona" aria-hidden="true" focusable="false"><use href="<?php echo raons_uri( 'assets/svg/icones.svg' ); ?>#fletxa"></use></svg></span></a></li>
    <?php endforeach; ?>
  </ul>
  <div class="menu-mobil__peu">
    <p class="t-etiqueta t-etiqueta--majuscules <?php echo $raons_mono ? 'tinta-sobre-accent' : 'tinta-ocre'; ?>">Parlem del vostre projecte</p>
    <?php if ( $raons_email ) : ?>
    <a class="boto-fletxa" href="<?php echo esc_url( 'mailto:' . $raons_email ); ?>"><span class="boto boto--fosc t-cos">Explica’ns el teu projecte</span><span class="cercle" aria-hidden="true"><?php echo raons_icona( 'fletxa' ); ?></span></a>
    <p class="t-cos"><?php echo esc_html( $raons_email ); ?><?php if ( $raons_telefon ) : ?> · <?php echo esc_html( $raons_telefon ); ?><?php endif; ?></p>
    <?php endif; ?>
  </div>
</dialog>
