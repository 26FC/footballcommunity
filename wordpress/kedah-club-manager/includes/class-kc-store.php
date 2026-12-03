<?php
/**
 * Document store: a small JSON document database on top of one custom table.
 *
 * Every document has a slash-separated path such as "club/main" or
 * "community/u12". The first segment is its collection.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class KC_Store {

	const DB_VERSION = '1';
	const MAX_BYTES  = 2097152; // 2 MB per document.

	public static function table() {
		global $wpdb;
		return $wpdb->prefix . 'kc_docs';
	}

	public static function activate() {
		self::install();
		KC_App::add_rewrite();
		flush_rewrite_rules();
		$role = get_role( 'administrator' );
		if ( $role ) {
			$role->add_cap( 'kc_manage' );
		}
		if ( ! get_role( 'kc_club_admin' ) ) {
			add_role( 'kc_club_admin', __( 'Club Admin', 'kedah-club' ), array( 'read' => true, 'kc_manage' => true ) );
		}
	}

	public static function maybe_upgrade() {
		if ( get_option( 'kc_db_version' ) !== self::DB_VERSION ) {
			self::install();
		}
	}

	public static function install() {
		global $wpdb;
		require_once ABSPATH . 'wp-admin/includes/upgrade.php';
		$table   = self::table();
		$charset = $wpdb->get_charset_collate();
		$sql     = "CREATE TABLE $table (
			path varchar(190) NOT NULL,
			coll varchar(40) NOT NULL,
			ver bigint(20) unsigned NOT NULL DEFAULT 0,
			owner bigint(20) unsigned NOT NULL DEFAULT 0,
			data longtext NOT NULL,
			updated_at datetime NOT NULL,
			PRIMARY KEY  (path),
			KEY coll (coll)
		) $charset;";
		dbDelta( $sql );
		update_option( 'kc_db_version', self::DB_VERSION, false );
	}

	/** Split and validate a path. Returns segments or null. */
	public static function parse( $path ) {
		$path = trim( (string) $path, '/' );
		if ( '' === $path || strlen( $path ) > 190 ) {
			return null;
		}
		$seg = explode( '/', $path );
		foreach ( $seg as $s ) {
			if ( '' === $s || ! preg_match( '/^[A-Za-z0-9_.\-]{1,80}$/', $s ) ) {
				return null;
			}
		}
		return $seg;
	}

	public static function now_ver() {
		return (int) round( microtime( true ) * 1000 );
	}

	public static function get( $path ) {
		global $wpdb;
		$row = $wpdb->get_row( $wpdb->prepare( 'SELECT path, ver, data FROM ' . self::table() . ' WHERE path = %s', $path ), ARRAY_A );
		if ( ! $row ) {
			return null;
		}
		$data = json_decode( $row['data'], true );
		return array(
			'ver'  => (int) $row['ver'],
			'data' => is_array( $data ) ? $data : array(),
		);
	}

	/** Write a whole document (replace). */
	public static function set( $path, $data, $owner = 0 ) {
		global $wpdb;
		$seg  = self::parse( $path );
		$json = wp_json_encode( $data );
		if ( ! $seg || false === $json ) {
			return new WP_Error( 'kc_bad', __( 'Invalid document.', 'kedah-club' ), array( 'status' => 400 ) );
		}
		if ( strlen( $json ) > self::MAX_BYTES ) {
			return new WP_Error( 'kc_too_large', __( 'This is too much data to save.', 'kedah-club' ), array( 'status' => 413 ) );
		}
		$ver = self::now_ver();
		$ok  = $wpdb->replace(
			self::table(),
			array(
				'path'       => implode( '/', $seg ),
				'coll'       => $seg[0],
				'ver'        => $ver,
				'owner'      => (int) $owner,
				'data'       => $json,
				'updated_at' => current_time( 'mysql', true ),
			),
			array( '%s', '%s', '%d', '%d', '%s', '%s' )
		);
		if ( false === $ok ) {
			return new WP_Error( 'kc_db', __( 'Could not save.', 'kedah-club' ), array( 'status' => 500 ) );
		}
		self::bump( $seg[0], $ver );
		return $ver;
	}

	public static function delete( $path ) {
		global $wpdb;
		$seg = self::parse( $path );
		if ( ! $seg ) {
			return false;
		}
		$wpdb->delete( self::table(), array( 'path' => implode( '/', $seg ) ), array( '%s' ) );
		self::bump( $seg[0], self::now_ver() );
		return true;
	}

	/** Top-level documents of a collection ("coll/id", not deeper). */
	public static function list_coll( $coll ) {
		global $wpdb;
		$rows = $wpdb->get_results(
			$wpdb->prepare( 'SELECT path, data FROM ' . self::table() . ' WHERE coll = %s ORDER BY path', $coll ),
			ARRAY_A
		);
		$out = array();
		foreach ( (array) $rows as $r ) {
			$seg = explode( '/', $r['path'] );
			if ( count( $seg ) !== 2 ) {
				continue;
			}
			$d     = json_decode( $r['data'], true );
			$out[] = array(
				'id'   => $seg[1],
				'data' => is_array( $d ) ? $d : array(),
			);
		}
		return $out;
	}

	/** Collection version: changes whenever any document in it is written or deleted. */
	public static function coll_ver( $coll ) {
		return (int) get_option( 'kc_cv_' . $coll, 0 );
	}

	private static function bump( $coll, $ver ) {
		$old = self::coll_ver( $coll );
		if ( $ver <= $old ) {
			$ver = $old + 1;
		}
		update_option( 'kc_cv_' . $coll, $ver, false );
	}

	/** Everything, for backups. */
	public static function export_all() {
		global $wpdb;
		$rows = $wpdb->get_results( 'SELECT path, data FROM ' . self::table() . ' ORDER BY path', ARRAY_A );
		$out  = array();
		foreach ( (array) $rows as $r ) {
			$out[ $r['path'] ] = json_decode( $r['data'], true );
		}
		return $out;
	}

	public static function import_all( $docs, $replace = false ) {
		global $wpdb;
		if ( $replace ) {
			$wpdb->query( 'DELETE FROM ' . self::table() ); // phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared
		}
		$n = 0;
		foreach ( (array) $docs as $path => $data ) {
			if ( is_array( $data ) && self::parse( $path ) && ! is_wp_error( self::set( $path, $data ) ) ) {
				$n++;
			}
		}
		return $n;
	}

	public static function drop() {
		global $wpdb;
		$wpdb->query( 'DROP TABLE IF EXISTS ' . self::table() ); // phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared
		$wpdb->query( "DELETE FROM {$wpdb->options} WHERE option_name LIKE 'kc\\_%'" ); // phpcs:ignore WordPress.DB.PreparedSQL.NotPrepared
	}
}
