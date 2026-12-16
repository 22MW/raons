/**
 * Editor de bloques de Raons (03-arquitectura/stack.md §Editor de bloques). Solo el editor; nada en el front.
 * - Columnas: solo imagen, vídeo o inserción dentro, y solo de 2 o 3 columnas iguales.
 * - Inserciones: solo YouTube y Vimeo (vídeo con pie).
 * - Sin los estilos de bloque de WordPress que el framework no tiene (imagen redondeada, cita simple).
 */
( function ( wp ) {
	var MEDIA = [ 'core/image', 'core/video', 'core/embed' ];

	wp.hooks.addFilter( 'blocks.registerBlockType', 'raons/columna-media', function ( ajustos, nom ) {
		if ( 'core/column' === nom && ajustos.attributes ) {
			ajustos.attributes = Object.assign( {}, ajustos.attributes, {
				allowedBlocks: Object.assign( {}, ajustos.attributes.allowedBlocks || { type: 'array' }, { default: MEDIA } ),
			} );
		}
		return ajustos;
	} );

	wp.domReady( function () {
		var blocs = wp.blocks;

		( blocs.getBlockVariations( 'core/embed' ) || [] ).forEach( function ( v ) {
			if ( [ 'youtube', 'vimeo' ].indexOf( v.name ) === -1 ) {
				blocs.unregisterBlockVariation( 'core/embed', v.name );
			}
		} );

		( blocs.getBlockVariations( 'core/columns' ) || [] ).forEach( function ( v ) {
			if ( [ 'two-columns-equal', 'three-columns-equal' ].indexOf( v.name ) === -1 ) {
				blocs.unregisterBlockVariation( 'core/columns', v.name );
			}
		} );

		[ [ 'core/image', 'rounded' ], [ 'core/image', 'default' ], [ 'core/quote', 'plain' ], [ 'core/quote', 'default' ] ].forEach( function ( e ) {
			blocs.unregisterBlockStyle( e[ 0 ], e[ 1 ] );
		} );
	} );
} )( window.wp );
