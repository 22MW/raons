<?php
/**
 * Proyecto: la Home con el visor de este proyecto abierto (A01 · URL de proyecto = Home con visor).
 * El texto sale en el HTML; el título y la canónica son los de la URL del proyecto.
 */

// Página bloqueada detrás del visor, como cuando lo abre el JS (.te-visor-obert del framework).
add_filter( 'language_attributes', fn( $atributs ) => $atributs . ' class="te-visor-obert"' );

get_header();
get_template_part( 'template-parts/home/pagina', null, array( 'obert' => get_queried_object_id() ) );
get_footer();
