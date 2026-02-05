window.ChatIntent = (() => {
  function detect(text) {
    const msg = text.toLowerCase();

    if (
      msg.includes("open courses") ||
      msg.includes("go to courses")
    ) {
      return { action: "navigate", path: "/courses" };
    }

    if (
      msg.includes("contact") ||
      msg.includes("contact page")
    ) {
      return { action: "navigate", path: "/contact" };
    }

    if (
      msg.includes("about") ||
      msg.includes("about us")
    ) {
      return { action: "navigate", path: "/about" };
    }

    return null;
  }

  return { detect };
})();
