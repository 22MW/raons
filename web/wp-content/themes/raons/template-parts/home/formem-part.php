<?php
/**
 * Home · Formem part (.reixa--logotips, .logotip). Opcions globals › Home › xarxes.
 * `enllac` no se pinta: el framework no tiene la variante de logo con enlace (bloqueo del paso 20).
 */
$raons_xarxes = array_filter( raons_files( raons_opcio( 'xarxes' ) ), fn( $f ) => ! empty( $f['logo'] ) && raons_adjunt_url( $f['logo'] ) );
if ( ! $raons_xarxes ) {
	return;
}
$raons_intro = raons_opcio( 'formem_part_intro' );
?>
<section class="seccio seccio--superficie" aria-labelledby="xarxes-titol">
  <div class="contenidor">
    <h2 class="t-portada" id="xarxes-titol">Formem part</h2>
    <?php if ( $raons_intro ) : ?>
    <p class="seccio__intro t-entradeta"><?php echo esc_html( $raons_intro ); ?></p>
    <?php endif; ?>
    <ul class="seccio__cos reixa reixa--logotips">
      <?php foreach ( $raons_xarxes as $raons_f ) : ?>
      <li class="logotip"><img src="<?php echo esc_url( raons_adjunt_url( $raons_f['logo'] ) ); ?>" alt="<?php echo esc_attr( $raons_f['nom'] ?? '' ); ?>" loading="lazy"></li>
      <?php endforeach; ?>
    </ul>
  </div>
</section>
