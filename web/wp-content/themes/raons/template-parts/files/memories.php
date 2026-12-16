<?php
/**
 * Forma 10 · Memòries (`memories`): todas las memorias por `any`, de la más nueva a la más antigua (E15),
 * y el botón «Curriculum Visual PDF» de Opcions globals › Arxius (sin archivo, no se pinta).
 */
$raons_memories = raons_entrades( 'memoria', array( 'orderby' => 'meta_value_num', 'meta_key' => 'any', 'order' => 'DESC' ) );
$raons_cv       = raons_adjunt_url( raons_opcio( 'curriculum_visual' ) );
if ( ! $raons_memories && ! $raons_cv ) {
	return;
}
?>
<?php if ( $raons_memories ) : ?>
<ul class="rajoles">
	<?php foreach ( $raons_memories as $raons_m ) : ?>
	<li><a class="rajola zona-groga" href="<?php echo esc_url( get_permalink( $raons_m ) ); ?>"><span class="t-cos t-cos-gran@d">Memòria</span><span class="rajola__peu"><span class="t-titol"><?php echo esc_html( raons_camp( $raons_m->ID, 'any' ) ?: $raons_m->post_name ); ?></span><span class="cercle cercle--fosc" aria-hidden="true"><?php echo raons_icona( 'fletxa' ); ?></span></span></a></li>
	<?php endforeach; ?>
</ul>
<?php endif; ?>
<?php if ( $raons_cv ) : ?>
<div class="apartat__peu">
	<a class="boto-fletxa" href="<?php echo esc_url( $raons_cv ); ?>"><span class="boto boto--clar t-cos">Curriculum Visual PDF</span><span class="cercle cercle--invers" aria-hidden="true"><?php echo raons_icona( 'descarrega' ); ?></span></a>
</div>
<?php endif; ?>
