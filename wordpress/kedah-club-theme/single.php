<?php
/**
 * Single post.
 */
get_header();
while ( have_posts() ) :
	the_post();
	?>
	<article id="post-<?php the_ID(); ?>" <?php post_class( 'narrow' ); ?>>
		<header class="page-head">
			<?php the_title( '<h1>', '</h1>' ); ?>
			<?php kct_posted_on(); ?>
		</header>
		<?php if ( has_post_thumbnail() ) : ?>
			<figure><?php the_post_thumbnail( 'large' ); ?></figure>
		<?php endif; ?>
		<div class="entry-content"><?php the_content(); ?></div>
		<?php wp_link_pages(); ?>
		<p class="tags"><?php the_tags( '', '' ); ?></p>
		<nav class="post-nav"><span><?php previous_post_link( '%link', '&larr; %title' ); ?></span><span><?php next_post_link( '%link', '%title &rarr;' ); ?></span></nav>
		<?php
		if ( comments_open() || get_comments_number() ) {
			comments_template();
		}
		?>
	</article>
	<?php
endwhile;
get_footer();
