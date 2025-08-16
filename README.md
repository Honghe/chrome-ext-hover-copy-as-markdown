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

### Development Setup
1. Clone or download this repository
2. Install dependencies: `npm install`
3. Build the extension: `npm run build`
4. The built extension will be in the `dist/` folder

### Load in Chrome
1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top-right corner)
3. Click "Load unpacked" and select the `dist` folder
4. The extension icon will appear in your browser toolbar

### Development
- Run `npm run dev` for development with file watching
- Run `npm run build` for production build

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
├── src/
│   ├── background.js      # Extension icon click handler
│   └── content.js         # Main highlighting and copy functionality
├── dist/                 # Built extension (generated)
│   ├── background.js
│   ├── content.js
│   └── manifest.json
├── manifest.json         # Extension configuration
├── package.json          # Node.js dependencies and scripts
├── vite.config.js        # Vite build configuration
├── .gitignore            # Git ignore rules
└── README.md             # This file
```

## Development

- **Modern ES Modules**: Uses Vite for building and bundling
- **Hot Reload**: Development mode with file watching
- **TypeScript Support**: Ready for TypeScript if needed
- **Source Maps**: Debugging support with source maps
- **NPM Packages**: Uses npm package for Turndown instead of CDN

## Contributing

Pull requests are welcome! For major changes, please open an issue first.

## License

MIT
