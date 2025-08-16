// Background script for Chrome extension
// Handle extension icon click

chrome.action.onClicked.addListener((tab) => {
  // Content script is already loaded via manifest.json
  // Just send message to start highlighting mode
  chrome.tabs.sendMessage(tab.id, { action: "startHighlighting" }).catch(error => {
    console.error('Failed to send message to content script:', error);
  });
});
