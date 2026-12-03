<?php
/**
 * wp-admin screens: settings, WooCommerce membership product, backup/restore.
 * Day-to-day club admin (squad, results, members, receipts) happens inside
 * the app itself while logged in as a club admin.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class KC_Admin {

	public static function init() {
		add_action( 'admin_menu', array( __CLASS__, 'menu' ) );
		add_action( 'admin_init', array( __CLASS__, 'register' ) );
		add_action( 'admin_post_kc_export', array( __CLASS__, 'export' ) );
		add_action( 'admin_post_kc_import', array( __CLASS__, 'import' ) );
		add_action( 'admin_post_kc_make_product', array( __CLASS__, 'make_product' ) );
		add_action( 'update_option_kc_settings', array( __CLASS__, 'settings_changed' ), 10, 2 );
		add_action( 'init', array( __CLASS__, 'maybe_flush' ), 20 );
		add_filter( 'plugin_action_links_' . plugin_basename( KC_FILE ), array( __CLASS__, 'links' ) );
		add_action( 'admin_bar_menu', array( __CLASS__, 'admin_bar' ), 80 );
		add_filter( 'option_page_capability_kc_settings', function () {
			return 'kc_manage';
		} );
	}

	public static function links( $l ) {
		array_unshift( $l, '<a href="' . esc_url( admin_url( 'admin.php?page=kedah-club' ) ) . '">' . esc_html__( 'Settings', 'kedah-club' ) . '</a>' );
		return $l;
	}

	public static function admin_bar( $bar ) {
		if ( ! is_user_logged_in() ) {
			return;
		}
		$bar->add_node( array(
			'id'    => 'kc-app',
			'title' => esc_html__( 'Club app', 'kedah-club' ),
			'href'  => KC_App::url(),
		) );
	}

	public static function menu() {
		add_menu_page( __( 'Kedah Club', 'kedah-club' ), __( 'Kedah Club', 'kedah-club' ), 'kc_manage', 'kedah-club', array( __CLASS__, 'page' ), 'dashicons-shield', 58 );
		add_submenu_page( 'kedah-club', __( 'Settings', 'kedah-club' ), __( 'Settings', 'kedah-club' ), 'kc_manage', 'kedah-club', array( __CLASS__, 'page' ) );
		add_submenu_page( 'kedah-club', __( 'Backup', 'kedah-club' ), __( 'Backup and restore', 'kedah-club' ), 'manage_options', 'kedah-club-backup', array( __CLASS__, 'backup_page' ) );
	}

	public static function register() {
		register_setting( 'kc_settings', 'kc_settings', array(
			'type'              => 'array',
			'sanitize_callback' => array( __CLASS__, 'sanitize' ),
			'default'           => array(),
		) );
	}

	public static function sanitize( $in ) {
		$old = get_option( 'kc_settings', array() );
		$out = array(
			'slug'       => sanitize_title( $in['slug'] ?? 'club' ) ?: 'club',
			'poll'       => min( 60, max( 2, (int) ( $in['poll'] ?? 5 ) ) ),
			'ai_model'   => sanitize_text_field( $in['ai_model'] ?? 'claude-sonnet-5-5' ),
			'ai_limit'   => min( 1000, max( 1, (int) ( $in['ai_limit'] ?? 40 ) ) ),
			'wc_product' => (int) ( $in['wc_product'] ?? 0 ),
			'days'       => min( 3650, max( 1, (int) ( $in['days'] ?? 30 ) ) ),
			'uninstall'  => ! empty( $in['uninstall'] ) ? 1 : 0,
		);
		$key = trim( (string) ( $in['ai_key'] ?? '' ) );
		if ( '' === $key || preg_match( '/^\*+$/', $key ) ) {
			$out['ai_key'] = ! empty( $in['ai_key_clear'] ) ? '' : ( $old['ai_key'] ?? '' );
		} else {
			$out['ai_key'] = sanitize_text_field( $key );
		}
		return $out;
	}

	public static function settings_changed( $old, $new ) {
		if ( ( $old['slug'] ?? 'club' ) !== ( $new['slug'] ?? 'club' ) ) {
			update_option( 'kc_flush', 1, false );
		}
	}

	public static function maybe_flush() {
		if ( get_option( 'kc_flush' ) ) {
			delete_option( 'kc_flush' );
			flush_rewrite_rules();
		}
	}

	public static function page() {
		if ( ! current_user_can( 'kc_manage' ) ) {
			return;
		}
		$o   = get_option( 'kc_settings', array() );
		$woo = KC_Woo::active();
		?>
		<div class="wrap">
			<h1><?php esc_html_e( 'Kedah Club', 'kedah-club' ); ?></h1>
			<p>
				<a class="button button-primary" href="<?php echo esc_url( KC_App::url() ); ?>" target="_blank"><?php esc_html_e( 'Open the club app', 'kedah-club' ); ?></a>
				<span class="description" style="margin-left:8px"><?php esc_html_e( 'Set up the club, enter results, approve payment receipts and manage members inside the app while logged in as an admin.', 'kedah-club' ); ?></span>
			</p>
			<?php settings_errors(); ?>
			<form method="post" action="options.php">
				<?php settings_fields( 'kc_settings' ); ?>
				<h2><?php esc_html_e( 'App', 'kedah-club' ); ?></h2>
				<table class="form-table" role="presentation">
					<tr><th scope="row"><label for="kc_slug"><?php esc_html_e( 'App address', 'kedah-club' ); ?></label></th>
						<td><code><?php echo esc_html( home_url( '/' ) ); ?></code><input id="kc_slug" name="kc_settings[slug]" value="<?php echo esc_attr( $o['slug'] ?? 'club' ); ?>" class="regular-text" style="width:140px">
						<p class="description"><?php esc_html_e( 'You can also put the app inside any page with the shortcode [kedah_club], or show it on the front page from the Kedah Club theme settings.', 'kedah-club' ); ?></p></td></tr>
					<tr><th scope="row"><label for="kc_poll"><?php esc_html_e( 'Live update interval', 'kedah-club' ); ?></label></th>
						<td><input id="kc_poll" type="number" min="2" max="60" name="kc_settings[poll]" value="<?php echo esc_attr( $o['poll'] ?? 5 ); ?>" style="width:80px"> <?php esc_html_e( 'seconds', 'kedah-club' ); ?>
						<p class="description"><?php esc_html_e( 'How often open apps check for new results and changes. Raise it on busy sites or cheap hosting.', 'kedah-club' ); ?></p></td></tr>
				</table>

				<h2><?php esc_html_e( 'Membership payments', 'kedah-club' ); ?></h2>
				<p><?php esc_html_e( 'Manual approval always works: members upload a payment receipt in the app and an admin approves it on the Members page. WooCommerce adds online payment on top.', 'kedah-club' ); ?></p>
				<table class="form-table" role="presentation">
					<tr><th scope="row"><?php esc_html_e( 'WooCommerce product', 'kedah-club' ); ?></th>
						<td>
						<?php if ( ! $woo ) : ?>
							<p><?php esc_html_e( 'Install and activate WooCommerce to sell membership online.', 'kedah-club' ); ?></p>
							<input type="hidden" name="kc_settings[wc_product]" value="<?php echo esc_attr( $o['wc_product'] ?? 0 ); ?>">
						<?php else : ?>
							<select name="kc_settings[wc_product]">
								<option value="0"><?php esc_html_e( 'Off (manual approval only)', 'kedah-club' ); ?></option>
								<?php foreach ( wc_get_products( array( 'limit' => 200, 'status' => array( 'publish', 'private' ), 'type' => array( 'simple', 'subscription' ) ) ) as $p ) : ?>
									<option value="<?php echo esc_attr( $p->get_id() ); ?>" <?php selected( (int) ( $o['wc_product'] ?? 0 ), $p->get_id() ); ?>><?php echo esc_html( $p->get_name() . ' — ' . wp_strip_all_tags( wc_price( $p->get_price() ) ) ); ?></option>
								<?php endforeach; ?>
							</select>
							<p class="description"><?php esc_html_e( 'Each one bought adds the membership length below. Members need an account at checkout; that is required automatically.', 'kedah-club' ); ?></p>
						<?php endif; ?>
						</td></tr>
					<tr><th scope="row"><label for="kc_days"><?php esc_html_e( 'Membership length', 'kedah-club' ); ?></label></th>
						<td><input id="kc_days" type="number" min="1" name="kc_settings[days]" value="<?php echo esc_attr( $o['days'] ?? 30 ); ?>" style="width:80px"> <?php esc_html_e( 'days', 'kedah-club' ); ?>
						<p class="description"><?php esc_html_e( 'Used when the app\'s own subscription settings (Members page) have no length set.', 'kedah-club' ); ?></p></td></tr>
				</table>

				<h2><?php esc_html_e( 'AI transfer agent (optional)', 'kedah-club' ); ?></h2>
				<p><?php esc_html_e( 'Powers transfer offers and Auto pick. Without a key, Auto pick uses market value and offers are turned off.', 'kedah-club' ); ?></p>
				<table class="form-table" role="presentation">
					<tr><th scope="row"><label for="kc_ai_key"><?php esc_html_e( 'Anthropic API key', 'kedah-club' ); ?></label></th>
						<td><input id="kc_ai_key" type="password" autocomplete="off" name="kc_settings[ai_key]" value="<?php echo ! empty( $o['ai_key'] ) ? '********' : ''; ?>" class="regular-text">
						<?php if ( ! empty( $o['ai_key'] ) ) : ?><label><input type="checkbox" name="kc_settings[ai_key_clear]" value="1"> <?php esc_html_e( 'Remove key', 'kedah-club' ); ?></label><?php endif; ?>
						<p class="description"><?php esc_html_e( 'Usage is billed to your Anthropic account.', 'kedah-club' ); ?></p></td></tr>
					<tr><th scope="row"><label for="kc_ai_model"><?php esc_html_e( 'Model', 'kedah-club' ); ?></label></th>
						<td><input id="kc_ai_model" name="kc_settings[ai_model]" value="<?php echo esc_attr( $o['ai_model'] ?? 'claude-sonnet-5-5' ); ?>" class="regular-text"></td></tr>
					<tr><th scope="row"><label for="kc_ai_limit"><?php esc_html_e( 'Requests per member per hour', 'kedah-club' ); ?></label></th>
						<td><input id="kc_ai_limit" type="number" min="1" name="kc_settings[ai_limit]" value="<?php echo esc_attr( $o['ai_limit'] ?? 40 ); ?>" style="width:80px"></td></tr>
				</table>

				<h2><?php esc_html_e( 'Uninstall', 'kedah-club' ); ?></h2>
				<label><input type="checkbox" name="kc_settings[uninstall]" value="1" <?php checked( ! empty( $o['uninstall'] ) ); ?>> <?php esc_html_e( 'Delete all club data when the plugin is deleted', 'kedah-club' ); ?></label>
				<?php submit_button(); ?>
			</form>

			<?php if ( $woo ) : ?>
				<h2><?php esc_html_e( 'Quick setup', 'kedah-club' ); ?></h2>
				<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
					<?php wp_nonce_field( 'kc_make_product' ); ?>
					<input type="hidden" name="action" value="kc_make_product">
					<label><?php esc_html_e( 'Price', 'kedah-club' ); ?> <input type="number" step="0.01" min="0" name="price" value="9.90" style="width:90px"></label>
					<?php submit_button( __( 'Create a membership product', 'kedah-club' ), 'secondary', 'submit', false ); ?>
				</form>
			<?php endif; ?>
		</div>
		<?php
	}

	public static function make_product() {
		if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'kc_make_product' ) ) {
			wp_die( esc_html__( 'Not allowed.', 'kedah-club' ) );
		}
		$id = KC_Woo::create_product( max( 0, (float) ( $_POST['price'] ?? 9.9 ) ) );
		if ( $id ) {
			$o               = get_option( 'kc_settings', array() );
			$o['wc_product'] = $id;
			update_option( 'kc_settings', $o );
		}
		wp_safe_redirect( admin_url( 'admin.php?page=kedah-club&settings-updated=1' ) );
		exit;
	}

	public static function backup_page() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}
		?>
		<div class="wrap">
			<h1><?php esc_html_e( 'Backup and restore', 'kedah-club' ); ?></h1>
			<?php if ( isset( $_GET['imported'] ) ) : // phpcs:ignore WordPress.Security.NonceVerification.Recommended ?>
				<div class="notice notice-success"><p><?php echo esc_html( sprintf( /* translators: %d: count */ __( 'Restored %d records.', 'kedah-club' ), (int) $_GET['imported'] ) ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended ?></p></div>
			<?php endif; ?>
			<h2><?php esc_html_e( 'Download a backup', 'kedah-club' ); ?></h2>
			<p><?php esc_html_e( 'Club setup, results, members, fan squads, votes, payment receipts and the whole Community section, as one JSON file.', 'kedah-club' ); ?></p>
			<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
				<?php wp_nonce_field( 'kc_export' ); ?><input type="hidden" name="action" value="kc_export">
				<?php submit_button( __( 'Download backup', 'kedah-club' ), 'primary', 'submit', false ); ?>
			</form>
			<h2><?php esc_html_e( 'Restore', 'kedah-club' ); ?></h2>
			<form method="post" enctype="multipart/form-data" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
				<?php wp_nonce_field( 'kc_import' ); ?><input type="hidden" name="action" value="kc_import">
				<input type="file" name="file" accept=".json,application/json" required>
				<label style="margin-left:12px"><input type="checkbox" name="replace" value="1"> <?php esc_html_e( 'Delete current data first', 'kedah-club' ); ?></label>
				<?php submit_button( __( 'Restore backup', 'kedah-club' ), 'secondary', 'submit', false ); ?>
			</form>
		</div>
		<?php
	}

	public static function export() {
		if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'kc_export' ) ) {
			wp_die( esc_html__( 'Not allowed.', 'kedah-club' ) );
		}
		nocache_headers();
		header( 'Content-Type: application/json; charset=utf-8' );
		header( 'Content-Disposition: attachment; filename=kedah-club-backup-' . gmdate( 'Y-m-d' ) . '.json' );
		echo wp_json_encode( array( 'kedah_club_backup' => 1, 'version' => KC_VERSION, 'docs' => KC_Store::export_all() ) );
		exit;
	}

	public static function import() {
		if ( ! current_user_can( 'manage_options' ) || ! check_admin_referer( 'kc_import' ) ) {
			wp_die( esc_html__( 'Not allowed.', 'kedah-club' ) );
		}
		$tmp  = isset( $_FILES['file']['tmp_name'] ) ? $_FILES['file']['tmp_name'] : ''; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
		$json = $tmp && is_uploaded_file( $tmp ) ? json_decode( file_get_contents( $tmp ), true ) : null; // phpcs:ignore WordPress.WP.AlternativeFunctions
		if ( ! is_array( $json ) || empty( $json['kedah_club_backup'] ) || ! isset( $json['docs'] ) ) {
			wp_die( esc_html__( 'That file is not a Kedah Club backup.', 'kedah-club' ) );
		}
		$n = KC_Store::import_all( $json['docs'], ! empty( $_POST['replace'] ) );
		wp_safe_redirect( admin_url( 'admin.php?page=kedah-club-backup&imported=' . $n ) );
		exit;
	}
}
