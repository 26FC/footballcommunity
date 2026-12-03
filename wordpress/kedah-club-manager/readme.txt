=== Kedah Club Manager ===
Contributors: kedahclub
Tags: football, soccer, club, fantasy, league
Requires at least: 6.0
Tested up to: 6.7
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPLv2 or later

Football Manager-style club app for WordPress: real squads, results, fan squads, club vote, leaderboard, paid membership and a Community section for amateur football.

== Description ==

* Real clubs and players (about 1,300 clubs, 11,000 players, national teams) bundled with the plugin.
* Club admin enters real fixtures, results, line-ups and news inside the app.
* Fans build their own squad, sign free agents, vote and climb the leaderboard.
* Paid membership: manual receipt approval in the app, and/or WooCommerce online payment.
* Community: amateur clubs (name, logo, manager, up to 3 assistants), paid players who pick up to 3 clubs or stay free agents, friendlies, competitions (league, home and away, knockout, Swiss, groups + knockout) with automatic fixtures, head-to-head tiebreakers, goal scorers, top scorers, player ratings and values, organiser + 3 co-admins.
* Live updates for everyone with the app open.
* Optional AI transfer agent and Auto pick with your own Anthropic API key.

== Installation ==

1. Upload the plugin zip in Plugins > Add New > Upload, then activate.
2. Go to Settings > Permalinks and click Save once (makes /club/ work).
3. Open Kedah Club > Settings > "Open the club app". As an admin you will see "Set up your club". Publish it.
4. Optional: turn on Settings > General > "Anyone can register" so fans can create accounts.
5. Optional: WooCommerce. Activate WooCommerce, then in Kedah Club > Settings click "Create a membership product" (or choose an existing product). A paid order makes the buyer a member for the set number of days.
6. Optional: paste an Anthropic API key to turn on the transfer agent and smart Auto pick.

Show the app: at /club/, with the shortcode [kedah_club height="820"], or full screen on the front page with the Kedah Club theme.

Make someone a club admin without full site admin: give them the "Club Admin" role.

== Frequently Asked Questions ==

= Where is the data stored? =
In one table, wp_kc_docs. Download a backup any time from Kedah Club > Backup and restore.

= Who can do what? =
Visitors can view. Logged-in users have a fan squad. Paid members can vote, enter the logo contest and become Community players. Club admins (Administrator or Club Admin role) manage everything.

== Changelog ==

= 1.0.0 =
* First WordPress release.
