<?php
/**
 * Kedah Club theme.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'KCT_VERSION', '1.1.0' );

add_action( 'after_setup_theme', function () {
	load_theme_textdomain( 'kedah-club-theme', get_template_directory() . '/languages' );
	add_theme_support( 'title-tag' );
	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'custom-logo', array( 'height' => 80, 'width' => 80, 'flex-width' => true, 'flex-height' => true ) );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script', 'navigation-widgets' ) );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'align-wide' );
	add_theme_support( 'wp-block-styles' );
	add_theme_support( 'editor-styles' );
	add_theme_support( 'woocommerce' );
	add_theme_support( 'wc-product-gallery-zoom' );
	add_theme_support( 'wc-product-gallery-lightbox' );
	add_theme_support( 'wc-product-gallery-slider' );
	add_editor_style( 'assets/editor.css' );
	register_nav_menus( array(
		'primary' => __( 'Main menu', 'kedah-club-theme' ),
		'footer'  => __( 'Footer menu', 'kedah-club-theme' ),
	) );
	add_theme_support( 'editor-color-palette', array(
		array( 'name' => __( 'Club red', 'kedah-club-theme' ), 'slug' => 'club', 'color' => '#c8102e' ),
		array( 'name' => __( 'Pitch green', 'kedah-club-theme' ), 'slug' => 'pitch', 'color' => '#2f7a3a' ),
		array( 'name' => __( 'Panel', 'kedah-club-theme' ), 'slug' => 'panel', 'color' => '#1e2128' ),
		array( 'name' => __( 'Text', 'kedah-club-theme' ), 'slug' => 'ink', 'color' => '#eceef2' ),
		array( 'name' => __( 'Muted', 'kedah-club-theme' ), 'slug' => 'mute', 'color' => '#9aa2b0' ),
	) );
} );

add_action( 'widgets_init', function () {
	register_sidebar( array(
		'name'          => __( 'Footer widgets', 'kedah-club-theme' ),
		'id'            => 'footer',
		'before_widget' => '<section id="%1$s" class="widget %2$s">',
		'after_widget'  => '</section>',
		'before_title'  => '<h2 class="widget-title">',
		'after_title'   => '</h2>',
	) );
} );

add_action( 'wp_enqueue_scripts', function () {
	wp_enqueue_style( 'kct-fonts', 'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700&family=Barlow+Semi+Condensed:wght@500;600;700&display=swap', array(), null );
	wp_enqueue_style( 'kct-style', get_stylesheet_uri(), array(), KCT_VERSION );
	$c1 = kct_accent();
	wp_add_inline_style( 'kct-style', ':root{--c1:' . $c1 . ';--on1:' . kct_on( $c1 ) . '}' );
	wp_enqueue_script( 'kct-nav', get_template_directory_uri() . '/assets/nav.js', array(), KCT_VERSION, true );
	if ( is_front_page() ) {
		wp_enqueue_style( 'kct-home', get_template_directory_uri() . '/assets/home.css', array( 'kct-style' ), KCT_VERSION );
		wp_enqueue_script( 'kct-home', get_template_directory_uri() . '/assets/home.js', array(), KCT_VERSION, true );
	}
	if ( is_singular() && comments_open() && get_option( 'thread_comments' ) ) {
		wp_enqueue_script( 'comment-reply' );
	}
} );

/* Customizer: front page shows the club app, and accent colour. */
add_action( 'customize_register', function ( $wpc ) {
	$wpc->add_section( 'kct', array( 'title' => __( 'Kedah Club', 'kedah-club-theme' ), 'priority' => 30 ) );
	$wpc->add_setting( 'kct_front_app', array( 'default' => false, 'sanitize_callback' => 'rest_sanitize_boolean' ) );
	$wpc->add_control( 'kct_front_app', array(
		'section'     => 'kct',
		'type'        => 'checkbox',
		'label'       => __( 'Show the club app full screen on the front page', 'kedah-club-theme' ),
		'description' => __( 'Off: a sports-site home page (stories, next match, results, players, videos). On: the app itself.', 'kedah-club-theme' ),
	) );
	foreach ( array(
		'kct_tickets_url' => __( 'Buy tickets link (optional)', 'kedah-club-theme' ),
		'kct_watch_url'   => __( 'How to watch link (optional)', 'kedah-club-theme' ),
	) as $k => $label ) {
		$wpc->add_setting( $k, array( 'default' => '', 'sanitize_callback' => 'esc_url_raw' ) );
		$wpc->add_control( $k, array( 'section' => 'kct', 'type' => 'url', 'label' => $label ) );
	}
	$wpc->add_setting( 'kct_video_cat', array( 'default' => 'videos', 'sanitize_callback' => 'sanitize_title' ) );
	$wpc->add_control( 'kct_video_cat', array( 'section' => 'kct', 'type' => 'text', 'label' => __( 'Video category slug', 'kedah-club-theme' ), 'description' => __( 'Posts in this category show in the Videos row. Put a YouTube link in the post.', 'kedah-club-theme' ) ) );
	$wpc->add_setting( 'kct_color', array( 'default' => '#f5c400', 'sanitize_callback' => 'sanitize_hex_color' ) );
	$wpc->add_control( new WP_Customize_Color_Control( $wpc, 'kct_color', array( 'section' => 'kct', 'label' => __( 'Accent colour', 'kedah-club-theme' ) ) ) );
	$wpc->add_setting( 'kct_tagline', array( 'default' => __( 'Follow the club, build your squad, play in the Community.', 'kedah-club-theme' ), 'sanitize_callback' => 'sanitize_text_field' ) );
	$wpc->add_control( 'kct_tagline', array( 'section' => 'kct', 'type' => 'text', 'label' => __( 'Home page tagline', 'kedah-club-theme' ) ) );
} );

/** Is the companion plugin active? */
function kct_has_app() {
	return function_exists( 'kc_render_app' );
}

/** Front page: take over with the full-screen app when enabled. */
add_action( 'template_redirect', function () {
	if ( is_front_page() && kct_has_app() && get_theme_mod( 'kct_front_app', true ) && ! is_paged() ) {
		kc_render_app();
	}
}, 5 );

/** Account links for the header. */
function kct_account_links() {
	$out = '';
	if ( kct_has_app() ) {
		$out .= '<a class="btn btn-pri" href="' . esc_url( kc_app_url() ) . '">' . esc_html__( 'Club app', 'kedah-club-theme' ) . '</a>';
	}
	if ( is_user_logged_in() ) {
		$acct = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'myaccount' ) : admin_url( 'profile.php' );
		$out .= '<a class="btn" href="' . esc_url( $acct ) . '">' . esc_html( wp_get_current_user()->display_name ) . '</a>';
		$out .= '<a class="btn" href="' . esc_url( wp_logout_url( home_url( '/' ) ) ) . '">' . esc_html__( 'Log out', 'kedah-club-theme' ) . '</a>';
	} else {
		$out .= '<a class="btn" href="' . esc_url( wp_login_url( kct_has_app() ? kc_app_url() : home_url( '/' ) ) ) . '">' . esc_html__( 'Log in', 'kedah-club-theme' ) . '</a>';
		if ( get_option( 'users_can_register' ) ) {
			$out .= '<a class="btn" href="' . esc_url( wp_registration_url() ) . '">' . esc_html__( 'Join', 'kedah-club-theme' ) . '</a>';
		}
	}
	return $out;
}

/** Reminder when the plugin is missing. */
add_action( 'admin_notices', function () {
	if ( kct_has_app() || ! current_user_can( 'activate_plugins' ) ) {
		return;
	}
	echo '<div class="notice notice-warning"><p>' . esc_html__( 'The Kedah Club theme works with the Kedah Club Manager plugin. Install and activate it to get the club app.', 'kedah-club-theme' ) . ' <a href="' . esc_url( admin_url( 'plugins.php' ) ) . '">' . esc_html__( 'Plugins', 'kedah-club-theme' ) . '</a></p></div>';
} );

/* Login page in club colours. */
add_action( 'login_enqueue_scripts', function () {
	$logo = get_theme_mod( 'custom_logo' ) ? wp_get_attachment_image_url( get_theme_mod( 'custom_logo' ), 'medium' ) : '';
	?>
	<style>
	body.login{background:#15171c;color:#eceef2;font-family:Barlow,system-ui,sans-serif}
	.login form{background:#1e2128;border:1px solid #343a46;border-radius:6px;box-shadow:none}
	.login label,.login .message,.login #nav a,.login #backtoblog a{color:#eceef2!important}
	.login input[type=text],.login input[type=password],.login input[type=email]{background:#15171c;color:#eceef2;border-color:#343a46}
	.login .button-primary{background:<?php echo esc_html( kct_accent() ); ?>;color:<?php echo esc_html( kct_on( kct_accent() ) ); ?>;border-color:transparent}
	.login .message,.login .notice{background:#262a33;color:#eceef2}
	<?php if ( $logo ) : ?>.login h1 a{background-image:url(<?php echo esc_url( $logo ); ?>);background-size:contain;width:120px;height:120px}<?php endif; ?>
	</style>
	<?php
} );
add_filter( 'login_headerurl', function () {
	return home_url( '/' );
} );
add_filter( 'login_headertext', function () {
	return get_bloginfo( 'name' );
} );

/* WooCommerce wrappers. */
remove_action( 'woocommerce_before_main_content', 'woocommerce_output_content_wrapper', 10 );
remove_action( 'woocommerce_after_main_content', 'woocommerce_output_content_wrapper_end', 10 );
remove_action( 'woocommerce_sidebar', 'woocommerce_get_sidebar', 10 );

function kct_posted_on() {
	printf(
		'<div class="meta"><time datetime="%1$s">%2$s</time> · %3$s</div>',
		esc_attr( get_the_date( 'c' ) ),
		esc_html( get_the_date() ),
		esc_html( get_the_author() )
	);
}

/** Accent colour and readable text on it. */
function kct_accent() {
	$c = sanitize_hex_color( get_theme_mod( 'kct_color', '#f5c400' ) );
	return $c ? $c : '#f5c400';
}
function kct_on( $hex ) {
	$h = ltrim( $hex, '#' );
	if ( 3 === strlen( $h ) ) {
		$h = $h[0] . $h[0] . $h[1] . $h[1] . $h[2] . $h[2];
	}
	$r = hexdec( substr( $h, 0, 2 ) );
	$g = hexdec( substr( $h, 2, 2 ) );
	$b = hexdec( substr( $h, 4, 2 ) );
	return ( 0.299 * $r + 0.587 * $g + 0.114 * $b ) > 150 ? '#111111' : '#ffffff';
}

/** Club badge: uploaded logo, or a shield in the club colours. */
function kct_badge( $c, $size = 40 ) {
	$h = (int) round( $size * 1.15 );
	if ( ! empty( $c['logo'] ) ) {
		return '<img class="kbdg" src="' . esc_attr( $c['logo'] ) . '" width="' . (int) $size . '" height="' . $h . '" alt="">';
	}
	static $n = 0;
	$n++;
	$id   = 'kb' . $n;
	$c1   = esc_attr( $c['c1'] ?? '#3a4150' );
	$c2   = esc_attr( $c['c2'] ?? '#ffffff' );
	$sh   = 'M20 1L38 6V22C38 34 30 41 20 45C10 41 2 34 2 22V6Z';
	$pats = array(
		'<path d="M20 0H40V46H20Z" fill="' . $c2 . '"/>',
		'<rect y="15" width="40" height="12" fill="' . $c2 . '"/>',
		'<path d="M8 0h6v46H8zM20 0h6v46h-6zM32 0h6v46h-6z" fill="' . $c2 . '"/>',
		'<path d="M0 30L40 4V18L0 44Z" fill="' . $c2 . '"/>',
	);
	$pat  = $pats[ ( (int) ( $c['pat'] ?? 0 ) ) % 4 ];
	return '<svg class="kbdg" width="' . (int) $size . '" height="' . $h . '" viewBox="0 0 40 46" aria-hidden="true"><defs><clipPath id="' . $id . '"><path d="' . $sh . '"/></clipPath></defs><g clip-path="url(#' . $id . ')"><rect width="40" height="46" fill="' . $c1 . '"/>' . $pat . '</g><path d="' . $sh . '" fill="none" stroke="rgba(0,0,0,.45)" stroke-width="1.6"/><text x="20" y="28" text-anchor="middle" font-size="10.5" font-weight="700" font-family="Barlow Semi Condensed,sans-serif" fill="#fff" stroke="#000" stroke-width="2.4" paint-order="stroke">' . esc_html( $c['short'] ?? '' ) . '</text></svg>';
}

/** First category name of a post, for card labels. */
function kct_cat_label( $id = null ) {
	$cats = get_the_category( $id );
	return $cats ? $cats[0]->name : __( 'News', 'kedah-club-theme' );
}

/** Format a fixture date in the site's format. */
function kct_fx_when( $f ) {
	if ( empty( $f['ts'] ) ) {
		return __( 'Date to be confirmed', 'kedah-club-theme' );
	}
	$out = wp_date( 'D j M Y', $f['ts'] );
	if ( ! empty( $f['time'] ) ) {
		$out .= ' · ' . wp_date( get_option( 'time_format', 'g:i a' ) ?: 'g:i a', $f['ts'] );
	}
	return $out;
}
