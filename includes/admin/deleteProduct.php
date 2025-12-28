<?php 

function tryon_glasses_product_deleted_action($post_id)
{
        // Your custom logic when a product is deleted
        $urls = get_site_urls();

        $params = http_build_query([
            'site' => $urls,
            'productId' => $post_id
        ]);

        // Build the full URL with query parameters
        $url = 'https://virtual-proxy.vercel.app/deleteProduct?' . $params;

        // Initialize cURL session
        $ch = curl_init();
        
        // Set cURL options
        curl_setopt($ch, CURLOPT_URL, $url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_HEADER, false);

        // Execute the cURL session
        curl_exec($ch);

        // Close the cURL session
        curl_close($ch);
    
}


?>
