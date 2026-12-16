<?php
/**
 * Cabecera (.capcalera). Logo fijo enlazado a la Home; enlaces del menú «Principal» (E01).
 * Artículo, páginas de texto y Memòria: fondo superficie en desktop (.capcalera--superficie@d), como sus maquetas.
 * Monogràfics (listado y fichas): amarilla, con «/ monogràfics» enlazado al listado (A30) y el menú «Monogràfics».
 */
$raons_mono       = raons_zona_monografics();
$raons_superficie = ! $raons_mono && is_singular( array( 'post', 'page', 'memoria' ) ) && ! is_front_page();
$raons_classes    = 'capcalera' . ( $raons_superficie ? ' capcalera--superficie@d' : '' ) . ( $raons_mono ? ' capcalera--seccio zona-groga' : '' );
$raons_marca      = '<a class="capcalera__marca" href="' . esc_url( home_url( '/' ) ) . '" aria-label="Raons, inici"><svg class="capcalera__logo" aria-hidden="true" focusable="false"><use href="' . raons_uri( 'assets/svg/icones.svg' ) . '#logo"></use></svg></a>';
?>
<?php /* E01 · Navegación (menú nativo «Principal»; en Monogràfics, «Monogràfics») */ ?>
<header class="<?php echo esc_attr( $raons_classes ); ?>">
  <div class="capcalera__interior">
    <?php if ( $raons_mono ) : ?>
    <div class="capcalera__identitat">
      <?php echo $raons_marca; // Escapado arriba. ?>
      <a class="capcalera__seccio t-entradeta t-subtitol@d" href="<?php echo esc_url( get_post_type_archive_link( 'monografic' ) ); ?>">/ monogràfics</a>
    </div>
    <?php else : ?>
    <?php echo $raons_marca; // Escapado arriba. ?>
    <?php endif; ?>
    <nav class="capcalera__accions" aria-label="Principal">
      <?php foreach ( raons_menu( $raons_mono ? 'monografics' : 'principal' ) as $raons_enllac ) : ?>
      <a class="boto boto--contorn t-cos" href="<?php echo esc_url( $raons_enllac['url'] ); ?>"><?php echo esc_html( $raons_enllac['titol'] ); ?></a>
      <?php endforeach; ?>
    </nav>
    <button class="boto boto--contorn t-cos capcalera__menu" type="button" aria-controls="menu-mobil" aria-expanded="false" data-menu-obrir>Menú</button>
  </div>
</header>
