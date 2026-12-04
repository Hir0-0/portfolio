/* =========================================================
   theme-toggle.js — alterna [LIGHT] • [DARK], salva preferência
   ========================================================= */
(function () {
  const KEY = "lv-theme";
  const saved = LV.storage.get(KEY, "light");
  document.documentElement.setAttribute("data-theme", saved);

  document.addEventListener("DOMContentLoaded", () => {
    const target = document.querySelector(".header-controls") || document.querySelector(".site-header");
    if (!target) return;

    const btn = document.createElement("button");
    btn.className = "theme-toggle";
    btn.type = "button";
    btn.setAttribute("aria-label", window.LVi18n ? LVi18n.t("theme.aria") : "Alternar tema");
    btn.setAttribute("data-i18n-attr", "aria-label:theme.aria");

    const navToggle = target.querySelector(".nav-toggle");
    if (navToggle) target.insertBefore(btn, navToggle);
    else target.appendChild(btn);

    const render = () => {
      const t = document.documentElement.getAttribute("data-theme");
      btn.innerHTML = t === "dark"
        ? '[LIGHT] &middot; <b>[DARK]</b>'
        : '<b>[LIGHT]</b> &middot; [DARK]';
    };
    render();

    btn.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme");
      const next = cur === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      LV.storage.set(KEY, next);
      render();
      document.dispatchEvent(new CustomEvent("lv:themechange", { detail: { theme: next } }));
    });
  });
})();
