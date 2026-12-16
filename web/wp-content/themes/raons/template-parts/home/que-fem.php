<?php
/**
 * Home · Què fem (.quadern, .pestanyes, .carrusel, .targeta). Servei en el orden nativo (A55);
 * el número del acordeón es su posición. Proyectos por `servei.projectes` (máx. 3). Catàleg: Opcions › Arxius.
 */
$raons_serveis = raons_entrades( 'servei' );
if ( ! $raons_serveis ) {
	return;
}
$raons_cataleg = raons_adjunt_url( raons_opcio( 'cataleg_serveis' ) );
$raons_intro   = raons_opcio( 'que_fem_intro' );
?>
<section class="seccio seccio--superficie" id="que-fem" aria-labelledby="que-fem-titol">
  <div class="contenidor">
    <div class="seccio__capcalera">
      <h2 class="t-portada tinta-ocre tinta-ocre--atenuada" id="que-fem-titol">Què fem</h2>
      <?php if ( $raons_cataleg ) : ?>
      <a class="boto-fletxa" href="<?php echo esc_url( $raons_cataleg ); ?>"><span class="boto boto--fosc t-cos">Catàleg Serveis PDF</span><span class="cercle" aria-hidden="true"><?php echo raons_icona( 'descarrega' ); ?></span></a>
      <?php endif; ?>
    </div>
    <?php if ( $raons_intro ) : ?>
    <p class="seccio__intro t-entradeta"><?php echo esc_html( $raons_intro ); ?></p>
    <?php endif; ?>
    <div class="seccio__cos quadern pestanyes" data-pestanyes>
      <div class="quadern__lateral">
        <div class="pestanyes__llista llista-pestanyes" role="tablist" aria-label="Serveis" aria-orientation="vertical">
          <?php foreach ( $raons_serveis as $raons_i => $raons_s ) : $raons_slug = $raons_s->post_name; ?>
          <button class="llista-pestanyes__pestanya t-cos-gran" type="button" role="tab" id="pestanya-<?php echo esc_attr( $raons_slug ); ?>" aria-controls="<?php echo esc_attr( $raons_slug ); ?>-cos" aria-selected="<?php echo 0 === $raons_i ? 'true' : 'false'; ?>" tabindex="<?php echo 0 === $raons_i ? '0' : '-1'; ?>"><?php echo esc_html( get_the_title( $raons_s ) ); ?></button>
          <?php endforeach; ?>
        </div>
        <div class="pestanyes__il-lustracions" aria-hidden="true">
          <?php foreach ( $raons_serveis as $raons_i => $raons_s ) : $raons_il = raons_adjunt_url( raons_camp( $raons_s->ID, 'ilustracio' ) ); if ( ! $raons_il ) { continue; } ?>
          <img<?php echo 0 === $raons_i ? ' class="pestanyes__il-lustracio--activa"' : ''; ?> src="<?php echo esc_url( $raons_il ); ?>" width="252" height="252" alt="" data-pestanya-il-lustracio="<?php echo esc_attr( $raons_s->post_name ); ?>">
          <?php endforeach; ?>
        </div>
      </div>
      <div class="quadern__panell">
      <?php foreach ( $raons_serveis as $raons_i => $raons_s ) :
        $raons_slug      = $raons_s->post_name;
        $raons_titol     = get_the_title( $raons_s );
        $raons_desc      = raons_camp( $raons_s->ID, 'descripcio' );
        $raons_il        = raons_adjunt_url( raons_camp( $raons_s->ID, 'ilustracio' ) );
        $raons_oferim    = array_filter( array_map( fn( $f ) => isset( $f['element'] ) ? trim( $f['element'] ) : '', raons_files( raons_camp( $raons_s->ID, 'que_oferim' ) ) ) );
        $raons_projectes = raons_projectes_servei( $raons_s->ID );
        ?>
      <article class="pestanyes__element<?php echo 0 === $raons_i ? ' pestanyes__element--actiu' : ''; ?>" id="<?php echo esc_attr( $raons_slug ); ?>">
        <h3 class="pestanyes__capcalera">
          <button class="pestanyes__boto" type="button" aria-expanded="false" aria-controls="<?php echo esc_attr( $raons_slug ); ?>-cos">
            <span class="pestanyes__nom llista-pestanyes__pestanya t-entradeta"><?php echo esc_html( ( $raons_i + 1 ) . ' — ' . $raons_titol ); ?></span>
            <span class="cercle" aria-hidden="true"><?php echo raons_icona( 'mes', 'icona icona--mes' ) . raons_icona( 'menys', 'icona icona--menys' ); ?></span>
          </button>
        </h3>
        <div class="pestanyes__cos" id="<?php echo esc_attr( $raons_slug ); ?>-cos">
          <h3 class="pestanyes__titol t-titol"><?php echo esc_html( $raons_titol ); ?></h3>
          <?php if ( $raons_desc ) : ?>
          <p class="pestanyes__descripcio t-entradeta"><?php echo esc_html( $raons_desc ); ?></p>
          <?php endif; ?>
          <?php if ( $raons_il ) : ?>
          <img class="pestanyes__il-lustracio" src="<?php echo esc_url( $raons_il ); ?>" width="252" height="252" alt="" loading="lazy">
          <?php endif; ?>
          <?php if ( $raons_oferim ) : ?>
          <div class="pestanyes__bloc">
            <h4 class="t-etiqueta t-etiqueta--majuscules tinta-ocre">Què oferim</h4>
            <ol class="llista-numerada t-cos-gran">
              <?php foreach ( $raons_oferim as $raons_element ) : ?>
              <li class="llista-numerada__element"><?php echo esc_html( $raons_element ); ?></li>
              <?php endforeach; ?>
            </ol>
          </div>
          <?php endif; ?>
          <?php if ( $raons_projectes ) : ?>
          <div class="pestanyes__bloc">
            <h4 class="t-etiqueta t-etiqueta--majuscules tinta-ocre" id="<?php echo esc_attr( $raons_slug ); ?>-projectes">Projectes relacionats</h4>
            <ul class="carrusel" tabindex="0" aria-labelledby="<?php echo esc_attr( $raons_slug ); ?>-projectes" data-visor-llista="<?php echo esc_attr( $raons_titol ); ?>">
            <?php foreach ( $raons_projectes as $raons_p ) : get_template_part( 'template-parts/home/targeta', null, array( 'projecte' => $raons_p ) ); endforeach; ?>
            </ul>
          </div>
          <?php endif; ?>
        </div>
      </article>
      <?php endforeach; ?>
      </div>
    </div>
  </div>
</section>
