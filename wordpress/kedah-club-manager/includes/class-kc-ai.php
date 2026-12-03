<?php
/**
 * Optional AI features (transfer agent, Auto pick). Calls the Anthropic
 * Messages API with the site's own API key. Off until a key is saved.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class KC_AI {

	public static function enabled() {
		return '' !== trim( (string) KC_App::opt( 'ai_key', '' ) );
	}

	private static function err( $code, $msg, $status ) {
		return new WP_Error( $code, $msg, array( 'status' => $status ) );
	}

	public static function handle( WP_REST_Request $r ) {
		if ( ! self::enabled() ) {
			return self::err( 'not_granted', __( 'The AI agent is not set up on this site.', 'kedah-club' ), 403 );
		}
		$uid   = get_current_user_id();
		$limit = max( 1, (int) KC_App::opt( 'ai_limit', 40 ) );
		$key   = 'kc_ai_' . $uid . '_' . gmdate( 'YmdH' );
		$used  = (int) get_transient( $key );
		if ( $used >= $limit && ! KC_Rules::is_admin() ) {
			return self::err( 'rate_limited', __( 'Too many requests. Try again later.', 'kedah-club' ), 429 );
		}
		set_transient( $key, $used + 1, HOUR_IN_SECONDS );

		$body   = $r->get_json_params();
		$prompt = isset( $body['prompt'] ) ? (string) $body['prompt'] : '';
		if ( '' === $prompt || strlen( $prompt ) > 200000 ) {
			return self::err( 'kc_bad', __( 'Bad request.', 'kedah-club' ), 400 );
		}
		$model = KC_App::opt( 'ai_model', 'claude-sonnet-5-5' );
		$res   = wp_remote_post( 'https://api.anthropic.com/v1/messages', array(
			'timeout' => 90,
			'headers' => array(
				'content-type'      => 'application/json',
				'x-api-key'         => trim( (string) KC_App::opt( 'ai_key', '' ) ),
				'anthropic-version' => '2023-06-01',
			),
			'body'    => wp_json_encode( array(
				'model'      => $model,
				'max_tokens' => 4096,
				'system'     => 'Reply with a single JSON value only. No prose, no code fences.',
				'messages'   => array( array( 'role' => 'user', 'content' => $prompt ) ),
			) ),
		) );
		if ( is_wp_error( $res ) ) {
			return self::err( 'unavailable', __( 'The AI agent could not be reached.', 'kedah-club' ), 502 );
		}
		$code = (int) wp_remote_retrieve_response_code( $res );
		$json = json_decode( wp_remote_retrieve_body( $res ), true );
		if ( 429 === $code ) {
			return self::err( 'rate_limited', __( 'Too many requests. Try again later.', 'kedah-club' ), 429 );
		}
		if ( $code < 200 || $code >= 300 || empty( $json['content'] ) ) {
			return self::err( 'unavailable', __( 'The AI agent could not answer right now.', 'kedah-club' ), 502 );
		}
		$text = '';
		foreach ( $json['content'] as $part ) {
			if ( isset( $part['type'], $part['text'] ) && 'text' === $part['type'] ) {
				$text .= $part['text'];
			}
		}
		$out = self::extract_json( $text );
		if ( null === $out ) {
			return self::err( 'bad_output', __( 'The AI agent gave an answer that could not be read.', 'kedah-club' ), 502 );
		}
		return rest_ensure_response( array( 'result' => $out ) );
	}

	public static function extract_json( $text ) {
		$text = trim( preg_replace( '/^```(?:json)?|```$/m', '', trim( $text ) ) );
		$v    = json_decode( $text, true );
		if ( null !== $v ) {
			return $v;
		}
		foreach ( array( array( '{', '}' ), array( '[', ']' ) ) as $p ) {
			$a = strpos( $text, $p[0] );
			$b = strrpos( $text, $p[1] );
			if ( false !== $a && false !== $b && $b > $a ) {
				$v = json_decode( substr( $text, $a, $b - $a + 1 ), true );
				if ( null !== $v ) {
					return $v;
				}
			}
		}
		return null;
	}
}
