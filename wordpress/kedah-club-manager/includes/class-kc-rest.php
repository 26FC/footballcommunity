<?php
/**
 * REST API used by the app (namespace kc/v1).
 *
 *   POST   /poll      batched "what changed?" for live updates
 *   GET    /doc       read one document
 *   POST   /doc       write one document
 *   DELETE /doc       delete one document
 *   POST   /profiles  display names for user ids (club admins)
 *   POST   /ai        transfer agent / auto pick (optional, needs an API key)
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class KC_Rest {

	const NS = 'kc/v1';

	public static function init() {
		add_action( 'rest_api_init', array( __CLASS__, 'routes' ) );
	}

	public static function routes() {
		register_rest_route( self::NS, '/poll', array(
			'methods'             => 'POST',
			'callback'            => array( __CLASS__, 'poll' ),
			'permission_callback' => '__return_true',
		) );
		register_rest_route( self::NS, '/doc', array(
			array(
				'methods'             => 'GET',
				'callback'            => array( __CLASS__, 'get_doc' ),
				'permission_callback' => '__return_true',
			),
			array(
				'methods'             => 'POST',
				'callback'            => array( __CLASS__, 'set_doc' ),
				'permission_callback' => 'is_user_logged_in',
			),
			array(
				'methods'             => 'DELETE',
				'callback'            => array( __CLASS__, 'delete_doc' ),
				'permission_callback' => 'is_user_logged_in',
			),
		) );
		register_rest_route( self::NS, '/profiles', array(
			'methods'             => 'POST',
			'callback'            => array( __CLASS__, 'profiles' ),
			'permission_callback' => array( 'KC_Rules', 'is_admin' ),
		) );
		register_rest_route( self::NS, '/ai', array(
			'methods'             => 'POST',
			'callback'            => array( 'KC_AI', 'handle' ),
			'permission_callback' => 'is_user_logged_in',
		) );
	}

	private static function err( $code, $msg, $status ) {
		return new WP_Error( $code, $msg, array( 'status' => $status ) );
	}

	public static function get_doc( WP_REST_Request $r ) {
		$seg = KC_Store::parse( $r->get_param( 'path' ) );
		if ( ! $seg ) {
			return self::err( 'kc_bad_path', __( 'Bad path.', 'kedah-club' ), 400 );
		}
		if ( ! KC_Rules::can_read_doc( $seg ) ) {
			return rest_ensure_response( array( 'exists' => false, 'v' => 0 ) );
		}
		$doc = KC_Store::get( implode( '/', $seg ) );
		return rest_ensure_response( $doc ? array( 'exists' => true, 'v' => $doc['ver'], 'data' => $doc['data'] ) : array( 'exists' => false, 'v' => 0 ) );
	}

	public static function set_doc( WP_REST_Request $r ) {
		$body = $r->get_json_params();
		$seg  = KC_Store::parse( $body['path'] ?? '' );
		if ( ! $seg ) {
			return self::err( 'kc_bad_path', __( 'Bad path.', 'kedah-club' ), 400 );
		}
		if ( ! KC_Rules::can_write_doc( $seg ) ) {
			return self::err( 'invalid_argument', __( 'You do not have permission to change this.', 'kedah-club' ), 403 );
		}
		$data = $body['data'] ?? null;
		if ( ! is_array( $data ) ) {
			return self::err( 'kc_bad_data', __( 'Bad data.', 'kedah-club' ), 400 );
		}
		$data = KC_Rules::sanitize( $seg, $data );
		$ver  = KC_Store::set( implode( '/', $seg ), $data, get_current_user_id() );
		if ( is_wp_error( $ver ) ) {
			return $ver;
		}
		return rest_ensure_response( array( 'ok' => true, 'v' => $ver ) );
	}

	public static function delete_doc( WP_REST_Request $r ) {
		$seg = KC_Store::parse( $r->get_param( 'path' ) );
		if ( ! $seg ) {
			return self::err( 'kc_bad_path', __( 'Bad path.', 'kedah-club' ), 400 );
		}
		if ( ! KC_Rules::can_write_doc( $seg ) ) {
			return self::err( 'invalid_argument', __( 'You do not have permission to change this.', 'kedah-club' ), 403 );
		}
		KC_Store::delete( implode( '/', $seg ) );
		return rest_ensure_response( array( 'ok' => true ) );
	}

	/**
	 * Body: { subs: [ { k, type: "doc"|"coll", path, v } ] }
	 * Returns only the subscriptions whose version changed.
	 */
	public static function poll( WP_REST_Request $r ) {
		$body  = $r->get_json_params();
		$subs  = isset( $body['subs'] ) && is_array( $body['subs'] ) ? array_slice( $body['subs'], 0, 40 ) : array();
		$items = array();
		foreach ( $subs as $s ) {
			$k    = isset( $s['k'] ) ? (string) $s['k'] : '';
			$type = $s['type'] ?? '';
			$have = isset( $s['v'] ) ? (int) $s['v'] : -1;
			if ( 'doc' === $type ) {
				$seg = KC_Store::parse( $s['path'] ?? '' );
				if ( ! $seg ) {
					continue;
				}
				if ( ! KC_Rules::can_read_doc( $seg ) ) {
					if ( 0 !== $have ) {
						$items[ $k ] = array( 'v' => 0, 'exists' => false );
					}
					continue;
				}
				$doc = KC_Store::get( implode( '/', $seg ) );
				$v   = $doc ? $doc['ver'] : 0;
				if ( $v !== $have ) {
					$items[ $k ] = $doc ? array( 'v' => $v, 'exists' => true, 'data' => $doc['data'] ) : array( 'v' => 0, 'exists' => false );
				}
			} elseif ( 'coll' === $type ) {
				$coll = (string) ( $s['path'] ?? '' );
				if ( ! KC_Rules::can_read_coll( $coll ) ) {
					$items[ $k ] = array( 'error' => array( 'code' => 'permission_denied' ) );
					continue;
				}
				$v = KC_Store::coll_ver( $coll );
				if ( $v !== $have ) {
					$items[ $k ] = array( 'v' => $v, 'docs' => KC_Store::list_coll( $coll ) );
				}
			}
		}
		$res = rest_ensure_response( array( 'items' => (object) $items ) );
		$res->header( 'Cache-Control', 'no-store' );
		return $res;
	}

	public static function profiles( WP_REST_Request $r ) {
		$ids = (array) ( $r->get_json_params()['ids'] ?? array() );
		$out = array();
		foreach ( array_slice( $ids, 0, 500 ) as $id ) {
			if ( preg_match( '/^u(\d+)$/', (string) $id, $m ) ) {
				$u          = get_userdata( (int) $m[1] );
				$out[ $id ] = array( 'name' => $u ? $u->display_name : '' );
			}
		}
		return rest_ensure_response( (object) $out );
	}
}
