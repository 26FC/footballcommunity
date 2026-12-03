<?php
/**
 * Page.
 */
get_header();
while ( have_posts() ) :
	the_post();
	?>
	<article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
		<header class="page-head"><?php the_title( '<h1>', '</h1>' ); ?></header>
		<div class="entry-content"><?php the_content(); ?></div>
		<?php wp_link_pages(); ?>
		<?php
		if ( comments_open() || get_comments_number() ) {
			comments_template();
		}
		?>
	</article>
	<?php
endwhile;
get_footer();
