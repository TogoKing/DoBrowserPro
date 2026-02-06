# Do Browser - AI Browser Automation Extension

A powerful Chrome extension for automating browser tasks with AI. **Free forever, no subscriptions, no credits.**

## 🌟 Features

- **AI-Powered Automation** : Describe tasks in plain English, let AI handle them
- **Browser Control** : Click, type, extract data, take screenshots, navigate
- **Privacy First** : All data stays local, no tracking
- **Free Forever** : No subscriptions, no credits, no hidden fees
- **Easy to Use** : Simple popup interface with real-time logging
- **Customizable** : Support for OpenAI, Anthropic, and local AI models

## 🚀 Installation

### From Source (Development)

1. **Clone or download this repository**
   ```bash
   git clone https://github.com/yourusername/do-browser-extension.git
   cd do-browser-extension
   ```

2. **Load in Chrome**
   - Open `chrome://extensions/`
   - Enable "Developer mode" (top right)
   - Click "Load unpacked"
   - Select the `do-browser-extension` folder

3. **Configure AI Provider**
   - Click the Do Browser icon
   - Click the settings gear icon
   - Choose your AI provider (OpenAI, Anthropic, or Local)
   - Enter your API key (if needed)
   - Click "Save Settings"

### From Chrome Web Store (Coming Soon)

Once published, you'll be able to install directly from the Chrome Web Store.

## 📖 Usage

### Basic Automation

1. Click the Do Browser icon in your toolbar
2. Enter a task description in the text area
3. Click "Run Automation"
4. Watch the logs to see what's happening
5. Results appear in the logs section

### Example Prompts

```
"Click the search button and type 'AI automation' then press Enter"
"Extract all links from this page"
"Scroll down and take a screenshot"
"Fill the email field with test@example.com"
"Navigate to google.com"
"Wait 3 seconds then click the first button"
```

### Supported Actions

- **Click** : `"Click the search button"`
- **Type** : `"Type 'hello' in the input field"`
- **Extract** : `"Extract all text from the page"`
- **Screenshot** : `"Take a screenshot"`
- **Navigate** : `"Go to google.com"`
- **Scroll** : `"Scroll down"`
- **Wait** : `"Wait 5 seconds"`

## ⚙️ Configuration

### AI Providers

#### OpenAI (GPT-4)
- Get API key from [platform.openai.com](https://platform.openai.com)
- Supports advanced reasoning and complex tasks
- Requires API credits

#### Anthropic (Claude)
- Get API key from [console.anthropic.com](https://console.anthropic.com)
- Excellent for understanding context
- Requires API credits

#### Local (Ollama)
- Download [Ollama](https://ollama.ai)
- Run: `ollama run llama2`
- Free, runs locally, no API key needed
- Requires more resources

## 📁 Project Structure

```
do-browser-extension/
├── manifest.json          # Extension configuration
├── popup.html            # Main UI
├── popup.css             # Styling
├── popup.js              # Popup logic
├── content.js            # Page automation logic
├── background.js         # Service worker
├── welcome.html          # Welcome page
├── images/               # Icons
│   ├── icon-16.png
│   ├── icon-48.png
│   └── icon-128.png
└── README.md             # This file
```

## 🔧 Development

### Project Setup

```bash
# No build step needed! This is a vanilla JavaScript extension.
# Just edit the files and reload in Chrome (Ctrl+R on the extensions page)
```

### File Descriptions

- **manifest.json** : Defines extension permissions and structure
- **popup.html/css/js** : User interface and controls
- **content.js** : Runs on web pages, performs automation
- **background.js** : Service worker for background tasks
- **welcome.html** : First-run welcome screen

### Adding New Features

1. **New Action Type** : Add to `parseAndExecutePrompt()` in `content.js`
2. **New UI Element** : Add to `popup.html` and style in `popup.css`
3. **New Setting** : Add to settings panel in `popup.html` and `popup.js`

## 🐛 Troubleshooting

### Extension not working on a page
- Some pages (like Chrome Web Store) don't allow content scripts
- Try on a regular website like google.com

### API key not saving
- Check browser console (F12) for errors
- Make sure you're using the correct API key format
- Try clearing extension storage and re-entering

### Automation not executing
- Check the logs for error messages
- Make sure the prompt is clear and specific
- Try simpler prompts first

### Performance issues
- Disable other extensions
- Close unnecessary tabs
- Use local AI model instead of API

## 📝 API Reference

### Content Script API

The extension injects helper functions into every page:

```javascript
// Click an element
window.doBrowser.click('.button-selector');

// Type text into an input
window.doBrowser.type('input[name="email"]', 'test@example.com');

// Extract text from an element
window.doBrowser.extract('.content');

// Get all matching elements
window.doBrowser.getAll('a'); // Returns array of link texts
```

## 🔒 Privacy & Security

- **No Data Collection** : We don't collect any data
- **Local Storage** : Settings stored locally in your browser
- **No Tracking** : No analytics, no telemetry
- **Open Source** : Code is transparent and auditable
- **API Keys** : Only sent to the AI provider you choose

## 📄 License

MIT License - Free to use, modify, and distribute.

## 🤝 Contributing

Contributions are welcome! 

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🎯 Roadmap

- [ ] Chrome Web Store publication
- [ ] Firefox extension support
- [ ] Advanced prompt engineering
- [ ] Workflow/macro recording
- [ ] Integration with more AI models
- [ ] Cloud sync for settings
- [ ] Keyboard shortcuts
- [ ] Dark/Light theme toggle

## 💬 Support

- **Issues** : Open an issue on GitHub
- **Discussions** : Use GitHub Discussions for questions
- **Email** : [your-email@example.com]

## ⭐ Show Your Support

If you find Do Browser useful, please:
- ⭐ Star this repository
- 🐛 Report bugs and suggest features
- 📢 Share with others
- 🤝 Contribute improvements

## 🙏 Acknowledgments

- Built with vanilla JavaScript (no frameworks)
- Inspired by browser automation tools
- Community feedback and contributions

---

**Do Browser** - Automate your browser with AI. Free forever. 🚀
