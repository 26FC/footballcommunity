<?php
/**
 * Site header.
 */
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0f1115">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip-link screen-reader-text" href="#content"><?php esc_html_e( 'Skip to content', 'kedah-club-theme' ); ?></a>
<header class="site-head">
	<div class="in">
		<a class="brand" href="<?php echo esc_url( home_url( '/' ) ); ?>" rel="home">
			<?php
			if ( has_custom_logo() ) {
				echo wp_get_attachment_image( get_theme_mod( 'custom_logo' ), 'thumbnail', false, array( 'alt' => '' ) );
			}
			?>
			<span><?php bloginfo( 'name' ); ?><?php if ( get_bloginfo( 'description' ) ) : ?><small><?php bloginfo( 'description' ); ?></small><?php endif; ?></span>
		</a>
		<button class="menu-toggle" aria-controls="site-nav" aria-expanded="false"><?php esc_html_e( 'Menu', 'kedah-club-theme' ); ?></button>
		<nav id="site-nav" class="nav" aria-label="<?php esc_attr_e( 'Main menu', 'kedah-club-theme' ); ?>">
			<?php
			wp_nav_menu( array(
				'theme_location' => 'primary',
				'container'      => false,
				'depth'          => 1,
				'fallback_cb'    => false,
			) );
			?>
			<div class="acct"><?php echo kct_account_links(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped inside. ?></div>
		</nav>
	</div>
</header>
<main id="content" class="site-main">
