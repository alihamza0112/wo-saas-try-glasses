/**
 * External dependencies
 */
import { addFilter } from '@wordpress/hooks';
import { __ } from '@wordpress/i18n';
import { Dropdown } from '@wordpress/components';
import * as Woo from '@woocommerce/components';
import { Fragment } from '@wordpress/element';
import { Button } from '@wordpress/components';
import ProductList from "./main.jsx";
import GuideFor2D from "./guideFor2D.jsx"
import GuideFor3D from "./guideFor3D.jsx"
import FAQ from "./faq.jsx"
import ContactUs from "./contact.jsx"
import tryonConfig from './glassesConfig.js'
import axios from 'axios';

import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';

let Envirnment = 'production'
if (Envirnment === 'production') {
	console.log = () => { }
	console.error = () => { }
	console.debug = () => { }
}

import {
	QueryClient,
	QueryClientProvider,
	useQuery,
} from '@tanstack/react-query'
import BillingPage from './billing.jsx';


axios.defaults.headers.common['tryonGlassesAPI'] = `${tryonConfig.apiKey}`;
axios.defaults.headers.common['tryonGlassesAuthDomain'] = `${tryonConfig.authDomain}`;


const queryClient = new QueryClient()


const App = () => {

	const [currentPage, setCurrentPage] = useState('products'); // Use useState for state management

	const navigateTo = (page) => {
		setCurrentPage(page);
	}

	const redirectToSettings = () => {
		var baseURL = window.location.origin; // This will give you the root URL
		var newURL = baseURL + '/wp-admin/admin.php?page=wc-settings&tab=general&section=tryon_settings';
		console.log("Go to: " + newURL);
		window.open(newURL, '_blank'); // Opens the settings in a new tab
	};


	return (
		<div>
			{tryonConfig.apiKey ? (
				<div>
					<QueryClientProvider client={queryClient}>
						<div className="tryon-glasses">
							<div
								style={{
									textAlign: 'center',
									fontSize: '12px',
									color: '#333',
									margin: '10px 2px',
									padding: '5px',
									border: '1px solid #ccc',
									borderRadius: '5px',
									backgroundColor: '#f9f9f9',
								}}
							>
								Allowed file extensions: png, glb, gltf
								< br />
								Short Code for Button on Product Page: [virtual_try_button]
								<br />
								Watch Setup <a href="https://youtu.be/Ayp6dfInQPI" target="_blank" rel="noopener noreferrer">Video</a>
							</div>

							<nav>
								<h2 className="nav-tab-wrapper">
									<a href="#" className="nav-tab" onClick={() => navigateTo('products')}>Products</a>
									<a href="#" className="nav-tab" onClick={() => navigateTo('Guide for 2D')}>Guide for 2D</a>
									<a href="#" className="nav-tab" onClick={() => navigateTo('Guide for 3D')}>Guide for 3D</a>
									<a href="#" className="nav-tab" onClick={() => navigateTo('Subscription Plans')}>Subscription Plans</a>
									<a href="#" className="nav-tab" onClick={() => navigateTo('Contact Us')}>Contact Us</a>
									<a href="#" className="nav-tab" onClick={() => navigateTo('faq')}>FAQ</a>
								</h2>
							</nav>
							{currentPage === 'products' && <ProductList />}
							{currentPage === 'Guide for 2D' && <GuideFor2D />}
							{currentPage === 'Guide for 3D' && <GuideFor3D />}
							{currentPage === 'Subscription Plans' && <BillingPage />}
							{currentPage === 'Contact Us' && <ContactUs />}
							{currentPage === 'faq' && <FAQ />}
						</div>
					</QueryClientProvider>
				</div>
			) : (
				<div style={{ textAlign: "center", marginTop: "20%", maxWidth: "80%", marginLeft: "auto", marginRight: "auto" }}>
					To begin enjoying all the features of our app, simply visit the{" "}
					<a
						href="#"
						onClick={redirectToSettings} // Properly using camelCase for onClick
						style={{ color: "#0056b3", textDecoration: "underline", cursor: "pointer" }}
					>
						Settings
					</a>{" "}page and click on the <strong>Generate</strong> button to create your API key, then save your changes.
					Once you're finished, be sure to refresh the page. It's quick and easy!
				</div>
			)}
		</div>
	)
}

// Mount the React app to the DOM when the page is loaded
document.addEventListener('DOMContentLoaded', function() {
  const appContainer = document.getElementById('tryon-glasses-app');
  console.log('DOMContentLoaded event fired');
  
  if (appContainer) {
    console.log('Found app container, rendering React app');
    const root = createRoot(appContainer);
    root.render(<App />);
  } else {
    console.error('Could not find app container with ID "tryon-glasses-app"');
    // Try to find the container by alternative means
    const wrapDiv = document.querySelector('.wrap');
    if (wrapDiv) {
      console.log('Found .wrap div, creating app container');
      const newAppContainer = document.createElement('div');
      newAppContainer.id = 'tryon-glasses-app';
      wrapDiv.appendChild(newAppContainer);
      const root = createRoot(newAppContainer);
      root.render(<App />);
    }
  }
});

// Keep this for compatibility with existing code
addFilter('woocommerce_admin_pages_list', 'tryon-glasses', (pages) => {
	pages.push({
		container: App,
		path: '/tryon-glasses',
		breadcrumbs: [__('TryOn Glasses', 'tryon-glasses')],
		navArgs: {
			id: 'tryon-glasses',
		},
	});

	return pages;
});


