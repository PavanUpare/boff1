window.ChatUI = (() => {
  const messagesEl = document.getElementById("chat-messages");
  const inputEl = document.getElementById("chat-input");
  const sendBtn = document.getElementById("chat-send");

  let typingBubble = null;

  // Fail loudly in dev, safely in prod
  if (!messagesEl || !inputEl || !sendBtn) {
    console.error("[ChatUI] Required DOM elements not found");
    return null;
  }

  function addMessage(role, text) {
    const bubble = document.createElement("div");

    bubble.className =
      role === "user"
        ? "ml-auto max-w-[85%] rounded-xl bg-[#6C5CE7] text-white px-3 py-2"
        : "max-w-[85%] rounded-xl bg-white/70 px-3 py-2";

    bubble.textContent = String(text ?? "");
    messagesEl.appendChild(bubble);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function showTyping() {
    hideTyping(); // ensure no duplicates / race conditions

    typingBubble = document.createElement("div");
    typingBubble.className =
      "max-w-[60%] rounded-xl bg-white/50 px-3 py-2 text-sm text-gray-600 italic";
    typingBubble.textContent = "Assistant is typing…";

    messagesEl.appendChild(typingBubble);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function hideTyping() {
    if (!typingBubble) return;
    typingBubble.remove();
    typingBubble = null;
  }

  function disableInput(state) {
    sendBtn.disabled = state;
    inputEl.disabled = state;

    inputEl.placeholder = state
      ? "Assistant is responding…"
      : "Type a message…";
  }

  function clearMessages() {
    messagesEl.innerHTML = "";
  }

  return {
    addMessage,
    showTyping,
    hideTyping,
    disableInput,
    clearMessages,
    inputEl,
    sendBtn
  };
})();
