/* =========================================================
   projetos.js — Vitrine interativa de Projetos & Apps
   Lê data/projects.json (zero build, 4 idiomas, sem expor repos)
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

  function getCopy(proj) {
    const lang = getLang();
    return (proj.i18n && (proj.i18n[lang] || proj.i18n.pt)) || {
      tagline: "",
      problem: "",
      architecture: "",
      highlights: []
    };
  }

  function formatDate(iso) {
    if (!iso) return "";
    const parts = String(iso).split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return escapeHtml(iso);
    const localeMap = { pt: "pt-BR", en: "en-US", fr: "fr-FR", ja: "ja-JP" };
    const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
    return new Intl.DateTimeFormat(localeMap[getLang()] || "pt-BR", {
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

  function renderCoverHtml(proj) {
    const cover = sanitizeUrl(proj.cover);
    const statusLabel = t(`projects.status_${proj.status}`, proj.status);
    const featuredPill = proj.featured
      ? `<span class="proj-featured-pill">${escapeHtml(t("projects.badgeFeatured", "★ Destaque"))}</span>`
      : `<span></span>`;

    const badges = `
      <div class="proj-badges">
        <span class="proj-status ${statusClass(proj.status)}">${escapeHtml(statusLabel)}</span>
        ${featuredPill}
      </div>`;

    if (cover) {
      const isVideo = /\.(mp4|webm)$/i.test(cover);
      return `
        ${badges}
        ${isVideo
          ? `<video src="${escapeHtml(cover)}" muted loop autoplay playsinline></video>`
          : `<img src="${escapeHtml(cover)}" alt="${escapeHtml(proj.title)}" loading="lazy" />`}
      `;
    }

    const metaBadge = (proj.meta && proj.meta.badge) || (proj.meta && proj.meta.primaryLanguage) || proj.category;
    return `
      ${badges}
      <div class="proj-blueprint">
        <div class="proj-blueprint__top">
          <span></span>
          <span class="proj-blueprint__code">${escapeHtml(metaBadge)}</span>
        </div>
        <div class="proj-blueprint__title">${escapeHtml(proj.title)}</div>
        <div class="proj-blueprint__code">// ${escapeHtml(proj.id)}</div>
      </div>
    `;
  }

  function renderActionButtons(proj, compact) {
    const demoUrl = sanitizeUrl(proj.demoUrl);
    const mode = proj.demoMode || (demoUrl ? "external" : "none");
    const buttons = [];

    if (demoUrl && (mode === "embed" || mode === "both")) {
      buttons.push(`<button type="button" class="btn btn--primary" data-act="embed" data-id="${escapeHtml(proj.id)}">${escapeHtml(t("projects.btnEmbed", "Rodar Aqui ▶"))}</button>`);
    }
    if (demoUrl && (mode === "external" || mode === "both")) {
      const cls = mode === "external" ? "btn btn--primary" : "btn";
      buttons.push(`<a class="${cls}" href="${escapeHtml(demoUrl)}" target="_blank" rel="noopener">${escapeHtml(t("projects.btnDemo", "Demo ao Vivo ↗"))}</a>`);
    }
    if (!demoUrl || mode === "none") {
      buttons.push(`<button type="button" class="btn" disabled>${escapeHtml(t("projects.btnSoon", "Em breve"))}</button>`);
    }

    if (compact) {
      buttons.push(`<button type="button" class="btn" data-act="details" data-id="${escapeHtml(proj.id)}">${escapeHtml(t("projects.btnDetails", "Detalhes"))}</button>`);
    }

    return buttons.join("");
  }

  async function init() {
    const grid = document.getElementById("proj-grid");
    const filtersEl = document.getElementById("proj-filters");
    const searchInput = document.getElementById("proj-search-input");
    const stackSelect = document.getElementById("proj-stack-select");
    const countEl = document.getElementById("proj-count");
    const detailModal = document.getElementById("project-modal");
    const detailBody = document.getElementById("project-modal-body");
    const demoModal = document.getElementById("demo-modal");
    const demoFrame = document.getElementById("demo-modal-frame");
    const demoTitle = document.getElementById("demo-modal-title");
    const demoOpenTab = document.getElementById("demo-modal-open");

    if (!grid) return;

    let projects = [];
    let activeCat = "all";
    let activeStack = "all";
    let query = "";
    let openedProjectId = null;

    try {
      const res = await fetch("data/projects.json", { cache: "no-cache" });
      if (!res.ok) throw new Error();
      projects = await res.json();
    } catch {
      grid.innerHTML = `<div class="proj-empty">&gt; Erro ao carregar data/projects.json.</div>`;
      return;
    }

    // Popula seletor de stacks a partir do catálogo real
    function populateStacks() {
      if (!stackSelect) return;
      const set = new Set();
      projects.forEach(p => (p.stack || []).forEach(s => set.add(s)));
      const sorted = Array.from(set).sort((a, b) => a.localeCompare(b));
      stackSelect.innerHTML = `<option value="all">${escapeHtml(t("projects.stackAll", "Todas as stacks"))}</option>` +
        sorted.map(s => `<option value="${escapeHtml(s)}"${activeStack === s ? " selected" : ""}>${escapeHtml(s)}</option>`).join("");
    }

    function filterProjects() {
      const q = query.trim().toLowerCase();
      return projects.filter(p => {
        if (activeCat === "featured" && !p.featured) return false;
        if (activeCat !== "all" && activeCat !== "featured" && p.category !== activeCat) return false;
        if (activeStack !== "all" && !(p.stack || []).includes(activeStack)) return false;
        if (q) {
          const copy = getCopy(p);
          const haystack = [
            p.title,
            p.id,
            p.category,
            (p.stack || []).join(" "),
            copy.tagline,
            copy.problem,
            copy.architecture,
            (copy.highlights || []).join(" ")
          ].join(" ").toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      });
    }

    function renderGrid() {
      const list = filterProjects();
      if (countEl) {
        const unit = list.length === 1 ? t("projects.singular", "projeto") : t("projects.plural", "projetos");
        countEl.textContent = `${list.length} ${unit}`;
      }

      if (!list.length) {
        grid.innerHTML = `<div class="proj-empty">${escapeHtml(t("projects.empty", "> Nenhum projeto encontrado."))}</div>`;
        return;
      }

      grid.innerHTML = list.map(p => {
        const copy = getCopy(p);
        const catLabel = t(`projects.cat_${p.category}`, p.category);
        const accentStyle = p.accent ? ` style="--card-accent:${escapeHtml(p.accent)}"` : "";
        const dateLabel = p.updatedAt ? formatDate(p.updatedAt) : "";

        return `
          <article class="proj-card"${accentStyle}>
            <div class="proj-card__media" data-act="details" data-id="${escapeHtml(p.id)}">
              ${renderCoverHtml(p)}
            </div>
            <div class="proj-card__body">
              <div class="proj-card__meta">
                <span class="proj-card__cat">&gt; ${escapeHtml(catLabel)}</span>
                ${dateLabel ? `<span>${escapeHtml(dateLabel)}</span>` : ""}
              </div>
              <h3>${escapeHtml(p.title)}</h3>
              <p class="proj-card__tagline">${escapeHtml(copy.tagline)}</p>
              <div class="proj-stack">
                ${(p.stack || []).map(s => `<span class="proj-chip">${escapeHtml(s)}</span>`).join("")}
              </div>
              <div class="proj-card__actions">
                ${renderActionButtons(p, true)}
              </div>
            </div>
          </article>
        `;
      }).join("");
    }

    function renderModalMedia(proj) {
      const media = Array.isArray(proj.media) ? proj.media.filter(m => m && sanitizeUrl(m.src)) : [];
      const items = media.length ? media : (sanitizeUrl(proj.cover) ? [{ type: /\.(mp4|webm)$/i.test(proj.cover) ? "video" : "image", src: proj.cover, caption: proj.title }] : []);
      if (!items.length) {
        return `<div class="proj-modal__media" style="--card-accent:${escapeHtml(proj.accent || "var(--accent)")};aspect-ratio:16/7">${renderCoverHtml(proj)}</div>`;
      }

      const first = items[0];
      const mainHtml = first.type === "video"
        ? `<video id="pm-main-media" src="${escapeHtml(sanitizeUrl(first.src))}" controls autoplay muted loop playsinline></video>`
        : `<img id="pm-main-media" src="${escapeHtml(sanitizeUrl(first.src))}" alt="${escapeHtml(first.caption || proj.title)}" />`;

      const thumbsHtml = items.length > 1
        ? `<div class="proj-modal__thumbs" id="pm-thumbs">
            ${items.map((m, idx) => `
              <button type="button" class="${idx === 0 ? "is-active" : ""}" data-idx="${idx}" aria-label="${escapeHtml(m.caption || `Media ${idx + 1}`)}">
                <img src="${escapeHtml(sanitizeUrl(m.poster || m.src))}" alt="" />
              </button>
            `).join("")}
          </div>`
        : "";

      return `<div class="proj-modal__media"><div id="pm-stage">${mainHtml}</div>${thumbsHtml}</div>`;
    }

    function openDetailModal(proj) {
      if (!detailModal || !detailBody || !proj) return;
      openedProjectId = proj.id;
      const copy = getCopy(proj);
      const catLabel = t(`projects.cat_${proj.category}`, proj.category);
      const statusLabel = t(`projects.status_${proj.status}`, proj.status);
      const dateStr = proj.updatedAt ? `${t("projects.updated", "Atualizado")}: ${formatDate(proj.updatedAt)}` : "";

      detailBody.innerHTML = `
        <div class="proj-modal__head">
          <div class="proj-card__meta">
            <span class="proj-card__cat">&gt; ${escapeHtml(catLabel)} · ${escapeHtml(statusLabel)}</span>
            ${dateStr ? `<span>${escapeHtml(dateStr)}</span>` : ""}
          </div>
          <h2>${escapeHtml(proj.title)}</h2>
          <p class="proj-card__tagline">${escapeHtml(copy.tagline)}</p>
        </div>

        ${renderModalMedia(proj)}

        ${copy.problem ? `
          <section class="proj-modal__section">
            <h3>${escapeHtml(t("projects.modalProblem", "Problema resolvido"))}</h3>
            <p>${escapeHtml(copy.problem)}</p>
          </section>
        ` : ""}

        ${copy.architecture ? `
          <section class="proj-modal__section">
            <h3>${escapeHtml(t("projects.modalArch", "Desafios & Arquitetura"))}</h3>
            <p>${escapeHtml(copy.architecture)}</p>
          </section>
        ` : ""}

        ${Array.isArray(copy.highlights) && copy.highlights.length ? `
          <section class="proj-modal__section">
            <h3>${escapeHtml(t("projects.modalHighlights", "Destaques técnicos"))}</h3>
            <ul class="proj-modal__list">
              ${copy.highlights.map(h => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
          </section>
        ` : ""}

        <section class="proj-modal__section">
          <h3>${escapeHtml(t("projects.modalStack", "Stack técnica"))}</h3>
          <div class="proj-stack">
            ${(proj.stack || []).map(s => `<span class="proj-chip">${escapeHtml(s)}</span>`).join("")}
          </div>
        </section>

        <div class="proj-modal__footer">
          ${renderActionButtons(proj, false)}
        </div>
      `;

      // Troca de mídia nas miniaturas (se houver múltiplas screenshots/vídeos)
      const thumbs = document.getElementById("pm-thumbs");
      const stage = document.getElementById("pm-stage");
      if (thumbs && stage && Array.isArray(proj.media)) {
        thumbs.addEventListener("click", (e) => {
          const btn = e.target.closest("button[data-idx]");
          if (!btn) return;
          const item = proj.media[Number(btn.dataset.idx)];
          if (!item) return;
          thumbs.querySelectorAll("button").forEach(b => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          const src = sanitizeUrl(item.src);
          stage.innerHTML = item.type === "video"
            ? `<video src="${escapeHtml(src)}" controls autoplay muted loop playsinline></video>`
            : `<img src="${escapeHtml(src)}" alt="${escapeHtml(item.caption || proj.title)}" />`;
        });
      }

      detailModal.classList.add("is-open");
      detailModal.setAttribute("aria-hidden", "false");
    }

    function closeDetailModal() {
      if (!detailModal) return;
      openedProjectId = null;
      detailModal.classList.remove("is-open");
      detailModal.setAttribute("aria-hidden", "true");
    }

    function openDemoModal(proj) {
      if (!demoModal || !demoFrame || !proj) return;
      const url = sanitizeUrl(proj.demoUrl);
      if (!url) return;
      closeDetailModal();
      demoTitle.textContent = `> ${proj.title}`;
      demoFrame.src = url;
      demoFrame.title = `Demo — ${proj.title}`;
      if (demoOpenTab) {
        demoOpenTab.href = url;
        demoOpenTab.textContent = t("projects.embedOpenTab", "Abrir em nova aba ↗");
      }
      demoModal.classList.add("is-open");
      demoModal.setAttribute("aria-hidden", "false");
    }

    function closeDemoModal() {
      if (!demoModal || !demoFrame) return;
      demoModal.classList.remove("is-open");
      demoModal.setAttribute("aria-hidden", "true");
      demoFrame.src = "about:blank";
    }

    // Eventos de filtros e busca
    if (filtersEl) {
      filtersEl.addEventListener("click", (e) => {
        const btn = e.target.closest("button");
        if (!btn) return;
        filtersEl.querySelectorAll("button").forEach(b => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        activeCat = btn.dataset.cat || "all";
        renderGrid();
      });
    }

    if (stackSelect) {
      stackSelect.addEventListener("change", () => {
        activeStack = stackSelect.value || "all";
        renderGrid();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        query = searchInput.value;
        renderGrid();
      });
    }

    // Atalho "/" estilo terminal para focar a busca
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && searchInput && document.activeElement !== searchInput && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
        e.preventDefault();
        searchInput.focus();
      }
      if (e.key === "Escape") {
        if (demoModal && demoModal.classList.contains("is-open")) closeDemoModal();
        else if (detailModal && detailModal.classList.contains("is-open")) closeDetailModal();
      }
    });

    // Delegação de clique nos cards e no modal de detalhes
    function handleActionClick(e) {
      const trigger = e.target.closest("[data-act]");
      if (!trigger) return;
      const proj = projects.find(p => p.id === trigger.dataset.id);
      if (!proj) return;
      if (trigger.dataset.act === "details") openDetailModal(proj);
      else if (trigger.dataset.act === "embed") openDemoModal(proj);
    }

    grid.addEventListener("click", handleActionClick);
    if (detailBody) detailBody.addEventListener("click", handleActionClick);

    if (detailModal) {
      detailModal.addEventListener("click", (e) => {
        if (e.target === detailModal || e.target.classList.contains("modal__close")) closeDetailModal();
      });
    }

    if (demoModal) {
      demoModal.addEventListener("click", (e) => {
        if (e.target === demoModal || e.target.classList.contains("demo-modal__close")) closeDemoModal();
      });
    }

    document.addEventListener("lv:langchange", () => {
      populateStacks();
      renderGrid();
      if (openedProjectId) {
        const proj = projects.find(p => p.id === openedProjectId);
        if (proj) openDetailModal(proj);
      }
    });

    populateStacks();
    renderGrid();

    // Suporte a deep link: projetos.html?id=cifrachain
    const requestedId = new URLSearchParams(location.search).get("id");
    if (requestedId) {
      const match = projects.find(p => p.id === requestedId);
      if (match) openDetailModal(match);
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
