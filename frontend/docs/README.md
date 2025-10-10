# AI Companion with HeadTTS

A React-based AI companion that combines **Gemini AI** chat with **HeadTTS** lip-sync technology for realistic 3D avatar speech.

## 🎯 Features

- **AI Chat**: Powered by Gemini API for natural conversations
- **3D Avatar**: TalkingHead library with Ready Player Me avatars
- **Realistic Lip Sync**: HeadTTS phoneme-to-viseme mapping (Oculus visemes)
- **Real-time Speech**: Browser-based TTS with WebGPU/WASM acceleration
- **Clean UI**: Chat overlay on top of 3D avatar background

## 📁 Project Structure

```
companion-headtts/
├── src/
│   ├── components/
│   │   ├── ChatSection.jsx       # Chat UI overlay
│   │   └── Sidebar.jsx           # Conversation history
│   ├── config/
│   │   └── api.js                # Gemini API config
│   ├── contexts/
│   │   └── ThemeContext.jsx      # Theme provider
│   ├── services/
│   │   ├── TTSService.js         # HeadTTS integration
│   │   └── AvatarService.js      # TalkingHead avatar manager
│   ├── App.jsx                   # Main app logic
│   └── main.jsx                  # Entry point
├── modules/                      # HeadTTS core (from HeadTTS repo)
├── voices/                       # Voice models (af_bella, am_fenrir)
├── dictionaries/                 # Language dictionaries (en-us, fi)
├── public/
│   └── models/                   # 3D avatar GLB files
├── headtts-node.json            # HeadTTS config
└── package.json
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd companion-headtts
npm install
```

### 2. Run the App

```bash
npm run dev
```

This starts Vite dev server at `http://localhost:5173`

### 3. (Optional) Run HeadTTS Server

For server-side TTS (if not using browser WebGPU/WASM):

```bash
npm run headtts-server
```

## 🛠️ How It Works

### Architecture

```
User Input → Gemini API → Response Text
                              ↓
                      TTSService.js
                     (sentence buffer)
                              ↓
                      HeadTTS.synthesize()
                     (phonemes → visemes)
                              ↓
                      Audio + Viseme Data
                              ↓
             ┌────────────────┴────────────────┐
             ↓                                  ↓
    Web Audio API                    TalkingHead Avatar
     (play audio)                   (apply visemes 0-14)
```

### Key Components

1. **App.jsx**

   - Manages Gemini chat state
   - Initializes TTSService
   - Sends AI responses to TTS

2. **TTSService.js**

   - Buffers text into sentences
   - Calls HeadTTS `synthesize()`
   - Queues audio + viseme playback
   - Handles Web Audio API

3. **AvatarService.js**

   - Loads TalkingHead 3D avatar
   - Applies viseme blendshapes
   - Manages avatar expressions

4. **HeadTTS (modules/)**
   - Text → phonemes (G2P)
   - Phonemes → Misaki → Oculus visemes
   - Runs Kokoro TTS model (WebGPU/WASM)
   - Returns audio (24kHz WAV) + viseme timestamps

### Flow Example

```javascript
// 1. User sends message
handleSendMessage("Hello, how are you?")

// 2. Gemini responds
const response = await sendChatMessage(...)
// "I'm doing great! How can I help you today?"

// 3. Speak with TTS
await ttsService.speak(response)
  ↓
// 4. HeadTTS synthesizes
  - Text → phonemes: ["aI", "m", "d", "u", "I", "N", "g", "r", "eI", "t"]
  - Phonemes → visemes: [12, 1, 4, 14, 12, 8, 7, 9, 11, 5]
  - Model generates audio + timestamps
  ↓
// 5. Playback
  - Web Audio plays sound
  - Avatar mouth syncs to visemes in real-time
```

## 🎨 Customization

### Change Avatar

Edit `src/services/AvatarService.js`:

```javascript
const AVATAR_CONFIG = {
  julia: {
    url: "/public/models/your-avatar.glb",
    body: "F", // or 'M'
    avatarMood: "neutral",
  },
};
```

### Change Voice

Edit `src/App.jsx`:

```javascript
ttsServiceRef.current = new TTSService({
  voice: 'am_fenrir',  // or 'af_bella'
  language: 'en-us',
  speed: 1.0,
  ...
});
```

### Adjust Lip-Sync Timing

Edit `headtts-node.json`:

```json
{
  "frameRate": 40,
  "deltaStart": -10, // ms offset start
  "deltaEnd": 10 // ms offset end
}
```

## 📦 Dependencies

- **React 18** - UI framework
- **Vite** - Build tool
- **HeadTTS** - TTS + lip-sync engine
- **TalkingHead** - 3D avatar renderer (Three.js)
- **@huggingface/transformers** - Tokenizer
- **onnxruntime-web** - Model inference
- **Gemini API** - AI chat backend

## 🔧 Troubleshooting

### Avatar not loading

- Check browser console for errors
- Ensure GLB file path is correct in `AvatarService.js`
- Verify TalkingHead CDN is accessible

### No lip-sync

- Check `modules/headtts.mjs` is loaded
- Verify viseme callback in `App.jsx`
- Ensure `window.avatarHead` is initialized

### TTS not working

- Check HeadTTS worker in console
- Verify `/modules/worker-tts.mjs` path
- Check if WebGPU/WASM is supported in browser

### Gemini API errors

- Verify API endpoint in `src/config/api.js`
- Check network tab for failed requests
- Ensure CORS is enabled on backend

## 📝 License

MIT

## 🙏 Credits

- **HeadTTS** - TTS engine by Mika Suominen
- **TalkingHead** - 3D avatar library
- **Ready Player Me** - Avatar models
- **Google Gemini** - AI chat API
