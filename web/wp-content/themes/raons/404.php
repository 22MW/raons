<?php
/**
 * 404 desde 07-maquetacion/404.html: sección de página con título, una línea y el botón «Home».
 * D12 · Página 404 sencilla, abierta (se pide el diseño a la agencia): se mantiene el marcador de la maqueta.
 */

get_header();
?>
<main>
	<section class="seccio seccio--pagina seccio--pb-gran" aria-labelledby="error-titol">
		<div class="contenidor">
			<h1 class="t-portada" id="error-titol">[pendiente: texto de la 404]</h1>
			<p class="seccio__intro t-entradeta">[pendiente: texto de la 404]</p>
			<div class="seccio__peu">
				<a class="boto-fletxa" href="<?php echo esc_url( home_url( '/' ) ); ?>"><span class="boto boto--fosc t-cos">Home</span><span class="cercle" aria-hidden="true"><?php echo raons_icona( 'fletxa' ); ?></span></a>
			</div>
		</div>
	</section>
</main>
<?php
get_footer();
