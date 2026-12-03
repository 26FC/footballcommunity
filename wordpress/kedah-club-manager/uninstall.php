<?php
/**
 * Removes club data only if "Delete all club data when the plugin is deleted"
 * was ticked in Kedah Club → Settings.
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

$kc_opts = get_option( 'kc_settings', array() );
if ( ! empty( $kc_opts['uninstall'] ) ) {
	global $wpdb;
	$wpdb->query( "DROP TABLE IF EXISTS {$wpdb->prefix}kc_docs" ); // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
	$wpdb->query( "DELETE FROM {$wpdb->options} WHERE option_name LIKE 'kc\\_%'" ); // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared
	remove_role( 'kc_club_admin' );
	$kc_role = get_role( 'administrator' );
	if ( $kc_role ) {
		$kc_role->remove_cap( 'kc_manage' );
	}
}
