<?php
/**
 * 22MW Admin Kit — página de ejemplo y catálogo de componentes.
 *
 * Enseña cómo se monta una pantalla con los ayudantes y sirve de catálogo: si una pieza no está aquí, no se usa.
 * No se distribuye con ningún plugin. Con ella se genera ../catalogo.html (ver build-catalog.php).
 *
 * @package VF_Admin_Kit
 */

defined( 'ABSPATH' ) || exit;

/**
 * Escribe la pantalla de ejemplo.
 *
 * @param array $args urls (dirección de cada vista: settings, list, components, focus), logo_url, logo_dark_url, icons (dirección de los iconos de ejemplo: view, file), view ('settings' | 'list' | 'components' | 'focus').
 */
function vf_admin_kit_example_page( array $args ): void {
	$urls = (array) ( $args['urls'] ?? array() );
	$view = (string) ( $args['view'] ?? 'components' );
	$url  = static function ( string $v ) use ( $urls ): string {
		return (string) ( $urls[ $v ] ?? '#' );
	};

	if ( 'focus' === $view ) {
		// Pantalla sin menú lateral: los pasos de un asistente.
		VF_Admin_Kit::page_start(
			array(
				'title'         => 'Mi plugin',
				'brand'         => 'Mi plugin',
				'version'       => 'V. 1.0.0',
				'logo_url'      => (string) ( $args['logo_url'] ?? '' ),
				'logo_dark_url' => (string) ( $args['logo_dark_url'] ?? '' ),
				'layout'        => 'focus',
			)
		);
		vf_admin_kit_example_focus( $url( 'components' ) );
		VF_Admin_Kit::page_end();
		return;
	}

	VF_Admin_Kit::page_start(
		array(
			'title'    => 'Mi plugin',
			'brand'    => 'Mi plugin',
			'state'    => 'ok',
			'version'  => 'V. 1.0.0',
			'logo_url' => (string) ( $args['logo_url'] ?? '' ),
			'logo_dark_url' => (string) ( $args['logo_dark_url'] ?? '' ),
			'nav'      => array(
				array( 'label' => 'Emisiones', 'url' => $url( 'list' ), 'active' => 'list' === $view, 'count' => 3 ),
				array( 'label' => 'Ajustes', 'url' => $url( 'settings' ), 'active' => 'settings' === $view ),
				array( 'label' => 'Numeración', 'url' => $url( 'settings' ) ),
				array( 'label' => 'Diseño PDF', 'url' => $url( 'settings' ) ),
				array( 'label' => 'Impuestos', 'url' => $url( 'settings' ) ),
				array( 'label' => 'Módulos', 'url' => $url( 'settings' ) ),
				array( 'label' => 'Herramientas', 'url' => $url( 'settings' ) ),
				array( 'label' => 'Licencia', 'url' => '#', 'disabled' => true ),
				array( 'label' => 'Componentes', 'url' => $url( 'components' ), 'active' => 'components' === $view, 'separator' => true ),
				array( 'label' => 'Pantalla sin menú', 'url' => $url( 'focus' ) ),
			),
			'links'    => array(
				array( 'label' => 'Documentación', 'url' => '#' ),
				array( 'label' => 'Soporte', 'url' => '#' ),
			),
			'credit_html' => '© <a href="#">22MW</a>',
		)
	);

	if ( 'settings' === $view ) {
		vf_admin_kit_example_settings();
	} elseif ( 'list' === $view ) {
		vf_admin_kit_example_list( (array) ( $args['icons'] ?? array() ) );
	} else {
		vf_admin_kit_example_components( (array) ( $args['icons'] ?? array() ) );
	}

	VF_Admin_Kit::page_end();
}

/**
 * Una pantalla sin menú lateral (page_start con layout focus): un paso de un asistente.
 *
 * @param string $back Dirección para volver al catálogo.
 */
function vf_admin_kit_example_focus( string $back ): void {
	VF_Admin_Kit::panel_start( 'Paso 2 de 3 · Conecta tu cuenta', array( 'intro' => 'Pantalla sin menú lateral, centrada y más estrecha: para los pasos de un asistente. La cabecera es la misma, sin el botón del menú.' ) );
	VF_Admin_Kit::progress( 66, 'Paso 2 de 3' );
	VF_Admin_Kit::card_start( 'Clave de la cuenta', 'La encontrarás en tu panel, en «Acceso».' );
	VF_Admin_Kit::row_start( 'f_key', 'Clave' );
	VF_Admin_Kit::input( array( 'id' => 'f_key', 'value' => 'ABCD-1234-EFGH' ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::card_end();
	VF_Admin_Kit::actions_start( true );
	VF_Admin_Kit::button( 'Volver a los componentes', array( 'url' => $back ) );
	VF_Admin_Kit::button( 'Siguiente', array( 'variant' => 'primary' ) );
	VF_Admin_Kit::actions_end();
	VF_Admin_Kit::panel_end();
}

/**
 * Una pantalla de ajustes: panel + pestañas + bloques + filas + barra de guardar.
 */
function vf_admin_kit_example_settings(): void {
	VF_Admin_Kit::panel_start(
		'Ajustes',
		array(
			'tabs' => array(
				array( 'label' => 'General', 'url' => '#', 'active' => true ),
				array( 'label' => 'Empresa', 'url' => '#' ),
				array( 'label' => 'Correos', 'url' => '#' ),
			),
		)
	);
	// Se guarda sin recargar: el servidor contesta en la acción wp_ajax_vf_kit_example_save.
	VF_Admin_Kit::ajax_form_start( 'vf_kit_example_save', 'vf_kit_example' );

	VF_Admin_Kit::card_start( 'Facturación', 'Cuándo y cómo se crea la factura.' );
	VF_Admin_Kit::row_start( 'ex_auto', 'Crear la factura automáticamente', array( 'help' => 'Al pasar el pedido a pagado.' ) );
	VF_Admin_Kit::toggle( array( 'id' => 'ex_auto', 'name' => 'ex_auto', 'checked' => true ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::row_start( 'ex_lang', 'Idioma de la factura' );
	VF_Admin_Kit::select( array( 'id' => 'ex_lang', 'name' => 'ex_lang', 'options' => array( 'customer' => 'El idioma del cliente', 'site' => 'El idioma de la tienda' ) ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::row_start( 'ex_prefix', 'Prefijo de la factura', array( 'required' => true ) );
	VF_Admin_Kit::input( array( 'id' => 'ex_prefix', 'name' => 'ex_prefix', 'value' => 'FAC-{YYYY}/' ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( 'Checkout', 'Validación del documento de identidad del cliente.' );
	VF_Admin_Kit::row_start( 'ex_vies', 'Validar el documento europeo en VIES' );
	VF_Admin_Kit::toggle( array( 'id' => 'ex_vies', 'name' => 'ex_vies', 'checked' => true ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::subcard_start();
	VF_Admin_Kit::row_start( 'ex_novat', 'Quitar el IVA si el número es válido' );
	VF_Admin_Kit::toggle( array( 'id' => 'ex_novat', 'name' => 'ex_novat' ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::row_start( 'ex_company', 'Mostrar el campo Empresa' );
	VF_Admin_Kit::toggle( array( 'id' => 'ex_company', 'name' => 'ex_company', 'checked' => true ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::subcard_end();
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( 'Correo al cliente', 'Bloque blanco con borde: para destacar un tema.', 'outlined' );
	VF_Admin_Kit::stack_start( 'ex_subject', 'Asunto' );
	VF_Admin_Kit::input( array( 'id' => 'ex_subject', 'name' => 'ex_subject', 'value' => 'Tu factura {number}', 'full' => true ) );
	VF_Admin_Kit::stack_end();
	VF_Admin_Kit::stack_start( 'ex_body', 'Texto' );
	VF_Admin_Kit::textarea( array( 'id' => 'ex_body', 'name' => 'ex_body', 'value' => 'Hola {name}: adjuntamos tu factura.', 'full' => true ) );
	VF_Admin_Kit::stack_end();
	VF_Admin_Kit::card_end();

	for ( $i = 1; $i <= 3; $i++ ) {
		VF_Admin_Kit::card_start( 'Bloque de ejemplo ' . $i, 'Relleno para ver cómo se quedan fijos la cabecera y el menú al bajar.' );
		VF_Admin_Kit::row_start( 'ex_a' . $i, 'Un ajuste' );
		VF_Admin_Kit::toggle( array( 'id' => 'ex_a' . $i, 'name' => 'ex_a' . $i, 'checked' => 1 === $i ) );
		VF_Admin_Kit::row_end();
		VF_Admin_Kit::row_start( 'ex_b' . $i, 'Otro ajuste' );
		VF_Admin_Kit::input( array( 'id' => 'ex_b' . $i, 'name' => 'ex_b' . $i ) );
		VF_Admin_Kit::row_end();
		VF_Admin_Kit::card_end();
	}

	VF_Admin_Kit::savebar( 'Hay cambios sin guardar.', 'Guardar ajustes' );
	VF_Admin_Kit::ajax_form_end();
	VF_Admin_Kit::panel_end();
}

/**
 * Una lista: filtros + tabla + páginas. El panel va a todo el ancho.
 */
function vf_admin_kit_example_list( array $icons = array() ): void {
	$columns = array(
		'order'  => array( 'label' => 'Pedido', 'sort' => array( 'url' => '#orden-pedido', 'dir' => 'desc' ) ),
		'number' => array( 'label' => 'Número', 'sort' => array( 'url' => '#orden-numero' ) ),
		'client' => 'Cliente',
		'date'   => array( 'label' => 'Fecha', 'sort' => array( 'url' => '#orden-fecha' ) ),
		'total'  => array( 'label' => 'Total', 'num' => true ),
		'state'  => 'Estado',
		'docs'   => 'Documentos',
	);
	// Pedido, número, cliente, fecha, total, color y texto del estado, y motivo del error (si lo hay).
	$rows    = array(
		array( '#1052', 'FAC-2026/0012', 'Ana García', '12/12/2026', '127,05 €', 'primary', 'Emitida', '' ),
		array( '#1050', 'FAC-2026/0011', 'Talleres Ruiz S.L.', '11/12/2026', '1.195,06 €', 'warning', 'Error', 'El NIF del cliente no es válido. Corrígelo en el pedido y vuelve a enviar la factura.' ),
		array( '#1049', '', 'Marc Soler', '11/12/2026', '72,60 €', 'warning', 'Sin factura', '' ),
		array( '#1041', 'FAC-2026/0009', 'Ana García', '08/12/2026', '36,30 €', 'primary', 'Emitida', '' ),
		array( '#1041', 'R-2026/0003', 'Ana García', '09/12/2026', '-36,30 €', 'soft', 'Rectificativa', '' ),
		array( '#1040', 'FAC-2026/0010', 'Lucie Martin', '08/12/2026', '54,00 €', 'primary', 'Emitida', '' ),
	);

	VF_Admin_Kit::panel_start(
		'Emisiones',
		array(
			'wide' => true,
			'help' => 'Todas las facturas de la tienda. Las de un mismo pedido van seguidas.',
			'tabs' => array(
				array( 'label' => 'Facturas', 'url' => '#', 'active' => true ),
				array( 'label' => 'Pedidos sin factura', 'url' => '#' ),
			),
		)
	);
	VF_Admin_Kit::card_start();

	VF_Admin_Kit::toolbar_start( array( 'hidden' => array( 'page' => 'mi-plugin' ) ) );
	VF_Admin_Kit::toolbar_field_start( 'ex_q', 'Buscar', true );
	VF_Admin_Kit::input( array( 'id' => 'ex_q', 'name' => 's', 'type' => 'search', 'placeholder' => 'Pedido, número o cliente…' ) );
	VF_Admin_Kit::toolbar_field_end();
	VF_Admin_Kit::toolbar_field_start( 'ex_state', 'Estado' );
	VF_Admin_Kit::select( array( 'id' => 'ex_state', 'name' => 'state', 'options' => array( '' => 'Todos', 'issued' => 'Emitida', 'none' => 'Sin factura' ) ) );
	VF_Admin_Kit::toolbar_field_end();
	VF_Admin_Kit::toolbar_field_start( 'ex_from', 'Desde' );
	VF_Admin_Kit::input( array( 'id' => 'ex_from', 'name' => 'from', 'type' => 'date', 'value' => '2026-12-01' ) );
	VF_Admin_Kit::toolbar_field_end();
	VF_Admin_Kit::toolbar_field_start( 'ex_to', 'Hasta' );
	VF_Admin_Kit::input( array( 'id' => 'ex_to', 'name' => 'to', 'type' => 'date', 'value' => '2026-12-12' ) );
	VF_Admin_Kit::toolbar_field_end();
	VF_Admin_Kit::button( 'Filtrar', array( 'variant' => 'primary', 'type' => 'submit' ) );
	VF_Admin_Kit::toolbar_end();

	VF_Admin_Kit::table_start( $columns );
	$last = '';
	foreach ( $rows as $r ) {
		$badge = VF_Admin_Kit::capture(
			static function () use ( $r ): void {
				VF_Admin_Kit::badge( $r[6], $r[5], '' !== $r[7] ? array( 'toggle' => true ) : array() );
			}
		);
		$docs  = VF_Admin_Kit::capture(
			static function () use ( $r, $icons ): void {
				if ( '' === $r[1] ) {
					VF_Admin_Kit::button( 'Crear factura', array( 'small' => true ) );
					return;
				}
				VF_Admin_Kit::icon( array( 'img' => (string) ( $icons['file'] ?? '' ), 'label' => 'Descargar el PDF', 'url' => '#', 'line' => true ) );
				VF_Admin_Kit::icon( array( 'img' => (string) ( $icons['view'] ?? '' ), 'label' => 'Ver la factura', 'line' => true ) );
			}
		);
		// La segunda factura de un pedido: sin línea encima y sin repetir el pedido (en el móvil sí se repite).
		$cont = $r[0] === $last;
		$last = $r[0];
		VF_Admin_Kit::table_row(
			$columns,
			array(
				'order'  => '<a href="#">' . esc_html( $r[0] ) . '</a>',
				'number' => '' === $r[1] ? '&mdash;' : '<strong>' . esc_html( $r[1] ) . '</strong>',
				'client' => esc_html( $r[2] ),
				'date'   => esc_html( $r[3] ),
				'total'  => esc_html( $r[4] ),
				'state'  => $badge,
				'docs'   => $docs,
			),
			array(
				'cont'   => $cont,
				'same'   => $cont ? array( 'order' ) : array(),
				'detail' => $r[7],
			)
		);
	}
	VF_Admin_Kit::table_end();
	VF_Admin_Kit::pager( array( 'current' => 1, 'total' => 26, 'url' => '#p%d', 'summary' => '6 de 128 facturas' ) );

	VF_Admin_Kit::card_end();
	VF_Admin_Kit::panel_end();
}

/**
 * El catálogo: todas las piezas, una por una.
 */
function vf_admin_kit_example_components( array $icons = array() ): void {
	VF_Admin_Kit::panel_start( 'Componentes', array( 'intro' => 'Todas las piezas del kit. Si una pieza no está aquí, no se usa: primero se añade al catálogo.' ) );
	echo '<form method="post" data-vf-savebar>';

	VF_Admin_Kit::card_start( '1. Colores', 'Solo estos. Cada uno es una variable: cambiar la variable cambia todo el plugin.' );
	echo '<div class="vf-actions">';
	foreach ( array( 'bg' => 'Fondo', 'surface' => 'Blanco', 'text' => 'Texto', 'primary' => 'Principal', 'accent' => 'Violeta', 'accent-soft' => 'Violeta suave', 'danger' => 'Peligro', 'warning' => 'Aviso', 'warning-soft' => 'Aviso suave', 'success' => 'Correcto', 'success-soft' => 'Correcto suave' ) as $token => $name ) {
		echo '<span class="ex-swatch"><i class="ex-swatch__color ex-swatch__color--' . esc_attr( $token ) . '"></i>' . esc_html( $name ) . '<code>--vf-' . esc_html( $token ) . '</code></span>';
	}
	echo '</div>';
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '2. Bloque gris', 'El bloque normal: agrupa los ajustes de un tema. Dentro, los campos son blancos.' );
	VF_Admin_Kit::row_start( 'c_row', 'Fila: nombre a la izquierda, campo a la derecha', array( 'help' => 'Texto corto de ayuda. Se abre al pulsar el signo y se cierra al pulsar fuera.' ) );
	VF_Admin_Kit::input( array( 'id' => 'c_row', 'value' => 'Campo blanco sobre gris' ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::subcard_start();
	VF_Admin_Kit::row_start( 'c_sub', 'Tarjeta blanca dentro del gris: ajustes que dependen de otro' );
	VF_Admin_Kit::toggle( array( 'id' => 'c_sub', 'checked' => true ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::subcard_end();
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '3. Bloque blanco con borde', 'Para destacar un tema. Dentro, los campos son grises.', 'outlined' );
	VF_Admin_Kit::row_start( 'c_out', 'Fila' );
	VF_Admin_Kit::input( array( 'id' => 'c_out', 'value' => 'Campo gris sobre blanco' ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '4. Campos de texto', 'Todos miden 41 px de alto y van sin línea: se distinguen por el fondo. Al escribir, contorno violeta de 2 px.' );
	$fields = array(
		array( 'Texto', array( 'placeholder' => 'Escribe aquí…' ) ),
		array( 'Número', array( 'type' => 'number', 'value' => '4' ) ),
		array( 'Fecha', array( 'type' => 'date', 'value' => '2026-12-12' ) ),
		array( 'Correo', array( 'type' => 'email', 'value' => 'tienda@ejemplo.com' ) ),
		array( 'Buscar', array( 'type' => 'search', 'placeholder' => 'Buscar…' ) ),
		array( 'Con unidad', array( 'type' => 'number', 'value' => '30', 'unit' => 'días' ) ),
		array( 'Con ayuda debajo', array( 'value' => 'FAC-', 'hint' => 'Texto corto que explica el campo.' ) ),
		array( 'Con error', array( 'value' => 'B1234', 'error' => 'El NIF no es válido.' ) ),
		array( 'Desactivado', array( 'value' => 'No se puede cambiar', 'disabled' => true ) ),
	);
	foreach ( $fields as $n => $field ) {
		VF_Admin_Kit::row_start( 'c_f' . $n, $field[0] );
		VF_Admin_Kit::input( array( 'id' => 'c_f' . $n ) + $field[1] );
		VF_Admin_Kit::row_end();
	}
	VF_Admin_Kit::row_start( 'c_pass', 'Contraseña o clave' );
	VF_Admin_Kit::password( array( 'id' => 'c_pass', 'value' => 'secreto123' ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::stack_start( 'c_text', 'Texto largo (apilado: el nombre va encima)' );
	VF_Admin_Kit::textarea( array( 'id' => 'c_text', 'value' => 'Texto de varias líneas.', 'full' => true ) );
	VF_Admin_Kit::stack_end();
	VF_Admin_Kit::cols_start();
	VF_Admin_Kit::stack_start( 'c_col1', 'Dos columnas: nombre' );
	VF_Admin_Kit::input( array( 'id' => 'c_col1', 'full' => true ) );
	VF_Admin_Kit::stack_end();
	VF_Admin_Kit::stack_start( 'c_col2', 'Apellidos' );
	VF_Admin_Kit::input( array( 'id' => 'c_col2', 'full' => true ) );
	VF_Admin_Kit::stack_end();
	VF_Admin_Kit::cols_end();
	VF_Admin_Kit::stack_start( 'c_code', 'Texto de código (code): letra de ancho fijo y sin partir las líneas' );
	VF_Admin_Kit::textarea( array( 'id' => 'c_code', 'value' => "User-agent: *\nDisallow: /wp-admin/\nAllow: /wp-admin/admin-ajax.php", 'full' => true, 'code' => true ) );
	VF_Admin_Kit::stack_end();
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '4 b. Grupos en columnas', 'Tantas columnas como quepan (auto): para un número variable de grupos, cada uno con su título y su lista.' );
	VF_Admin_Kit::cols_start( array( 'auto' => true ) );
	foreach ( array( 'Productos' => array( 'Nombre', 'Precio', 'Descripción' ), 'Pedidos' => array( 'Estado', 'Envío' ), 'Clientes' => array( 'Nombre', 'Correo', 'Dirección' ) ) as $group => $items ) {
		$key = strtolower( $group );
		VF_Admin_Kit::stack_start( '', $group );
		VF_Admin_Kit::checks( array( 'name' => 'c_group_' . $key, 'options' => array_combine( $items, $items ), 'value' => array( $items[0] ) ) );
		VF_Admin_Kit::stack_end();
	}
	VF_Admin_Kit::cols_end();
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '5. Elegir', 'Desplegable, interruptor, casillas, opciones y deslizador.' );
	VF_Admin_Kit::row_start( 'c_sel', 'Desplegable' );
	VF_Admin_Kit::select( array( 'id' => 'c_sel', 'options' => array( '1' => 'Opción 1', '2' => 'Opción 2', '3' => 'Opción 3' ), 'value' => '2' ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::row_start( 'c_sel_g', 'Desplegable con grupos' );
	VF_Admin_Kit::select(
		array(
			'id'      => 'c_sel_g',
			'options' => array(
				''   => '— Elegir —',
				'g1' => array( 'label' => 'Grupo A', 'options' => array( 'a1' => 'Opción A1', 'a2' => 'Opción A2' ) ),
				'g2' => array( 'label' => 'Grupo B', 'options' => array( 'b1' => 'Opción B1' ) ),
			),
			'value'   => 'a2',
		)
	);
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::row_start( 'c_sw1', 'Interruptor apagado' );
	VF_Admin_Kit::toggle( array( 'id' => 'c_sw1' ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::row_start( 'c_sw2', 'Interruptor encendido' );
	VF_Admin_Kit::toggle( array( 'id' => 'c_sw2', 'checked' => true ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::row_start( 'c_sw3', 'Interruptor desactivado' );
	VF_Admin_Kit::toggle( array( 'id' => 'c_sw3', 'disabled' => true ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::row_start( 'c_sw4', 'Ajuste que ahora no se puede cambiar', array( 'disabled' => true ) );
	VF_Admin_Kit::toggle( array( 'id' => 'c_sw4', 'checked' => true, 'disabled' => true, 'hint' => 'Solo con la licencia' ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::row_start( 'c_sw5', 'Interruptor que enseña otra fila' );
	VF_Admin_Kit::toggle( array( 'id' => 'c_sw5', 'name' => 'c_sw5', 'value' => '1', 'off' => '0', 'checked' => true ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::row_start( 'c_sw5_extra', 'Fila que solo sale con el interruptor encendido', array( 'show_if' => 'c_sw5' ) );
	VF_Admin_Kit::input( array( 'id' => 'c_sw5_extra', 'value' => 'billing_nif' ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::row_start( '', 'Casillas (varias a la vez)' );
	VF_Admin_Kit::checks( array( 'name' => 'c_when', 'options' => array( 'paid' => 'Al pagar', 'processing' => 'Al pasar a «Procesando»', 'completed' => 'Al completar' ), 'value' => array( 'paid', 'completed' ) ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::row_start( '', 'Opciones (solo una)' );
	VF_Admin_Kit::checks( array( 'type' => 'radio', 'name' => 'c_mode', 'options' => array( 'order' => 'Una factura por pedido', 'shipment' => 'Una factura por envío' ), 'value' => 'order' ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::row_start( 'c_slider', 'Deslizador' );
	VF_Admin_Kit::slider( array( 'id' => 'c_slider', 'min' => 60, 'max' => 400, 'value' => 222, 'unit' => 'px' ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::row_start( 'c_color', 'Color' );
	VF_Admin_Kit::color( array( 'id' => 'c_color', 'value' => '#7f8bec' ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::row_start( 'c_media', 'Imagen de la biblioteca' );
	VF_Admin_Kit::media( array( 'id' => 'c_media', 'select' => 'Elegir imagen', 'clear' => 'Quitar' ) );
	VF_Admin_Kit::row_end();
	echo '<p class="vf-label">Opciones grandes con explicación</p>';
	VF_Admin_Kit::options(
		array(
			'name'    => 'c_plan',
			'value'   => 'basic',
			'options' => array(
				'basic' => array( 'label' => 'Básico', 'text' => 'Facturas en PDF sin límite.' ),
				'prod'  => array( 'label' => 'Producción', 'text' => 'Emisión real a la AEAT.' ),
				'off'   => array( 'label' => 'No disponible', 'text' => 'Una opción desactivada.', 'disabled' => true ),
			),
		)
	);
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '6. Buscador con etiquetas e imagen', 'Para elegir categorías, productos o clientes, y para elegir una imagen.' );
	VF_Admin_Kit::cols_start();
	VF_Admin_Kit::picker( array( 'label' => 'Categorías', 'chips' => array( 'cat-1' => 'Cursos', 'cat-2' => 'Libros' ), 'placeholder' => 'Escribe para buscar…', 'remove' => 'Quitar' ) );
	VF_Admin_Kit::picker( array( 'label' => 'Etiquetas', 'placeholder' => 'Escribe para buscar…', 'remove' => 'Quitar' ) );
	VF_Admin_Kit::cols_end();
	VF_Admin_Kit::row_start( '', 'Logo' );
	echo '<div class="vf-media"><span class="vf-media__preview"></span>';
	VF_Admin_Kit::button( 'Elegir imagen' );
	VF_Admin_Kit::button( 'Quitar', array( 'variant' => 'danger' ) );
	echo '</div>';
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '7. Botones', 'Planos y en píldora. Uno solo principal por pantalla. Al pasar el ratón, violeta.' );
	VF_Admin_Kit::actions_start();
	VF_Admin_Kit::button( 'Principal', array( 'variant' => 'primary' ) );
	VF_Admin_Kit::button( 'Secundario' );
	VF_Admin_Kit::button( 'Borrar', array( 'variant' => 'danger', 'attrs' => array( 'data-vf-confirm' => 'Esto no se puede deshacer.', 'data-vf-confirm-title' => '¿Borrar la numeración?' ) ) );
	VF_Admin_Kit::button( 'Pequeño', array( 'small' => true ) );
	VF_Admin_Kit::button( 'Desactivado', array( 'variant' => 'primary', 'disabled' => true ) );
	VF_Admin_Kit::button( 'Copiar código', array( 'attrs' => array( 'data-vf-copy' => '[mi_shortcode]' ) ) );
	VF_Admin_Kit::actions_end();
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '8. Pestañas de segundo nivel', 'Bajo el título de la pantalla. El primer nivel es siempre el menú izquierdo.' );
	VF_Admin_Kit::tabs(
		array(
			array( 'label' => 'Crear', 'url' => '#', 'active' => true ),
			array( 'label' => 'Lista', 'url' => '#' ),
			array( 'label' => 'Configuración', 'url' => '#' ),
		)
	);
	VF_Admin_Kit::text( 'Sin dirección y con <strong>panel</strong>, cambian de panel sin recargar. Una pestaña puede ir desactivada.' );
	VF_Admin_Kit::tabs(
		array(
			array( 'label' => 'Notas', 'panel' => 'c_tab_notes', 'active' => true ),
			array( 'label' => 'Texto extra', 'panel' => 'c_tab_extra' ),
			array( 'label' => 'Términos · Pro', 'disabled' => true ),
		)
	);
	VF_Admin_Kit::group_start( array( 'id' => 'c_tab_notes' ) );
	VF_Admin_Kit::textarea( array( 'id' => 'c_tab_notes_text', 'value' => 'El panel de «Notas».' ) );
	VF_Admin_Kit::group_end();
	VF_Admin_Kit::group_start( array( 'id' => 'c_tab_extra', 'attrs' => array( 'hidden' => 'hidden' ) ) );
	VF_Admin_Kit::textarea( array( 'id' => 'c_tab_extra_text', 'value' => 'El panel de «Texto extra».' ) );
	VF_Admin_Kit::group_end();
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '9. Insignias de estado', 'Seis tonos. El texto dice el estado; el color solo acompaña.' );
	VF_Admin_Kit::actions_start();
	VF_Admin_Kit::badge( 'Manual' );
	VF_Admin_Kit::badge( 'Automático', 'primary' );
	VF_Admin_Kit::badge( 'Correcto', 'success' );
	VF_Admin_Kit::badge( 'Revisar', 'warning' );
	VF_Admin_Kit::badge( 'Error', 'danger' );
	VF_Admin_Kit::badge( 'Puede variar', 'soft' );
	VF_Admin_Kit::actions_end();
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '10. Avisos y texto', 'Un solo aviso con cuatro tonos, el párrafo de texto y el texto pequeño bajo un campo.' );
	VF_Admin_Kit::text( 'Párrafo de texto dentro de un bloque, con <strong>negrita</strong> y <a href="#">enlaces</a>.' );
	VF_Admin_Kit::bullets( array( 'Primer punto de una lista', 'Segundo punto' ) );
	VF_Admin_Kit::subcard_start();
	VF_Admin_Kit::prose( '<b>Texto con formato</b><div>Lo que escribe el usuario con <strong>negrita</strong>, <em>cursiva</em> y <a href="#">enlaces</a>.</div><ul><li>Con sus listas</li><li>Y sus párrafos</li></ul>' );
	VF_Admin_Kit::subcard_end();
	VF_Admin_Kit::row_start( 'c_badge_row', 'Nombre con insignia', array( 'badge' => 'Pro', 'disabled' => true ) );
	VF_Admin_Kit::toggle( array( 'id' => 'c_badge_row', 'disabled' => true ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::row_start( 'c_hint', 'Texto pequeño bajo un campo' );
	VF_Admin_Kit::select( array( 'id' => 'c_hint', 'options' => array( 'a' => 'El idioma del cliente', 'b' => 'Siempre en francés' ), 'value' => 'b' ) );
	VF_Admin_Kit::hint( 'Aviso que cambia según lo elegido.' );
	VF_Admin_Kit::hint( 'Texto pequeño con su ayuda al lado.', array( 'help' => 'La ayuda va dentro del texto pequeño, no en una línea aparte.' ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::note( 'Información: este ajuste se aplica a los pedidos nuevos.' );
	VF_Admin_Kit::note( 'Correcto: la conexión funciona.', 'success' );
	VF_Admin_Kit::note( 'Cuidado: cambiar la numeración a mitad de año puede dejar huecos.', 'warning' );
	VF_Admin_Kit::note( 'Error: no se ha podido crear la factura del pedido #1049. <a href="#">Reintentar</a>', 'danger' );
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '11. Bloque plegable', 'Para listas largas de cosas iguales: tasas, módulos, numeraciones.' );
	VF_Admin_Kit::fold_start( 'IVA general 21 %', array( 'open' => true, 'badge' => 'Automático', 'badge_variant' => 'primary' ) );
	VF_Admin_Kit::row_start( 'c_fold', 'Texto en la factura' );
	VF_Admin_Kit::input( array( 'id' => 'c_fold', 'value' => 'IVA 21 %' ) );
	VF_Admin_Kit::row_end();
	VF_Admin_Kit::fold_end();
	VF_Admin_Kit::fold_start( 'Cursos', array( 'info' => array( 'CUR-{AAAA}/ · RCUR-{AAAA}/', 'Se aplica a: <strong>Cursos</strong>' ) ) );
	VF_Admin_Kit::cols_start( 3 );
	foreach ( array( 'Nombre' => 'Cursos', 'Serie de facturas' => 'CUR-{AAAA}/', 'Serie de rectificativas' => 'RCUR-{AAAA}/' ) as $label => $value ) {
		VF_Admin_Kit::stack_start( '', $label );
		VF_Admin_Kit::input( array( 'value' => $value, 'full' => true ) );
		VF_Admin_Kit::stack_end();
	}
	VF_Admin_Kit::cols_end();
	VF_Admin_Kit::fold_end();
	VF_Admin_Kit::fold_start(
		'IVA reducido 10 %',
		array(
			'info'   => array( 'Tipo: 10 %', 'País: ES' ),
			'badges' => array(
				array( 'label' => 'Manual' ),
				array( 'label' => 'Revisar', 'variant' => 'warning', 'title' => 'Varias insignias en la misma cabecera.' ),
			),
		)
	);
	VF_Admin_Kit::note( 'Contenido plegado.' );
	VF_Admin_Kit::fold_end();
	VF_Admin_Kit::card_end();

	$columns = array(
		'number' => 'Número',
		'client' => 'Cliente',
		'total'  => array( 'label' => 'Total', 'num' => true ),
		'state'  => 'Estado',
	);
	VF_Admin_Kit::card_start( '12. Tabla y páginas', 'Una sola tabla para todas las listas. En el móvil cada fila pasa a ser una ficha.' );
	$sortable           = $columns;
	$sortable['number'] = array( 'label' => 'Número', 'sort' => array( 'url' => '#orden-numero', 'dir' => 'asc' ) );
	$sortable['client'] = array( 'label' => 'Cliente', 'sort' => array( 'url' => '#orden-cliente' ) );
	$error              = VF_Admin_Kit::capture(
		static function (): void {
			VF_Admin_Kit::badge( 'Error', 'warning', array( 'toggle' => true ) );
		}
	);
	VF_Admin_Kit::table_start( $sortable );
	VF_Admin_Kit::table_row( $sortable, array( 'number' => '<strong>FAC-2026/0012</strong>', 'client' => 'Ana García', 'total' => '127,05 €', 'state' => '<span class="vf-badge vf-badge--primary">Emitida</span>' ) );
	VF_Admin_Kit::table_row( $sortable, array( 'number' => '<strong>R-2026/0003</strong>', 'client' => 'Ana García', 'total' => '-36,30 €', 'state' => '<span class="vf-badge vf-badge--soft">Rectificativa</span>' ), array( 'cont' => true, 'same' => array( 'client' ) ) );
	VF_Admin_Kit::table_row( $sortable, array( 'number' => '<strong>FAC-2026/0011</strong>', 'client' => 'Talleres Ruiz S.L.', 'total' => '1.195,06 €', 'state' => $error ), array( 'detail' => 'El NIF del cliente no es válido. Corrígelo en el pedido y vuelve a enviar la factura.' ) );
	VF_Admin_Kit::table_row( $sortable, array( 'number' => '&mdash;', 'client' => 'Marc Soler', 'total' => '72,60 €', 'state' => '<span class="vf-badge vf-badge--warning">Sin factura</span>' ) );
	VF_Admin_Kit::table_row( $sortable, array( 'number' => 'Total', 'total' => '1.358,41 €' ), array( 'total' => true ) );
	VF_Admin_Kit::table_end();
	VF_Admin_Kit::pager( array( 'current' => 5, 'total' => 26, 'url' => '#p%d', 'summary' => '4 de 128' ) );
	VF_Admin_Kit::hint( 'Cabecera con flecha: ordena la lista. Fila sin línea encima: sigue a la anterior (el mismo cliente o pedido). Insignia con flecha: abre el motivo debajo de su fila. Fila de totales: en negrita; en el móvil su primera celda es el título de la ficha.' );
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '12 d. Tabla con selección, acción en lote y controles en una celda', 'Para hacer lo mismo con varias filas a la vez. La tabla va dentro del formulario del plugin: el servidor recibe la acción elegida y las casillas marcadas.' );
	$docs = array(
		'name'    => array( 'label' => 'Documento', 'sort' => true ),
		'words'   => array( 'label' => 'Palabras', 'num' => true, 'sort' => true ),
		'state'   => array( 'label' => 'Estado', 'sort' => 'status' ),
		'actions' => 'Acciones',
	);
	VF_Admin_Kit::bulk_actions(
		array(
			'options'    => array( 'index' => 'Volver a leer', 'delete' => 'Borrar' ),
			'label'      => 'Acciones en lote',
			'button'     => 'Aplicar',
			'select_all' => 'Todas',
			'confirm'    => 'Se aplicará a las filas marcadas.',
		)
	);
	VF_Admin_Kit::table_start(
		$docs,
		array(
			'select'           => 'docs',
			'select_label'     => 'Elegir',
			'select_all_label' => 'Elegir todas',
			'sort'             => array( 'by' => 'name', 'order' => 'asc', 'url' => '#orden-%1$s-%2$s' ),
		)
	);
	foreach ( array( 7 => array( 'Condiciones de venta', '1.240', 'Leído', 'success' ), 8 => array( 'Política de envíos', '860', 'Pendiente', 'warning' ) ) as $doc_id => $doc ) {
		VF_Admin_Kit::table_row(
			$docs,
			array(
				'name'    => '<strong>' . esc_html( $doc[0] ) . '</strong>',
				'words'   => $doc[1],
				'state'   => '<span class="vf-badge vf-badge--' . esc_attr( $doc[3] ) . '">' . esc_html( $doc[2] ) . '</span>',
				'actions' => static function () use ( $doc_id ): void {
					VF_Admin_Kit::select( array( 'id' => 'c_doc_lang_' . $doc_id, 'name' => 'doc_lang[' . $doc_id . ']', 'options' => array( 'es' => 'Español', 'ca' => 'Catalán' ), 'value' => 'es' ) );
					VF_Admin_Kit::post_button(
						'Borrar',
						array(
							'url'            => '#borrar',
							'fields'         => array( 'doc' => $doc_id ),
							'nonce'          => 'vf_kit_example',
							'small'          => true,
							'variant'        => 'danger',
							'confirm'        => 'El documento se borra del todo.',
							'confirm_title'  => '¿Borrar el documento?',
							'confirm_ok'     => 'Borrar',
							'confirm_danger' => true,
						)
					);
				},
			),
			array( 'select' => (string) $doc_id )
		);
	}
	VF_Admin_Kit::table_end();
	VF_Admin_Kit::hint( 'Casilla de la cabecera: marca todas. Cabeceras con enlace: una sola dirección para toda la tabla («sort» con by, order y url). Celda con controles: se escribe con una función; el botón «Borrar» hace un envío normal sin ser un formulario (post_button) y pregunta antes con su propio texto en el botón rojo.' );
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '12 e. Cifras y gráfico', 'Para un resumen: tarjetas de cifras y la caja de un gráfico que pinta el plugin con los colores del kit.' );
	VF_Admin_Kit::stats_start();
	VF_Admin_Kit::stat( '1.284', 'Facturas este año', array( 'delta' => '+12 %', 'trend' => 'up' ) );
	VF_Admin_Kit::stat( '38', 'Rectificativas', array( 'delta' => '-4 %', 'trend' => 'down' ) );
	VF_Admin_Kit::stat( '96.410,20 €', 'Facturado', array( 'hint' => 'Sin impuestos' ) );
	VF_Admin_Kit::stat( '3', 'Con error' );
	VF_Admin_Kit::stats_end();
	VF_Admin_Kit::chart( array( 'id' => 'ex-chart', 'label' => 'Facturas por mes: enero 80, febrero 96, marzo 120, abril 104, mayo 138, junio 151.' ) );
	VF_Admin_Kit::hint( 'El kit pone la caja y los colores (vfKit.chartColors()); el dibujo es del plugin. Al cambiar de día a noche, el kit avisa (vf:theme) y el plugin repinta.' );
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '12 b. Iconos, totales y código', 'Para las acciones de una fila, el resumen de un documento y un texto técnico.' );
	VF_Admin_Kit::actions_start();
	VF_Admin_Kit::icon( array( 'img' => (string) ( $icons['file'] ?? '' ), 'label' => 'Descargar el PDF', 'url' => '#', 'line' => true ) );
	VF_Admin_Kit::icon( array( 'img' => (string) ( $icons['view'] ?? '' ), 'label' => 'Ver la factura', 'line' => true ) );
	VF_Admin_Kit::icon( array( 'img' => (string) ( $icons['view'] ?? '' ), 'label' => 'Pequeño', 'small' => true, 'line' => true ) );
	VF_Admin_Kit::icon( array( 'img' => (string) ( $icons['view'] ?? '' ), 'label' => 'No disponible', 'disabled' => true, 'line' => true ) );
	VF_Admin_Kit::actions_end();
	VF_Admin_Kit::totals(
		array(
			array( 'label' => 'Base imponible', 'value' => '105,00 €' ),
			array( 'label' => 'IVA 21 %', 'value' => '22,05 €' ),
			array( 'label' => 'Total', 'value' => '127,05 €', 'strong' => true ),
		)
	);
	VF_Admin_Kit::code( "<Invoice>\n  <ID>FAC-2026/0012</ID>\n  <Total>127.05</Total>\n</Invoice>" );
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '12 c. Zona del kit en otra pantalla y miniatura', 'Para pintar piezas del kit dentro de una pantalla ajena: la caja de un pedido, la ficha de un producto, un perfil. Siempre de día.' );
	VF_Admin_Kit::embed_start();
	VF_Admin_Kit::card_start( 'Factura', '', 'gray', array( 'badge' => array( 'label' => 'Correcta', 'variant' => 'success' ) ) );
	VF_Admin_Kit::text( 'FAC-2026/0012 — la miniatura abre un enlace y, en una fila de botones, se queda a la izquierda.' );
	VF_Admin_Kit::actions_start( true );
	VF_Admin_Kit::thumb( array( 'img' => (string) ( $icons['file'] ?? '' ), 'url' => '#', 'label' => 'Abrir la comprobación' ) );
	VF_Admin_Kit::button( 'Comprobar' );
	VF_Admin_Kit::button( 'Emitir', array( 'variant' => 'primary' ) );
	VF_Admin_Kit::actions_end();
	VF_Admin_Kit::card_end();
	VF_Admin_Kit::embed_end();
	VF_Admin_Kit::embed_start( array( 'side' => true ) );
	VF_Admin_Kit::card_start( 'Caja lateral (side)' );
	VF_Admin_Kit::actions_start();
	VF_Admin_Kit::button( 'Ver PDF' );
	VF_Admin_Kit::button( 'Borrar PDF', array( 'variant' => 'danger' ) );
	VF_Admin_Kit::actions_end();
	VF_Admin_Kit::card_end();
	VF_Admin_Kit::embed_end();
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '13. Ventana y mensaje rápido', 'Una sola ventana y un solo mensaje. Nunca las ventanas grises del navegador.' );
	VF_Admin_Kit::actions_start();
	VF_Admin_Kit::button( 'Abrir ventana', array( 'attrs' => array( 'data-ex' => 'modal' ) ) );
	VF_Admin_Kit::button( 'Pedir confirmación', array( 'attrs' => array( 'data-ex' => 'confirm' ) ) );
	VF_Admin_Kit::button( 'Mensaje «guardado»', array( 'attrs' => array( 'data-ex' => 'toast' ) ) );
	VF_Admin_Kit::button( 'Mensaje de error', array( 'attrs' => array( 'data-ex' => 'toast-error' ) ) );
	VF_Admin_Kit::button( 'Panel lateral', array( 'attrs' => array( 'data-ex' => 'side' ) ) );
	VF_Admin_Kit::button( 'Ventana con una guía', array( 'attrs' => array( 'data-ex' => 'guide' ) ) );
	VF_Admin_Kit::actions_end();
	VF_Admin_Kit::hint( 'Panel lateral: la misma ventana, pegada a la derecha y a todo el alto (side). Ventana con una guía: títulos, listas, código y tablas sin clase toman los colores y letras del kit.' );
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '13 b. Cargando', 'Fuera de un botón: el indicador solo, el indicador de una zona vacía y el velo sobre una zona que ya tiene contenido.' );
	VF_Admin_Kit::actions_start();
	VF_Admin_Kit::spinner( 'Cargando' );
	VF_Admin_Kit::button( 'Poner este bloque en espera 2 segundos', array( 'attrs' => array( 'data-ex' => 'loading' ) ) );
	VF_Admin_Kit::actions_end();
	VF_Admin_Kit::spinner( 'Cargando los documentos…', array( 'block' => true ) );
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '14. Progreso y pantalla vacía' );
	echo '<p>Creando facturas: 64 de 128</p>';
	VF_Admin_Kit::progress( 50, 'Creando facturas' );
	VF_Admin_Kit::empty_state( 'Todavía no hay presupuestos', 'Crea el primero y aparecerá aquí.', array( 'label' => 'Crear presupuesto', 'variant' => 'primary' ) );
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '15. Acciones sin recargar la página', 'Todo lo que se pueda, sin recargar. El botón se queda en espera y al terminar sale el mensaje: «hecho» o el error.' );
	VF_Admin_Kit::actions_start();
	VF_Admin_Kit::button( 'Acción que sale bien', array( 'variant' => 'primary', 'attrs' => VF_Admin_Kit::ajax_attrs( 'vf_kit_example_save', 'vf_kit_example', array( 'id' => 5 ) ) ) );
	VF_Admin_Kit::button( 'Acción que falla', array( 'attrs' => VF_Admin_Kit::ajax_attrs( 'vf_kit_example_fail', 'vf_kit_example' ) ) );
	VF_Admin_Kit::button( 'Con confirmación antes', array( 'variant' => 'danger', 'attrs' => VF_Admin_Kit::ajax_attrs( 'vf_kit_example_save', 'vf_kit_example' ) + VF_Admin_Kit::confirm_attrs( array( 'confirm' => 'Se borrará la numeración.', 'confirm_title' => '¿Seguro?', 'confirm_ok' => 'Borrar', 'confirm_danger' => true ) ) ) );
	VF_Admin_Kit::button( 'Sin mensaje del kit (quiet)', array( 'attrs' => VF_Admin_Kit::ajax_attrs( 'vf_kit_example_save', 'vf_kit_example', array(), array( 'quiet' => true ) ) ) );
	VF_Admin_Kit::actions_end();
	VF_Admin_Kit::hint( 'Con «quiet» el kit no enseña su mensaje: lo decide el script de la pantalla. Con «raw» la respuesta llega tal cual (para un servidor que no contesta con el formato de WordPress).' );
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::card_start( '16. Barra de guardar', 'Aparece sola cuando se cambia algo del formulario y se queda pegada abajo. Cambia cualquier campo para verla.' );
	VF_Admin_Kit::card_end();

	VF_Admin_Kit::savebar( 'Hay cambios sin guardar.', 'Guardar' );
	echo '</form>';
	VF_Admin_Kit::panel_end();
}
