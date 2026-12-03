<?php
/**
 * Template Name: Club app (full screen)
 *
 * Shows the Kedah Club app full screen on this page.
 */
if ( function_exists( 'kc_render_app' ) ) {
	kc_render_app();
}
get_header();
?>
<div class="card"><p><?php esc_html_e( 'Activate the Kedah Club Manager plugin to show the club app here.', 'kedah-club-theme' ); ?></p></div>
<?php
get_footer();
