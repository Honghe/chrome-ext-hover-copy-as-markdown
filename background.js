chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "copyAsMarkdown",
    title: "Copy element as Markdown",
    contexts: ["all"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "copyAsMarkdown") {
    // First inject Turndown library, then send message to content script
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["turndown.js"]
    }).then(() => {
      chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["content.js"]
      }).then(() => {
        chrome.tabs.sendMessage(tab.id, { action: "copyAsMarkdown" });
      });
    });
  }
});
