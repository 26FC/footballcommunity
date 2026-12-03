<?php
/**
 * Serves the full-screen club app at /club/ (slug is a setting) and the
 * [kedah_club] shortcode that embeds it in any page.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class KC_App {

	public static function init() {
		add_action( 'init', array( __CLASS__, 'add_rewrite' ) );
		add_filter( 'query_vars', function ( $v ) {
			$v[] = 'kc_app';
			return $v;
		} );
		add_action( 'template_redirect', array( __CLASS__, 'maybe_render' ), 1 );
		add_shortcode( 'kedah_club', array( __CLASS__, 'shortcode' ) );
	}

	public static function opt( $key, $default = '' ) {
		$o = get_option( 'kc_settings', array() );
		return isset( $o[ $key ] ) && '' !== $o[ $key ] ? $o[ $key ] : $default;
	}

	public static function slug() {
		return sanitize_title( self::opt( 'slug', 'club' ) );
	}

	public static function add_rewrite() {
		add_rewrite_rule( '^' . self::slug() . '/?$', 'index.php?kc_app=1', 'top' );
	}

	public static function deactivate() {
		flush_rewrite_rules();
	}

	public static function url() {
		return get_option( 'permalink_structure' ) ? home_url( '/' . self::slug() . '/' ) : add_query_arg( 'kc_app', '1', home_url( '/' ) );
	}

	public static function maybe_render() {
		if ( get_query_var( 'kc_app' ) ) {
			self::render_page();
		}
	}

	public static function shortcode( $atts ) {
		$a   = shortcode_atts( array( 'height' => '820' ), $atts, 'kedah_club' );
		$h   = preg_match( '/^\d+(px|vh|%)?$/', $a['height'] ) ? $a['height'] : '820';
		$h   = ctype_digit( $h ) ? $h . 'px' : $h;
		$src = add_query_arg( 'embed', '1', self::url() );
		return '<div class="kc-embed"><iframe src="' . esc_url( $src ) . '" style="width:100%;height:' . esc_attr( $h ) . ';border:0;border-radius:8px;display:block" loading="lazy" title="' . esc_attr__( 'Club app', 'kedah-club' ) . '"></iframe>'
			. '<p style="margin:8px 0 0;font-size:14px"><a href="' . esc_url( self::url() ) . '" target="_top">' . esc_html__( 'Open the club app full screen', 'kedah-club' ) . '</a></p></div>';
	}

	/** Settings the browser needs. */
	public static function config() {
		$user  = wp_get_current_user();
		$login = is_user_logged_in();
		$wc    = KC_Woo::buy_url();
		return array(
			'rest'        => esc_url_raw( rest_url( KC_Rest::NS . '/' ) ),
			'nonce'       => $login ? wp_create_nonce( 'wp_rest' ) : '',
			'userId'      => $login ? 'u' . $user->ID : null,
			'userName'    => $login ? $user->display_name : '',
			'isAdmin'     => KC_Rules::is_admin(),
			'loggedIn'    => $login,
			'loginUrl'    => wp_login_url( self::url() ),
			'registerUrl' => get_option( 'users_can_register' ) ? wp_registration_url() : '',
			'logoutUrl'   => wp_logout_url( self::url() ),
			'accountUrl'  => function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'myaccount' ) : admin_url( 'profile.php' ),
			'homeUrl'     => home_url( '/' ),
			'siteName'    => get_bloginfo( 'name' ),
			'wcUrl'       => $wc,
			'ai'          => KC_AI::enabled(),
			'poll'        => max( 2, (int) self::opt( 'poll', 5 ) ) * 1000,
			'embed'       => ! empty( $_GET['embed'] ), // phpcs:ignore WordPress.Security.NonceVerification.Recommended
		);
	}

	public static function render_page() {
		nocache_headers();
		status_header( 200 );
		$v    = KC_VERSION . '.' . (int) @filemtime( KC_DIR . 'assets/js/kc-app.js' ); // phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged
		$cfg  = self::config();
		$name = get_bloginfo( 'name' );
		$icon = get_site_icon_url( 192 );
		?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="<?php echo $cfg['embed'] ? 'noindex' : 'index,follow'; ?>">
<title><?php echo esc_html( $name ); ?></title>
<?php if ( $icon ) : ?><link rel="icon" href="<?php echo esc_url( $icon ); ?>"><?php endif; ?>
<meta name="theme-color" content="#15171c">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Barlow+Semi+Condensed:wght@500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="<?php echo esc_url( KC_URL . 'assets/css/kc-app.css?v=' . $v ); ?>">
<?php do_action( 'kc_app_head' ); ?>
</head>
<body class="kc-app">
<div id="app"></div>
<div id="modal"></div>
<div id="match"></div>
<div id="toast" role="status" aria-live="polite"></div>
<script>window.KC_WP=<?php echo wp_json_encode( $cfg ); ?>;</script>
<script src="<?php echo esc_url( KC_URL . 'assets/js/kc-bridge.js?v=' . $v ); ?>"></script>
<script src="<?php echo esc_url( KC_URL . 'assets/js/kc-data.js?v=' . $v ); ?>"></script>
<script src="<?php echo esc_url( KC_URL . 'assets/js/kc-app.js?v=' . $v ); ?>"></script>
<?php do_action( 'kc_app_footer' ); ?>
</body>
</html>
		<?php
		exit;
	}
}
