# AI Companion Project

An interactive AI companion application featuring a chat interface integrated with a realistic 3D speaking avatar powered by HeadTTS technology.

## Overview

This project combines modern web technologies with advanced text-to-speech and 3D avatar rendering to create an engaging AI companion experience. Users can have natural conversations with an AI through a clean chat interface, and responses are automatically spoken by a 3D avatar with realistic lip-sync animation.

## How It Works

The application consists of two main components that work together:

### Frontend (React Application)

- **Location**: `frontend/` directory
- **Technology**: React 18 with Vite build system
- **Purpose**: Provides the chat interface and manages user interactions
- **Features**:
  - Clean, responsive chat UI
  - Message history and conversation management
  - Integration with Gemini AI API
  - Embedded iframe displaying the avatar

### Avatar Engine (HeadTTS System)

- **Location**: `avatar-engine/` directory
- **Technology**: HeadTTS with Three.js and TalkingHead library
- **Purpose**: Renders the 3D avatar and handles text-to-speech conversion
- **Features**:
  - Realistic 3D avatar model (Julia)
  - Text-to-speech synthesis with natural voice
  - Lip-sync animation synchronized with speech
  - Audio playback with browser audio context management

### Communication Flow

1. User types a message in the chat interface
2. Message is sent to Gemini AI API for processing
3. AI generates a response
4. Response text is sent to the avatar engine via postMessage API
5. Avatar engine converts text to speech and animates the avatar
6. User sees the avatar speaking the AI response

## Architecture

```
┌─────────────────┐    HTTP     ┌─────────────────┐
│   Frontend      │────────────▶│   Gemini API    │
│   (Port 3000)   │             │                 │
│                 │             └─────────────────┘
│  ┌────────────┐ │
│  │   Iframe   │ │    postMessage
│  │ Avatar     │◀├─────────────────────────────┐
│  │ Display    │ │                             │
│  └────────────┘ │                             ▼
└─────────────────┘                   ┌─────────────────┐
                                      │ Avatar Engine   │
                                      │ (Port 8080)     │
                                      │                 │
                                      │  ┌────────────┐ │
                                      │  │ 3D Avatar  │ │
                                      │  │  + TTS     │ │
                                      │  └────────────┘ │
                                      └─────────────────┘
```

## Features

### Core Functionality

- **Real-time Chat**: Instant messaging with AI responses
- **3D Avatar**: Realistic character with facial expressions
- **Text-to-Speech**: Natural voice synthesis
- **Lip-sync Animation**: Mouth movements synchronized with speech
- **Audio Playback**: High-quality audio output
- **Cross-Origin Communication**: Secure iframe communication

### User Experience

- **Responsive Design**: Works on desktop and mobile devices
- **Clean Interface**: Minimalist chat UI focused on conversation
- **Automatic Speech**: No manual controls needed - avatar speaks automatically
- **Theme Support**: Dark/light mode capabilities
- **Conversation History**: Previous messages are preserved

### Technical Features

- **Browser Audio Management**: Handles audio context and autoplay restrictions
- **Error Handling**: Graceful fallbacks for network issues
- **Performance Optimized**: Fast loading and efficient resource usage
- **Production Ready**: Optimized build process for deployment

## Setup and Installation

### Prerequisites

- Node.js 18 or higher
- Python 3.7 or higher
- Modern web browser (Chrome, Firefox, Safari)
- Internet connection for Gemini API

### Installation

1. **Clone or navigate to the project directory**

   ```bash
   cd ai-companion-project
   ```

2. **Install frontend dependencies**

   ```bash
   cd frontend
   npm install
   ```

3. **Configure API (optional)**
   - Edit `frontend/src/config/api.js` if using a different Gemini API endpoint
   - Default configuration should work for most users

### Running the Application

The application requires two servers running simultaneously:

#### Option 1: Automated Startup (Recommended)

```bash
# From project root directory
./scripts/start-dev.sh
```

#### Option 2: Manual Startup

**Terminal 1 - Avatar Engine:**

```bash
cd avatar-engine
python3 -m http.server 8080
```

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

### Access the Application

Open your web browser and navigate to: `http://localhost:3000`

## Usage

1. **Start the servers** using one of the methods above
2. **Open the application** in your web browser
3. **Wait for initialization** (about 3 seconds for audio setup)
4. **Type a message** in the chat input field
5. **Press Enter or click Send**
6. **Watch the avatar** speak the AI response

### Tips for Best Experience

- Click anywhere on the page if audio doesn't start automatically
- Wait a moment after the first message for the avatar to load
- Ensure both servers are running (check terminal output)
- Use a modern browser for best performance

## Configuration

### Frontend Configuration

Key files for customization:

- **`frontend/src/config/api.js`**: Gemini API endpoint and settings
- **`frontend/src/App.css`**: Styling and layout adjustments
- **`frontend/src/contexts/ThemeContext.jsx`**: Theme management

### Avatar Configuration

Key files for avatar customization:

- **`avatar-engine/index.html`**: Avatar settings and person configuration
- **`avatar-engine/avatars/`**: 3D model files (.glb format)
- **`avatar-engine/voices/`**: Voice model files (.bin format)
- **`avatar-engine/dictionaries/`**: Pronunciation dictionaries

### Adding New Avatars

1. Place the .glb model file in `avatar-engine/avatars/`
2. Add voice file to `avatar-engine/voices/`
3. Update the `persons` object in `avatar-engine/index.html`

## Project Structure

```
ai-companion-project/
├── frontend/                    # React application
│   ├── src/
│   │   ├── components/         # UI components
│   │   ├── config/            # API configuration
│   │   ├── contexts/          # React contexts
│   │   ├── services/          # Business logic
│   │   └── ...
│   ├── docs/                  # Frontend documentation
│   └── package.json
├── avatar-engine/              # HeadTTS avatar system
│   ├── avatars/               # 3D models
│   ├── voices/                # Voice files
│   ├── dictionaries/          # Pronunciation data
│   ├── modules/               # Core HeadTTS modules
│   └── index.html
├── scripts/                    # Automation scripts
├── docs/                       # Project documentation
└── README.md
```

## Improvements and Optimizations

### Performance Improvements

- **Reduced bundle size**: Frontend source code optimized to ~48KB
- **Faster loading**: Avatar engine reduced from 115MB to 8MB
- **Optimized dependencies**: Removed unnecessary packages
- **Efficient communication**: Streamlined postMessage API usage

### Code Quality Improvements

- **Better organization**: Clear separation of frontend and avatar components
- **Consistent naming**: Professional directory and file naming conventions
- **Documentation**: Comprehensive guides and inline comments
- **Error handling**: Improved error management and user feedback

### User Experience Improvements

- **Automatic operation**: No manual controls needed for speech
- **Faster response times**: Optimized initialization and retry logic
- **Better audio handling**: Improved browser audio context management
- **Responsive design**: Works across different screen sizes

### Technical Improvements

- **Cross-origin security**: Proper postMessage implementation
- **Browser compatibility**: Works with modern browsers
- **Production readiness**: Optimized build process
- **Maintainability**: Clean, well-organized codebase

## Troubleshooting

### Common Issues

**"File not found" or 404 errors**

- Ensure both servers are running on correct ports
- Check that you're accessing `http://localhost:3000`
- Verify avatar engine is serving from `avatar-engine/` directory

**Avatar not speaking**

- Click anywhere on the page to enable audio
- Wait 3 seconds after page load for audio initialization
- Check browser console for audio context errors

**Slow performance**

- Close other browser tabs and applications
- Ensure stable internet connection
- Check system resources (RAM, CPU)

**Audio not working**

- Check browser audio permissions
- Try refreshing the page
- Ensure speakers/headphones are connected

### Server Issues

**Port already in use**

```bash
# Find process using port
lsof -i:8080
lsof -i:3000

# Kill the process
kill -9 <process_id>
```

**Dependencies not installed**

```bash
cd frontend
rm -rf node_modules
npm install
```

### Browser Console Debugging

- Open browser developer tools (F12)
- Check Console tab for error messages
- Look for network errors in Network tab
- Verify both servers are responding

## Development

### Adding New Features

1. **Frontend features**: Add to `frontend/src/components/` or `frontend/src/services/`
2. **Avatar features**: Modify `avatar-engine/index.html` or add to `avatar-engine/modules/`
3. **API integration**: Update `frontend/src/config/api.js`

### Building for Production

```bash
cd frontend
npm run build
```

This creates optimized files in `frontend/dist/` ready for deployment.

### Testing

- Test both servers are running
- Verify chat functionality
- Check avatar speech and animation
- Test on different browsers and devices

## Deployment

### Frontend Deployment

1. Build the frontend: `cd frontend && npm run build`
2. Upload `frontend/dist/` contents to your web server
3. Configure server to serve static files

### Avatar Engine Deployment

1. Upload entire `avatar-engine/` directory to your web server
2. Ensure server can serve static files
3. Update iframe src in frontend to point to deployed avatar engine

### Production Configuration

- Update API endpoints in production
- Configure proper CORS settings
- Set up proper error handling
- Consider CDN for static assets

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project combines multiple technologies:

- HeadTTS: MIT License
- TalkingHead: MIT License
- React: MIT License
- Three.js: MIT License

## Credits

- **HeadTTS**: Text-to-speech and lip-sync engine
- **TalkingHead**: 3D avatar rendering library
- **Gemini API**: AI conversation engine by Google
- **Ready Player Me**: 3D avatar models
- **React**: Frontend framework
- **Vite**: Build tool and development server

## Support

For issues and questions:

1. Check this README and troubleshooting section
2. Review browser console for error messages
3. Ensure both servers are running correctly
4. Check network connectivity
5. Verify browser compatibility

## Version History

- **v1.0.0**: Initial release with React frontend and HeadTTS avatar integration
- Optimized performance and improved user experience
- Added comprehensive documentation and automation scripts
- Production-ready deployment configuration

## 🚀 Features

- ✅ **AI Chat Interface** - Clean, modern chat UI with conversation history
- ✅ **Gemini API Integration** - Powered by Google's Gemini AI
- ✅ **3D Speaking Avatar** - Realistic Julia avatar with lip-sync
- ✅ **Automatic Speech** - Avatar speaks AI responses automatically
- ✅ **Cross-Origin Communication** - Secure postMessage API
- ✅ **Dark/Light Theme** - Theme switching support
- ✅ **Responsive Design** - Works on all screen sizes
- ✅ **Production Ready** - Optimized and lightweight

## 🛠️ Tech Stack

### Frontend

- **Framework**: React 18 + Vite 5.4
- **Language**: JavaScript (ES6+)
- **Styling**: CSS3 with modern features
- **API**: Gemini AI (REST API)

### Avatar Engine

- **TTS**: HeadTTS with Kokoro model
- **3D**: TalkingHead library (Three.js)
- **Avatar**: Ready Player Me (Julia model)
- **Voice**: af_bella (female voice)
- **Language**: English (en-us)

## 📦 Installation

### Prerequisites

- Node.js 18+ and npm
- Python 3.7+
- Modern web browser (Chrome, Firefox, Safari)

### Setup

1. **Clone/Navigate to project**

   ```bash
   cd ai-companion-project
   ```

2. **Install frontend dependencies**

   ```bash
   cd frontend
   npm install
   ```

3. **Configure API** (Optional)
   - Copy `.env.example` to `.env`
   - Add your Gemini API endpoint if different

## 🚀 Running the Application

You need to run **two servers** simultaneously:

### Terminal 1: Avatar Engine (Port 8080)

```bash
cd avatar-engine
python3 -m http.server 8080
```

### Terminal 2: Frontend (Port 3000)

```bash
cd frontend
npm run dev
```

### Access the Application

Open your browser and visit: **http://localhost:3000**

## 🎯 How It Works

```
┌─────────────────────────────────────────┐
│   Frontend (React App)                  │
│   http://localhost:3000                 │
│  ┌──────────────────────────────────┐  │
│  │  Chat Interface                   │  │
│  │  - Send messages                  │  │
│  │  - Receive AI responses           │  │
│  │  - View conversation history      │  │
│  └──────────────────────────────────┘  │
│                                          │
│  ┌──────────────────────────────────┐  │
│  │  iframe: Avatar Engine            │  │
│  │  http://localhost:8080            │  │
│  │  ┌────────────────────────────┐  │  │
│  │  │  Julia Avatar (3D)          │  │  │
│  │  │  - Text-to-speech           │  │  │
│  │  │  - Lip-sync animation       │  │  │
│  │  │  - Audio playback           │  │  │
│  │  └────────────────────────────┘  │  │
│  └──────────────────────────────────┘  │
│           ↕ postMessage API             │
└─────────────────────────────────────────┘
```

### Communication Flow

1. User types message → Gemini API
2. AI generates response → HeadTTSBridge
3. Bridge sends postMessage → Avatar iframe
4. Avatar processes text → Speech + Lip-sync
5. Julia speaks the response! 🎉

## 📖 Documentation

- **Frontend Docs**: `frontend/docs/`

  - `README.md` - Frontend setup and usage
  - `CLEANUP.md` - Optimization details

- **Avatar Engine Docs**: `docs/`
  - `OPTIMIZATION.md` - HeadTTS optimization guide

## 🔧 Configuration

### Frontend Configuration

Edit `frontend/src/config/api.js`:

```javascript
const GEMINI_API_URL = "https://your-api.com/api/chat";
```

### Avatar Configuration

Edit `avatar-engine/index.html`:

```javascript
const persons = {
  julia: {
    avatar: { url: "./avatars/julia.glb", body: "F" },
    setup: { voice: "af_bella", language: "en-us", speed: 1 },
  },
};
```

## 🎨 Customization

### Change Avatar

1. Add your `.glb` file to `avatar-engine/avatars/`
2. Update `persons` object in `avatar-engine/index.html`

### Change Voice

1. Add your `.bin` voice file to `avatar-engine/voices/`
2. Update `setup.voice` in avatar configuration

### Add Language

1. Add dictionary to `avatar-engine/dictionaries/`
2. Add language module to `avatar-engine/modules/`
3. Update `setup.language` in configuration

## 🚀 Production Deployment

### Build Frontend

```bash
cd frontend
npm run build
```

This creates optimized files in `frontend/dist/`

### Deploy Avatar Engine

Upload the entire `avatar-engine/` directory to your web server.

### Update URLs

In `frontend/src/App.jsx`, change:

```javascript
src = "http://localhost:8080/"; // Development
// to
src = "https://your-domain.com/avatar-engine/"; // Production
```

## 📊 Performance

- **Frontend**: ~48KB source code (minified)
- **Avatar Engine**: ~8MB total (avatar + voice + modules)
- **Initial Load**: 2-3 seconds
- **First Response**: 3-4 seconds (audio initialization)
- **Subsequent Responses**: <1 second ⚡

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 8080
lsof -ti:8080 | xargs kill -9

# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Audio Not Playing

- Click anywhere on the page (browser requires user gesture)
- Check browser console for audio context errors
- Ensure avatar iframe loaded successfully

### Avatar Not Visible

- Check that both servers are running
- Verify iframe URL is correct
- Check browser console for CORS errors

## 📝 License

This project combines multiple components:

- HeadTTS: MIT License
- TalkingHead: MIT License
- React: MIT License

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📧 Support

For issues and questions:

- Check documentation in `docs/` folder
- Review troubleshooting section above
- Check browser console for errors

## 🎉 Credits

- **HeadTTS**: TTS engine with lip-sync
- **TalkingHead**: 3D avatar library by met4citizen
- **Gemini API**: AI responses by Google
- **Ready Player Me**: Julia avatar model

---

**Made with ❤️ using React + HeadTTS**
