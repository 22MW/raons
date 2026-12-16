<?php
/**
 * Home · Franjas (.franja).
 * Origen: 07-maquetacion/home.html (líneas 33–59), mismas clases.
 * PROVISIONAL: contenido fijo de la maqueta. Los campos de las franjas no están creados en JetEngine:
 * arquitectura-datos.md las define como «grupos» (franja_groga.*, franja_fosca.*) y JetEngine no tiene
 * grupos en una Options Page (bloqueo del paso 20). data-camp = campo que lo sustituirá.
 */
?>
<?php /* E02 · Franjas destacadas (Opcions › Franges, grupos franja_groga y franja_fosca, A21). Solo las activas, amarilla primero; móvil solo la primera (A09) */ ?>
<a class="franja" href="#" data-camp="franja_groga.enllac">
  <span class="contenidor franja__interior">
    <span class="franja__text">
      <span class="t-etiqueta t-etiqueta--majuscules t-cos@d" data-camp="franja_groga.etiqueta">Article</span>
      <span class="franja__separador t-cos" aria-hidden="true">—</span>
      <span class="franja__titol t-cos" data-camp="franja_groga.text">Com podem impulsar les metodologies deliberatives en el món local?</span>
    </span>
    <span class="franja__accio" aria-hidden="true">
      <span class="boto franja__boto t-cos" data-camp="franja_groga.text_boto">Article</span>
      <span class="cercle" aria-hidden="true"><svg class="icona" aria-hidden="true" focusable="false"><use href="<?php echo raons_uri( 'assets/svg/icones.svg' ); ?>#fletxa"></use></svg></span>
    </span>
  </span>
</a>
<a class="franja franja--fosca" href="<?php echo esc_url( home_url( '/monografics/' ) ); ?>" data-camp="franja_fosca.enllac">
  <span class="contenidor franja__interior">
    <span class="franja__text">
      <span class="t-etiqueta t-etiqueta--majuscules t-cos@d" data-camp="franja_fosca.etiqueta">Monogràfic</span>
      <span class="franja__separador t-cos" aria-hidden="true">—</span>
      <span class="franja__titol t-cos" data-camp="franja_fosca.text">Com podem impulsar les metodologies deliberatives en el món local?</span>
    </span>
    <span class="franja__accio" aria-hidden="true">
      <span class="boto franja__boto t-cos" data-camp="franja_fosca.text_boto">Monogràfics</span>
      <span class="cercle cercle--groc" aria-hidden="true"><svg class="icona" aria-hidden="true" focusable="false"><use href="<?php echo raons_uri( 'assets/svg/icones.svg' ); ?>#fletxa"></use></svg></span>
    </span>
  </span>
</a>
