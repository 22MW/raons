<?php
/**
 * Tarjeta de proyecto (.targeta) en un carrusel. Enlace real a /projectes/[slug]/ que abre el visor (A01).
 */
$raons_p = $args['projecte'];
$raons_foto   = get_the_post_thumbnail_url( $raons_p, 'large' );
$raons_client = raons_camp( $raons_p->ID, 'client' );
?>
            <li>
              <a class="targeta" href="<?php echo esc_url( get_permalink( $raons_p ) ); ?>" data-visor="<?php echo esc_attr( $raons_p->post_name ); ?>">
                <span class="targeta__imatge">
                  <?php if ( $raons_foto ) : ?>
                  <img src="<?php echo esc_url( $raons_foto ); ?>" width="311" height="190" alt="" loading="lazy">
                  <?php endif; ?>
                  <span class="cercle cercle--md cercle--groc targeta__fletxa" aria-hidden="true"><?php echo raons_icona( 'fletxa' ); ?></span>
                </span>
                <?php if ( $raons_client ) : ?>
                <span class="targeta__etiqueta t-etiqueta t-etiqueta--majuscules tinta-ocre"><?php echo esc_html( $raons_client ); ?></span>
                <?php endif; ?>
                <span class="targeta__titol t-cos"><?php echo esc_html( get_the_title( $raons_p ) ); ?></span>
              </a>
            </li>
