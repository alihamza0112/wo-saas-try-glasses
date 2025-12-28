<?php


// Refactored function to just get URLs
function get_site_urls()
{
    $urls = [];
    if (is_multisite()) {
        if (function_exists('get_sites')) {
            $sites = get_sites();
            foreach ($sites as $site) {
                $urls[] = get_site_url($site->blog_id);
            }
        } else if (function_exists('wp_get_sites')) {
            $sites = wp_get_sites();
            foreach ($sites as $site) {
                $urls[] = get_site_url($site['blog_id']);
            }
        }
    } else {
        $urls[] = get_site_url();
    }
    $clean_url = stripProtocol($urls[0]);
    $sanitized = preg_replace('/\//', '', $clean_url);
    return $sanitized;
}

function stripProtocol($url)
{
    return preg_replace('/^https?:\/\//', '', $url);
}

function darken_color($hex, $percent) {
    // First, we need to make sure the hex code is valid.
    $hex = ltrim($hex, '#');

    // Calculate the adjustment factor
    $adjust_factor = (100 - $percent) / 100;

    // Break down the hex color into its RGB components
    $red = hexdec(substr($hex, 0, 2));
    $green = hexdec(substr($hex, 2, 2));
    $blue = hexdec(substr($hex, 4, 2));

    // Adjust each color component
    $red = round($red * $adjust_factor);
    $green = round($green * $adjust_factor);
    $blue = round($blue * $adjust_factor);

    // Ensure each adjusted color component is within the valid range
    $red = max(0, min(255, $red));
    $green = max(0, min(255, $green));
    $blue = max(0, min(255, $blue));

    // Recompose the color components back into a hexadecimal string
    $darkened_hex = sprintf("#%02x%02x%02x", $red, $green, $blue);

    return $darkened_hex;
}


function add_simple_virtual_try_button() {
    wp_suspend_cache_addition(true);
    // Disable caching for this page
    if (!defined('DONOTCACHEPAGE')) {
        define('DONOTCACHEPAGE', true);
    }

    $buttonColor = esc_attr(get_option('tryon_settings_button_color', '#A020F0'));
    $darker_color = esc_attr(darken_color($buttonColor, 20));

    $urls = get_site_urls();
    global $product;
    $product_id = $product->get_id();

    $params = http_build_query([
        'site' => $urls,
        'productId' => $product_id,
        'nocache' => time(),
    ]);

    $url = 'https://virtual-proxy.vercel.app/getvirtualdata?' . $params;

    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_HEADER, false);
    curl_setopt($ch, CURLOPT_FRESH_CONNECT, true);
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Cache-Control: no-cache, no-store, must-revalidate',
        'Pragma: no-cache',
        'Expires: 0',
    ]);

    $response = curl_exec($ch);
    if ($response === false) {
        curl_close($ch);
        return ''; // Return nothing on failure
    }

    $json = json_decode($response);
    $imageSrcArray = $json->{"png_images"} ?? [];
    $imageArraySecond = $json->{"3D_model_images"} ?? [];
    curl_close($ch);

    if ($imageSrcArray || $imageArraySecond) {
        ob_start();
        ?>
        <div id="root"></div>
        <div id="container"></div>
        <div id="virtual_tryon_glasses"></div>

        <div id="virtualTryContainer">
            <button id="testNowButton" style="background-color:<?php echo esc_attr($buttonColor); ?>;" 
                            onmouseover="this.style.backgroundColor='<?php echo esc_attr($darker_color); ?>';"
                onmouseout="this.style.backgroundColor='<?php echo esc_attr($buttonColor); ?>';"
            onclick="initiateVirtualTry()">Virtual Try</button>

            <label id="testNowButtonLoading">
                <img src="<?php echo esc_url(get_admin_url() . 'images/spinner.gif'); ?>" />
            </label>
        </div>
        <script>
            window.virtualTryImageSrcArray = <?php echo json_encode($imageSrcArray); ?>;
            window.virtualTryImageSrcArraySecond = <?php echo json_encode($imageArraySecond); ?>;
        </script>
        <?php
        return ob_get_clean();
    }

    return '';
    wp_suspend_cache_addition(false);
}

?>