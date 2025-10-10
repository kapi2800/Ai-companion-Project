/**
 * HeadTTSBridge - Communication bridge between React app and HeadTTS iframe
 * Uses postMessage to send text to HeadTTS (cross-origin safe)
 */

class HeadTTSBridge {
  constructor() {
    this.iframeRef = null;
    this.targetOrigin = "http://localhost:8080";
    this.isInitialized = false;
  }

  /**
   * Set the iframe reference
   * @param {HTMLIFrameElement} iframe - The HeadTTS iframe element
   */
  setIframe(iframe) {
    this.iframeRef = iframe;
    // Give HeadTTS time to fully initialize (first time only)
    setTimeout(() => {
      this.isInitialized = true;
      console.log("✅ HeadTTS Bridge ready");
    }, 3000); // 3 seconds for first init
  }

  /**
   * Send text to HeadTTS via postMessage (cross-origin safe)
   * @param {string} text - The text to be spoken by the avatar
   * @param {number} retries - Number of retry attempts
   */
  speak(text, retries = 3) {
    if (!text || typeof text !== "string") {
      console.error("❌ Invalid text provided to HeadTTSBridge.speak()");
      return false;
    }

    if (!this.iframeRef || !this.iframeRef.contentWindow) {
      console.error("❌ HeadTTS iframe not ready");
      if (retries > 0) {
        console.log(`🔄 Retrying in 300ms... (${retries} attempts left)`);
        setTimeout(() => this.speak(text, retries - 1), 300); // Faster retry
      }
      return false;
    }

    if (!this.isInitialized) {
      console.warn("⏳ HeadTTS still initializing, waiting...");
      setTimeout(() => this.speak(text, retries), 500); // Faster retry for init
      return false;
    }

    try {
      console.log("📤 Sending text to HeadTTS via postMessage");
      console.log(
        "📤 Text:",
        text.substring(0, 100) + (text.length > 100 ? "..." : "")
      );
      console.log("📤 Target:", this.targetOrigin);

      // Send message to HeadTTS iframe
      this.iframeRef.contentWindow.postMessage(
        {
          type: "speak",
          text: text,
        },
        this.targetOrigin
      );

      console.log("✅ postMessage sent successfully!");
      console.log("⏳ Waiting for HeadTTS to process...");
      return true;
    } catch (error) {
      console.error("❌ Error sending postMessage:", error);
      if (retries > 0) {
        setTimeout(() => this.speak(text, retries - 1), 1000);
      }
      return false;
    }
  }

  /**
   * Check if the bridge is ready
   * @returns {boolean} - True if iframe is loaded and ready
   */
  isReady() {
    return (
      this.iframeRef !== null &&
      this.iframeRef.contentWindow !== null &&
      this.isInitialized
    );
  }
}

// Export singleton instance
export const headTTSBridge = new HeadTTSBridge();
