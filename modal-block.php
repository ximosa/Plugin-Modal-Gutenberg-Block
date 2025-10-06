<?php
/**
 * Plugin Name: Modal Blocke
 * Description: A Gutenberg block that creates buttons opening modals that can process shortcodes and forms.
 * Version: 1.0.0
 * Author: Joaquín
 * Text Domain: modal-blocke
 */

// Exit if accessed directly.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register the block and its assets.
 */
function modal_block_register_block() {
	// Register the block by passing the path to block.json.
	register_block_type( __DIR__ );

	// Register script for modal functionality on the frontend
	wp_register_script(
		'modal-block-frontend',
		plugins_url( 'build/frontend.js', __FILE__ ),
		array(),
		filemtime( plugin_dir_path( __FILE__ ) . 'build/frontend.js' ),
		true
	);

	// Register styles for modal on the frontend
	wp_register_style(
		'modal-block-style',
		plugins_url( 'build/style-index.css', __FILE__ ),
		array(),
		filemtime( plugin_dir_path( __FILE__ ) . 'build/style-index.css' )
	);
}
add_action( 'init', 'modal_block_register_block' );

/**
 * Enqueue frontend script.
 */
function modal_block_enqueue_frontend_script() {
	wp_enqueue_script( 'modal-block-frontend' );
	wp_enqueue_style( 'modal-block-style' );
}
add_action( 'wp_enqueue_scripts', 'modal_block_enqueue_frontend_script' );

/**
 * Process shortcodes in block content.
 *
 * @param string $content The block content.
 * @return string The processed content.
 */
function modal_block_render_callback( $attributes, $content ) {
	// Process shortcodes in the modal content
	if ( isset( $attributes['modalContent'] ) ) {
		$attributes['modalContent'] = do_shortcode( $attributes['modalContent'] );
	}
	
	// Return the block content
	return $content;
}

/**
 * Register the render callback for the dynamic block.
 */
function modal_block_register_render_callback() {
	register_block_type( 'modal-block/modal', array(
		'render_callback' => 'modal_block_render_callback',
	) );
}
add_action( 'init', 'modal_block_register_render_callback', 20 );