<?php

function tryon_glasses_display_products_ajax()
{
    if (class_exists('WooCommerce')) {
        $page = isset($_POST['page']) ? intval($_POST['page']) : 1;
        $posts_per_page = 10;  // Adjust number of products per page if needed

        // // Generate a unique transient key based on the query parameters
        // $transient_key = 'tryon_glasses_products_page_' . $page;
        // $cached_products = get_transient($transient_key);

        // if (false !== $cached_products) {
        //     wp_send_json_success($cached_products);
        //     return;
        // }

        $args = array(
            'post_type' => 'product',
            'posts_per_page' => $posts_per_page,
            'paged' => $page
        );
        $products = new WP_Query($args);
        $product_list = [];

        if ($products->have_posts()) {
            while ($products->have_posts()) {
                $products->the_post();
                $product_id = get_the_ID();
                $product = wc_get_product($product_id);

                $product_image = wp_get_attachment_image_url($product->get_image_id(), 'full');

                $product_list[] = array(
                    'id' => $product_id,
                    'name' => $product->get_name(),
                    'price' => $product->get_price(),
                    'url' => get_permalink($product_id),
                    'image' => $product_image ? $product_image : 'No Image Available'
                );
            }
            wp_reset_postdata();
        }

        $response_data = array(
            'products' => $product_list,
            'page' => $page,
            'total_pages' => $products->max_num_pages
        );

        // Store the results in a transient, expire after 1 hour
      //  set_transient($transient_key, $response_data, HOUR_IN_SECONDS);

        wp_send_json_success($response_data);
    } else {
        wp_send_json_error('WooCommerce is not active.');
    }
}

?>
