/* =========================================================
   home.js — Projetos em Destaque + Últimas do Diário na Home
   ========================================================= */
(function () {
  function t(key, fallback) {
    return window.LVi18n ? LVi18n.t(key, fallback) : fallback;
  }

  function getLang() {
    return window.LVi18n ? LVi18n.getLang() : "pt";
  }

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

  function formatDate(iso) {
    if (!iso) return "";
    const parts = String(iso).split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return escapeHtml(iso);
    const localeMap = { pt: "pt-BR", en: "en-US", fr: "fr-FR", ja: "ja-JP" };
    const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
    return new Intl.DateTimeFormat(localeMap[getLang()] || "pt-BR", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC"
    }).format(dt);
  }

  function statusClass(status) {
    if (status === "live") return "proj-status--live";
    if (status === "mvp") return "proj-status--mvp";
    return "proj-status--indev";
  }

  async function init() {
    const featGrid = document.getElementById("home-featured-grid");
    const diaryGrid = document.getElementById("home-diary-grid");
    if (!featGrid && !diaryGrid) return;

    let featured = [];
    let latestPosts = [];

    const [projRes, diaryRes] = await Promise.allSettled([
      fetch("data/projects.json", { cache: "no-cache" }).then(r => r.ok ? r.json() : []),
      fetch("diario/posts.json", { cache: "no-cache" }).then(r => r.ok ? r.json() : [])
    ]);

    if (projRes.status === "fulfilled" && Array.isArray(projRes.value)) {
      featured = projRes.value.filter(p => p.featured).slice(0, 4);
    }
    if (diaryRes.status === "fulfilled" && Array.isArray(diaryRes.value)) {
      latestPosts = diaryRes.value
        .slice()
        .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")))
        .slice(0, 3);
    }

    function renderFeatured() {
      if (!featGrid) return;
      if (!featured.length) {
        featGrid.innerHTML = `<div class="proj-empty">&gt; ...</div>`;
        return;
      }
      const lang = getLang();
      featGrid.innerHTML = featured.map(p => {
        const copy = (p.i18n && (p.i18n[lang] || p.i18n.pt)) || { tagline: "" };
        const catLabel = t(`projects.cat_${p.category}`, p.category);
        const statusLabel = t(`projects.status_${p.status}`, p.status);
        const demoUrl = sanitizeUrl(p.demoUrl);
        const cover = sanitizeUrl(p.cover);
        const accentStyle = p.accent ? ` style="--card-accent:${escapeHtml(p.accent)}"` : "";
        const metaBadge = (p.meta && p.meta.badge) || p.category;

        const mediaHtml = cover
          ? `<img src="${escapeHtml(cover)}" alt="${escapeHtml(p.title)}" loading="lazy" />`
          : `<div class="proj-blueprint">
               <div class="proj-blueprint__top">
                 <span></span>
                 <span class="proj-blueprint__code">${escapeHtml(metaBadge)}</span>
               </div>
               <div class="proj-blueprint__title">${escapeHtml(p.title)}</div>
               <div class="proj-blueprint__code">// ${escapeHtml(p.id)}</div>
             </div>`;

        const demoBtn = demoUrl
          ? `<a class="btn btn--primary" href="${escapeHtml(demoUrl)}" target="_blank" rel="noopener">${escapeHtml(t("projects.btnDemo", "Demo ao Vivo ↗"))}</a>`
          : `<button type="button" class="btn" disabled>${escapeHtml(t("projects.btnSoon", "Em breve"))}</button>`;

        return `
          <article class="proj-card"${accentStyle}>
            <a class="proj-card__media" href="projetos.html?id=${encodeURIComponent(p.id)}">
              <div class="proj-badges">
                <span class="proj-status ${statusClass(p.status)}">${escapeHtml(statusLabel)}</span>
                <span class="proj-featured-pill">${escapeHtml(t("projects.badgeFeatured", "★ Destaque"))}</span>
              </div>
              ${mediaHtml}
            </a>
            <div class="proj-card__body">
              <div class="proj-card__meta">
                <span class="proj-card__cat">&gt; ${escapeHtml(catLabel)}</span>
              </div>
              <h3>${escapeHtml(p.title)}</h3>
              <p class="proj-card__tagline">${escapeHtml(copy.tagline)}</p>
              <div class="proj-stack">
                ${(p.stack || []).slice(0, 4).map(s => `<span class="proj-chip">${escapeHtml(s)}</span>`).join("")}
              </div>
              <div class="proj-card__actions">
                ${demoBtn}
                <a class="btn" href="projetos.html?id=${encodeURIComponent(p.id)}">${escapeHtml(t("projects.btnDetails", "Detalhes"))}</a>
              </div>
            </div>
          </article>
        `;
      }).join("");
    }

    function renderDiary() {
      if (!diaryGrid) return;
      if (!latestPosts.length) {
        diaryGrid.innerHTML = `<div class="diario-empty">${escapeHtml(t("diary.empty", "> Nenhuma publicação ainda."))}</div>`;
        return;
      }
      diaryGrid.innerHTML = latestPosts.map(p => {
        const typeKey = p.type || "diario";
        const typeLabel = t(`diary.${typeKey}`, typeKey);
        const cover = sanitizeUrl(p.cover);
        const resolvedCover = cover && !/^https?:/i.test(cover) ? `diario/${cover}` : cover;
        const tags = Array.isArray(p.tags) ? p.tags.filter(Boolean).join(" · ") : "";

        return `
          <a class="diario-card" href="diario/post.html?slug=${encodeURIComponent(p.slug)}">
            ${resolvedCover ? `<img class="diario-card__cover" src="${escapeHtml(resolvedCover)}" alt="${escapeHtml(p.title)}" loading="lazy" />` : ""}
            <div class="diario-card__meta">
              <span class="date">${formatDate(p.date)}</span>
              <span class="diario-badge">${escapeHtml(typeLabel)}</span>
            </div>
            <h3>${escapeHtml(p.title)}</h3>
            ${p.summary ? `<p>${escapeHtml(p.summary)}</p>` : ""}
            ${tags ? `<span class="tags">${escapeHtml(tags)}</span>` : ""}
          </a>
        `;
      }).join("");
    }

    const renderAll = () => {
      renderFeatured();
      renderDiary();
    };

    document.addEventListener("lv:langchange", renderAll);
    renderAll();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
