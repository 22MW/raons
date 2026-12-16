<?php
/**
 * Listado de Monogràfics (E18) desde 07-maquetacion/monografics.html: mismas clases.
 * Cabecera: Opcions globals › Monogràfics (A11). Lista: todos los publicados por «Ordre» nativo (A13).
 */

$raons_etiqueta     = raons_opcio( 'monografics_etiqueta' );
$raons_presentacio  = raons_opcio( 'monografics_presentacio' );
$raons_monografics  = raons_entrades( 'monografic' );

get_header();
?>
<main>
	<section class="obertura zona-groga" aria-labelledby="monografics-titol">
		<div class="contenidor quadern">
			<h1 class="visualment-amagat" id="monografics-titol">Monogràfics</h1>
			<?php if ( $raons_etiqueta ) : ?>
			<p class="quadern__lateral quadern__lateral--desktop t-etiqueta t-etiqueta--majuscules tinta-sobre-accent"><?php echo esc_html( $raons_etiqueta ); ?></p>
			<?php endif; ?>
			<div class="quadern__panell">
				<?php if ( $raons_presentacio ) : ?>
				<p class="t-titol"><?php echo esc_html( $raons_presentacio ); ?></p>
				<?php endif; ?>
			</div>
		</div>
	</section>

	<?php if ( $raons_monografics ) : ?>
	<div class="seccio seccio--compacta">
		<div class="contenidor quadern">
			<ul class="quadern__panell reixa reixa--apilada">
				<?php foreach ( $raons_monografics as $raons_n => $raons_m ) : ?>
				<li>
					<a class="targeta targeta--llista" href="<?php echo esc_url( get_permalink( $raons_m ) ); ?>">
						<span class="targeta__imatge"><?php echo raons_imatge( get_post_thumbnail_id( $raons_m ), 'large', $raons_n ? array() : array( 'loading' => 'eager' ) ); ?></span>
						<span class="targeta__cos">
							<h2 class="targeta__titol t-titol"><?php echo esc_html( get_the_title( $raons_m ) ); ?></h2>
							<?php if ( raons_camp( $raons_m->ID, 'subtitol' ) ) : ?>
							<span class="targeta__text t-cos t-entradeta@d"><?php echo esc_html( raons_camp( $raons_m->ID, 'subtitol' ) ); ?></span>
							<?php endif; ?>
							<span class="targeta__accio" aria-hidden="true"><span class="cercle"><?php echo raons_icona( 'fletxa' ); ?></span></span>
						</span>
					</a>
				</li>
				<?php endforeach; ?>
			</ul>
		</div>
	</div>
	<?php endif; ?>
</main>
<?php
get_footer();
