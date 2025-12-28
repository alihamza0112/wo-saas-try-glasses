## Billing API todo

-> Started working on it [X]
-> Have a simple collection LimitData and increase/decrease values with Firestore’s atomic field  [X]
-> Checks on server side : [X]
-> Write the function to get the current Plan from the firebase once we implemented the billing api on the server[X]
-> REMOVE THE SITEURL useQuery from the main.jsx and use tryonConfig.authDomain [X]
-> PUT URLs and API&Secret into environment variables on server side [X]
-> Make sure to rename the file firebase.config to something else [X]
-> Replace constant plan with Dynamic Plans from Firestore in upload and activate [X]


-> REPLACE Subscription Return URL on server [X]
-> Change webhook URL in the sandbox Configuration [X]
-> When there are no products instead of showing nothing, Show no products found. [X]
-> DO not show Upgrade button to the current Subscription Please... [X]

-> Remove all the console messages on Client. [X]


-> Change the Virtual try button [X]
-> Update the active limit constant on server later.[X]
----------------------------------------------------------------------
-> DeSelect the Images/Model on Plan upgrade or Downgrade. -> [Wrote the script will use later]
-> Delete the customer data on plugin Uninstall. -> [X] -> We store that to delete myself from plugin
-> Remove all the console messages on Server. [Later please]
-> API Key validation on the server side. [Remaining]
-> Add Rate Limit on the server side. [Remaining]
-> Change the Noproduction for the console.log in client code [X]
----------------------------------------------------------------------

-> Do not forget to change the URL in delete Product in php file [X]
-> Change localhost and ngroks on server side and on client side [X]




## Proxy server todo

-> Php Hardcode API key and database Rules to prevent Abuse [X]
-> Code cleaning i believe 

# Todo

-> Add the Image Fix code when the Image is Uploaded. [X]
-> Fix the 3d Model and differenciate the extensions of the files [X]
-> Add the loading Screens [X]
-> Add toast to display the messages ["i think no need"]
-> A thumbnail for 3d Model [X]
-> Fixing Pagination [X]
-> Fix the Paths And Name of Extension 
-> Add API Secrets to the APIACCESS_TOKEN [X]
-> maybe encrypt the Javascript code where we are calling the function [X]
-> Fix sometimes the .data not found [X]
-> add ReadMe as well for .env [X]
-> Perform Code cleaning and Weite Documentation.[X]
-> Changelog.txt add as well [X]


Remove firebase with packages [X]
remove ajax thing [X]

Remove Unused Code 
Make sure to put url at 2 places for the app to work
Add toast to display the messages


->  Add billing Page
->  Change id of the Virtual try button
-> Add margin to virtual try button


--- Today Task ---
-> Write the User documentation  [X]
-> Write the Developer Documentation [X]
-> Fix the HTML made for Publishing [X]
-> Add Support Email in the Code as well [x]
-> Make the Images for the Upload [X]
-> Add filesize and the supported formats [X]
-> Refactor the Entire Code for Distribution [X]
-> Remove console.logs as well [X]
-> return false from licese verification [x] 
-> What about the Cors... if they setup their own firebase server [X]



 
    add license and changelog acccording to this https://woocommerce.com/document/create-a-plugin/#section-3

    Add readme and valide using the wordpress validator https://wordpress.org/plugins/developers/

    If your plugin creates a front-end output, we recommend to having a templating engine in place so users can create custom template files in their theme’s WooCommerce folder to overwrite the plugin’s template files.

    Plugin Directory name should be 'tryon-glasses'
    REMOVE CODECAYON PURCHASE THING
    REMOVE BILLING WHEN Submitting
    USE cache for wordpress product fetch http://codex.wordpress.org/Transients_API
    Some nice things https://developer.wordpress.org/plugins/plugin-basics/best-practices/
    Uninstall.php if needed

Some important things to do
    -> is_admin wrap the code [X]
    -> Upon uninstallation, a plugin should prompt a user that it will be deleting its data and receive a confirmation that the user is okay with deleting the data before doing so and a plugin should also allow the user the option to keep the data upon uninstallation. [X]
    -> Documentation rakhni kidr hai - Imp  [X]

    you have to include a documentation into your main zip. and the documentation can be a html or a PDF within a documentation folder
    
    -> follow the documentation template as well later on for code canyon [X]
    -> Remove Billing  [X]
    -> Add readme.me for wordpress as that gets removed lols [X]
    -> Create uninstall.php file 
 

-> Once the Extension is Deactivated delete everything

# TryOn Glasses

A WooCommmerce Extension inspired by [Create Woo Extension](https://github.com/woocommerce/woocommerce/blob/trunk/packages/js/create-woo-extension/README.md).

## Getting Started

### Prerequisites

-   [NPM](https://www.npmjs.com/)
-   [Composer](https://getcomposer.org/download/)
-   [wp-env](https://developer.wordpress.org/block-editor/reference-guides/packages/packages-env/)

### Installation and Build

```
npm install
npm run build
wp-env start
npm start
```

### to Update version

update changelog.txt
update version inside tryonglasses header.

## to create new version
Look at the `package.json` for the wp-scripts to create workpress envirnment

Visit the added page at http://localhost:8888/wp-admin/admin.php?page=wc-admin&path=%2Fexample.
