<?php

// If uninstall.php is not called by WordPress, exit.
if (!defined('WP_UNINSTALL_PLUGIN')) {
    exit;
}

// Refactored function to just get URLs
function get_site_urls()
{
    $urls = [];
    if (is_multisite()) {
        $sites = function_exists('get_sites') ? get_sites() : (function_exists('wp_get_sites') ? wp_get_sites() : []);
        foreach ($sites as $site) {
            $site_id = isset($site->blog_id) ? $site->blog_id : (isset($site['blog_id']) ? $site['blog_id'] : 0);
            $urls[] = get_site_url($site_id);
        }
    } else {
        $urls[] = get_site_url();
    }
    return $urls;
}

function stripProtocol($url)
{
    return preg_replace('/^https?:\/\//', '', $url);
}

$urls = get_site_urls();

$params = http_build_query(['site' => stripProtocol($urls[0])]);
$url = 'https://virtual-proxy.vercel.app/uninstall?' . $params;

// Use WordPress HTTP API to make the GET request
$response = wp_remote_get($url);

// Check for WP_Error before using the response
if (!is_wp_error($response)) {
    // Use $response['body'] for the actual output if needed
}

// Define the key for the option that needs to be removed.
$key = 'tryon_settings_api_key';

// Delete the option for a single site.
delete_option($key);

// Delete the option for multisite installations.
delete_site_option($key);

?>
