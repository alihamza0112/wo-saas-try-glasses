<?php

namespace MyExtensionName\Admin;

/**
 * MyExtensionName Setup Class
 */
class Setup
{
	/**
	 * Constructor.
	 *
	 * @since 1.0.0
	 */
	public function __construct()
	{
		add_action('admin_enqueue_scripts', array($this, 'register_scripts'));
		add_action('admin_menu', array($this, 'register_page'));
	}

	/**
	 * Load all necessary dependencies.
	 *
	 * @since 1.0.0
	 */
	public function register_scripts()
	{
		// Check if we're on our custom plugin page
		$screen = get_current_screen();
		if ($screen && $screen->id === 'woocommerce_page_tryon-glasses') {
			// Register custom CSS for our direct implementation
			wp_register_style(
				'tryon-glasses-direct',
				plugins_url('/build/index.css', MAIN_PLUGIN_FILE),
				array(),
				time() // Force cache refresh with current timestamp
			);

			wp_enqueue_style('tryon-glasses-direct');
		}
	}

	/**
	 * Register page in admin menu.
	 *
	 * @since 1.0.0
	 */
	public function register_page()
	{
		// Add direct submenu under WooCommerce menu
		add_submenu_page(
			'woocommerce', // Parent slug
			__('TryOn Glasses', 'tryon-glasses'), // Page title
			__('TryOn Glasses', 'tryon-glasses'), // Menu title
			'manage_options', // Capability
			'tryon-glasses', // Menu slug
			array($this, 'render_page') // Callback function
		);
	}

	/**
	 * Render the admin page content with direct HTML implementation
	 */
	public function render_page() {
		// Get API key and other settings
		$api_key = get_option('tryon_settings_api_key', '');
		$button_color = get_option('tryon_settings_button_color', '#33c3f0');
		
		// Default values for other required config
		$auth_domain = 'virtualtry.shop';
		$project_id = 'tryon-glasses';
		$storage_bucket = 'tryon-glasses.appspot.com';
		$messaging_sender_id = '123456789';
		$app_id = '1:123456789:web:abcdef123456';
		
			
		// Prepare the environment data
		$env_data = array(
			'apiKey' => $api_key,
			'authDomain' => $auth_domain,
			'projectId' => $project_id,
			'storageBucket' => $storage_bucket,
			'messagingSenderId' => $messaging_sender_id,
			'appId' => $app_id,
			'buttonColor' => $button_color
		);
		
		?>
		<div class="wrap">
			<h1><?php echo esc_html__('TryOn Glasses', 'tryon-glasses'); ?></h1>
			
			<!-- React App Container -->
			<div id="tryon-glasses-app"></div>
		</div>

		<!-- Pass environment data to JavaScript -->
		<script type="text/javascript">
			var ENV_DATA = <?php echo json_encode($env_data); ?>;
		</script>

		<!-- Enqueue the React build scripts -->
		<?php
		wp_enqueue_script(
			'tryon-glasses-app',
			plugins_url('/build/index.js', MAIN_PLUGIN_FILE),
			array(),
			time() // Force cache refresh
		);
		?>
		<?php
	}
}
