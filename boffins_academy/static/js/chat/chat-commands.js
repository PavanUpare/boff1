window.ChatCommands = (() => {
  function handle(command) {
    if (!command || !command.action) return;

    if (command.action === "navigate") {
      window.ChatUI.addMessage("assistant", "Redirecting you to the requested page.");
      setTimeout(() => {
        window.location.href = command.path;
      }, 600);
    }
  }

  return { handle };
})();
