<?php
/**
 * Página de texto (E19 · páginas legales, N04) desde 07-maquetacion/avis-legal.html: .lectura.lectura--text
 * sobre .quadern sin lateral. Título y cuerpo nativo (párrafo, encabezado y lista; inc/blocs.php).
 */

get_header();
?>
<main>
<?php
while ( have_posts() ) :
	the_post();
	?>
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
</main>
<?php
get_footer();
