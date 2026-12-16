<?php
/**
 * Pie (.peu). Opcions globals › Contacte; menús «Peu» y «Legal». «raons.coop» fijo (E09, E20).
 * Cada enlace sin URL no se pinta; un grupo sin elementos tampoco. Newsletter: A12, abierta.
 */
$raons_email   = raons_opcio( 'email' );
$raons_adreca  = raons_opcio( 'adreca' );
$raons_telefon = raons_opcio( 'telefon' );
$raons_xarxes  = array_filter( array(
	'LinkedIn'          => raons_opcio( 'linkedin' ),
	'Canal de WhatsApp' => raons_opcio( 'whatsapp' ),
	'Newsletter'        => raons_opcio( 'newsletter' ),
) );
$raons_peu   = raons_menu( 'peu' );
$raons_legal = raons_menu( 'legal' );
?>
<footer class="peu">
  <div class="peu__interior">
    <div class="peu__superior">
      <div class="peu__contacte">
        <p class="t-etiqueta">Parlem del vostre projecte</p>
        <?php if ( $raons_email ) : ?>
        <a class="boto-fletxa" href="<?php echo esc_url( 'mailto:' . $raons_email ); ?>"><span class="boto boto--clar t-cos"><?php echo esc_html( 'Escriu-nos a ' . $raons_email ); ?></span><span class="cercle" aria-hidden="true"><?php echo raons_icona( 'fletxa' ); ?></span></a>
        <?php endif; ?>
      </div>
      <div class="peu__enllacos t-cos t-etiqueta@d">
        <?php if ( $raons_adreca || $raons_telefon ) : ?>
        <address class="peu__grup">
          <?php if ( $raons_adreca ) : ?><span><?php echo nl2br( esc_html( $raons_adreca ), false ); ?></span><?php endif; ?>
          <?php if ( $raons_telefon ) : ?><span><?php echo esc_html( $raons_telefon ); ?></span><?php endif; ?>
        </address>
        <?php endif; ?>
        <?php if ( $raons_xarxes ) : ?>
        <ul class="peu__grup">
          <?php foreach ( $raons_xarxes as $raons_nom => $raons_url ) : ?>
          <li><a href="<?php echo esc_url( $raons_url ); ?>"><?php echo esc_html( $raons_nom ); ?></a></li>
          <?php endforeach; ?>
        </ul>
        <?php endif; ?>
        <?php foreach ( array( $raons_peu, $raons_legal ) as $raons_grup ) : if ( ! $raons_grup ) { continue; } ?>
        <ul class="peu__grup">
          <?php foreach ( $raons_grup as $raons_enllac ) : ?>
          <li><a href="<?php echo esc_url( $raons_enllac['url'] ); ?>"><?php echo esc_html( $raons_enllac['titol'] ); ?></a></li>
          <?php endforeach; ?>
        </ul>
        <?php endforeach; ?>
      </div>
    </div>
    <p class="peu__marca t-marca tinta-accent">raons.coop</p>
  </div>
</footer>
