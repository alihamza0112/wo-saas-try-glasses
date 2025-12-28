<?php
/**
 * Add a new settings section under the 'General' tab in WooCommerce settings
 */
add_filter('woocommerce_get_sections_general', 'custom_settings_add_section');

function custom_settings_add_section($sections)
{
    $sections['tryon_settings'] = __('Virtual Try-on Glasses', 'text-domain');
    return $sections;
}

/**
 * Add settings to the 'Virtual Try-on Glasses' section we just created
 */
add_filter('woocommerce_get_settings_general', 'custom_settings_all', 10, 2);

function custom_settings_all($settings, $current_section)
{
    if ($current_section == 'tryon_settings') {
        $settings_custom = array(
            array(
                'name' => __('Virtual Try-on Glasses', 'text-domain'),
                'type' => 'title',
                'desc' => __('If you have any questions or need assistance with our products, feel free to Mail us at help@virtualtry.shop.', 'text-domain'),
                'id' => 'tryon_settings'
            ),
            array(
                'name' => __('API Key', 'text-domain'),
                'id' => 'tryon_settings_api_key',
                'type' => 'text',
                'desc' => __('Click the button to generate a new API key.', 'text-domain'),
                'desc_tip' => true,
                'custom_attributes' => array(
                    'readonly' => 'readonly'
                )
            ),
            array(
                'name' => __('Generate API Key', 'text-domain'),
                'id' => 'tryon_settings_generate_api_key',
                'type' => 'button',
                'desc' => __('Generate', 'text-domain'),
                'class' => 'button-secondary',
                'custom_attributes' => array(
                    'onclick' => 'generateApiKey()'
                )
            ),
            array(
                'name' => __('Virtual Try Button Color', 'text-domain'),
                'id' => 'tryon_settings_button_color',
                'type' => 'color',
                'desc' => __('Choose a color for the virtual try-on button.', 'text-domain'),
                'default' => '#33c3f0',
                'css'   => 'width:6em;',
            ),
            array(
                'type' => 'sectionend',
                'id' => 'tryon_settings'
            )
        );
        return $settings_custom;
    }
    return $settings;
}

add_action('admin_footer', 'custom_api_key_script');
function custom_api_key_script() {
    if (isset($_GET['page'], $_GET['section']) && $_GET['page'] === 'wc-settings' && $_GET['section'] === 'tryon_settings') {
        ?>
        <script type="text/javascript">
        function generateApiKey() {
            var key = '';
            var characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
            var charactersLength = characters.length;
            for (var i = 0; i < 32; i++) {
                key += characters.charAt(Math.floor(Math.random() * charactersLength));
            }
            var apiKeyInput = document.getElementById('tryon_settings_api_key');
            apiKeyInput.value = key; // Set the value
            apiKeyInput.dispatchEvent(new Event('change')); // Trigger the change event
        }
        </script>
        <?php
    }
}


/**
 * Handle custom button type rendering if needed
 */
add_filter('woocommerce_admin_field_button', 'handle_custom_button_type');

function handle_custom_button_type($value) {
    printf('<tr valign="top"><th scope="row" class="titledesc">%s</th><td class="forminp forminp-%s">',
        esc_html($value['title']), esc_attr(sanitize_title($value['type'])));
    printf('<button class="%s" type="button" onclick="%s">%s</button>',
        esc_attr($value['class']), esc_attr($value['custom_attributes']['onclick']), esc_html($value['desc']));
    echo '</td></tr>';
}


/**
 * Save the input from the textbox to the wp_options table when settings are updated in the general section
 */
add_action('woocommerce_update_options_general_tryon_settings', 'custom_settings_save_to_db');

function custom_settings_save_to_db()
{
    $keys = [
        'api_key',
        'button_color',  // Add button_color to the list of keys that should be saved.
    ];

    foreach ($keys as $key) {
        if (isset($_POST["tryon_settings_$key"])) {
            $value = sanitize_text_field($_POST["tryon_settings_$key"]);
            update_option("tryon_settings_$key", $value);  // Save to wp_options
        }
    }
}
?>
