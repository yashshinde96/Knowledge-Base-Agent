# 🧠 Knowledge Base Agent

An intelligent document analysis and question-answering application powered by Google Gemini AI. Upload your documents (PDF, TXT, Markdown) and get instant, accurate answers to your questions.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![React](https://img.shields.io/badge/React-18-blue.svg)
![AI](https://img.shields.io/badge/AI-Gemini%201.5%20Flash-orange.svg)

## ✨ Features

- 📄 **Multi-Format Support** - Upload PDF, TXT, and Markdown files
- 🤖 **AI-Powered Analysis** - Uses Google Gemini 1.5 Flash for intelligent responses
- 🔍 **Smart Search** - Advanced keyword extraction and relevance scoring
- 💬 **Interactive Chat** - Ask questions and get detailed answers with source citations
- 🌓 **Dark/Light Mode** - Toggle between themes with persistent preference
- 📱 **Fully Responsive** - Works seamlessly on mobile, tablet, and desktop
- 💾 **Local Storage** - Documents and preferences saved in browser
- 📋 **Copy to Clipboard** - Easy sharing of answers
- 🎯 **Source Citations** - See which documents answers come from

## 🚀 Quick Start

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for Tailwind CSS CDN and Google Gemini API)

### Installation

1. **Clone or download the repository:**
   ```bash
   git clone https://github.com/yourusername/knowledge-base-agent.git
   cd knowledge-base-agent
   ```

2. **Ensure all files are in the same directory:**
   ```
   project/
   ├── index.html
   ├── styles.css
   └── app.js
   ```

3. **Open `index.html` in your browser:**
   - Double-click the file, or
   - Right-click → Open with → Your browser, or
   - Use a local server (optional):
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx serve
     ```

4. **That's it!** No installation or build process required.

## 📖 How to Use

### 1. Getting Started
- Open the application and click **"Get Started"** on the landing page

### 2. Upload Documents
- Click the **"+"** button in the Documents panel
- Select one or more files (PDF, TXT, or MD)
- Wait for the upload progress to complete

### 3. Ask Questions
- Type your question in the input field
- Click **"Send"** or press **Enter**
- Get AI-generated answers with source citations

### 4. Example Questions
- "What are the main topics discussed?"
- "Summarize the key findings"
- "What skills are mentioned in the document?"
- "Tell me about [specific topic]"

## 🛠️ Technologies Used

### Frontend
- **React 18** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Babel Standalone** - JSX transformation in browser

### Libraries
- **PDF.js** - PDF text extraction
- **Lucide Icons** - Icon system (custom SVG implementation)

### AI/API
- **Google Gemini 1.5 Flash** - Advanced language model for document analysis
- **Generative Language API** - Google's AI API endpoint

### Storage
- **LocalStorage** - Browser-based storage for theme preferences

## 📁 File Structure

```
knowledge-base-agent/
│
├── index.html          # Main HTML structure
│   ├── Meta tags and viewport settings
│   ├── Tailwind CSS configuration
│   ├── External library imports
│   └── React root element
│
├── styles.css          # Custom CSS styles
│   ├── Animations (fade-in, spin, pulse)
│   ├── Custom scrollbar styles
│   ├── Dark mode support
│   ├── Responsive utilities
│   └── Component-specific styles
│
└── app.js              # React application logic
    ├── Icon components
    ├── State management
    ├── Gemini API integration
    ├── PDF processing
    ├── Document chunking
    ├── Smart answer generation
    └── UI components
```

## 🔧 Configuration

### API Keys

The application comes with built-in Gemini API keys. If you need to use your own:

1. Get a free API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Open `app.js`
3. Find the `GEMINI_API_KEY` constant
4. Replace with your API key:
   ```javascript
   const GEMINI_API_KEY = "YOUR_API_KEY_HERE";
   ```

### Customization

#### Change Theme Colors
Edit the Tailwind configuration in `index.html`:
```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: '#your-color',
        // Add custom colors
      }
    }
  }
}
```

#### Adjust Chunk Size
In `app.js`, modify the chunking parameters:
```javascript
const chunkText = (text, chunkSize = 800, overlap = 150) => {
  // Your preferred values
}
```

#### Change AI Temperature
In `app.js`, adjust the Gemini API settings:
```javascript
generationConfig: {
  temperature: 0.2,  // Lower = more focused, Higher = more creative
  maxOutputTokens: 2048,
}
```

## 🎨 Features in Detail

### Document Processing
- **PDF Support**: Extracts text from PDF files using PDF.js
- **Text Chunking**: Breaks documents into manageable chunks with overlap
- **Boilerplate Filtering**: Removes headers, footers, and metadata

### AI Analysis
- **Contextual Understanding**: Sends relevant chunks to Gemini AI
- **Smart Prompting**: Optimized prompts for accurate document analysis
- **Fallback System**: Local extraction if API fails

### Search & Retrieval
- **Keyword Extraction**: Removes stop words and stems terms
- **Relevance Scoring**: Ranks chunks by keyword matches
- **Multi-Document Support**: Searches across all uploaded documents

### User Interface
- **Beautiful Landing Page**: Gradient design with feature highlights
- **Responsive Layout**: Mobile-first design with breakpoints
- **Dark Mode**: Persistent theme preference
- **Loading States**: Visual feedback during processing

## 📱 Responsive Design

The application is optimized for:

- 📱 **Mobile Phones** (375px+)
  - Simplified header
  - Stacked layout
  - Touch-optimized buttons
  
- 📱 **Tablets** (768px+)
  - Two-column feature grid
  - Expanded chat area
  
- 💻 **Laptops/Desktops** (1024px+)
  - Full sidebar layout
  - Three-column features
  - Maximum information density

## 🐛 Troubleshooting

### Documents not uploading
- Check file format (PDF, TXT, or MD only)
- Ensure file is not corrupted
- Check browser console for errors

### No answers generated
- Verify internet connection (for Gemini API)
- Check if documents contain readable text
- Try asking more specific questions

### PDF text not extracted
- Ensure PDF contains selectable text (not scanned images)
- Try converting PDF to text format first
- Check browser console for PDF.js errors

### Dark mode not persisting
- Check if browser allows localStorage
- Clear browser cache and try again

## 🔒 Privacy & Security

- **Local Processing**: Documents are processed in your browser
- **No Data Upload**: Files are not uploaded to external servers
- **API Calls**: Only relevant text chunks are sent to Gemini API
- **LocalStorage**: Theme preferences stored locally in your browser

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Future Enhancements

- [ ] Support for more file formats (DOCX, XLSX)
- [ ] Vector database integration for better search
- [ ] Multi-language support
- [ ] Export chat history
- [ ] Document comparison features
- [ ] Batch question processing
- [ ] Custom AI model selection

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Google Gemini** - For the powerful AI capabilities
- **PDF.js** - For PDF text extraction
- **Tailwind CSS** - For the beautiful styling system
- **React** - For the UI framework

## 📧 Contact

For questions, suggestions, or issues:
- Create an issue on GitHub
- Email: your.email@example.com
- Twitter: @yourhandle

---

Made with ❤️ by [Your Name]

**Star ⭐ this repository if you found it helpful!**