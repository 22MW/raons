<?php
/**
 * Artículo (E16 · entrada nativa) desde 07-maquetacion/article.html: mismas clases (.lectura sobre .quadern).
 * Título, fecha, `autoria` (JetEngine), extracto = entradilla, imagen destacada con el pie del adjunto y
 * cuerpo Gutenberg con la lista cerrada de bloques (inc/blocs.php). «Compartir» con textos fijos (E20).
 */

get_header();
?>
<main>
<?php
while ( have_posts() ) :
	the_post();
	$raons_id      = get_the_ID();
	$raons_autoria = raons_camp( $raons_id, 'autoria' );
	$raons_imatge  = get_post_thumbnail_id( $raons_id );
	$raons_peu     = $raons_imatge ? wp_get_attachment_caption( $raons_imatge ) : '';
	?>
	<article class="lectura" aria-labelledby="article-titol">
		<div class="contenidor quadern">

			<aside class="quadern__lateral lectura__lateral" aria-labelledby="compartir-titol">
				<div class="compartir lectura__compartir">
					<h2 class="t-etiqueta t-etiqueta--majuscules tinta-ocre" id="compartir-titol">Compartir</h2>
					<ul class="compartir__llista">
						<li><a class="boto boto--contorn t-cos" href="<?php echo esc_url( 'https://www.linkedin.com/sharing/share-offsite/?url=' . rawurlencode( get_permalink() ) ); ?>">LinkedIn</a></li>
						<li><button class="boto boto--contorn t-cos" type="button" data-copiar-enllac>Copiar enllaç</button></li>
					</ul>
				</div>
			</aside>

			<div class="quadern__panell">
				<header class="lectura__capcalera">
					<h1 class="t-portada" id="article-titol"><?php the_title(); ?></h1>
					<p class="lectura__meta t-cos tinta-secundaria">
						<time datetime="<?php echo esc_attr( get_the_date( 'Y-m-d' ) ); ?>"><?php echo esc_html( wptexturize( get_the_date( 'j \\d\\e F \\d\\e Y' ) ) ); ?></time>
						<?php if ( $raons_autoria ) : ?>
						<span><?php echo esc_html( $raons_autoria ); ?></span>
						<?php endif; ?>
					</p>
					<?php if ( has_excerpt() ) : ?>
					<p class="lectura__entradeta t-subtitol"><?php echo esc_html( get_the_excerpt() ); ?></p>
					<?php endif; ?>
					<?php if ( $raons_imatge ) : ?>
					<figure class="media media--destacada lectura__imatge">
						<div class="media__marc"><?php echo wp_get_attachment_image( $raons_imatge, 'full', false, array( 'alt' => trim( (string) get_post_meta( $raons_imatge, '_wp_attachment_image_alt', true ) ), 'loading' => 'eager', 'fetchpriority' => 'high' ) ); ?></div>
						<?php if ( $raons_peu ) : ?>
						<figcaption class="media__peu t-etiqueta tinta-secundaria"><?php echo esc_html( $raons_peu ); ?></figcaption>
						<?php endif; ?>
					</figure>
					<?php endif; ?>
				</header>

				<div class="lectura__cos">
					<?php the_content(); ?>
				</div>
			</div>
		</div>
	</article>
<?php endwhile; ?>
</main>
<?php
get_footer();
