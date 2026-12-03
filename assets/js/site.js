(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const menuButton = document.getElementById("menu-button");
  const nav = document.getElementById("primary-nav");
  const flowSvg = document.getElementById("flow-svg");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const savedTheme = localStorage.getItem("portfolio-theme");
  const initialTheme = savedTheme === "light" ? "light" : "dark";

  function setTheme(theme, persist = true) {
    const nextTheme = theme === "light" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    themeToggle?.setAttribute("aria-pressed", String(nextTheme === "light"));
    themeToggle?.setAttribute("aria-label", `Switch to ${nextTheme === "dark" ? "light" : "dark"} mode`);
    themeColor?.setAttribute("content", nextTheme === "dark" ? "#0d0f10" : "#eee9df");

    if (persist) {
      localStorage.setItem("portfolio-theme", nextTheme);
    }
  }

  function syncMotionPreference() {
    if (!flowSvg) return;
    if (reducedMotion.matches) {
      flowSvg.pauseAnimations?.();
    } else {
      flowSvg.unpauseAnimations?.();
    }
  }

  setTheme(initialTheme, false);
  syncMotionPreference();

  themeToggle?.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });

  menuButton?.addEventListener("click", () => {
    const isOpen = nav?.classList.toggle("open") ?? false;
    document.body.classList.toggle("menu-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "Close" : "Menu";
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      document.body.classList.remove("menu-open");
      menuButton?.setAttribute("aria-expanded", "false");
      if (menuButton) menuButton.textContent = "Menu";
    });
  });

  reducedMotion.addEventListener?.("change", syncMotionPreference);

  const year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
