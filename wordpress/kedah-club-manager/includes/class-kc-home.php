<?php
/**
 * Club data for server-rendered pages (the theme's home page): next match,
 * results, form, featured players, club news and Community numbers.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class KC_Home {

	private static $cache = null;

	public static function index() {
		static $ix = null;
		if ( null === $ix ) {
			$j  = @file_get_contents( KC_DIR . 'assets/clubs-index.json' ); // phpcs:ignore
			$ix = $j ? json_decode( $j, true ) : array();
		}
		return $ix;
	}

	private static function ok_logo( $s ) {
		return is_string( $s ) && strlen( $s ) < 400000 && preg_match( '#^data:image/(png|jpe?g|webp|gif|svg\+xml);base64,#', $s );
	}

	private static function club( $D, $id, $name = '' ) {
		if ( $id ) {
			foreach ( (array) ( $D['clubs'] ?? array() ) as $c ) {
				if ( ( $c['id'] ?? '' ) === $id ) {
					return self::norm( $c );
				}
			}
			$edit = null;
			foreach ( (array) ( $D['clubEdits'] ?? array() ) as $e ) {
				if ( ( $e['id'] ?? '' ) === $id ) {
					$edit = $e;
				}
			}
			if ( preg_match( '/^c(\d+)$/', $id, $m ) ) {
				$r = self::index()[ (int) $m[1] - 1 ] ?? null;
				if ( $r ) {
					$c = array( 'name' => $r[0], 'short' => $r[1], 'c1' => $r[2], 'c2' => $r[3], 'pat' => $r[4] );
					return self::norm( $edit ? array_merge( $c, $edit ) : $c );
				}
			}
		}
		$n = $name ? $name : __( 'Opponent', 'kedah-club' );
		return self::norm( array( 'name' => $n, 'short' => strtoupper( substr( preg_replace( '/[^A-Za-z]/', '', $n ), 0, 3 ) ), 'c1' => '#3a4150', 'c2' => '#ffffff', 'pat' => 0 ) );
	}

	private static function norm( $c ) {
		return array(
			'name'  => (string) ( $c['name'] ?? '' ),
			'short' => strtoupper( substr( (string) ( $c['short'] ?? '' ), 0, 3 ) ),
			'c1'    => sanitize_hex_color( $c['c1'] ?? '' ) ? $c['c1'] : '#3a4150',
			'c2'    => sanitize_hex_color( $c['c2'] ?? '' ) ? $c['c2'] : '#ffffff',
			'pat'   => (int) ( $c['pat'] ?? 0 ),
			'logo'  => self::ok_logo( $c['logo'] ?? '' ) ? $c['logo'] : '',
		);
	}

	/** Unix time of a fixture in the site time zone (or null). */
	private static function ts( $f ) {
		if ( empty( $f['date'] ) || ! preg_match( '/^\d{4}-\d{2}-\d{2}$/', $f['date'] ) ) {
			return null;
		}
		$t = ( ! empty( $f['time'] ) && preg_match( '/^\d{2}:\d{2}$/', $f['time'] ) ) ? $f['time'] : '20:00';
		try {
			$d = new DateTime( $f['date'] . ' ' . $t, wp_timezone() );
			return $d->getTimestamp();
		} catch ( Exception $e ) {
			return null;
		}
	}

	public static function data() {
		if ( null !== self::$cache ) {
			return self::$cache;
		}
		$doc = KC_Store::get( 'club/main' );
		if ( ! $doc || empty( $doc['data']['name'] ) ) {
			return self::$cache = false;
		}
		$D  = $doc['data'];
		$us = self::norm( array(
			'name'  => $D['name'],
			'short' => $D['short'] ?? 'KDH',
			'c1'    => '#0f7a3a',
			'c2'    => '#f5c400',
			'pat'   => 1,
			'logo'  => $D['logo'] ?? '',
		) );

		$pl = array();
		foreach ( (array) ( $D['players'] ?? array() ) as $p ) {
			if ( ! empty( $p['id'] ) ) {
				$pl[ $p['id'] ] = array(
					'id'    => $p['id'],
					'name'  => (string) ( $p['name'] ?? '' ),
					'num'   => isset( $p['num'] ) ? $p['num'] : null,
					'pos'   => (string) ( $p['pos'] ?? '' ),
					'nat'   => (string) ( $p['nat'] ?? '' ),
					'goals' => 0,
					'apps'  => 0,
				);
			}
		}

		$fx  = array();
		$now = time();
		foreach ( (array) ( $D['fixtures'] ?? array() ) as $f ) {
			$opp  = self::club( $D, $f['oppId'] ?? '', $f['oppName'] ?? '' );
			$home = ( $f['ha'] ?? 'H' ) !== 'A';
			$sc   = array();
			if ( ! empty( $f['done'] ) ) {
				foreach ( (array) ( $f['scorers'] ?? array() ) as $s ) {
					if ( ! empty( $s['og'] ) ) {
						$sc[] = __( 'Own goal', 'kedah-club' );
					} elseif ( ! empty( $s['pid'] ) && isset( $pl[ $s['pid'] ] ) ) {
						$pl[ $s['pid'] ]['goals']++;
						$sc[] = $pl[ $s['pid'] ]['name'] . ( ! empty( $s['min'] ) ? ' ' . (int) $s['min'] . "'" : '' );
					}
				}
				foreach ( (array) ( $f['lineup'] ?? array() ) as $pid ) {
					if ( isset( $pl[ $pid ] ) ) {
						$pl[ $pid ]['apps']++;
					}
				}
			}
			$ts   = self::ts( $f );
			$fx[] = array(
				'id'      => (string) ( $f['id'] ?? '' ),
				'comp'    => (string) ( $f['comp'] ?? '' ),
				'venue'   => (string) ( $f['venue'] ?? '' ),
				'date'    => (string) ( $f['date'] ?? '' ),
				'time'    => (string) ( $f['time'] ?? '' ),
				'ts'      => $ts,
				'done'    => ! empty( $f['done'] ),
				'home'    => $home ? $us : $opp,
				'away'    => $home ? $opp : $us,
				'hs'      => $home ? (int) ( $f['gf'] ?? 0 ) : (int) ( $f['ga'] ?? 0 ),
				'as'      => $home ? (int) ( $f['ga'] ?? 0 ) : (int) ( $f['gf'] ?? 0 ),
				'gf'      => (int) ( $f['gf'] ?? 0 ),
				'ga'      => (int) ( $f['ga'] ?? 0 ),
				'scorers' => $sc,
			);
		}

		$results = array_values( array_filter( $fx, function ( $f ) {
			return $f['done'];
		} ) );
		usort( $results, function ( $a, $b ) {
			return strcmp( $b['date'] . $b['time'], $a['date'] . $a['time'] );
		} );
		$upcoming = array_values( array_filter( $fx, function ( $f ) use ( $now ) {
			return ! $f['done'] && ( null === $f['ts'] || $f['ts'] > $now - 3 * HOUR_IN_SECONDS );
		} ) );
		usort( $upcoming, function ( $a, $b ) {
			return strcmp( ( $a['date'] ?: '9999' ) . $a['time'], ( $b['date'] ?: '9999' ) . $b['time'] );
		} );

		$rec = array( 'W' => 0, 'D' => 0, 'L' => 0, 'GF' => 0, 'GA' => 0 );
		$form = array();
		foreach ( $results as $r ) {
			$k = $r['gf'] > $r['ga'] ? 'W' : ( $r['gf'] < $r['ga'] ? 'L' : 'D' );
			$rec[ $k ]++;
			$rec['GF'] += $r['gf'];
			$rec['GA'] += $r['ga'];
			if ( count( $form ) < 5 ) {
				$form[] = $k;
			}
		}

		$players = array_values( $pl );
		usort( $players, function ( $a, $b ) {
			return ( $b['goals'] <=> $a['goals'] ) ?: ( $b['apps'] <=> $a['apps'] ) ?: ( ( $a['num'] ?? 99 ) <=> ( $b['num'] ?? 99 ) );
		} );

		$news = array();
		foreach ( (array) ( $D['posts'] ?? array() ) as $p ) {
			if ( ! empty( $p['title'] ) ) {
				$news[] = array(
					'title' => (string) $p['title'],
					'body'  => (string) ( $p['body'] ?? '' ),
					'type'  => (string) ( $p['type'] ?? 'news' ),
					'at'    => (string) ( $p['at'] ?? '' ),
				);
			}
		}
		usort( $news, function ( $a, $b ) {
			return strcmp( $b['at'], $a['at'] );
		} );

		$cm_clubs = 0;
		$cm_players = 0;
		$cm_comps = 0;
		foreach ( KC_Store::list_coll( 'community' ) as $c ) {
			$cm_clubs += count( (array) ( $c['data']['clubs'] ?? array() ) );
			$cm_comps += count( (array) ( $c['data']['comps'] ?? array() ) );
			if ( ! empty( $c['data']['player']['name'] ) && KC_Rules::is_top( $c['id'] ) ) {
				$cm_players++;
			}
		}

		return self::$cache = array(
			'club'      => $us,
			'stadium'   => (string) ( $D['stadium'] ?? '' ),
			'manager'   => (string) ( $D['mgr'] ?? '' ),
			'next'      => $upcoming[0] ?? null,
			'upcoming'  => array_slice( $upcoming, 0, 6 ),
			'results'   => array_slice( $results, 0, 6 ),
			'record'    => $rec,
			'form'      => $form,
			'players'   => array_slice( $players, 0, 8 ),
			'news'      => array_slice( $news, 0, 8 ),
			'community' => array( 'clubs' => $cm_clubs, 'players' => $cm_players, 'comps' => $cm_comps ),
		);
	}
}
