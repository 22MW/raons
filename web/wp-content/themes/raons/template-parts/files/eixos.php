<?php
/**
 * Forma 7 · Eixos (`eixos`): `imatge`, `titol`, `text` → .fila--dibuix-ample; dibujos fundidos con el fondo (.fila__dibuix--fos).
 */
get_template_part( 'template-parts/files/dibuix', null, array( 'files' => $args['files'], 'variant' => 'fila--dibuix-ample', 'dibuix' => 'fila__dibuix fila__dibuix--fos' ) );
