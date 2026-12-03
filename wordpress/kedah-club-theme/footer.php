<?php
/**
 * Site footer.
 */
?>
</main>
<footer class="site-foot">
	<?php if ( is_active_sidebar( 'footer' ) ) : ?>
		<div class="widget-area"><?php dynamic_sidebar( 'footer' ); ?></div>
	<?php endif; ?>
	<div class="in">
		<span>&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> <?php bloginfo( 'name' ); ?></span>
		<?php
		wp_nav_menu( array(
			'theme_location' => 'footer',
			'container'      => false,
			'depth'          => 1,
			'fallback_cb'    => false,
		) );
		?>
	</div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
