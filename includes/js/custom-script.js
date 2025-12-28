// Function to create and display a message box
function showMessage() {
    // Create a div element
    const messageBox = document.createElement('div');
    
    // Set styles for the message box
    messageBox.style.padding = '20px';
    messageBox.style.width = '60%';
    messageBox.style.backgroundColor = '#d6241e';
    messageBox.style.color = 'white';
    messageBox.style.borderRadius = '5px';
    messageBox.style.position = 'fixed'; // Fixed positioning
    messageBox.style.top = '20px'; // Distance from the top
    messageBox.style.left = '50%'; // Center horizontally
    messageBox.style.transform = 'translateX(-50%)'; // Center adjustment
    messageBox.style.zIndex = '9999'; // High z-index to appear on top
    
    // Set the message text
    messageBox.textContent = 'This plugin requires cURL to be enabled on your server. Using this plugin without meeting these requirements may result in unexpected behavior.';
    
    // Append the message box to the body
    document.body.appendChild(messageBox);
    
  

}

// Call the function to show the message
showMessage();