<?php
/**
 * Plugin Name: ShortCut and Dummy Text Generator
 * Description: Use Emmet like abbreviations to quickly create dummy content in Gutenberg. Supports custom lorem word counts and block replacement.
 * Version: 1.1.0
 * Requires at least: 6.5
 * Requires PHP: 7.4
 * Author: bPlugins
 * Author URI: https://profiles.wordpress.org/bplugins/
 * License: GPLv3 or later
 * License URI: https://www.gnu.org/licenses/gpl-3.0.html
 * Text Domain: bplugins-lorem-generator
 */

// ABS PATH
if ( !defined( 'ABSPATH' ) ) { exit; }

// No class or function with a name, so a second copy of the plugin in another folder can't stop the site.
add_action( 'init', static function () {
	if ( ! WP_Block_Type_Registry::get_instance()->is_registered( 'b-blocks/bplugins-lorem-generator' ) ) {
		register_block_type( __DIR__ . '/build' );
	}
} );
