/* =========================================================
   galeria.js — Galeria Masonry orientada a galeria/items.json
   Suporta imagens/vídeos, filtros, paginação e lightbox (←/→)
   ========================================================= */
(function () {
  const PER_PAGE = 8;

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeUrl(url) {
    const trimmed = String(url ?? "").trim();
    if (!trimmed) return "";
    if (/^(https?:|\/|\.{0,2}\/|[a-zA-Z0-9_\-./]+)/.test(trimmed) && !/^javascript:/i.test(trimmed)) {
      return trimmed;
    }
    return "";
  }

  function isVideo(src) {
    return /\.(mp4|webm)$/i.test(src || "");
  }

  function catLabel(cat) {
    if (!window.LVi18n) return cat;
    const map = {
      digital: "gallery.digital",
      sketch: "gallery.sketch",
      personagem: "gallery.character",
      motion: "gallery.motion"
    };
    return map[cat] ? LVi18n.t(map[cat], cat) : cat;
  }

  document.addEventListener("DOMContentLoaded", async () => {
    const grid = document.getElementById("masonry");
    const pag = document.getElementById("pagination");
    const filters = document.getElementById("filters");
    const lb = document.getElementById("lightbox");
    const lbMedia = document.getElementById("lb-media");
    const lbTitle = document.getElementById("lb-title");
    const lbCat = document.getElementById("lb-cat");
    const lbDesc = document.getElementById("lb-desc");
    const lbProcess = document.getElementById("lb-process");
    const lbPrev = document.getElementById("lb-prev");
    const lbNext = document.getElementById("lb-next");
    const lbCounter = document.getElementById("lb-counter");
    if (!grid || !pag || !lb) return;

    let items = [];
    let curCat = "all";
    let curPage = 1;
    let filtered = [];
    let activeIdx = -1;

    try {
      const res = await fetch("galeria/items.json", { cache: "no-cache" });
      if (!res.ok) throw new Error();
      items = await res.json();
    } catch {
      grid.innerHTML = `<p class="mono">&gt; Erro ao carregar galeria/items.json.</p>`;
      return;
    }

    function render() {
      filtered = items.filter(i => curCat === "all" || i.cat === curCat);
      const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
      if (curPage > pages) curPage = 1;
      const offset = (curPage - 1) * PER_PAGE;
      const slice = filtered.slice(offset, offset + PER_PAGE);

      grid.innerHTML = slice.map((it, idx) => {
        const safeSrc = sanitizeUrl(it.src);
        const fIdx = offset + idx;
        return `
          <figure class="masonry__item" data-fidx="${fIdx}">
            ${isVideo(safeSrc)
              ? `<video src="${escapeHtml(safeSrc)}" muted loop autoplay playsinline></video>`
              : `<img src="${escapeHtml(safeSrc)}" alt="${escapeHtml(it.title)}" loading="lazy" />`}
            <figcaption class="meta">${escapeHtml(it.title)} · ${escapeHtml(catLabel(it.cat))}</figcaption>
          </figure>`;
      }).join("");

      pag.innerHTML = "";
      if (pages > 1) {
        for (let i = 1; i <= pages; i++) {
          const b = document.createElement("button");
          b.type = "button";
          b.textContent = i;
          if (i === curPage) b.classList.add("is-active");
          b.onclick = () => {
            curPage = i;
            render();
            window.scrollTo({ top: 0, behavior: "smooth" });
          };
          pag.appendChild(b);
        }
      }
    }

    function showLightboxIndex(idx) {
      if (!filtered.length) return;
      activeIdx = (idx + filtered.length) % filtered.length;
      const it = filtered[activeIdx];
      const safeSrc = sanitizeUrl(it.src);
      lbMedia.innerHTML = isVideo(safeSrc)
        ? `<video src="${escapeHtml(safeSrc)}" controls autoplay loop playsinline></video>`
        : `<img src="${escapeHtml(safeSrc)}" alt="${escapeHtml(it.title)}" />`;
      lbTitle.textContent = it.title || "";
      lbCat.textContent = `> ${catLabel(it.cat)}${it.year ? ` · ${it.year}` : ""}`;
      lbDesc.textContent = it.desc || "";
      lbProcess.textContent = it.process || "";
      if (lbCounter) lbCounter.textContent = `${activeIdx + 1} / ${filtered.length}`;
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
    }

    function closeLightbox() {
      activeIdx = -1;
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
      lbMedia.innerHTML = "";
    }

    if (filters) {
      filters.addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        filters.querySelectorAll("button").forEach(x => x.classList.remove("is-active"));
        b.classList.add("is-active");
        curCat = b.dataset.cat || "all";
        curPage = 1;
        render();
      });
    }

    grid.addEventListener("click", (e) => {
      const fig = e.target.closest(".masonry__item");
      if (!fig) return;
      showLightboxIndex(Number(fig.dataset.fidx));
    });

    if (lbPrev) lbPrev.addEventListener("click", () => showLightboxIndex(activeIdx - 1));
    if (lbNext) lbNext.addEventListener("click", () => showLightboxIndex(activeIdx + 1));

    lb.addEventListener("click", (e) => {
      if (e.target === lb || e.target.classList.contains("lightbox__close")) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showLightboxIndex(activeIdx - 1);
      else if (e.key === "ArrowRight") showLightboxIndex(activeIdx + 1);
    });

    document.addEventListener("lv:langchange", () => {
      render();
      if (activeIdx >= 0 && lb.classList.contains("is-open")) showLightboxIndex(activeIdx);
    });

    render();
  });
})();
