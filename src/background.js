// Background script for Chrome extension
// Handle extension icon click

chrome.action.onClicked.addListener((tab) => {
  // Inject content script and start highlighting
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ["content.js"]
  }).then(() => {
    // Send message to start highlighting mode
    chrome.tabs.sendMessage(tab.id, { action: "startHighlighting" });
  }).catch(error => {
    console.error('Failed to inject content script:', error);
  });
});
