# Chrome Extension: Copy Element as Markdown

A Chrome extension that allows you to visually select and copy any HTML element from a webpage as Markdown format with an intuitive hover-highlighting interface.

## Features

- 🎯 **Visual Element Selection**: Chrome DevTools-style highlighting when hovering over elements
- 📋 **Direct Copy**: Right-click highlighted elements to instantly copy as Markdown
- ⌨️ **Keyboard Shortcuts**: Press ESC to exit highlighting mode
- 🔄 **Smart Conversion**: Uses Turndown.js library for accurate HTML-to-Markdown conversion
- 🎨 **Clean Interface**: Non-intrusive overlay with clear visual feedback
- 📦 **Offline Ready**: Bundled with local Turndown.js library (no CDN dependencies)

## How It Works

1. **Click the extension icon** in your browser toolbar to activate highlighting mode
2. **Hover over any element** on the webpage to see it highlighted with a blue border
3. **Right-click the highlighted element** to instantly copy it as Markdown
4. **Press ESC** to exit highlighting mode

## Installation

### From Source
1. Clone or download this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top-right corner)
4. Click "Load unpacked" and select the extension folder
5. The extension icon will appear in your browser toolbar

## Usage Examples

- **Copy blog posts**: Select article content and convert to Markdown for documentation
- **Extract code blocks**: Copy syntax-highlighted code from tutorials
- **Save formatted content**: Preserve heading structure, lists, and links
- **Documentation workflow**: Quickly extract and format web content for README files

## Technical Details

- **Manifest Version**: 3 (latest Chrome extension standard)
- **Permissions**: `activeTab`, `scripting`, `clipboardWrite`
- **Libraries**: Turndown.js for HTML-to-Markdown conversion
- **Architecture**: Background script + Content script injection

## File Structure

```
├── manifest.json       # Extension configuration
├── background.js       # Extension icon click handler
├── content.js         # Main highlighting and copy functionality
├── turndown.js        # HTML-to-Markdown conversion library
└── README.md          # This file
```

## Contributing

Pull requests are welcome! For major changes, please open an issue first.

## License

MIT
