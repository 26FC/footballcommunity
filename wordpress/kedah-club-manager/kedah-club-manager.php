<?php
/**
 * Plugin Name:       Kedah Club Manager
 * Plugin URI:        https://example.com/kedah-club-manager
 * Description:       Football Manager-style club app: real squads and results, fan squads, club vote, leaderboard, paid membership (manual approval or WooCommerce) and the Community section (amateur clubs, players, results and competitions).
 * Version:           1.1.0
 * Requires at least: 6.0
 * Requires PHP:      7.4
 * Author:            Kedah Club
 * License:           GPL-2.0-or-later
 * Text Domain:       kedah-club
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'KC_VERSION', '1.1.0' );
define( 'KC_FILE', __FILE__ );
define( 'KC_DIR', plugin_dir_path( __FILE__ ) );
define( 'KC_URL', plugin_dir_url( __FILE__ ) );

require_once KC_DIR . 'includes/class-kc-store.php';
require_once KC_DIR . 'includes/class-kc-rules.php';
require_once KC_DIR . 'includes/class-kc-rest.php';
require_once KC_DIR . 'includes/class-kc-app.php';
require_once KC_DIR . 'includes/class-kc-admin.php';
require_once KC_DIR . 'includes/class-kc-woo.php';
require_once KC_DIR . 'includes/class-kc-ai.php';
require_once KC_DIR . 'includes/class-kc-home.php';

register_activation_hook( __FILE__, array( 'KC_Store', 'activate' ) );
register_deactivation_hook( __FILE__, array( 'KC_App', 'deactivate' ) );

add_action( 'plugins_loaded', function () {
	load_plugin_textdomain( 'kedah-club', false, dirname( plugin_basename( __FILE__ ) ) . '/languages' );
	KC_Store::maybe_upgrade();
	KC_Rest::init();
	KC_App::init();
	KC_Admin::init();
	KC_Woo::init();
} );

/**
 * Public helpers for themes.
 */
function kc_app_url() {
	return KC_App::url();
}

function kc_render_app() {
	KC_App::render_page();
}

function kc_is_member( $user_id = 0 ) {
	$user_id = $user_id ? $user_id : get_current_user_id();
	return $user_id ? KC_Rules::is_top( 'u' . $user_id ) : false;
}

/**
 * Club data for theme pages: club, next match, upcoming, results, record,
 * form, players, club news, Community numbers. False before the club is set up.
 */
function kc_home_data() {
	return KC_Home::data();
}
