import { useState, useRef } from "react";
import Sidebar from "./components/Sidebar";
import ChatSection from "./components/ChatSection";
import { ThemeProvider } from "./contexts/ThemeContext";
import { sendChatMessage } from "./config/api";
import { headTTSBridge } from "./services/HeadTTSBridge";
import "./App.css";

function App() {
  const [conversations, setConversations] = useState([
    { id: 1, title: "Introduction to Calculus", timestamp: "2 hours ago" },
    { id: 2, title: "Python Programming Help", timestamp: "Yesterday" },
    { id: 3, title: "Essay Writing Tips", timestamp: "2 days ago" },
  ]);
  const [currentConversation, setCurrentConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [currentMessage, setCurrentMessage] = useState("");
  const [audioReady, setAudioReady] = useState(false);
  const iframeRef = useRef(null);

  // Enable audio context on first user interaction
  const enableAudio = () => {
    if (!audioReady && iframeRef.current) {
      console.log("🔊 Enabling audio context via user interaction...");
      iframeRef.current.contentWindow.postMessage(
        { type: "enable-audio" },
        "http://localhost:8080"
      );
      setAudioReady(true);
    }
  };

  const handleNewChat = () => {
    setCurrentConversation(null);
    setMessages([]);
    if (streamControlRef.current) {
      streamControlRef.current.cancel();
    }
  };

  const handleSelectConversation = (conversationId) => {
    setCurrentConversation(conversationId);
    setMessages([]);
  };

  const handleSendMessage = async (message) => {
    // Add user message
    const newMessage = {
      id: Date.now(),
      text: message,
      sender: "user",
      timestamp: new Date().toISOString(),
    };
    setMessages([...messages, newMessage]);

    // Add typing indicator
    const typingMessage = {
      id: Date.now() + 1,
      text: "Thinking...",
      sender: "ai",
      timestamp: new Date().toISOString(),
      isTyping: true,
    };
    setMessages((prev) => [...prev, typingMessage]);

    try {
      // Get AI response from Gemini
      const aiResponse = await sendChatMessage(message, false);

      // Replace typing indicator
      setMessages((prev) => {
        const filtered = prev.filter((msg) => !msg.isTyping);
        return [
          ...filtered,
          {
            id: Date.now() + 2,
            text: aiResponse,
            sender: "ai",
            timestamp: new Date().toISOString(),
          },
        ];
      });

      // Send AI response to HeadTTS avatar for speech synthesis
      console.log(
        "🤖 AI Response received:",
        aiResponse.substring(0, 100) + (aiResponse.length > 100 ? "..." : "")
      );
      console.log("🎤 Sending to avatar...");
      headTTSBridge.speak(aiResponse);
    } catch (error) {
      console.error("❌ Error:", error);
      setMessages((prev) => {
        const filtered = prev.filter((msg) => !msg.isTyping);
        return [
          ...filtered,
          {
            id: Date.now() + 2,
            text: error.message || "Sorry, I encountered an error.",
            sender: "ai",
            timestamp: new Date().toISOString(),
          },
        ];
      });
    }
  };

  return (
    <ThemeProvider>
      <div className="app" onClick={enableAudio}>
        <Sidebar
          conversations={conversations}
          onNewChat={handleNewChat}
          onSelectConversation={handleSelectConversation}
          currentConversation={currentConversation}
        />
        <div className="main-content">
          {/* Avatar Display Area - HeadTTS in iframe */}
          <div className="avatar-display-container">
            <div className="avatar-display-box">
              {/* HeadTTS running on port 8080 */}
              <iframe
                ref={iframeRef}
                src="http://localhost:8080/"
                title="HeadTTS Avatar"
                style={{
                  width: "100%",
                  height: "100%",
                  border: "none",
                  borderRadius: "20px",
                }}
                allow="microphone"
                onLoad={() => {
                  console.log("HeadTTS iframe loaded");
                  if (iframeRef.current) {
                    headTTSBridge.setIframe(iframeRef.current);
                    // Trigger audio enable after a short delay
                    setTimeout(() => {
                      console.log("🔊 Auto-triggering audio enable...");
                      iframeRef.current.contentWindow.postMessage(
                        { type: "enable-audio" },
                        "http://localhost:8080"
                      );
                    }, 3000);
                  }
                }}
              />
            </div>
          </div>

          {/* Chat Section */}
          <ChatSection
            messages={messages}
            currentMessage={currentMessage}
            onMessageChange={setCurrentMessage}
            onSendMessage={handleSendMessage}
          />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
