<?php
/**
 * Not found.
 */
get_header();
?>
<div class="card narrow">
	<h1><?php esc_html_e( 'Offside!', 'kedah-club-theme' ); ?></h1>
	<p><?php esc_html_e( 'That page does not exist. Try a search, or go back to the club.', 'kedah-club-theme' ); ?></p>
	<?php get_search_form(); ?>
	<p style="margin-top:16px"><a class="btn btn-pri" href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'kedah-club-theme' ); ?></a></p>
</div>
<?php
get_footer();
