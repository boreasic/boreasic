(() => {
  const root = document.documentElement;
  root.lang = navigator.language.toLowerCase().startsWith("es") ? "es" : "en";

  try {
    const language = localStorage.getItem("boreasic-language");
    const theme = localStorage.getItem("boreasic-theme");
    if (language === "en" || language === "es") root.lang = language;
    if (theme === "light" || theme === "dark") root.dataset.theme = theme;
  } catch {
    // The page can use browser preferences when storage is disabled.
  }
})();
