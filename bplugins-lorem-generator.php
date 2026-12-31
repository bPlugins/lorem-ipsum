<?php
/**
 * Plugin Name: ShortCut and Dummy Text Generator
 * Description: Use Emmet like abbreviations to quickly create dummy content in Gutenberg. Supports custom lorem word counts and block replacement.
 * Version: 1.0.2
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

class BPLG_Lorem_Generator{
	function __construct(){
		add_action( 'init', [ $this, 'onInit' ] );
	}

	function onInit(){
		register_block_type( __DIR__ . '/build' );
	}
}
new BPLG_Lorem_Generator();
