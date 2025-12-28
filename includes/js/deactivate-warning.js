jQuery(document).ready(function($) {
    // Target the deactivate link specifically for the TryOn Glasses plugin
    $('tr[data-slug="tryon-glasses"] .deactivate a').click(function(e) {
        var confirmDeactivation = confirm("Deactivating the plugin keeps your data for later use. Uninstalling will remove all data. Continue?");
        if (!confirmDeactivation) {
            e.preventDefault(); // Stop deactivation if the user cancels
        }
    });
});
