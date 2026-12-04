/* =========================================================
   menu.js — hamburguer mobile + active link
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    const setOpen = (open) => {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };

    toggle.addEventListener("click", () => {
      setOpen(!nav.classList.contains("is-open"));
    });
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("is-open")) setOpen(false);
    });
  }

  // Normaliza caminhos para funcionar na raiz, em /portfolio/ e em subpastas como /portfolio/diario/
  const normalizePath = (pathname) => pathname.replace(/\/index\.html$/i, "/");
  const currentPath = normalizePath(location.pathname);

  document.querySelectorAll(".site-nav a").forEach((a) => {
    try {
      const linkPath = normalizePath(new URL(a.href, location.href).pathname);
      const isExact = linkPath === currentPath;
      const isDiarioSection = linkPath.endsWith("/diario/") && currentPath.includes("/diario/");
      if (isExact || isDiarioSection) {
        a.classList.add("is-active");
        a.setAttribute("aria-current", "page");
      }
    } catch {}
  });
});
