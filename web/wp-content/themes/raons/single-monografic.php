<?php
/**
 * Monogràfic (E17) desde 07-maquetacion/monografic-destacat.html y monografic.html: la misma plantilla, con o sin
 * «Contingut destacat» según `destacat_article`. Mismas clases. Color de edición: hoy solo amarillo (.zona-groga).
 * Vacíos: sin presentación, contenidos o recursos, su bloque no se pinta (mapeo-componentes-datos.md).
 */

get_header();
while ( have_posts() ) :
	the_post();
	$raons_id          = get_the_ID();
	$raons_subtitol    = raons_camp( $raons_id, 'subtitol' );
	$raons_presentacio = raons_camp( $raons_id, 'presentacio' );
	$raons_destacat    = get_post( absint( raons_camp( $raons_id, 'destacat_article' ) ) );
	$raons_destacat    = ( $raons_destacat && 'post' === $raons_destacat->post_type && 'publish' === $raons_destacat->post_status ) ? $raons_destacat : null;
	$raons_etiqueta    = raons_camp( $raons_id, 'destacat_etiqueta' );
	$raons_continguts  = array();
	foreach ( raons_files( raons_camp( $raons_id, 'continguts' ) ) as $raons_fila ) {
		$raons_a = get_post( absint( $raons_fila['article'] ?? 0 ) );
		if ( $raons_a && 'post' === $raons_a->post_type && 'publish' === $raons_a->post_status ) {
			$raons_continguts[] = array( $raons_a, trim( (string) ( $raons_fila['tipus'] ?? '' ) ) );
		}
	}
	$raons_recursos = array_slice( array_filter( raons_files( raons_camp( $raons_id, 'recursos' ) ), function ( $r ) {
		return '' !== trim( (string) ( $r['titol'] ?? '' ) );
	} ), 0, 8 );
	$raons_veins = raons_veins( raons_entrades( 'monografic' ), $raons_id );
	?>
<main>
	<section class="obertura obertura--imatge zona-groga" aria-labelledby="monografic-titol">
		<div class="contenidor quadern">
			<div class="quadern__panell">
				<h1 class="t-portada" id="monografic-titol"><?php the_title(); ?></h1>
				<?php if ( $raons_subtitol ) : ?>
				<p class="obertura__entradeta t-entradeta t-subtitol@d"><?php echo esc_html( $raons_subtitol ); ?></p>
				<?php endif; ?>
				<figure class="obertura__imatge">
					<?php echo raons_imatge( get_post_thumbnail_id(), 'full', array( 'loading' => 'eager', 'fetchpriority' => 'high' ) ); ?>
				</figure>
			</div>
		</div>
	</section>

	<?php if ( $raons_presentacio ) : ?>
	<section class="seccio seccio--blocs-inici" aria-labelledby="sobre-titol">
		<div class="contenidor quadern quadern--etiquetat">
			<h2 class="quadern__lateral t-etiqueta t-etiqueta--majuscules tinta-ocre tinta-sobre-accent@d" id="sobre-titol">Sobre aquest monogràfic</h2>
			<div class="quadern__panell">
				<p class="t-subtitol"><?php echo esc_html( $raons_presentacio ); ?></p>
			</div>
		</div>
	</section>
	<?php endif; ?>

	<?php if ( $raons_destacat ) : ?>
	<section class="seccio seccio--fosca seccio--blocs-gran" aria-labelledby="destacat-titol">
		<div class="contenidor quadern quadern--etiquetat">
			<h2 class="quadern__lateral t-etiqueta t-etiqueta--majuscules tinta-accent" id="destacat-titol">Contingut destacat I</h2>
			<div class="quadern__panell destacat">
				<figure class="destacat__imatge">
					<?php echo raons_imatge( get_post_thumbnail_id( $raons_destacat ), 'large' ); ?>
				</figure>
				<div class="destacat__text">
					<?php if ( $raons_etiqueta ) : ?>
					<p class="destacat__etiqueta t-etiqueta t-etiqueta--majuscules tinta-accent tinta-ocre@d"><?php echo esc_html( $raons_etiqueta ); ?></p>
					<?php endif; ?>
					<h3 class="destacat__titol t-titol tinta-accent"><?php echo esc_html( get_the_title( $raons_destacat ) ); ?></h3>
					<?php if ( has_excerpt( $raons_destacat ) ) : ?>
					<p class="destacat__entradeta t-cos-gran t-entradeta@d"><?php echo esc_html( get_the_excerpt( $raons_destacat ) ); ?></p>
					<?php endif; ?>
					<a class="boto-fletxa destacat__accio" href="<?php echo esc_url( get_permalink( $raons_destacat ) ); ?>"><span class="boto boto--groc t-cos">Llegir l’article</span><span class="cercle cercle--accent" aria-hidden="true"><?php echo raons_icona( 'fletxa' ); ?></span></a>
				</div>
			</div>
		</div>
	</section>
	<?php endif; ?>

	<?php if ( $raons_continguts || $raons_recursos ) : ?>
	<div class="seccio seccio--blocs">
		<?php if ( $raons_continguts ) : ?>
		<section class="contenidor quadern quadern--etiquetat" aria-labelledby="continguts-titol">
			<h2 class="quadern__lateral t-etiqueta t-etiqueta--majuscules tinta-ocre tinta-sobre-accent@d" id="continguts-titol">Continguts</h2>
			<ul class="quadern__panell reixa reixa--files">
				<?php foreach ( $raons_continguts as list( $raons_a, $raons_tipus ) ) : $raons_autoria = raons_camp( $raons_a->ID, 'autoria' ); ?>
				<li>
					<a class="targeta targeta--fila" href="<?php echo esc_url( get_permalink( $raons_a ) ); ?>">
						<span class="targeta__imatge"><?php echo raons_imatge( get_post_thumbnail_id( $raons_a ), 'medium' ); ?><span class="cercle cercle--md cercle--groc targeta__fletxa" aria-hidden="true"><?php echo raons_icona( 'fletxa' ); ?></span></span>
						<span class="targeta__cos">
							<?php if ( $raons_tipus ) : ?>
							<span class="targeta__etiqueta t-etiqueta t-etiqueta--majuscules tinta-ocre"><?php echo esc_html( $raons_tipus ); ?></span>
							<?php endif; ?>
							<span class="targeta__titol t-subtitol t-entradeta@d"><?php echo esc_html( get_the_title( $raons_a ) ); ?></span>
							<?php if ( $raons_autoria ) : ?>
							<span class="targeta__autoria t-etiqueta tinta-secundaria"><?php echo esc_html( $raons_autoria ); ?></span>
							<?php endif; ?>
						</span>
					</a>
				</li>
				<?php endforeach; ?>
			</ul>
		</section>
		<?php endif; ?>

		<?php if ( $raons_recursos ) : ?>
		<section class="contenidor quadern quadern--etiquetat" aria-labelledby="recursos-titol">
			<h2 class="quadern__lateral t-etiqueta t-etiqueta--majuscules tinta-ocre tinta-sobre-accent@d" id="recursos-titol">Recursos per continuar</h2>
			<ul class="quadern__panell">
				<?php
				foreach ( $raons_recursos as $raons_r ) :
					$raons_fitxer = raons_adjunt_url( $raons_r['fitxer'] ?? 0 );
					$raons_url    = trim( (string) ( $raons_r['url'] ?? '' ) );
					$raons_format = trim( (string) ( $raons_r['format'] ?? '' ) );
					$raons_desti  = $raons_fitxer ? $raons_fitxer : $raons_url;
					// Archivo → pastilla de formato y descarga; URL → flecha diagonal. Sin ninguno de los dos (contenido pendiente),
					// sin enlace y con el icono que pide el formato.
					$raons_descarrega = $raons_fitxer || ( ! $raons_url && $raons_format );
					?>
				<li>
					<a class="recurs"<?php echo $raons_desti ? ' href="' . esc_url( $raons_desti ) . '"' : ''; ?>>
						<span class="recurs__titol t-entradeta"><?php echo esc_html( $raons_r['titol'] ); ?></span>
						<span class="recurs__accio"><?php if ( $raons_descarrega && $raons_format ) : ?><span class="pastilla t-etiqueta"><?php echo esc_html( $raons_format ); ?></span><?php endif; ?><span class="cercle cercle--md" aria-hidden="true"><?php echo raons_icona( $raons_descarrega ? 'descarrega' : 'fletxa-diagonal' ); ?></span></span>
						<?php if ( ! empty( $raons_r['descripcio'] ) ) : ?>
						<span class="recurs__text t-cos tinta-sobre-accent@d"><?php echo esc_html( $raons_r['descripcio'] ); ?></span>
						<?php endif; ?>
					</a>
				</li>
				<?php endforeach; ?>
			</ul>
		</section>
		<?php endif; ?>
	</div>
	<?php endif; ?>

	<?php if ( $raons_veins ) : ?>
	<nav class="anterior-seguent zona-groga" aria-label="Altres monogràfics">
		<ul class="contenidor anterior-seguent__llista">
			<li><a class="boto-fletxa" href="<?php echo esc_url( get_permalink( $raons_veins['anterior'] ) ); ?>" rel="prev"><span class="cercle" aria-hidden="true"><?php echo raons_icona( 'fletxa', 'icona icona--esquerra' ); ?></span><span class="boto boto--fosc-accent t-cos"><span class="visualment-amagat">Monogràfic anterior: </span><?php echo esc_html( get_the_title( $raons_veins['anterior'] ) ); ?></span></a></li>
			<li><a class="boto-fletxa" href="<?php echo esc_url( get_permalink( $raons_veins['seguent'] ) ); ?>" rel="next"><span class="boto boto--fosc-accent t-cos"><span class="visualment-amagat">Monogràfic següent: </span><?php echo esc_html( get_the_title( $raons_veins['seguent'] ) ); ?></span><span class="cercle" aria-hidden="true"><?php echo raons_icona( 'fletxa' ); ?></span></a></li>
		</ul>
	</nav>
	<?php endif; ?>
</main>
	<?php
endwhile;
get_footer();
