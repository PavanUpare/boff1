(() => {
  const ui = window.ChatUI;
  if (!ui) {
    console.error("[ChatAPI] ChatUI not found");
    return;
  }

  let sessionId = localStorage.getItem("chat_session_id");

  async function sendMessage(text) {
    ui.addMessage("user", text);
    ui.inputEl.value = "";
    ui.disableInput(true);
    ui.showTyping();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          session_id: sessionId,
          message: text
        })
      });

      const data = await res.json();

      sessionId = data.session_id;
      localStorage.setItem("chat_session_id", sessionId);

      ui.hideTyping();

      if (data.type === "command") {
        window.ChatCommands?.handle(data.command);
      } else {
        ui.addMessage("assistant", data.content);
      }
    } catch (err) {
      ui.hideTyping();
      ui.addMessage("assistant", "Something went wrong. Try again.");
      console.error(err);
    } finally {
      ui.disableInput(false);
    }
  }

  // 🔑 THIS LINE FIXES EVERYTHING
  window.ChatSend = sendMessage;

  // Manual send (typing)
  ui.sendBtn.addEventListener("click", () => {
    const text = ui.inputEl.value.trim();
    if (text) sendMessage(text);
  });

  ui.inputEl.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      const text = ui.inputEl.value.trim();
      if (text) sendMessage(text);
    }
  });
})();
