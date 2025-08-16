// Content script for copying elements as Markdown

function copyElementAsMarkdown() {
  // Require selection
  let el = window.getSelection()?.anchorNode?.parentElement;
  if (!el) {
    alert("No element selected.");
    return;
  }

  // TurndownService is already loaded via the injected script
  if (typeof TurndownService !== 'undefined') {
    let turndownService = new TurndownService();
    let markdown = turndownService.turndown(el.outerHTML);

    navigator.clipboard.writeText(markdown).then(() => {
      console.log("Copied as Markdown:", markdown);
    }).catch(err => {
      console.error("Failed to copy to clipboard:", err);
      alert("Failed to copy to clipboard");
    });
  } else {
    console.error("TurndownService not available");
    alert("Error: TurndownService not loaded");
  }
}

// Listen for messages from background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "copyAsMarkdown") {
    copyElementAsMarkdown();
    sendResponse({ success: true });
  }
});
