// Handle extension icon click
chrome.action.onClicked.addListener((tab) => {
  // Inject Turndown library and content script
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ["turndown.js"]
  }).then(() => {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["content.js"]
    }).then(() => {
      // Start highlighting mode
      chrome.tabs.sendMessage(tab.id, { action: "startHighlighting" });
    });
  }).catch(error => {
    console.error('Failed to inject scripts:', error);
  });
});
