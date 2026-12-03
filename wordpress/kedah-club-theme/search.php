<?php
/**
 * Blog index and fallback.
 */
get_header();
?>
<header class="page-head">
	<?php if ( is_home() && ! is_front_page() ) : ?>
		<h1><?php single_post_title(); ?></h1>
	<?php elseif ( is_archive() ) : ?>
		<?php the_archive_title( '<h1>', '</h1>' ); ?>
		<?php the_archive_description( '<p>', '</p>' ); ?>
	<?php elseif ( is_search() ) : ?>
		<h1><?php printf( esc_html__( 'Search: %s', 'kedah-club-theme' ), esc_html( get_search_query() ) ); ?></h1>
	<?php else : ?>
		<h1><?php esc_html_e( 'News', 'kedah-club-theme' ); ?></h1>
	<?php endif; ?>
</header>
<?php if ( have_posts() ) : ?>
	<div class="grid">
		<?php
		while ( have_posts() ) :
			the_post();
			get_template_part( 'template-parts/content', 'card' );
		endwhile;
		?>
	</div>
	<?php the_posts_pagination( array( 'mid_size' => 1 ) ); ?>
<?php else : ?>
	<div class="card"><p><?php esc_html_e( 'Nothing here yet.', 'kedah-club-theme' ); ?></p><?php get_search_form(); ?></div>
<?php endif; ?>
<?php
get_footer();
