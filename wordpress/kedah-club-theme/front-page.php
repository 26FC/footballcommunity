<?php
/**
 * Home page: sports-site layout. Big story carousel, next match with
 * countdown, results, featured players, latest stories, videos,
 * Community and membership bands.
 *
 * Customize > Kedah Club > "Show the club app full screen on the front page"
 * replaces all of this with the app itself (handled in functions.php).
 */

get_header();

$kd      = function_exists( 'kc_home_data' ) ? kc_home_data() : false;
$app     = kct_has_app() ? kc_app_url() : '';
$tickets = get_theme_mod( 'kct_tickets_url', '' );
$watch   = get_theme_mod( 'kct_watch_url', '' );
$vcat    = get_category_by_slug( get_theme_mod( 'kct_video_cat', 'videos' ) );
$blog    = get_option( 'page_for_posts' ) ? get_permalink( get_option( 'page_for_posts' ) ) : '';
$exclude = $vcat ? array( $vcat->term_id ) : array();

/* ---------- Hero slides ---------- */
$hero_q = new WP_Query( array(
	'posts_per_page'      => 4,
	'meta_key'            => '_thumbnail_id', // phpcs:ignore WordPress.DB.SlowDBQuery
	'category__not_in'    => $exclude,
	'ignore_sticky_posts' => false,
	'no_found_rows'       => true,
) );
$used   = array();
$slides = array();
while ( $hero_q->have_posts() ) {
	$hero_q->the_post();
	$used[]   = get_the_ID();
	$slides[] = array(
		'img'   => get_the_post_thumbnail_url( null, 'full' ),
		'label' => kct_cat_label(),
		'title' => get_the_title(),
		'text'  => wp_trim_words( get_the_excerpt(), 22 ),
		'url'   => get_permalink(),
		'cta'   => __( 'Read', 'kedah-club-theme' ),
	);
}
wp_reset_postdata();
if ( ! $slides && $kd ) {
	foreach ( array_slice( $kd['news'], 0, 3 ) as $n ) {
		$slides[] = array(
			'img'   => '',
			'label' => 'ann' === $n['type'] ? __( 'Announcement', 'kedah-club-theme' ) : __( 'Club news', 'kedah-club-theme' ),
			'title' => $n['title'],
			'text'  => wp_trim_words( $n['body'], 22 ),
			'url'   => $app,
			'cta'   => __( 'Open the club app', 'kedah-club-theme' ),
		);
	}
}
if ( ! $slides ) {
	$slides[] = array(
		'img'   => '',
		'label' => $kd ? __( 'Welcome', 'kedah-club-theme' ) : __( 'Get started', 'kedah-club-theme' ),
		'title' => get_bloginfo( 'name' ),
		'text'  => get_theme_mod( 'kct_tagline', __( 'Follow the club, build your squad, play in the Community.', 'kedah-club-theme' ) ),
		'url'   => $app,
		'cta'   => __( 'Open the club app', 'kedah-club-theme' ),
	);
}
$c1 = $kd ? $kd['club']['c1'] : '#0f7a3a';
?>

<section class="kh-hero" data-hero aria-roledescription="carousel" aria-label="<?php esc_attr_e( 'Top stories', 'kedah-club-theme' ); ?>">
	<div class="kh-slides">
		<?php foreach ( $slides as $i => $s ) : ?>
			<article class="kh-slide<?php echo 0 === $i ? ' on' : ''; ?>" data-slide="<?php echo (int) $i; ?>" aria-hidden="<?php echo 0 === $i ? 'false' : 'true'; ?>" style="--kc:<?php echo esc_attr( $c1 ); ?>">
				<?php if ( $s['img'] ) : ?><div class="kh-bg" style="background-image:url(<?php echo esc_url( $s['img'] ); ?>)"></div><?php endif; ?>
				<?php if ( ! $s['img'] && $kd ) : ?><div class="kh-mark"><?php echo kct_badge( $kd['club'], 360 ); // phpcs:ignore WordPress.Security.EscapeOutput ?></div><?php endif; ?>
				<div class="kh-in">
					<span class="kh-label"><?php echo esc_html( $s['label'] ); ?></span>
					<h2 class="kh-title"><a href="<?php echo esc_url( $s['url'] ); ?>"><?php echo esc_html( $s['title'] ); ?></a></h2>
					<?php if ( $s['text'] ) : ?><p class="kh-text"><?php echo esc_html( $s['text'] ); ?></p><?php endif; ?>
					<?php if ( $s['url'] ) : ?><a class="kh-btn" href="<?php echo esc_url( $s['url'] ); ?>"><?php echo esc_html( $s['cta'] ); ?></a><?php endif; ?>
				</div>
			</article>
		<?php endforeach; ?>
	</div>
	<?php if ( count( $slides ) > 1 ) : ?>
		<ol class="kh-tabs" role="tablist">
			<?php foreach ( $slides as $i => $s ) : ?>
				<li><button type="button" role="tab" data-go="<?php echo (int) $i; ?>" class="<?php echo 0 === $i ? 'on' : ''; ?>" aria-selected="<?php echo 0 === $i ? 'true' : 'false'; ?>">
					<span class="kh-tl"><?php echo esc_html( $s['label'] ); ?></span>
					<span class="kh-tt"><?php echo esc_html( $s['title'] ); ?></span>
					<i class="kh-bar"></i>
				</button></li>
			<?php endforeach; ?>
		</ol>
	<?php endif; ?>
</section>

<?php if ( $kd && $kd['next'] ) : $n = $kd['next']; ?>
<section class="kh-next">
	<div class="kh-wrap">
		<div class="kh-nhead">
			<span class="kh-label"><?php esc_html_e( 'Next match', 'kedah-club-theme' ); ?></span>
			<span class="kh-meta"><?php echo esc_html( trim( $n['comp'] . ( $n['venue'] ? ' · ' . $n['venue'] : '' ), ' ·' ) ); ?></span>
		</div>
		<div class="kh-vs">
			<div class="kh-team"><?php echo kct_badge( $n['home'], 72 ); // phpcs:ignore ?><b><?php echo esc_html( $n['home']['name'] ); ?></b></div>
			<div class="kh-mid">
				<div class="kh-when"><?php echo esc_html( kct_fx_when( $n ) ); ?></div>
				<?php if ( $n['ts'] && $n['ts'] > time() ) : ?>
					<div class="kh-count" data-count="<?php echo (int) $n['ts']; ?>">
						<span><b data-u="d">0</b><?php esc_html_e( 'Days', 'kedah-club-theme' ); ?></span>
						<span><b data-u="h">0</b><?php esc_html_e( 'Hrs', 'kedah-club-theme' ); ?></span>
						<span><b data-u="m">0</b><?php esc_html_e( 'Mins', 'kedah-club-theme' ); ?></span>
						<span><b data-u="s">0</b><?php esc_html_e( 'Secs', 'kedah-club-theme' ); ?></span>
					</div>
				<?php elseif ( $n['ts'] ) : ?>
					<div class="kh-live"><?php esc_html_e( 'Live now', 'kedah-club-theme' ); ?></div>
				<?php else : ?>
					<div class="kh-vstext">VS</div>
				<?php endif; ?>
			</div>
			<div class="kh-team"><?php echo kct_badge( $n['away'], 72 ); // phpcs:ignore ?><b><?php echo esc_html( $n['away']['name'] ); ?></b></div>
		</div>
		<div class="kh-actions">
			<?php if ( $app ) : ?><a class="kh-btn" href="<?php echo esc_url( $app ); ?>"><?php esc_html_e( 'Match centre', 'kedah-club-theme' ); ?></a><?php endif; ?>
			<?php if ( $tickets ) : ?><a class="kh-btn ghost" href="<?php echo esc_url( $tickets ); ?>"><?php esc_html_e( 'Buy tickets', 'kedah-club-theme' ); ?></a><?php endif; ?>
			<?php if ( $watch ) : ?><a class="kh-btn ghost" href="<?php echo esc_url( $watch ); ?>"><?php esc_html_e( 'How to watch', 'kedah-club-theme' ); ?></a><?php endif; ?>
		</div>
	</div>
</section>
<?php endif; ?>

<?php if ( $kd && ( $kd['results'] || count( $kd['upcoming'] ) > 1 ) ) : ?>
<section class="kh-sec">
	<div class="kh-wrap">
		<div class="kh-h"><h2><?php esc_html_e( 'Fixtures & results', 'kedah-club-theme' ); ?></h2>
			<?php if ( $kd['form'] ) : ?><div class="kh-form" aria-label="<?php esc_attr_e( 'Form, latest first', 'kedah-club-theme' ); ?>"><?php foreach ( $kd['form'] as $f ) : ?><i class="f<?php echo esc_attr( $f ); ?>"><?php echo esc_html( $f ); ?></i><?php endforeach; ?></div><?php endif; ?>
		</div>
		<div class="kh-strip">
			<?php foreach ( array_slice( $kd['upcoming'], 1, 3 ) as $f ) : ?>
				<div class="kh-fx">
					<div class="kh-fxm"><?php echo esc_html( $f['comp'] ); ?> · <?php echo esc_html( $f['ts'] ? wp_date( 'j M', $f['ts'] ) : __( 'TBC', 'kedah-club-theme' ) ); ?></div>
					<div class="kh-fxr"><?php echo kct_badge( $f['home'], 26 ); // phpcs:ignore ?><span><?php echo esc_html( $f['home']['name'] ); ?></span></div>
					<div class="kh-fxr"><?php echo kct_badge( $f['away'], 26 ); // phpcs:ignore ?><span><?php echo esc_html( $f['away']['name'] ); ?></span></div>
					<div class="kh-fxs"><?php echo esc_html( $f['time'] ? wp_date( get_option( 'time_format' ), $f['ts'] ) : __( 'Upcoming', 'kedah-club-theme' ) ); ?></div>
				</div>
			<?php endforeach; ?>
			<?php foreach ( $kd['results'] as $f ) : $res = $f['gf'] > $f['ga'] ? 'W' : ( $f['gf'] < $f['ga'] ? 'L' : 'D' ); ?>
				<div class="kh-fx done">
					<div class="kh-fxm"><?php echo esc_html( $f['comp'] ); ?> · <?php echo esc_html( $f['ts'] ? wp_date( 'j M', $f['ts'] ) : '' ); ?><i class="f<?php echo esc_attr( $res ); ?>"><?php echo esc_html( $res ); ?></i></div>
					<div class="kh-fxr"><?php echo kct_badge( $f['home'], 26 ); // phpcs:ignore ?><span><?php echo esc_html( $f['home']['name'] ); ?></span><b><?php echo (int) $f['hs']; ?></b></div>
					<div class="kh-fxr"><?php echo kct_badge( $f['away'], 26 ); // phpcs:ignore ?><span><?php echo esc_html( $f['away']['name'] ); ?></span><b><?php echo (int) $f['as']; ?></b></div>
					<?php if ( $f['scorers'] ) : ?><div class="kh-fxs">⚽ <?php echo esc_html( implode( ', ', array_slice( $f['scorers'], 0, 4 ) ) ); ?></div><?php endif; ?>
				</div>
			<?php endforeach; ?>
		</div>
	</div>
</section>
<?php endif; ?>

<?php if ( $kd && $kd['players'] ) : ?>
<section class="kh-sec">
	<div class="kh-wrap">
		<div class="kh-h"><h2><?php esc_html_e( 'Featured players', 'kedah-club-theme' ); ?></h2><?php if ( $app ) : ?><a class="kh-more" href="<?php echo esc_url( $app ); ?>"><?php esc_html_e( 'Full squad', 'kedah-club-theme' ); ?></a><?php endif; ?></div>
		<div class="kh-players">
			<?php foreach ( array_slice( $kd['players'], 0, 4 ) as $p ) : ?>
				<a class="kh-player" href="<?php echo esc_url( $app ); ?>" style="--kc:<?php echo esc_attr( $kd['club']['c1'] ); ?>">
					<span class="kh-num"><?php echo null !== $p['num'] ? (int) $p['num'] : ''; ?></span>
					<span class="kh-pb"><?php echo kct_badge( $kd['club'], 44 ); // phpcs:ignore ?></span>
					<span class="kh-pi">
						<span class="kh-label"><?php echo esc_html( array( 'GK' => __( 'Goalkeeper', 'kedah-club-theme' ), 'DF' => __( 'Defender', 'kedah-club-theme' ), 'MF' => __( 'Midfielder', 'kedah-club-theme' ), 'FW' => __( 'Forward', 'kedah-club-theme' ) )[ $p['pos'] ] ?? $p['pos'] ); ?></span>
						<b class="kh-pn"><?php echo esc_html( $p['name'] ); ?></b>
						<span class="kh-ps"><?php echo esc_html( sprintf( _n( '%d goal', '%d goals', (int) $p['goals'], 'kedah-club-theme' ), (int) $p['goals'] ) . ' · ' . sprintf( _n( '%d app', '%d apps', (int) $p['apps'], 'kedah-club-theme' ), (int) $p['apps'] ) ); ?></span>
					</span>
				</a>
			<?php endforeach; ?>
		</div>
	</div>
</section>
<?php endif; ?>

<?php
$news_q = new WP_Query( array(
	'posts_per_page'      => 6,
	'post__not_in'        => $used,
	'category__not_in'    => $exclude,
	'ignore_sticky_posts' => true,
	'no_found_rows'       => true,
) );
if ( $news_q->have_posts() ) :
	?>
<section class="kh-sec">
	<div class="kh-wrap">
		<div class="kh-h"><h2><?php esc_html_e( 'Latest stories', 'kedah-club-theme' ); ?></h2><?php if ( $blog ) : ?><a class="kh-more" href="<?php echo esc_url( $blog ); ?>"><?php esc_html_e( 'View all', 'kedah-club-theme' ); ?></a><?php endif; ?></div>
		<div class="kh-grid">
			<?php
			while ( $news_q->have_posts() ) :
				$news_q->the_post();
				?>
				<article class="kh-card">
					<a class="kh-img" href="<?php the_permalink(); ?>" tabindex="-1" aria-hidden="true">
						<?php if ( has_post_thumbnail() ) { the_post_thumbnail( 'medium_large' ); } else { echo '<span class="kh-noimg">' . kct_badge( $kd ? $kd['club'] : array( 'short' => '', 'c1' => '#0f7a3a', 'c2' => '#f5c400', 'pat' => 1 ), 72 ) . '</span>'; } // phpcs:ignore ?>
					</a>
					<div class="kh-cb">
						<div class="kh-cm"><span class="kh-label"><?php echo esc_html( kct_cat_label() ); ?></span><time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date() ); ?></time></div>
						<h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
						<a class="kh-read" href="<?php the_permalink(); ?>"><?php esc_html_e( 'Read', 'kedah-club-theme' ); ?></a>
					</div>
				</article>
				<?php
			endwhile;
			wp_reset_postdata();
			?>
		</div>
	</div>
</section>
<?php elseif ( $kd && count( $kd['news'] ) > count( $slides ) ) : ?>
<section class="kh-sec">
	<div class="kh-wrap">
		<div class="kh-h"><h2><?php esc_html_e( 'Club news', 'kedah-club-theme' ); ?></h2></div>
		<div class="kh-grid">
			<?php foreach ( array_slice( $kd['news'], count( $slides ), 6 ) as $n ) : ?>
				<article class="kh-card text">
					<div class="kh-cb">
						<div class="kh-cm"><span class="kh-label"><?php echo esc_html( 'ann' === $n['type'] ? __( 'Announcement', 'kedah-club-theme' ) : __( 'Club news', 'kedah-club-theme' ) ); ?></span><?php if ( $n['at'] ) : ?><time><?php echo esc_html( wp_date( get_option( 'date_format' ), strtotime( $n['at'] ) ) ); ?></time><?php endif; ?></div>
						<h3><?php echo esc_html( $n['title'] ); ?></h3>
						<p><?php echo esc_html( wp_trim_words( $n['body'], 26 ) ); ?></p>
					</div>
				</article>
			<?php endforeach; ?>
		</div>
	</div>
</section>
<?php endif; ?>

<?php
if ( $vcat ) :
	$vid_q = new WP_Query( array( 'posts_per_page' => 4, 'cat' => $vcat->term_id, 'ignore_sticky_posts' => true, 'no_found_rows' => true ) );
	if ( $vid_q->have_posts() ) :
		?>
<section class="kh-sec kh-dark">
	<div class="kh-wrap">
		<div class="kh-h"><h2><?php esc_html_e( 'Videos', 'kedah-club-theme' ); ?></h2><a class="kh-more" href="<?php echo esc_url( get_category_link( $vcat ) ); ?>"><?php esc_html_e( 'More videos', 'kedah-club-theme' ); ?></a></div>
		<div class="kh-grid four">
			<?php
			while ( $vid_q->have_posts() ) :
				$vid_q->the_post();
				?>
				<article class="kh-card video">
					<a class="kh-img" href="<?php the_permalink(); ?>"><?php if ( has_post_thumbnail() ) { the_post_thumbnail( 'medium_large' ); } ?><span class="kh-play" aria-hidden="true"></span></a>
					<div class="kh-cb">
						<div class="kh-cm"><time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date() ); ?></time></div>
						<h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
						<a class="kh-read" href="<?php the_permalink(); ?>"><?php esc_html_e( 'Watch', 'kedah-club-theme' ); ?></a>
					</div>
				</article>
				<?php
			endwhile;
			wp_reset_postdata();
			?>
		</div>
	</div>
</section>
		<?php
	endif;
endif;
?>

<?php if ( $kd ) : $cm = $kd['community']; ?>
<section class="kh-band kh-community">
	<div class="kh-wrap">
		<div>
			<span class="kh-label"><?php esc_html_e( 'Community', 'kedah-club-theme' ); ?></span>
			<h2><?php esc_html_e( 'Your team. Your league.', 'kedah-club-theme' ); ?></h2>
			<p><?php esc_html_e( 'Register your amateur club, pick your players, and run leagues, cups and World Cup-style tournaments with fixtures made for you.', 'kedah-club-theme' ); ?></p>
			<?php if ( $app ) : ?><a class="kh-btn" href="<?php echo esc_url( $app ); ?>"><?php esc_html_e( 'Join the Community', 'kedah-club-theme' ); ?></a><?php endif; ?>
		</div>
		<div class="kh-stats">
			<div><b><?php echo (int) $cm['clubs']; ?></b><span><?php esc_html_e( 'Clubs', 'kedah-club-theme' ); ?></span></div>
			<div><b><?php echo (int) $cm['players']; ?></b><span><?php esc_html_e( 'Players', 'kedah-club-theme' ); ?></span></div>
			<div><b><?php echo (int) $cm['comps']; ?></b><span><?php esc_html_e( 'Competitions', 'kedah-club-theme' ); ?></span></div>
		</div>
	</div>
</section>
<?php endif; ?>

<?php if ( $app && ! ( function_exists( 'kc_is_member' ) && kc_is_member() ) ) : ?>
<section class="kh-band kh-join">
	<div class="kh-wrap">
		<div>
			<h2><?php esc_html_e( 'Become a member', 'kedah-club-theme' ); ?></h2>
			<p><?php esc_html_e( 'Build your own squad, sign players, vote in the club vote and play in the Community.', 'kedah-club-theme' ); ?></p>
		</div>
		<a class="kh-btn dark" href="<?php echo esc_url( is_user_logged_in() ? $app : ( get_option( 'users_can_register' ) ? wp_registration_url() : wp_login_url( $app ) ) ); ?>"><?php echo esc_html( is_user_logged_in() ? __( 'Join now', 'kedah-club-theme' ) : __( 'Create your account', 'kedah-club-theme' ) ); ?></a>
	</div>
</section>
<?php endif; ?>

<?php
get_footer();
