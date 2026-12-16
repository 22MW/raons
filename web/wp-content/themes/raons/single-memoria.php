<?php
/**
 * Memòria anual (E15) desde 07-maquetacion/memoria.html: mismas clases.
 * Gráficos en SVG generados en PHP desde `dades` (raons_grafic_svg, stack.md §Funcionamiento); framework.js no los repite.
 * Proyectos: tarjetas que abren el visor de la Home (A15) con el título de la memoria como lista (A35).
 * Anterior · siguiente por `any`, en círculo (A17). Bloques A y B siempre (E15); «Gràcies» solo si está activa.
 */

get_header();
while ( have_posts() ) :
	the_post();
	$raons_id    = get_the_ID();
	$raons_c     = function ( $camp ) use ( $raons_id ) {
		return raons_camp( $raons_id, $camp );
	};
	$raons_pdf   = raons_adjunt_url( $raons_c( 'pdf' ) );
	$raons_dades = array_filter( raons_files( $raons_c( 'dades' ) ), function ( $d ) {
		return '' !== trim( (string) ( $d['valor'] ?? '' ) ) || '' !== trim( (string) ( $d['etiqueta'] ?? '' ) );
	} );
	$raons_projectes = array();
	foreach ( array_slice( array_filter( array_map( 'absint', (array) $raons_c( 'projectes' ) ) ), 0, 3 ) as $raons_pid ) {
		$raons_p = get_post( $raons_pid );
		if ( $raons_p && 'projecte' === $raons_p->post_type && 'publish' === $raons_p->post_status ) {
			$raons_projectes[] = $raons_p;
		}
	}
	$raons_fites  = array_filter( raons_files( $raons_c( 'fites' ) ), function ( $f ) {
		return '' !== trim( (string) ( $f['titol'] ?? '' ) );
	} );
	$raons_totes  = raons_entrades( 'memoria', array( 'orderby' => 'meta_value_num', 'meta_key' => 'any', 'order' => 'ASC' ) );
	$raons_veins  = raons_veins( $raons_totes, $raons_id );
	$raons_blocs  = array(
		'a' => array( 'seccio--fosca', 'tinta-accent', 'boto--groc', 'cercle cercle--accent' ),
		'b' => array( 'seccio--pagina', 'tinta-ocre', 'boto--fosc', 'cercle' ),
	);
	?>
<main>
	<?php if ( has_post_thumbnail() ) : ?>
	<figure class="imatge-banda">
		<?php echo raons_imatge( get_post_thumbnail_id(), 'full', array( 'loading' => 'eager', 'fetchpriority' => 'high' ) ); ?>
	</figure>
	<?php endif; ?>

	<nav class="barra" aria-label="Memòria">
		<div class="contenidor barra__interior">
			<a class="boto-fletxa" href="<?php echo esc_url( home_url( '/transparencia/#memories' ) ); ?>"><span class="cercle" aria-hidden="true"><?php echo raons_icona( 'fletxa', 'icona icona--esquerra' ); ?></span><span class="boto boto--contorn t-cos">Totes les memòries</span></a>
			<?php if ( $raons_pdf ) : ?>
			<a class="boto-fletxa" href="<?php echo esc_url( $raons_pdf ); ?>"><span class="boto boto--fosc t-cos">PDF</span><span class="cercle" aria-hidden="true"><?php echo raons_icona( 'descarrega' ); ?></span></a>
			<?php endif; ?>
		</div>
	</nav>

	<section class="seccio seccio--superficie seccio--arrencada seccio--pb-gran" aria-labelledby="memoria-titol">
		<div class="contenidor">
			<div class="text-centrat">
				<?php if ( $raons_c( 'any' ) ) : ?>
				<p class="t-etiqueta t-etiqueta--majuscules tinta-ocre">Memòria anual <?php echo esc_html( $raons_c( 'any' ) ); ?></p>
				<?php endif; ?>
				<h1 class="text-centrat__titol t-portada" id="memoria-titol"><?php echo esc_html( $raons_c( 'benvinguda_titol' ) ? $raons_c( 'benvinguda_titol' ) : get_the_title() ); ?></h1>
				<?php if ( $raons_c( 'benvinguda_text' ) ) : ?>
				<p class="text-centrat__text t-entradeta"><?php echo esc_html( $raons_c( 'benvinguda_text' ) ); ?></p>
				<?php endif; ?>
			</div>

			<?php if ( $raons_dades ) : ?>
			<h2 class="visualment-amagat">Dades</h2>
			<ul class="seccio__cos reixa reixa--dades">
				<?php
				foreach ( $raons_dades as $raons_d ) :
					$raons_tipus = in_array( $raons_d['tipus_grafic'] ?? '', array( 'donut', 'barres' ), true ) ? $raons_d['tipus_grafic'] : 'donut';
					$raons_valor = trim( (string) ( $raons_d['valor'] ?? '' ) );
					$raons_vals  = trim( (string) ( $raons_d['valors'] ?? '' ) );
					?>
				<li class="grafic grafic--<?php echo esc_attr( $raons_tipus ); ?>">
					<?php if ( ! empty( $raons_d['etiqueta'] ) ) : ?>
					<p class="t-etiqueta t-etiqueta--majuscules tinta-ocre"><?php echo esc_html( $raons_d['etiqueta'] ); ?></p>
					<?php endif; ?>
					<div class="grafic__figura" data-grafic="<?php echo esc_attr( $raons_tipus ); ?>" data-grafic-valors="<?php echo esc_attr( $raons_vals ); ?>"><?php echo raons_grafic_svg( $raons_tipus, $raons_vals, $raons_valor ); // SVG generado con números. ?>
						<p class="grafic__valor t-subtitol"><?php echo esc_html( $raons_valor ); ?></p>
					</div>
					<?php if ( ! empty( $raons_d['text'] ) ) : ?>
					<p class="grafic__text t-cos"><?php echo esc_html( $raons_d['text'] ); ?></p>
					<?php endif; ?>
				</li>
				<?php endforeach; ?>
			</ul>
			<?php endif; ?>
		</div>
	</section>

	<?php foreach ( $raons_blocs as $raons_p => list( $raons_seccio, $raons_tinta, $raons_boto, $raons_cercle ) ) : $raons_enllac = $raons_c( $raons_p . '_enllac' ); ?>
	<section class="seccio <?php echo esc_attr( $raons_seccio ); ?> seccio--banda" aria-labelledby="destacat-<?php echo esc_attr( $raons_p ); ?>-titol">
		<div class="contenidor contenidor--estret destacat destacat--ample">
			<figure class="destacat__imatge">
				<?php echo raons_imatge( $raons_c( $raons_p . '_imatge' ) ); ?>
			</figure>
			<div class="destacat__text">
				<?php if ( $raons_c( $raons_p . '_etiqueta' ) ) : ?>
				<p class="destacat__etiqueta t-etiqueta t-etiqueta--majuscules tinta-ocre"><?php echo esc_html( $raons_c( $raons_p . '_etiqueta' ) ); ?></p>
				<?php endif; ?>
				<h2 class="destacat__titol t-titol t-portada@d <?php echo esc_attr( $raons_tinta ); ?>" id="destacat-<?php echo esc_attr( $raons_p ); ?>-titol"><?php echo esc_html( $raons_c( $raons_p . '_titol' ) ); ?></h2>
				<?php if ( $raons_c( $raons_p . '_text' ) ) : ?>
				<p class="destacat__entradeta t-cos-gran t-entradeta@d"><?php echo esc_html( $raons_c( $raons_p . '_text' ) ); ?></p>
				<?php endif; ?>
				<?php if ( $raons_enllac && $raons_c( $raons_p . '_boto' ) ) : ?>
				<a class="boto-fletxa destacat__accio" href="<?php echo esc_url( $raons_enllac ); ?>"><span class="boto <?php echo esc_attr( $raons_boto ); ?> t-cos"><?php echo esc_html( $raons_c( $raons_p . '_boto' ) ); ?></span><span class="<?php echo esc_attr( $raons_cercle ); ?>" aria-hidden="true"><?php echo raons_icona( 'fletxa' ); ?></span></a>
				<?php endif; ?>
			</div>
		</div>
	</section>
	<?php endforeach; ?>

	<?php if ( $raons_projectes ) : ?>
	<section class="seccio seccio--superficie seccio--pb-gran" aria-labelledby="projectes-titol">
		<div class="contenidor">
			<h2 class="t-titol t-portada@d tinta-ocre" id="projectes-titol">Projectes destacats de l'any</h2>
			<ul class="seccio__cos reixa reixa--tres" data-visor-llista="<?php echo esc_attr( get_the_title() ); ?>">
				<?php foreach ( $raons_projectes as $raons_p ) : $raons_repte = raons_paragrafs( raons_camp( $raons_p->ID, 'el_repte' ) ); ?>
				<li>
					<a class="targeta targeta--gran" href="<?php echo esc_url( get_permalink( $raons_p ) ); ?>" data-visor="<?php echo esc_attr( $raons_p->post_name ); ?>">
						<span class="targeta__imatge">
							<?php echo raons_imatge( get_post_thumbnail_id( $raons_p ), 'large' ); ?>
							<span class="cercle cercle--groc targeta__fletxa" aria-hidden="true"><?php echo raons_icona( 'fletxa' ); ?></span>
						</span>
						<span class="targeta__titol t-entradeta t-subtitol@d"><?php echo esc_html( get_the_title( $raons_p ) ); ?></span>
						<?php if ( $raons_repte ) : ?>
						<span class="targeta__text t-cos tinta-secundaria"><?php echo esc_html( $raons_repte[0] ); ?></span>
						<?php endif; ?>
					</a>
				</li>
				<?php endforeach; ?>
			</ul>
		</div>
	</section>
	<?php endif; ?>

	<?php if ( $raons_fites ) : ?>
	<section class="seccio seccio--pagina seccio--banda" aria-labelledby="fites-titol">
		<div class="contenidor contenidor--estret destacat destacat--ample destacat--alta destacat--imatge-esquerra">
			<figure class="destacat__imatge">
				<?php echo raons_imatge( $raons_c( 'fites_imatge' ) ); ?>
			</figure>
			<div class="destacat__text">
				<?php if ( $raons_c( 'fites_etiqueta' ) ) : ?>
				<p class="destacat__etiqueta t-etiqueta t-etiqueta--majuscules tinta-ocre"><?php echo esc_html( $raons_c( 'fites_etiqueta' ) ); ?></p>
				<?php endif; ?>
				<h2 class="destacat__titol t-titol tinta-ocre" id="fites-titol"><?php echo esc_html( $raons_c( 'fites_titol' ) ); ?></h2>
				<ol class="destacat__llista llista-numerada llista-numerada--detall">
					<?php foreach ( $raons_fites as $raons_f ) : ?>
					<li class="llista-numerada__element t-entradeta t-subtitol@d"><span class="llista-numerada__titol"><?php echo esc_html( $raons_f['titol'] ); ?></span><?php if ( ! empty( $raons_f['text'] ) ) : ?><span class="llista-numerada__text t-cos t-cos-gran@d tinta-secundaria"><?php echo esc_html( $raons_f['text'] ); ?></span><?php endif; ?></li>
					<?php endforeach; ?>
				</ol>
			</div>
		</div>
	</section>
	<?php endif; ?>

	<?php if ( $raons_veins ) : ?>
	<nav class="anterior-seguent anterior-seguent--compacta" aria-label="Altres memòries">
		<ul class="contenidor anterior-seguent__llista">
			<li><a class="boto-fletxa" href="<?php echo esc_url( get_permalink( $raons_veins['anterior'] ) ); ?>" rel="prev"><span class="cercle" aria-hidden="true"><?php echo raons_icona( 'fletxa', 'icona icona--esquerra' ); ?></span><span class="boto boto--fosc t-cos"><span class="visualment-amagat">Memòria anterior: </span><?php echo esc_html( get_the_title( $raons_veins['anterior'] ) ); ?></span></a></li>
			<li><a class="boto-fletxa" href="<?php echo esc_url( get_permalink( $raons_veins['seguent'] ) ); ?>" rel="next"><span class="boto boto--fosc t-cos"><span class="visualment-amagat">Memòria següent: </span><?php echo esc_html( get_the_title( $raons_veins['seguent'] ) ); ?></span><span class="cercle" aria-hidden="true"><?php echo raons_icona( 'fletxa' ); ?></span></a></li>
		</ul>
	</nav>
	<?php endif; ?>

	<?php if ( 'true' === $raons_c( 'gracies_activa' ) && $raons_c( 'gracies_text' ) ) : ?>
	<section class="seccio seccio--superficie seccio--pb-gran" aria-labelledby="gracies-titol">
		<div class="contenidor">
			<div class="text-centrat text-centrat--ample">
				<h2 class="t-portada tinta-ocre" id="gracies-titol">Gràcies</h2>
				<p class="text-centrat__text t-entradeta"><?php echo esc_html( $raons_c( 'gracies_text' ) ); ?></p>
			</div>
		</div>
	</section>
	<?php endif; ?>
</main>
	<?php
	get_template_part( 'template-parts/home/visor', null, array( 'extra' => wp_list_pluck( $raons_projectes, 'ID' ) ) );
endwhile;
get_footer();
