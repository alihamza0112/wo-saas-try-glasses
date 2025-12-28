<?php
function fetch_site_urls_ajax()
{
    $urls = [];

    // Check if this is a multisite installation
    if (is_multisite()) {
        // Check for WordPress >= 4.6
        if (function_exists('get_sites')) {
            $sites = get_sites(); // get_sites is available from WP 4.6 onwards
            foreach ($sites as $site) {
                $urls[] = get_site_url($site->blog_id);
            }
        }
        // Check for older versions
        else if (function_exists('wp_get_sites')) {
            $sites = wp_get_sites(); // wp_get_sites is deprecated in WP 4.6
            foreach ($sites as $site) {
                $urls[] = get_site_url($site['blog_id']);
            }
        }
    } else {
        // If this is not a multisite, just return the URL of the current site
        $urls[] = get_site_url();
    }

    // Check if URLs are gathered
    if (empty($urls)) {
        wp_send_json_error('No sites found or unable to fetch site URL.');
    } else {
        $clean_url = stripProtocol($urls[0]);
        $sanitized = preg_replace('/\//', '', $clean_url);
        wp_send_json_success($sanitized);
    }
}

?>