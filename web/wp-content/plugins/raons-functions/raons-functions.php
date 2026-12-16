<?php
/**
 * Plugin Name:       Raons Functions
 * Plugin URI:        https://raons.coop
 * Description:       Experiència d’edició de Raons: menú «Transparència», dibuixos a les opcions, notes, ordre arrossegant, duplicat d’apartats amb subapartats i documentació. Sense tipus, taxonomies ni camps: les dades són de JetEngine (A51, D01).
 * Version:           0.1.0
 * Requires at least: 6.5
 * Requires PHP:      8.1
 * Author:            22MW
 * Author URI:        https://22mw.com
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       raons-functions
 */

defined( 'ABSPATH' ) || exit;

define( 'RAONS_FN_VERSION', '0.1.0' );
define( 'RAONS_FN_FILE', __FILE__ );
define( 'RAONS_FN_PATH', plugin_dir_path( __FILE__ ) );
define( 'RAONS_FN_URL', plugin_dir_url( __FILE__ ) );

/** Tipos de Transparència que agrupa el menú (Prompt §5.1). */
const RAONS_FN_TRANSPARENCIA = array( 'apartat', 'subapartat', 'persona', 'memoria', 'document' );

/** Listas que se ordenan arrastrando y guardan el «Ordre» nativo (A48, A55, A56). */
const RAONS_FN_ARROSSEGAR = array( 'apartat', 'subapartat', 'servei', 'persona' );

require RAONS_FN_PATH . 'includes/menu.php';
require RAONS_FN_PATH . 'includes/notes.php';
require RAONS_FN_PATH . 'includes/formes.php';
require RAONS_FN_PATH . 'includes/subapartats.php';
require RAONS_FN_PATH . 'includes/ordre.php';
require RAONS_FN_PATH . 'includes/duplicar.php';
require RAONS_FN_PATH . 'includes/documentacio.php';
require RAONS_FN_PATH . 'includes/seo/schema.php';
