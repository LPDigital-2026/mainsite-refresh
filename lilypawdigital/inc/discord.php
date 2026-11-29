<?php
/**
 * Discord: the invite link and the server widget, kept in one place.
 * [lpd_discord_widget] prints Discord's own widget (it must be switched on in
 * Discord: Server Settings > Widget). It is printed by the theme rather than
 * pasted into the page as an iframe, because WordPress can strip iframes from
 * page content when it is saved.
 */

if ( ! defined( 'ABSPATH' ) ) exit;

define( 'LPD_DISCORD_SERVER_ID', '1571550664390348942' );
define( 'LPD_DISCORD_INVITE', 'https://discord.gg/TbbpjYNw2K' );

function lpd_discord_widget_shortcode() {
	$src = 'https://discord.com/widget?id=' . rawurlencode( LPD_DISCORD_SERVER_ID ) . '&theme=dark';
	return '<div class="lpd-discord-widget"><iframe src="' . esc_url( $src ) . '" title="' . esc_attr__( 'Lily Paw Digital on Discord: who is online', 'lilypawdigital' ) . '" width="350" height="500" loading="lazy" allowtransparency="true" frameborder="0" sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"></iframe></div>';
}
add_shortcode( 'lpd_discord_widget', 'lpd_discord_widget_shortcode' );
