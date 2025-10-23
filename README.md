# Tab Summarizer - AI-Powered Browser Extension 🚀

A modern browser extension that displays all your open tabs and generates AI-powered summaries using Google's Gemini API.

## ✨ Features

- 🤖 **AI-Powered Summaries** - Uses Google Gemini 1.5 Flash (FREE API!)
- 🎨 **Dark Theme** - Modern, eye-friendly dark interface
- �️ **Click to Switch** - Click any tab to instantly switch to it
- ⚡ **Fast & Efficient** - Lightweight and responsive
- 🔄 **Refresh on Demand** - Update summaries with one click
- 💰 **100% FREE** - No credit card required!

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/7vignesh/tabextension.git
cd tabextension
```

### 2. Get Your FREE Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the generated API key

### 3. Configure the Extension

```bash
# Copy the example config file
cp config.example.js config.js

# Edit config.js and add your API key
# Replace 'YOUR_API_KEY_HERE' with your actual key
```

### 4. Install in Browser

#### Chrome:
1. Open `chrome://extensions/`
2. Enable **Developer Mode** (top-right toggle)
3. Click **"Load unpacked"**
4. Select the `proextension` folder

#### Edge:
1. Open `edge://extensions/`
2. Enable **Developer Mode** (left sidebar toggle)
3. Click **"Load unpacked"**
4. Select the `proextension` folder

### 5. Use It!

1. Click the extension icon in your toolbar
2. See all tabs with AI-generated summaries
3. Click any tab to switch to it instantly
4. Click "Refresh" to regenerate summaries

## 📁 Project Structure

```
proextension/
├── manifest.json          # Extension configuration
├── config.example.js      # Template for API configuration
├── config.js             # Your API key (gitignored)
├── popup.html            # Extension popup UI
├── popup.js              # Main logic and API integration
├── content.js            # Content script
├── README.md             # This file
├── SETUP.md              # Detailed setup guide
└── .gitignore            # Git ignore rules
```

## 🔧 Configuration

Edit `config.js` to customize:

| Option | Default | Description |
|--------|---------|-------------|
| `GEMINI_API_KEY` | `'YOUR_API_KEY_HERE'` | Your Google Gemini API key |
| `MODEL` | `'gemini-1.5-flash'` | AI model to use |
| `MAX_CONTENT_LENGTH` | `3000` | Characters sent to API |
| `MAX_SUMMARY_TOKENS` | `100` | Max tokens for response |

## 💡 How It Works

1. **Extract** - Gets visible text from each open tab
2. **Filter** - Removes navigation, ads, and UI elements
3. **Summarize** - Sends content to Gemini API
4. **Display** - Shows concise summaries in popup
5. **Switch** - Click to instantly switch tabs

## 🆓 API Costs

**Gemini 1.5 Flash is completely FREE!**

- ✅ No credit card required
- ✅ 15 requests per minute
- ✅ 1,500 requests per day
- ✅ Perfect for personal use

## 🛠️ Development

### Prerequisites
- Chrome or Edge browser
- Google account (for Gemini API)

### Local Development
1. Make changes to the code
2. Go to `chrome://extensions/`
3. Click reload icon on the extension
4. Test your changes

## 🐛 Troubleshooting

**"Please set your Gemini API key"**
- Make sure `config.js` exists with your API key
- Reload the extension

**"Could not generate summary"**
- Check internet connection
- Verify API key at https://makersuite.google.com/app/apikey
- Check free tier limits (15 requests/min)

**No summaries appearing**
- Some pages can't be accessed (chrome://, edge://)
- Try with regular web pages

## 🔒 Privacy & Security

⚠️ **IMPORTANT**:
- Your API key stays local in `config.js`
- Never commit `config.js` to Git (it's gitignored)
- Page content is sent to Google Gemini API
- No data is stored or logged by the extension

## 📝 License

MIT License - See [LICENSE](LICENSE) file for details

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## ⭐ Support

If you find this project helpful, please give it a ⭐!

## 📧 Contact

Have questions? Open an issue or reach out!

---

**Made with ❤️ using Google Gemini AI**

