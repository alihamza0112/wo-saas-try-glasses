##### "Tryon Glasses plugin" Documentation v1.0

---

# Tryon Glasses plugin
---


**Created:** 9/18/2024  
**By:** Virtual Try
**Email:** [help@virtualtry.shop](mailto:help@virtualtry.shop)

---

Thank you for purchasing my plugin. If you have any questions beyond the scope of this help file, please feel free to email at help@virtualtry.shop. Thanks so much!

---

# User Guide

Welcome to the **TryOn Glasses** plugin! This guide will walk you through the installation, setup, and use of the plugin to enable a virtual try-on feature for glasses on your WooCommerce store.

Please visit our online documentation for a detailed video walkthrough: [Virtual Try Documentation](https://www.virtualtry.shop/en/woo_docs/).



---

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Introduction](#introduction)
3. [Features](#features)
4. [Installation](#installation)
5. [Plugin Setup](#plugin-setup)
6. [How to Use](#how-to-use)
7. [Folder Structure](#folder-structure)
8. [FAQs](#faqs)
9. [Support](#support)

---
##  Prerequisites

#### Setting Up Your Firebase Project

You can also read this article to create the firebase project [Article Link](https://docs.appmachine.com/app-details/firebase/create-firebase-project)

1. **Access the Firebase Console**:
   - Open [Firebase Console](https://console.firebase.google.com/).
   - Log in using your Google account.

2. **Create a New Project**:
   - Click "Add project".
   - Provide a project name (e.g., "My Firebase App").
   - Disable Google Analytics if desired by toggling it off.
   - Click "Create project".

3. **Initialize Firestore**:
   - Navigate to "Firestore Database" in the "Build" section.
  ![Firestore Image](https://i.imgur.com/MfpZlAt.png)
   - Click "Create database".
   - Select a mode (Test mode or Production mode) and a location for your data.
   - Click "Enable".

4. **Set Up Firebase Storage**:
   - Go to "Storage" in the "Build" section and click "Get started".
![Storage Image](https://i.imgur.com/BAG7ocj.png)
   - Follow the steps to configure Cloud Storage and set default rules.
   - Click "Done".

5. **Configure Your Environment**:

   - Click the gear icon next to **Project Overview**, then select **Project settings**.
   ![Image](https://i.imgur.com/odMd77z.jpeg)
   - Under **Your apps**, find the Firebase SDK snippet.
   - Select **Config** or scroll down to locate your `firebaseConfig` object.
   - If you haven’t configured your Firebase web project yet:
   ![alt text](https://i.imgur.com/1nUSOzT.png)
   - Register your app with a name.
   ![alt text](https://i.imgur.com/bzQ8XCt.png)
   - After registration, you will find the `firebaseConfig` object.
   ![alt text](https://i.imgur.com/ImnWDXg.png)
   - If your project is already registered, scroll down to find the `firebaseConfig` object.
   ![alt text](https://i.imgur.com/0NPw7dr.png)
   - Enter the configuration details in **Settings -> General Settings** under the **Virtual TryOn Glasses** tab.
   ![alt text](https://i.imgur.com/RTPjCbW.png)



6. **Allow cors for Storage Bucket**

Navigate to the [Google Cloud Console](https://console.cloud.google.com/). Here you'll see your project name and the Terminal button for Google Cloud Storage.
![Google Cloud Project](https://i.imgur.com/GEeRiIw.png)

After opening the terminal, click the pencil icon to launch the editor. This process might take some time, so please be patient.
![Open Editor](https://i.imgur.com/AHD1g26.png)

Create a new file named `cors.json` by clicking the "Create File" button. Populate the file with the following content:

```bash
[
  {
    "origin": ["*"],
    "method": ["GET"],
    "maxAgeSeconds": 3600
  }
]
```
![Create CORS JSON File](https://i.imgur.com/1BRiED4.png)

Once done, reopen the Terminal and run the command `gsutil cors set cors.json gs://your-bucket`. Note that you may need to run this command twice as Google Cloud sometimes fails to authenticate and returns an "Anonymous caller" error.

![Set CORS Configuration](https://i.imgur.com/wNFoZqE.png)

To find your bucket name, visit the [Firebase Console](https://console.firebase.google.com/), select your project, and navigate to Storage.

![Find Bucket Name](https://i.imgur.com/5B5voQ1.png)

Here's the final result:
![Final Result](https://i.imgur.com/uVuCf7I.png)

Once you've completed the steps above, you can now enjoy the virtual try-on feature.


## Introduction

**TryOn Glasses** is a WordPress plugin designed to enhance your WooCommerce store by adding a virtual try-on feature for glasses. Your customers can now use their device's camera to see how different glasses look on them before purchasing.

---

## Features

- Virtual try-on feature for glasses directly on the product page.
- Compatible with WooCommerce.
- Easy product selection for try-on activation.
- Allows uploading images and 3D models of glasses.
- Supports mobile and desktop browsers.

---

## Installation

To install the **TryOn Glasses** plugin, follow these steps:

1. **Download the Plugin**:
   - You can download the plugin from the codecayon

2. **Install via WordPress Admin**:
   - Go to your WordPress Admin Dashboard.
   - Navigate to **Plugins > Add New**.
   - Click on **Upload Plugin** at the top.
   - Choose the plugin ZIP file that you downloaded.
   - Click **Install Now**.

3. **Activate the Plugin**:
   - Once installed, click **Activate Plugin** to enable it on your site.

---

## Plugin Setup

### Step 1: Access the TryOn Glasses Settings
After activating the plugin, follow these steps to configure it. Moreover, do not forget to complete the [Prerequisites](#prerequisites).


1. Go to **WordPress Admin > Woocommerce -> TryOn Glasses**.
2. You will see the following submenus:
   - **Guide for 2d**: Instructions for uploading images.
   - **Guide for 3d**: Instructions for uploading  3D models.
   - **Products**: Choose products where the try-on feature will be enabled.
   -**Contact Us**: Information to Contact us.
   - **FAQ**: Frequently asked questions and guidance.

### Step 2: Upload Product Images or 3D Models
To upload the images or 3D models for try-on:

1. Go to **Woocommerce > TryOn Glasses > Products**.
2. Upload high-quality images or 3D models of your glasses by following the guidelines provided in the plugin.
3. Make sure the models or images align properly with user faces for the best experience.Please do not forget to read **Woocommerce > TryOn Glasses > Guide for 2d** and **TryOn Glasses > Guide for 3d**

### Step 3: Product Selection
To enable the virtual try-on feature for specific products:

1. Navigate to **Woocommerce > TryOn Glasses > Products**.
2. Click on the Uploaded Image or Model and Then click **Update Selection** Button.
3. Click **Save Changes**.



---

## How to Use

### On the Product Page

1. Once you have configured the plugin, visit any product page where the try-on feature is enabled.
2. A **Virtual Try On** button will appear under the product image.
3. When a customer clicks the **Virtual Try On** button, their camera will activate, and they can virtually try on the glasses.
4. Customers can also switch between available images.

## Folder Structure

Here’s a detailed overview of the folder structure for the project:

### 1. **Build Folder**

- **Description**: The `build` folder contains all the compiled files that are generated from the `src` folder, including both CSS and JavaScript.
- **Contents**:
  - **CSS Files**: These are the compiled styles used for the application’s frontend interface.
  - **JavaScript Files**: These are optimized and minified JavaScript files responsible for the functionality and interactivity of the site. They are ready for deployment and performance-optimized.

---

### 2. **Src (Source) Folder**

- **Description**: The `src` folder contains the core development files. These files include React components and PHP code that work together to provide the application's functionality.
  
- **Contents**:

#### **React Components**
  - The core application code, consisting of individual components that handle specific parts of the user interface and functionality.
  - **index.js**: The main file responsible for setting up and handling the navigation across the application’s pages.
  - **main.js**: This crucial file handles fetching product data and enabling the virtual try-on feature for users.
  - **faq.js**: Contains the FAQ section, providing users with answers to commonly asked questions.
  - **firebase.js**: Contains the Firebase configuration, used for integrating Firebase services such as authentication or database.
  - **contacts.js**: Handles the contact form and processes the email addresses submitted through the form.
  - **process.js**: This file is responsible for processing images for the virtual try-on functionality, ensuring that uploaded images are correctly formatted and displayed.

#### **PHP Files**
  - **tryon-glasses.php**: The main PHP file that imports and manages various functionalities for the virtual try-on feature.
  - **displayProducts.php**: Sends product information from the backend to the frontend JavaScript code.
  - **fetchURL.php**: Retrieves and sends the site URL to save the unique domain for tracking purposes.
  - **libsec.php**: Contains functions to encrypt and decrypt database credentials and sensitive information.
  - **settings.php**: Manages the database configuration and settings required for the application.
  - **setup.php**: Initializes the React application within the PHP environment, ensuring that both technologies work seamlessly together.
  - **verify.php** and **verifyLicense.php**: These files contain the logic to verify the purchase code, ensuring that only licensed users can access the app.
  - **virtualtryButton.php**: Generates the button for the virtual try-on feature, which is displayed on the frontend, allowing users to interact with it.

---

### 3. **Images Folder**

- **Location**: Inside the `src` folder.
- **Description**: This folder holds all the images required by the frontend, such as product images and any other visual assets used across the application.


---

## FAQs

### 1. Does the plugin work on mobile devices?
Yes, **TryOn Glasses** is compatible with both mobile and desktop devices, ensuring a seamless experience for all users.

### 2. Can I upload multiple models or images for one product?
Yes, you can upload multiple images and a single 3D models for a single product. Customers will be able to toggle between these options while trying on glasses.

### 3. What file formats are supported for 3D models?
The plugin supports **GLB** and **GLTF** file formats for 3D models.

### 4. I don’t see the Try On button. What should I do?
Ensure that:
- You have selected the product in the **Products** submenu.
- The images or 3D models have been uploaded correctly.
- The plugin is activated on the product page.

### 5. How do I get support if I encounter an issue?
For technical support or questions, please refer to the [Support](#support) section below.

---

## Support

If you encounter any issues or need help, please reach out to us:

**Need Assistance or Have Questions?**
If you have any questions or need assistance with our products, feel free to Mail us at help@virtualtry.shop. Please don't forget to include your store name in your message. We're here to help!

**Lacking the Right Visuals?**
If your virtual try-on experience is limited by the lack of appropriate PNG images or 3D models, don't hesitate to reach out. Our team is ready to provide personalized visuals tailored to your needs. Contact us today to request a customized quote and enhance your virtual try-on feature.

---

Thank you for using **TryOn Glasses**! We hope this plugin enhances the shopping experience for your customers. If you enjoy using it, please leave a review.