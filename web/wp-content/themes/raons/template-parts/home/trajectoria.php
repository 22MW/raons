<?php
/**
 * Home · Trajectòria (.reixa--xifres, .xifra). Opcions globals › Home › trajectoria (4).
 */
$raons_xifres = array_filter( raons_files( raons_opcio( 'trajectoria' ) ), fn( $f ) => ! empty( $f['xifra'] ) || ! empty( $f['text'] ) );
if ( ! $raons_xifres ) {
	return;
}
?>
<section class="seccio seccio--fosca" aria-labelledby="trajectoria-titol">
  <div class="contenidor">
    <h2 class="t-portada" id="trajectoria-titol">La nostra trajectòria</h2>
    <ul class="seccio__cos reixa reixa--xifres">
      <?php foreach ( $raons_xifres as $raons_f ) : $raons_enllac = isset( $raons_f['enllac'] ) ? trim( $raons_f['enllac'] ) : ''; ?>
      <li class="xifra">
        <p class="t-portada tinta-accent"><?php echo esc_html( $raons_f['xifra'] ?? '' ); ?></p>
        <p class="xifra__text t-cos t-cos-gran@d"><?php echo esc_html( $raons_f['text'] ?? '' ); ?></p>
        <?php if ( $raons_enllac ) : ?>
        <a class="xifra__enllac" href="<?php echo esc_url( $raons_enllac ); ?>" aria-label="<?php echo esc_attr( $raons_f['text'] ?? '' ); ?>"><span class="cercle cercle--groc" aria-hidden="true"><?php echo raons_icona( 'fletxa' ); ?></span></a>
        <?php endif; ?>
      </li>
      <?php endforeach; ?>
    </ul>
    <div class="seccio__peu">
      <a class="boto-fletxa" href="<?php echo esc_url( home_url( '/transparencia/' ) ); ?>"><span class="boto boto--blanc t-cos">Transparència</span><span class="cercle" aria-hidden="true"><?php echo raons_icona( 'fletxa' ); ?></span></a>
    </div>
  </div>
</section>
