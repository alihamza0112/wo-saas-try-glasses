<?php
/**
 * Plugin Name:       TryOn Glasses
 * Description:       An AI-Powered Tryon App that enables customers to virtually try on and adjust glasses.
 * Version:           1.0.4
 * Requires WooCommerce: any version
 * Author:            Ibrahim Ramzan/Virtual Try
 * Author URI:        https://virtualtry.shop/
 * Developer:         Ismail Ramzan/Virtual Try
 * Developer URI:     https://virtualtry.shop/
 * Plugin URI:        https://virtualtry.shop/
 * Text Domain:       tryon-glasses
 * Domain Path:       /languages
 * Requires at least: 6.0
 * Requires PHP: 7.4
 * WC requires at least: 8.9
 * WC tested up to: 9.3.2
 * Tested up to: 6.5
 * 
 * 
 * License: GNU General Public License v3.0
 * License URI: http://www.gnu.org/licenses/gpl-3.0.html
 * Tags: glasses, virtual try-on, AR, augmented reality, eyewear, AI glasses, fashion glasses, 3D try-on, eyeglasses, virtual try, tryon,tryon glasses
 */


defined('ABSPATH') || exit;


if (is_admin()) {


    /**
     * Including the Required Files
     */
    require_once plugin_dir_path(__FILE__) . '/includes/admin/settings.php';
    require_once plugin_dir_path(__FILE__) . '/includes/admin/setup.php';
    require_once plugin_dir_path(__FILE__) . '/includes/admin/displayProducts.php';
    require_once plugin_dir_path(__FILE__) . '/includes/admin/fetchURI.php';
    require_once plugin_dir_path(__FILE__) . '/includes/admin/deleteProduct.php';
    require 'vendor/autoload.php';
    require_once plugin_dir_path(__FILE__) . '/vendor/autoload_packages.php';


    /*
     * All the Action functions
     */
    add_action('wp_ajax_get_products', 'tryon_glasses_display_products_ajax');
    add_action('wp_ajax_fetch_site_urls', 'fetch_site_urls_ajax');
    add_action('plugins_loaded', 'tryon_glasses_init', 10);
    add_action( 'trashed_post', 'tryon_glasses_product_deleted_action');
    add_action( 'wp_trash_post', 'tryon_glasses_product_deleted_action', 10, 1 );
    add_action( 'wp_delete_post', 'tryon_glasses_product_deleted_action', 10, 1 );

}




// Register the shortcode
add_shortcode('virtual_try_button', 'add_simple_virtual_try_button');

// Enqueue styles and scripts
function virtual_try_enqueue_assets() {
    // Enqueue CSS
    wp_enqueue_style('virtual-try-style', plugins_url('/includes/css/virtual-try.css', __FILE__));

    // Enqueue JavaScript
    wp_enqueue_script('virtual-try-script', 'https://tryonglasses.netlify.app', [], null, true);

    // Pass PHP data to JavaScript
    wp_enqueue_script('virtual-try-custom', plugins_url('/includes/js/virtual-try.js', __FILE__), ['jquery'], null, true);
}
add_action('wp_enqueue_scripts', 'virtual_try_enqueue_assets');

//add_action('woocommerce_single_product_summary', 'add_simple_virtual_try_button', 45);
// add_action('woocommerce_single_product_summary', function () {
//     wp_cache_delete('woocommerce_single_product_summary'); // Clear cache for the action
//     // Temporarily disable persistent caching for this query
//     wp_suspend_cache_addition(true);
//     add_simple_virtual_try_button();
//     wp_suspend_cache_addition(false);
// }, 45);



require_once plugin_dir_path(__FILE__) . '/includes/admin/virtualtryButton.php';


/**Making compatible with HPOS */
add_action('before_woocommerce_init', function(){

    if ( class_exists( \Automattic\WooCommerce\Utilities\FeaturesUtil::class ) ) {
        \Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility( 'custom_order_tables', __FILE__, true );

    }

});

// for the Setup function
use MyExtensionName\Admin\Setup;



/**
 * Enqueues admin scripts for Deactivation
 */
function tryon_glasses_admin_scripts($hook) {
    // Only add the script to the plugins page
    if ('plugins.php' === $hook) {
        wp_enqueue_script('tryon-glasses-deactivate-warning', plugin_dir_url(__FILE__) . 'includes/js/deactivate-warning.js', array('jquery'), null, true);
    }
}
add_action('admin_enqueue_scripts', 'tryon_glasses_admin_scripts');



/**
 * Checking if allow_url_fopen  and curl is present on server.
 */

if (!function_exists('curl_init')) {
    add_action('admin_notices', 'tryon_glasses_enqueue_admin_scripts');
}
/**
 * Enqueues admin scripts. for curl extension and allow_url_fopen
 */
function tryon_glasses_enqueue_admin_scripts()
{
    if (isset($_GET['page']) && $_GET['page'] === 'wc-admin' && isset($_GET['path']) && $_GET['path'] === '/tryon-glasses') {
        wp_enqueue_script(
            'my-custom-script',
            plugin_dir_url(__FILE__) . 'includes/js/custom-script.js',
            array(),
            '1.0.0',
            true
        );
    }
}
/**
 * Checking for the main plugin file
 */
if (!defined('MAIN_PLUGIN_FILE')) {
    define('MAIN_PLUGIN_FILE', plugin_dir_path(__FILE__) . '/tryon-glasses.php');
}

/**
 * WooCommerce fallback notice.
 *
 * @since 0.1.0
 */
function tryon_glasses_missing_wc_notice()
{
    /* translators: %s WC download URL link. */
    echo '<div class="error"><p><strong>' . sprintf(esc_html__('TryOn Glasses requires WooCommerce to be installed and active. You can download %s here.', 'tryon_glasses'), '<a href="https://woo.com/" target="_blank">WooCommerce</a>') . '</strong></p></div>';
}

register_activation_hook(__FILE__, 'tryon_glasses_activate');

/**
 * Checks for WooCommerce on plugin activation.
 */
function tryon_glasses_activate()
{
    if (!class_exists('WooCommerce')) {
        add_action('admin_notices', 'tryon_glasses_missing_wc_notice');
        return;
    }
}




if (!class_exists('tryon_glasses')):
    /**
     * The tryon_glasses class.
     */
    class tryon_glasses
    {
        /**
         * This class instance.
         *
         * @var \tryon_glasses single instance of this class.
         */
        private static $instance;

        /**
         * Constructor.
         */
        public function __construct()
        {
            if (is_admin()) {
                new Setup();
            }
        }

        /**
         * Cloning is forbidden.
         */
        public function __clone()
        {
            wc_doing_it_wrong(__FUNCTION__, __('Cloning is forbidden.', 'tryon_glasses'), $this->version);
        }

        /**
         * Unserializing instances of this class is forbidden.
         */
        public function __wakeup()
        {
            wc_doing_it_wrong(__FUNCTION__, __('Unserializing instances of this class is forbidden.', 'tryon_glasses'), $this->version);
        }

        /**
         * Gets the main instance.
         *
         * Ensures only one instance can be loaded.
         *
         * @return \tryon_glasses
         */
        public static function instance()
        {

            if (null === self::$instance) {
                self::$instance = new self();
            }

            return self::$instance;
        }
    }
endif;

/**
 * Initialize the plugin.
 *
 * @since 0.1.0
 */
function tryon_glasses_init()
{
    load_plugin_textdomain('tryon_glasses', false, plugin_basename(dirname(__FILE__)) . '/languages');

    if (!class_exists('WooCommerce')) {
        add_action('admin_notices', 'tryon_glasses_missing_wc_notice');
        return;
    }


    tryon_glasses::instance();

}