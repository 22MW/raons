<?php
/**
 * Contenido de la Home, común a front-page.php y single-projecte.php (A01).
 * Orden del wireframe: franjas, hero, Què fem, Trajectòria, Equip, Formem part; visor fuera del flujo.
 * $args['obert']: ID del proyecto abierto por URL directa.
 */
get_template_part( 'template-parts/home/franges' );
?>
<main>
<?php
get_template_part( 'template-parts/home/portada' );
get_template_part( 'template-parts/home/que-fem' );
get_template_part( 'template-parts/home/trajectoria' );
get_template_part( 'template-parts/home/equip' );
get_template_part( 'template-parts/home/formem-part' );
?>
</main>
<?php
get_template_part( 'template-parts/home/visor', null, array( 'obert' => isset( $args['obert'] ) ? (int) $args['obert'] : 0 ) );
