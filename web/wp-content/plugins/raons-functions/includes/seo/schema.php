<?php
/**
 * A83 · Schema de la Home sin `SearchAction`: la web no tiene buscador (seo-tecnico.md).
 * Rank Math lo añade al `WebSite` de la portada; el filtro lo quita en todas partes.
 */

defined( 'ABSPATH' ) || exit;

add_filter( 'rank_math/json_ld/disable_search', '__return_true' );
