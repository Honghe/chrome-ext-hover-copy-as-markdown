// Content script for hover element highlighting and copying as Markdown

class ElementHighlighter {
  constructor() {
    this.isActive = false;
    this.overlay = null;
    this.currentElement = null;
    this.boundHandlers = {
      mouseMove: this.handleMouseMove.bind(this),
      click: this.handleClick.bind(this),
      keyDown: this.handleKeyDown.bind(this),
      contextMenu: this.handleContextMenu.bind(this)
    };
  }

  start() {
    if (this.isActive) return;
    
    this.isActive = true;
    this.createOverlay();
    this.addEventListeners();
    document.body.style.cursor = 'crosshair';
    
    // Show instruction
    this.showInstruction();
  }

  stop() {
    if (!this.isActive) return;
    
    this.isActive = false;
    this.removeEventListeners();
    this.removeOverlay();
    document.body.style.cursor = '';
    this.hideInstruction();
  }

  createOverlay() {
    this.overlay = document.createElement('div');
    this.overlay.id = 'chrome-ext-highlight-overlay';
    this.overlay.style.cssText = `
      position: absolute;
      background: rgba(29, 155, 240, 0.3);
      border: 2px solid #1d9bf0;
      pointer-events: none;
      z-index: 999999;
      box-sizing: border-box;
      display: none;
    `;
    document.body.appendChild(this.overlay);
  }

  removeOverlay() {
    if (this.overlay) {
      this.overlay.remove();
      this.overlay = null;
    }
  }

  showInstruction() {
    this.instruction = document.createElement('div');
    this.instruction.id = 'chrome-ext-instruction';
    this.instruction.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #333;
      color: white;
      padding: 10px 15px;
      border-radius: 5px;
      font-family: Arial, sans-serif;
      font-size: 14px;
      z-index: 1000000;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    `;
    this.instruction.textContent = 'Hover to highlight elements, right-click to copy as Markdown, ESC to exit';
    document.body.appendChild(this.instruction);
  }

  hideInstruction() {
    if (this.instruction) {
      this.instruction.remove();
      this.instruction = null;
    }
  }

  addEventListeners() {
    document.addEventListener('mousemove', this.boundHandlers.mouseMove);
    document.addEventListener('click', this.boundHandlers.click, true);
    document.addEventListener('keydown', this.boundHandlers.keyDown);
    document.addEventListener('contextmenu', this.boundHandlers.contextMenu);
  }

  removeEventListeners() {
    document.removeEventListener('mousemove', this.boundHandlers.mouseMove);
    document.removeEventListener('click', this.boundHandlers.click, true);
    document.removeEventListener('keydown', this.boundHandlers.keyDown);
    document.removeEventListener('contextmenu', this.boundHandlers.contextMenu);
  }

  handleMouseMove(e) {
    if (!this.isActive) return;
    
    const element = e.target;
    
    // Skip our own overlay and instruction
    if (element === this.overlay || 
        element.closest('#chrome-ext-instruction')) {
      return;
    }

    this.highlightElement(element);
    this.currentElement = element;
  }

  handleClick(e) {
    if (!this.isActive) return;
    e.preventDefault();
    e.stopPropagation();
  }

  handleKeyDown(e) {
    if (!this.isActive) return;
    
    if (e.key === 'Escape') {
      e.preventDefault();
      this.stop();
    }
  }

  handleContextMenu(e) {
    if (!this.isActive) return;
    
    e.preventDefault();
    e.stopPropagation();
    
    if (this.currentElement) {
      this.copyElementAsMarkdown();
    }
  }

  highlightElement(element) {
    const rect = element.getBoundingClientRect();
    const scrollX = window.pageXOffset || document.documentElement.scrollLeft;
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    
    this.overlay.style.display = 'block';
    this.overlay.style.left = (rect.left + scrollX) + 'px';
    this.overlay.style.top = (rect.top + scrollY) + 'px';
    this.overlay.style.width = rect.width + 'px';
    this.overlay.style.height = rect.height + 'px';
  }

  copyElementAsMarkdown() {
    if (!this.currentElement) {
      alert("No element selected.");
      return;
    }

    // TurndownService is already loaded via the injected script
    if (typeof TurndownService !== 'undefined') {
      try {
        let turndownService = new TurndownService({
            hr: '---',
            headingStyle: 'atx',
            bulletListMarker: '-',
            codeBlockStyle: 'fenced'
        });
        let markdown = turndownService.turndown(this.currentElement.outerHTML);

        navigator.clipboard.writeText(markdown).then(() => {
          console.log("Copied as Markdown:", markdown);
          this.showSuccessMessage();
        }).catch(err => {
          console.error("Failed to copy to clipboard:", err);
          alert("Failed to copy to clipboard");
        });
      } catch (error) {
        console.error("Error converting to markdown:", error);
        alert("Error converting to markdown");
      }
    } else {
      console.error("TurndownService not available");
      alert("Error: TurndownService not loaded");
    }
  }

  showSuccessMessage() {
    const successMsg = document.createElement('div');
    successMsg.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      background: #4CAF50;
      color: white;
      padding: 10px 20px;
      border-radius: 5px;
      font-family: Arial, sans-serif;
      font-size: 14px;
      z-index: 1000002;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    `;
    successMsg.textContent = 'Element copied as Markdown!';
    document.body.appendChild(successMsg);

    setTimeout(() => {
      successMsg.remove();
    }, 2000);
  }
}

// Global highlighter instance
let highlighter = null;

// Listen for messages from background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "startHighlighting") {
    if (!highlighter) {
      highlighter = new ElementHighlighter();
    }
    highlighter.start();
    sendResponse({ success: true });
  } else if (request.action === "stopHighlighting") {
    if (highlighter) {
      highlighter.stop();
    }
    sendResponse({ success: true });
  }
});
