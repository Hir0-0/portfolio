/* =========================================================
   background-switch.js — controla [2D] • [3D] + estático mobile
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const mql = window.matchMedia("(max-width: 720px)");
  let staticBg = null;
  let sw = null;
  let currentMode = null;

  function ensureStatic() {
    if (!staticBg) {
      staticBg = document.createElement("div");
      staticBg.className = "bg-static";
      document.body.appendChild(staticBg);
    }
  }

  function removeStatic() {
    if (staticBg) { staticBg.remove(); staticBg = null; }
  }

  function ensureSwitcher() {
    if (sw) return sw;
    sw = document.createElement("div");
    sw.className = "bg-switch";
    sw.innerHTML = `
      <button type="button" data-mode="2d">[2D]</button>
      <button type="button" data-mode="3d">[3D]</button>
    `;
    sw.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (b) setMode(b.dataset.mode);
    });
    document.body.appendChild(sw);
    return sw;
  }

  function removeSwitcher() {
    if (sw) { sw.remove(); sw = null; }
  }

  async function setMode(m) {
    if (m === currentMode) return;
    currentMode = m;
    LV.storage.set("lv-bg", m);

    if (sw) {
      sw.querySelectorAll("button").forEach(b =>
        b.classList.toggle("is-active", b.dataset.mode === m)
      );
    }

    if (m === "2d") {
      if (window.LVBg3D) LVBg3D.detach();
      if (window.LVBg2D) LVBg2D.attach();
    } else {
      if (window.LVBg2D) LVBg2D.detach();
      if (window.LVBg3D) {
        const ok = await LVBg3D.attach();
        // Se Three.js falhar (offline/WebGL indisponível), faz fallback limpo para 2D
        if (!ok && currentMode === "3d") {
          currentMode = null;
          setMode("2d");
        }
      }
    }
  }

  function syncViewport() {
    if (mql.matches) {
      if (window.LVBg2D) LVBg2D.detach();
      if (window.LVBg3D) LVBg3D.detach();
      currentMode = null;
      removeSwitcher();
      ensureStatic();
    } else {
      removeStatic();
      ensureSwitcher();
      const saved = LV.storage.get("lv-bg", "2d");
      setMode(saved === "3d" ? "3d" : "2d");
    }
  }

  if (typeof mql.addEventListener === "function") {
    mql.addEventListener("change", syncViewport);
  }
  syncViewport();
});
