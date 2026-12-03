<?php
/**
 * Who may read and write which documents. Mirrors the app's original rules:
 *
 *   club/*, tiers/*            everyone reads, club admins write
 *   members (list)             club admins read; members/{self} written by self
 *   picks, entries, votes,
 *   community                  everyone reads; each user writes only their own doc
 *   payreq (list)              club admins read; payreq/{self} read/written by self
 *   data/users/{self}/...      private to that user
 *
 * Club admins (capability kc_manage) can read and write everything.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class KC_Rules {

	public static function me() {
		$id = get_current_user_id();
		return $id ? 'u' . $id : null;
	}

	public static function is_admin() {
		return is_user_logged_in() && ( current_user_can( 'kc_manage' ) || current_user_can( 'manage_options' ) );
	}

	/** Paid ("top") member, based on tiers/main. */
	public static function is_top( $uid ) {
		if ( ! $uid ) {
			return false;
		}
		$t = KC_Store::get( 'tiers/main' );
		if ( ! $t || empty( $t['data']['list'] ) || ! is_array( $t['data']['list'] ) ) {
			return false;
		}
		$today = gmdate( 'Y-m-d' );
		foreach ( $t['data']['list'] as $row ) {
			if ( isset( $row['id'] ) && $row['id'] === $uid ) {
				if ( ( $row['tier'] ?? '' ) !== 'top' ) {
					return false;
				}
				return empty( $row['until'] ) || $row['until'] >= $today;
			}
		}
		return false;
	}

	/** Can the current user read this document? */
	public static function can_read_doc( $seg ) {
		if ( self::is_admin() ) {
			return true;
		}
		$me = self::me();
		switch ( $seg[0] ) {
			case 'club':
			case 'tiers':
			case 'members':
			case 'picks':
			case 'entries':
			case 'votes':
			case 'community':
				return count( $seg ) === 2;
			case 'payreq':
				return count( $seg ) === 2 && $me && $seg[1] === $me;
			case 'data':
				return count( $seg ) >= 3 && 'users' === $seg[1] && $me && $seg[2] === $me;
		}
		return false;
	}

	/** Can the current user list this collection? */
	public static function can_read_coll( $coll ) {
		if ( self::is_admin() ) {
			return in_array( $coll, self::collections(), true );
		}
		return in_array( $coll, array( 'club', 'tiers', 'picks', 'entries', 'votes', 'community' ), true );
	}

	/** Can the current user write (set or delete) this document? */
	public static function can_write_doc( $seg ) {
		if ( self::is_admin() ) {
			return in_array( $seg[0], self::collections(), true );
		}
		$me = self::me();
		if ( ! $me ) {
			return false;
		}
		switch ( $seg[0] ) {
			case 'members':
			case 'picks':
			case 'payreq':
			case 'community':
				return count( $seg ) === 2 && $seg[1] === $me;
			case 'entries':
			case 'votes':
				// Club logo entries and votes are for paid members only.
				return count( $seg ) === 2 && $seg[1] === $me && self::is_top( $me );
			case 'data':
				return count( $seg ) >= 3 && 'users' === $seg[1] && $seg[2] === $me;
		}
		return false;
	}

	/**
	 * Server-side clean-up before a write. Returns the data to store.
	 */
	public static function sanitize( $seg, $data ) {
		if ( self::is_admin() ) {
			return $data;
		}
		$me = self::me();
		// Only paid members can be community players.
		if ( 'community' === $seg[0] && isset( $data['player'] ) && ! self::is_top( $me ) ) {
			$old = KC_Store::get( implode( '/', $seg ) );
			if ( $old && isset( $old['data']['player'] ) ) {
				$data['player'] = $old['data']['player'];
			} else {
				unset( $data['player'] );
			}
		}
		return $data;
	}

	public static function collections() {
		return array( 'club', 'tiers', 'members', 'picks', 'entries', 'votes', 'payreq', 'community', 'data' );
	}
}
