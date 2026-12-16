<?php
/**
 * Cabecera (.capcalera). Logo fijo enlazado a la Home; enlaces del menú «Principal» (E01).
 * En el Artículo y las páginas de texto, fondo superficie en desktop (.capcalera--superficie@d), como sus maquetas.
 */
$raons_superficie = is_singular( array( 'post', 'page' ) ) && ! is_front_page();
?>
<?php /* E01 · Navegación (menú nativo «Principal») */ ?>
<header class="capcalera<?php echo $raons_superficie ? ' capcalera--superficie@d' : ''; ?>">
  <div class="capcalera__interior">
    <a class="capcalera__marca" href="<?php echo esc_url( home_url( '/' ) ); ?>" aria-label="Raons, inici">
      <svg class="capcalera__logo" aria-hidden="true" focusable="false"><use href="<?php echo raons_uri( 'assets/svg/icones.svg' ); ?>#logo"></use></svg>
    </a>
    <nav class="capcalera__accions" aria-label="Principal">
      <?php foreach ( raons_menu( 'principal' ) as $raons_enllac ) : ?>
      <a class="boto boto--contorn t-cos" href="<?php echo esc_url( $raons_enllac['url'] ); ?>"><?php echo esc_html( $raons_enllac['titol'] ); ?></a>
      <?php endforeach; ?>
    </nav>
    <button class="boto boto--contorn t-cos capcalera__menu" type="button" aria-controls="menu-mobil" aria-expanded="false" data-menu-obrir>Menú</button>
  </div>
</header>
