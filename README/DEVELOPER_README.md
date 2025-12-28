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


# Developers Guide

This guide outlines how to set up and run your WordPress plugin or development environment with essential prerequisites, installation instructions, and tips for running the environment smoothly.

Please visit our **online documentation** for a detailed **video walkthrough**: [Virtual Try Documentation](https://www.virtualtry.shop/en/woo_docs/).



## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation and Build Steps](#installation-and-build-steps)
3. [Understanding the Commands](#understanding-the-commands)
4. [Accessing the Admin Page](#accessing-the-admin-page)
5. [Folder Structure](#folder-structure)
6. [Troubleshooting](#troubleshooting)
7. [Contact Us](#contact-us)


## Prerequisites

Before setting up your development environment, ensure the following tools are installed:

- **PNPM** (Performant Node Package Manager): Manages dependencies and runs build commands for JavaScript projects.
  ```bash
  npm install -g pnpm
  ```

  Here's how you can update the "Prerequisites" section to include Docker:



- **Docker**: Containerizes your application, ensuring consistency across different environments.
  - Download and install Docker from [here](https://www.docker.com/products/docker-desktop).
  - After installation, ensure Docker is running properly by executing the following command:
    ```bash
    docker --version
    ```



- **Composer**: Manages dependencies for PHP, commonly used in WordPress.
  ```bash
  php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
  php composer-setup.php
  php -r "unlink('composer-setup.php');"
  ```

- **wp-env**: Automates the setup of a WordPress development environment.
  ```bash
  pnpm install -g @wordpress/env
  ```

Additionally, you'll need a Firebase project for this plugin. Follow the steps below to set up one:

## Setting Up Your Firebase Project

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


## Installation and Build Steps

Once all the prerequisites are installed, follow these steps to install, build, and run the environment:

1. **Install Project Dependencies**

    Navigate to the root directory of your project and install the necessary dependencies using PNPM:
    ```bash
    pnpm install
    ```

    This command will read the `package.json` file and install all the required Node.js modules that the project relies on.

2. **Build the Project**

    After installing dependencies, you need to compile and build the project files. Run the following command:
    ```bash
    pnpm run build
    ```

    This command processes your source files and bundles them into static files ready to be served on a website.

3. **Start the wp-env Environment**

    Use wp-env to start a local WordPress instance. This command creates a local environment and installs WordPress automatically. It starts the environment as defined in the `.wp-env.json` configuration file.
    ```bash
    wp-env start
    ```

    This will spin up your WordPress environment at `http://localhost:8888`.

4. **Start Development Mode**

    For live reloading and easier debugging during development, start the project in watch mode with the following command:
    ```bash
    pnpm start
    ```

    This will watch for any changes you make to the code and recompile automatically, saving you from manually rebuilding each time.

---

## Understanding the Commands

### `pnpm install`
This installs all dependencies listed in your `package.json` file. These dependencies include any JavaScript libraries, build tools, and plugins necessary for your project.

### `pnpm run build`
This command bundles and compiles your assets, such as JavaScript and CSS, into distributable files. Typically, this step is required before you can run the project in production mode.

### `wp-env start`
This starts the local WordPress environment defined in your `.wp-env.json` configuration file. It sets up Docker containers to run WordPress, MySQL, and other services, making it easy to develop without configuring these services manually.

### `pnpm start`
This command runs the project in watch mode, where any changes you make to the code will automatically be compiled and reflected in the local environment. It is commonly used for development to save time on rebuilding the project manually.

---

## Accessing the Admin Page

Once the environment is up and running, you can access the WordPress admin page where your custom page or plugin will be displayed.

1. Open a web browser and go to:
```http://localhost:8888/wp-admin/admin.php?page=wc-admin&path=%2Fexample```


This will take you to the specific page inside the WordPress admin dashboard where your custom plugin or functionality is added.

2. Use the default WordPress credentials to log in:
- **Username**: `admin`
- **Password**: `password`

You can configure this in the `.wp-env.json` file if needed.

---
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

#### **PHP Files**2q-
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


## Troubleshooting

### Common Issues

1. **Port 8888 already in use**: 
 If another application is using port 8888, wp-env will fail to start. You can change the default port by modifying the `.wp-env.json` file to use a different port:
 ```json
 {
   "core": {
     "port": 8889
   }
 }
 ```

2. **PNPM errors related to node version**: 
 Ensure that your Node.js version matches the version specified in the `.nvmrc` file or `package.json`. If not, use [nvm](https://github.com/nvm-sh/nvm) to manage Node versions:
 ```bash
 nvm use
 ```

3. **Composer not found**: 
 Ensure that Composer is installed globally. You can verify by running:
 ```bash
 composer --version
 ```

4. **Database connection errors**:
 If MySQL is not running or you encounter database connection issues, restart wp-env:
 ```bash
 wp-env stop
 wp-env start
 ```

### Resetting the Environment

If you encounter issues that cannot be resolved, you can reset the environment:
```bash
wp-env destroy
wp-env start
```

---


## Contact Us

**Need Assistance or Have Questions?**
If you have any questions or need assistance with our products, feel free to Mail us at help@virtualtry.shop. Please don't forget to include your store name in your message. We're here to help!

**Lacking the Right Visuals?**
If your virtual try-on experience is limited by the lack of appropriate PNG images or 3D models, don't hesitate to reach out. Our team is ready to provide personalized visuals tailored to your needs. Contact us today to request a customized quote and enhance your virtual try-on feature.