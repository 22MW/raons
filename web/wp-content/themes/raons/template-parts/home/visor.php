<?php
/**
 * Home · Visor de proyecto (dialog.visor). Un artículo por proyecto de los servicios; los campos vacíos no se pintan (F10).
 * $args['extra'] (opcional): IDs de proyectos de otra lista de la página (Memòria).
 * $args['obert'] (opcional): ID del proyecto abierto por URL directa (A01, single-projecte.php). El servidor lo pinta abierto
 * (sin JS se ve igual) y lo marca con data-visor-obert; framework.js lo reabre como modal, con flechas, y al cerrar vuelve a la Home (A79).
 */
$raons_obert = isset( $args['obert'] ) ? (int) $args['obert'] : 0;

// Proyectos de todos los servicios, sin repetir, y su primera lista (servicio) para el contador.
$raons_projectes = array();
$raons_llistes   = array();
foreach ( raons_entrades( 'servei' ) as $raons_s ) {
	$raons_llista = raons_projectes_servei( $raons_s->ID );
	foreach ( $raons_llista as $raons_pos => $raons_p ) {
		if ( ! isset( $raons_projectes[ $raons_p->ID ] ) ) {
			$raons_projectes[ $raons_p->ID ] = $raons_p;
			$raons_llistes[ $raons_p->ID ]   = sprintf( 'Projecte %d de %d · %s', $raons_pos + 1, count( $raons_llista ), get_the_title( $raons_s ) );
		}
	}
}
// Proyectos de otra lista de la página (Memòria, A15): $args['extra'] = IDs; el contador lo pone el JS con data-visor-llista.
foreach ( ( isset( $args['extra'] ) ? (array) $args['extra'] : array() ) as $raons_extra ) {
	$raons_p = get_post( absint( $raons_extra ) );
	if ( $raons_p && 'projecte' === $raons_p->post_type && 'publish' === $raons_p->post_status && ! isset( $raons_projectes[ $raons_p->ID ] ) ) {
		$raons_projectes[ $raons_p->ID ] = $raons_p;
		$raons_llistes[ $raons_p->ID ]   = '';
	}
}
if ( $raons_obert && ! isset( $raons_projectes[ $raons_obert ] ) ) {
	$raons_projectes[ $raons_obert ] = get_post( $raons_obert );
	$raons_llistes[ $raons_obert ]   = '';
}
if ( ! $raons_projectes ) {
	return;
}
$raons_primer    = $raons_obert ? $raons_obert : array_key_first( $raons_projectes );
$raons_ids       = array_keys( $raons_projectes );
$raons_titol_id  = 'visor-titol-' . ( array_search( $raons_primer, $raons_ids, true ) + 1 );

$raons_dades = function ( $p ) {
	$servei_id = absint( raons_camp( $p->ID, 'servei' ) );
	$ubicacio  = raons_camp( $p->ID, 'ubicacio' );
	$mapa      = raons_camp( $p->ID, 'ubicacio_mapa' );
	$files     = array_filter( array(
		'Dates'    => esc_html( raons_camp( $p->ID, 'dates' ) ),
		'Client'   => esc_html( raons_camp( $p->ID, 'client' ) ),
		'Àmbit'    => esc_html( raons_camp( $p->ID, 'ambit' ) ),
		'Ubicació' => $ubicacio ? ( $mapa ? '<a href="' . esc_url( $mapa ) . '">' . esc_html( $ubicacio ) . '</a>' : esc_html( $ubicacio ) ) : '',
	) );
	return array( $servei_id, $files );
};
?>
<dialog class="visor" id="visor" aria-labelledby="<?php echo esc_attr( $raons_titol_id ); ?>" data-visor-dialog<?php if ( $raons_obert ) : ?> open data-visor-obert="<?php echo esc_attr( $raons_projectes[ $raons_obert ]->post_name ); ?>" data-visor-inici="<?php echo esc_url( home_url( '/' ) ); ?>"<?php endif; ?>>
  <div class="visor__nansa" aria-hidden="true"></div>
  <div class="visor__barra">
    <p class="visor__comptador t-etiqueta t-etiqueta--majuscules tinta-ocre" data-visor-comptador><?php echo esc_html( $raons_llistes[ $raons_primer ] ); ?></p>
    <div data-visor-dades><?php
      if ( $raons_obert ) {
        list( , $raons_f ) = $raons_dades( $raons_projectes[ $raons_obert ] );
        if ( $raons_f ) {
          echo '<dl class="visor__dades">';
          foreach ( $raons_f as $raons_dt => $raons_dd ) {
            echo '<div class="visor__dada"><dt class="t-etiqueta t-etiqueta--majuscules tinta-ocre">' . esc_html( $raons_dt ) . '</dt><dd class="t-cos">' . $raons_dd . '</dd></div>'; // $raons_dd ya escapado.
          }
          echo '</dl>';
        }
      }
    ?></div>
    <button class="visor__tancar" type="button" data-visor-tancar aria-label="Tancar"><span class="cercle" aria-hidden="true"><?php echo raons_icona( 'tancar' ); ?></span></button>
  </div>
  <div class="visor__cos">
    <?php foreach ( $raons_ids as $raons_n => $raons_id ) :
      $raons_p = $raons_projectes[ $raons_id ];
      list( $raons_servei, $raons_f ) = $raons_dades( $raons_p );
      $raons_subtitol = raons_camp( $raons_id, 'subtitol' );
      $raons_foto     = get_the_post_thumbnail_url( $raons_p, 'large' );
      $raons_text     = array_merge( raons_paragrafs( raons_camp( $raons_id, 'el_repte' ) ), raons_paragrafs( raons_camp( $raons_id, 'que_vam_fer' ) ) );
      $raons_cita     = raons_camp( $raons_id, 'cita' );
      $raons_atrib    = raons_camp( $raons_id, 'cita_atribucio' );
      ?>
    <article class="visor__projecte" data-visor-projecte="<?php echo esc_attr( $raons_p->post_name ); ?>"<?php echo $raons_id === $raons_primer && $raons_obert ? '' : ' hidden'; ?>>
      <div class="visor__cap">
        <?php if ( $raons_servei ) : ?>
        <p class="visor__servei t-etiqueta t-etiqueta--majuscules tinta-ocre"><?php echo esc_html( get_the_title( $raons_servei ) ); ?></p>
        <?php endif; ?>
        <h2 class="visor__titol t-titol" id="visor-titol-<?php echo (int) ( $raons_n + 1 ); ?>"><?php echo esc_html( get_the_title( $raons_p ) ); ?></h2>
        <?php if ( $raons_subtitol ) : ?>
        <p class="visor__subtitol t-entradeta"><?php echo esc_html( $raons_subtitol ); ?></p>
        <?php endif; ?>
      </div>
      <?php if ( $raons_foto ) : ?>
      <div class="visor__imatge"><img src="<?php echo esc_url( $raons_foto ); ?>" width="540" height="260" alt="" loading="lazy"></div>
      <?php endif; ?>
      <?php if ( $raons_f ) : ?>
      <dl class="visor__dades">
        <?php foreach ( $raons_f as $raons_dt => $raons_dd ) : ?>
        <div class="visor__dada"><dt class="t-etiqueta t-etiqueta--majuscules tinta-ocre"><?php echo esc_html( $raons_dt ); ?></dt><dd class="t-cos"><?php echo $raons_dd; // Ya escapado. ?></dd></div>
        <?php endforeach; ?>
      </dl>
      <?php endif; ?>
      <?php if ( $raons_text || $raons_cita ) : ?>
      <div class="visor__text t-cos">
        <?php foreach ( $raons_text as $raons_par ) : ?>
        <p><?php echo esc_html( $raons_par ); ?></p>
        <?php endforeach; ?>
        <?php if ( $raons_cita ) : ?>
        <blockquote class="visor__cita">
          <p class="t-subtitol"><?php echo esc_html( $raons_cita ); ?></p>
          <?php if ( $raons_atrib ) : ?>
          <footer class="t-etiqueta t-etiqueta--majuscules tinta-ocre"><?php echo esc_html( $raons_atrib ); ?></footer>
          <?php endif; ?>
        </blockquote>
        <?php endif; ?>
      </div>
      <?php endif; ?>
    </article>
    <?php endforeach; ?>
  </div>
  <div class="visor__peu">
    <button class="boto boto--contorn t-cos" type="button" data-visor-copiar<?php echo $raons_obert ? ' data-copiar-enllac=""' : ''; ?>>Copiar enllaç</button>
    <div class="visor__navegacio">
      <button type="button" data-visor-anterior aria-label="Projecte anterior"<?php echo $raons_obert ? ' hidden' : ''; ?>><span class="cercle" aria-hidden="true"><?php echo raons_icona( 'fletxa', 'icona icona--esquerra' ); ?></span></button>
      <button type="button" data-visor-seguent aria-label="Projecte següent"<?php echo $raons_obert ? ' hidden' : ''; ?>><span class="cercle" aria-hidden="true"><?php echo raons_icona( 'fletxa' ); ?></span></button>
    </div>
  </div>
</dialog>
