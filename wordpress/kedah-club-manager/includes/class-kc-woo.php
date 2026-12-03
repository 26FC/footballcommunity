<?php
/**
 * WooCommerce membership: a paid order for the membership product makes the
 * buyer a paid member (or extends the membership). Works next to the manual
 * receipt approval inside the app.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class KC_Woo {

	public static function init() {
		add_action( 'woocommerce_order_status_completed', array( __CLASS__, 'paid' ) );
		add_action( 'woocommerce_order_status_processing', array( __CLASS__, 'paid' ) );
		add_action( 'woocommerce_payment_complete', array( __CLASS__, 'paid' ) );
		add_action( 'woocommerce_order_status_refunded', array( __CLASS__, 'refunded' ) );
		add_filter( 'woocommerce_checkout_registration_required', array( __CLASS__, 'require_account' ) );
		add_action( 'woocommerce_thankyou', array( __CLASS__, 'thankyou' ), 5 );
	}

	public static function active() {
		return class_exists( 'WooCommerce' ) && function_exists( 'wc_get_product' );
	}

	public static function product_id() {
		$id = (int) KC_App::opt( 'wc_product', 0 );
		return ( $id && self::active() && wc_get_product( $id ) ) ? $id : 0;
	}

	public static function days() {
		$t = KC_Store::get( 'tiers/main' );
		$d = $t && isset( $t['data']['pay']['days'] ) ? (int) $t['data']['pay']['days'] : 0;
		return $d > 0 ? $d : (int) KC_App::opt( 'days', 30 );
	}

	/** Add-to-cart link, or '' when WooCommerce is off. */
	public static function buy_url() {
		$pid = self::product_id();
		if ( ! $pid ) {
			return '';
		}
		return add_query_arg( 'add-to-cart', $pid, wc_get_checkout_url() );
	}

	private static function order_qty( $order ) {
		$pid = self::product_id();
		$qty = 0;
		if ( ! $pid ) {
			return 0;
		}
		foreach ( $order->get_items() as $item ) {
			if ( (int) $item->get_product_id() === $pid ) {
				$qty += (int) $item->get_quantity();
			}
		}
		return $qty;
	}

	public static function paid( $order_id ) {
		if ( ! self::active() ) {
			return;
		}
		$order = wc_get_order( $order_id );
		if ( ! $order || $order->get_meta( '_kc_applied' ) || ! $order->is_paid() ) {
			return;
		}
		$uid = (int) $order->get_user_id();
		$qty = self::order_qty( $order );
		if ( ! $uid || ! $qty ) {
			return;
		}
		$until = self::extend( 'u' . $uid, $qty * self::days() );
		$order->update_meta_data( '_kc_applied', $until );
		$order->add_order_note( sprintf( /* translators: %s: date */ __( 'Club membership active until %s.', 'kedah-club' ), $until ) );
		$order->save();
	}

	public static function refunded( $order_id ) {
		$order = wc_get_order( $order_id );
		if ( ! $order || ! $order->get_meta( '_kc_applied' ) || $order->get_meta( '_kc_refunded' ) ) {
			return;
		}
		$uid = (int) $order->get_user_id();
		if ( $uid ) {
			self::extend( 'u' . $uid, - self::order_qty( $order ) * self::days() );
		}
		$order->update_meta_data( '_kc_refunded', 1 );
		$order->save();
	}

	/**
	 * Add (or remove, with negative days) membership days in tiers/main.
	 * Returns the new end date (Y-m-d).
	 */
	public static function extend( $member_id, $days ) {
		$doc   = KC_Store::get( 'tiers/main' );
		$data  = $doc ? $doc['data'] : array();
		$list  = isset( $data['list'] ) && is_array( $data['list'] ) ? $data['list'] : array();
		$today = gmdate( 'Y-m-d' );
		$found = false;
		$until = $today;
		foreach ( $list as &$row ) {
			if ( ( $row['id'] ?? '' ) !== $member_id ) {
				continue;
			}
			$found = true;
			$start = ( ( $row['tier'] ?? '' ) === 'top' && ! empty( $row['until'] ) && $row['until'] > $today ) ? $row['until'] : $today;
			$until = gmdate( 'Y-m-d', strtotime( $start . ' ' . ( $days >= 0 ? '+' : '' ) . (int) $days . ' days' ) );
			$row['tier']  = $until > $today ? 'top' : 'basic';
			$row['until'] = $until;
		}
		unset( $row );
		if ( ! $found && $days > 0 ) {
			$until  = gmdate( 'Y-m-d', strtotime( $today . ' +' . (int) $days . ' days' ) );
			$list[] = array( 'id' => $member_id, 'tier' => 'top', 'until' => $until );
		}
		$data['list'] = $list;
		if ( $days > 0 ) {
			$data['decided']               = isset( $data['decided'] ) && is_array( $data['decided'] ) ? $data['decided'] : array();
			$data['decided'][ $member_id ] = array( 'status' => 'approved', 'at' => gmdate( 'c' ), 'via' => 'woocommerce' );
		}
		KC_Store::set( 'tiers/main', $data );
		return $until;
	}

	public static function require_account( $required ) {
		if ( ! self::product_id() || ! function_exists( 'WC' ) || ! WC()->cart ) {
			return $required;
		}
		foreach ( WC()->cart->get_cart() as $item ) {
			if ( (int) $item['product_id'] === self::product_id() ) {
				return true;
			}
		}
		return $required;
	}

	public static function thankyou( $order_id ) {
		$order = wc_get_order( $order_id );
		if ( $order && self::order_qty( $order ) ) {
			echo '<p class="kc-thanks"><a class="button" href="' . esc_url( KC_App::url() ) . '">' . esc_html__( 'Back to the club app', 'kedah-club' ) . '</a></p>';
		}
	}

	/** Create a virtual membership product (from the settings page). */
	public static function create_product( $price ) {
		if ( ! self::active() || ! class_exists( 'WC_Product_Simple' ) ) {
			return 0;
		}
		$p = new WC_Product_Simple();
		$p->set_name( __( 'Club membership', 'kedah-club' ) );
		$p->set_status( 'publish' );
		$p->set_virtual( true );
		$p->set_sold_individually( false );
		$p->set_regular_price( (string) $price );
		$p->set_catalog_visibility( 'hidden' );
		$p->set_description( sprintf( /* translators: %d: days */ __( 'Paid club membership for %d days. Build your squad, sign players, vote and play in the Community.', 'kedah-club' ), self::days() ) );
		return $p->save();
	}
}
