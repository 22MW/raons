<?php
/**
 * Respaldo (lista base 3) con cabecera y pie del diseño. Sustituye las plantillas de GeneratePress
 * (single, page, archive, search, 404 cargan este archivo) hasta que existan las plantillas propias.
 * Contenido singular: estructura de la página legal (07-maquetacion/avis-legal.html, .lectura--text).
 * Listados y 404: estructura de la 404 (07-maquetacion/404.html).
 */

get_header();
?>
<main>
<?php if ( is_singular() && have_posts() ) : ?>
	<?php while ( have_posts() ) : the_post(); ?>
	<article class="lectura lectura--text" aria-labelledby="pagina-titol">
		<div class="contenidor quadern">
			<div class="quadern__panell">
				<header class="lectura__capcalera">
					<h1 class="t-portada" id="pagina-titol"><?php the_title(); ?></h1>
				</header>
				<div class="lectura__cos">
					<?php the_content(); ?>
				</div>
			</div>
		</div>
	</article>
	<?php endwhile; ?>
<?php else : ?>
	<section class="seccio seccio--pagina seccio--pb-gran" aria-labelledby="pagina-titol">
		<div class="contenidor">
			<?php if ( is_404() || ! have_posts() ) : ?>
				<?php /* D12 · 404 sin diseño ni texto: se mantiene el marcador de la maqueta hasta que llegue de la agencia. */ ?>
				<h1 class="t-portada" id="pagina-titol">[pendiente: texto de la 404]</h1>
				<p class="seccio__intro t-entradeta">[pendiente: texto de la 404]</p>
			<?php else : ?>
				<h1 class="t-portada" id="pagina-titol"><?php echo esc_html( wp_strip_all_tags( get_the_archive_title() ) ); ?></h1>
				<ul class="seccio__intro t-entradeta">
					<?php while ( have_posts() ) : the_post(); ?>
					<li><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></li>
					<?php endwhile; ?>
				</ul>
			<?php endif; ?>
			<div class="seccio__peu">
				<a class="boto-fletxa" href="<?php echo esc_url( home_url( '/' ) ); ?>"><span class="boto boto--fosc t-cos">Home</span><span class="cercle" aria-hidden="true"><svg class="icona" aria-hidden="true" focusable="false"><use href="<?php echo raons_uri( 'assets/svg/icones.svg' ); ?>#fletxa"></use></svg></span></a>
			</div>
		</div>
	</section>
<?php endif; ?>
</main>
<?php
get_footer();
