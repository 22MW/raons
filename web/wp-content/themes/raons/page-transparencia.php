<?php
/**
 * Transparència (Page `/transparencia/`) desde 07-maquetacion/transparencia.html: mismas clases (transparencia.md).
 * E10 cabecera: campos de la página (A08). E11 índice y apartados (Apartat, orden nativo A55; ancla = slug).
 * E12–E15 subapartados y filas: inc/transparencia.php y una plantilla por forma en template-parts/files/.
 * El JS del framework pliega al cargar, abre por ancla y marca el índice (módulos 6 y 7).
 */

get_header();
while ( have_posts() ) :
	the_post();
	$raons_id     = get_the_ID();
	$raons_titol  = raons_camp( $raons_id, 'hero_titol' ) ?: get_the_title();
	$raons_intro  = raons_camp( $raons_id, 'hero_intro' );
	$raons_origen = raons_camp( $raons_id, 'origen_titol' );
	$raons_cols   = array_filter( array( raons_camp( $raons_id, 'origen_col_1' ), raons_camp( $raons_id, 'origen_col_2' ) ) );
	$raons_temps  = array_filter( raons_files( raons_camp( $raons_id, 'linia_temps' ) ), function ( $f ) {
		return '' !== trim( (string) ( $f['any'] ?? '' ) );
	} );
	$raons_apartats = raons_apartats_transparencia();
	?>
<main>
	<div class="contenidor quadern">
		<?php if ( $raons_apartats ) : ?>
		<nav class="quadern__lateral index" aria-label="Índex de Transparència" data-index>
			<button class="index__boto cercle cercle--groc cercle--lg" type="button" aria-expanded="false" aria-controls="index-llista" aria-label="Índex de la pàgina" data-index-boto hidden></button>
			<ul class="index__llista llista-pestanyes llista-pestanyes--clara" id="index-llista">
				<?php foreach ( $raons_apartats as $raons_a ) : ?>
				<li><a class="llista-pestanyes__pestanya t-cos t-cos-gran@d" href="#<?php echo esc_attr( $raons_a['post']->post_name ); ?>"><?php echo esc_html( raons_camp( $raons_a['post']->ID, 'etiqueta_index' ) ?: get_the_title( $raons_a['post'] ) ); ?></a></li>
				<?php endforeach; ?>
			</ul>
		</nav>
		<?php endif; ?>

		<div class="quadern__panell">
			<?php /* E10 · Cabecera (A08) */ ?>
			<header class="presentacio">
				<h1 class="t-portada"><?php echo esc_html( $raons_titol ); ?></h1>
				<?php if ( $raons_intro ) : ?>
				<p class="presentacio__intro t-entradeta"><?php echo esc_html( $raons_intro ); ?></p>
				<?php endif; ?>
				<?php if ( $raons_origen ) : ?>
				<h2 class="presentacio__etiqueta t-etiqueta t-etiqueta--majuscules tinta-ocre"><?php echo esc_html( $raons_origen ); ?></h2>
				<?php endif; ?>
				<?php if ( $raons_cols ) : ?>
				<div class="presentacio__text t-cos-gran t-cos@d">
					<?php foreach ( $raons_cols as $raons_col ) : ?>
					<p><?php echo esc_html( $raons_col ); ?></p>
					<?php endforeach; ?>
				</div>
				<?php endif; ?>
				<?php if ( $raons_temps ) : ?>
				<ol class="presentacio__temps linia-temps">
					<?php foreach ( $raons_temps as $raons_t ) : ?>
					<li class="linia-temps__element"><p class="t-titol tinta-ocre"><?php echo esc_html( $raons_t['any'] ); ?></p><p class="linia-temps__text t-cos t-cos-gran@d tinta-secundaria"><?php echo esc_html( $raons_t['text'] ?? '' ); ?></p></li>
					<?php endforeach; ?>
				</ol>
				<?php endif; ?>
			</header>

			<?php
			/* E11 · Apartados: fons crema → sin modificador, beix → --pagina, fosc → --fosc zona-fosca; no_es_plega → --fix */
			foreach ( $raons_apartats as $raons_a ) :
				$raons_ap    = $raons_a['post'];
				$raons_slug  = $raons_ap->post_name;
				$raons_fons  = (string) raons_camp( $raons_ap->ID, 'fons' );
				$raons_fix   = raons_actiu( raons_camp( $raons_ap->ID, 'no_es_plega' ) );
				$raons_fosc  = 'fosc' === $raons_fons;
				$raons_cls   = 'apartat' . ( 'beix' === $raons_fons ? ' apartat--pagina' : '' ) . ( $raons_fosc ? ' apartat--fosc' : '' ) . ( $raons_fix ? ' apartat--fix' : '' ) . ( $raons_fosc ? ' zona-fosca' : '' );
				$raons_aint  = raons_camp( $raons_ap->ID, 'intro' );
				$raons_img   = raons_imatge( raons_camp( $raons_ap->ID, 'imatge_capcalera' ), 'large' );
				$raons_cos   = $raons_slug . '-cos';
				?>
			<section class="<?php echo esc_attr( $raons_cls ); ?>" id="<?php echo esc_attr( $raons_slug ); ?>" aria-labelledby="<?php echo esc_attr( $raons_slug ); ?>-titol"<?php echo $raons_fix ? '' : ' data-acordio="obert"'; ?>>
				<?php if ( $raons_fix ) : ?>
				<h2 class="t-titol <?php echo $raons_fosc ? 'tinta-accent' : 'tinta-ocre'; ?>" id="<?php echo esc_attr( $raons_slug ); ?>-titol"><?php echo esc_html( get_the_title( $raons_ap ) ); ?></h2>
				<?php else : ?>
				<h2 class="t-titol <?php echo $raons_fosc ? 'tinta-accent' : 'tinta-ocre'; ?>" id="<?php echo esc_attr( $raons_slug ); ?>-titol"><button class="apartat__boto" type="button" aria-expanded="true" aria-controls="<?php echo esc_attr( $raons_cos ); ?>" data-acordio-boto><span><?php echo esc_html( get_the_title( $raons_ap ) ); ?></span><span class="cercle cercle--ocre" aria-hidden="true"><?php echo raons_icones_plegar(); ?></span></button></h2>
				<?php endif; ?>
				<?php if ( $raons_aint ) : ?>
				<p class="apartat__intro t-cos-gran t-entradeta@d<?php echo $raons_fosc ? '' : ' tinta-secundaria@d'; ?>"><?php echo esc_html( $raons_aint ); ?></p>
				<?php endif; ?>
				<?php if ( $raons_fix ) : ?>
					<?php echo $raons_a['html']; // Escapado en inc/transparencia.php y en cada forma. ?>
				<?php else : ?>
				<div class="apartat__cos" id="<?php echo esc_attr( $raons_cos ); ?>">
					<?php if ( $raons_img ) : ?>
					<figure class="media apartat__imatge"><div class="media__marc"><?php echo $raons_img; // wp_get_attachment_image. ?></div></figure>
					<?php endif; ?>
					<?php echo $raons_a['html']; // Escapado en inc/transparencia.php y en cada forma. ?>
				</div>
				<?php endif; ?>
			</section>
			<?php endforeach; ?>
		</div>
	</div>
</main>
	<?php
endwhile;
get_footer();
