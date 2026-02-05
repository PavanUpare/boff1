window.ChatVoice = (() => {
  const micBtn = document.getElementById("chat-mic");

  if (!micBtn) return {};

  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    micBtn.style.display = "none";
    return {};
  }

  let recognition = null;
  let isListening = false;

  function start() {
    if (isListening) return;

    recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.continuous = false;

    isListening = true;
    micBtn.classList.add("ring-2", "ring-[#6C5CE7]");

    recognition.start();

    recognition.onresult = e => {
      if (!isListening) return;

      const text = e.results[0][0].transcript.trim();
      cleanup();

      if (text) {
        // ✅ SEND DIRECTLY (NO CLICKS)
        window.ChatSend?.(text);
      }
    };

    recognition.onerror = cleanup;
    recognition.onend = cleanup;
  }

  function cancel() {
    if (!isListening || !recognition) return;
    recognition.abort(); // cancel mid-speech
    cleanup();
  }

  function cleanup() {
    isListening = false;
    micBtn.classList.remove("ring-2", "ring-[#6C5CE7]");
    recognition = null;
  }

  // 🎤 Toggle mic
  micBtn.addEventListener("click", () => {
    isListening ? cancel() : start();
  });

  // ❌ Close chat cancels voice
  document.getElementById("chat-close")?.addEventListener("click", cancel);
  document.getElementById("chat-backdrop")?.addEventListener("click", cancel);

  return { start, cancel };
})();
