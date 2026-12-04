/* =========================================================
   diario.js — Plataforma Editorial & Feed Social (zero build)
   Suporta: Grade/Feed, Busca, #Tags, Markdown + Tabelas,
   LaTeX (KaTeX lazy), Tempo de Leitura, TOC e Preview de PDF
   ========================================================= */
(function () {
  const VIEW_KEY = "lv-diario-view";
  const TYPE_LABELS = {
    diario: "Diário",
    artigo: "Artigo",
    trabalho: "Trabalho",
    pesquisa: "Pesquisa",
    nota: "Nota"
  };

  function getLocale() {
    const map = { pt: "pt-BR", en: "en-US", fr: "fr-FR", ja: "ja-JP" };
    return map[window.LVi18n ? LVi18n.getLang() : "pt"] || "pt-BR";
  }

  function t(key, fallback) {
    return window.LVi18n ? LVi18n.t(key, fallback) : fallback;
  }

  function getTypeLabel(typeKey) {
    return t(`diary.${typeKey}`, TYPE_LABELS[typeKey] || typeKey);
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
    if (/^(https?:|mailto:|\/|\.{0,2}\/|[a-zA-Z0-9_\-./]+)/.test(trimmed) && !/^javascript:/i.test(trimmed)) {
      return trimmed;
    }
    return "";
  }

  function slugifyHeading(text) {
    return String(text ?? "")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "sec";
  }

  function formatDate(iso) {
    if (!iso) return "";
    const parts = String(iso).split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return escapeHtml(iso);
    const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
    return new Intl.DateTimeFormat(getLocale(), {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC"
    }).format(dt);
  }

  function estimateReadingMinutes(text) {
    const words = String(text ?? "").replace(/[`#>*_\-\[\]()]/g, " ").trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.ceil(words / 200));
  }

  // Protege expressões LaTeX ($...$ e $$...$$) durante a conversão de Markdown
  function renderInline(text) {
    const mathTokens = [];
    const protectedText = String(text ?? "").replace(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g, (m) => {
      const idx = mathTokens.push(m) - 1;
      return `@@MATH_${idx}@@`;
    });

    let out = escapeHtml(protectedText);
    out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
    out = out.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => {
      const safe = sanitizeUrl(src);
      if (!safe) return "";
      return `<figure><img src="${escapeHtml(safe)}" alt="${alt}" loading="lazy" data-zoom="1" />${alt ? `<figcaption>${alt}</figcaption>` : ""}</figure>`;
    });
    out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
      const safe = sanitizeUrl(url);
      if (!safe) return label;
      const isExt = /^https?:\/\//i.test(safe);
      return `<a href="${escapeHtml(safe)}"${isExt ? ' target="_blank" rel="noopener"' : ""}>${label}</a>`;
    });
    out = out.replace(/~~([^~]+)~~/g, "<del>$1</del>");
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");

    out = out.replace(/@@MATH_(\d+)@@/g, (_, idx) => escapeHtml(mathTokens[Number(idx)] || ""));
    return out;
  }

  function splitTableRow(line) {
    return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(cell => cell.trim());
  }

  function isTableDivider(line) {
    return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
  }

  // Parser Markdown seguro com suporte a tabelas, títulos com âncora (TOC), código com copiar e LaTeX
  function parseMarkdown(md) {
    const lines = String(md ?? "").replace(/\r\n/g, "\n").split("\n");
    const html = [];
    const headings = [];
    const usedIds = new Map();
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Bloco de código ```lang
      if (/^```/.test(line.trim())) {
        const lang = escapeHtml(line.trim().slice(3).trim());
        const codeLines = [];
        i++;
        while (i < lines.length && !/^```/.test(lines[i].trim())) {
          codeLines.push(lines[i]);
          i++;
        }
        i++;
        html.push(
          `<div class="diario-code-block">` +
          `<button type="button" class="diario-code-copy">${escapeHtml(t("diary.copyCode", "Copiar"))}</button>` +
          `<pre><code${lang ? ` class="language-${lang}"` : ""}>${escapeHtml(codeLines.join("\n"))}</code></pre>` +
          `</div>`
        );
        continue;
      }

      // Bloco matemático $$ ... $$
      if (/^\$\$/.test(line.trim())) {
        if (line.trim().length > 4 && line.trim().endsWith("$$")) {
          html.push(`<div class="diario-math">${escapeHtml(line.trim())}</div>`);
          i++;
          continue;
        }
        const mathLines = [line];
        i++;
        while (i < lines.length && !lines[i].trim().endsWith("$$")) {
          mathLines.push(lines[i]);
          i++;
        }
        if (i < lines.length) { mathLines.push(lines[i]); i++; }
        html.push(`<div class="diario-math">${escapeHtml(mathLines.join("\n"))}</div>`);
        continue;
      }

      if (!line.trim()) {
        i++;
        continue;
      }

      if (/^(\-{3,}|\*{3,})$/.test(line.trim())) {
        html.push("<hr />");
        i++;
        continue;
      }

      // Títulos #, ##, ###, ####
      const hMatch = line.match(/^(#{1,4})\s+(.+)$/);
      if (hMatch) {
        const level = hMatch[1].length;
        const rawTitle = hMatch[2].trim();
        let baseId = slugifyHeading(rawTitle);
        const count = usedIds.get(baseId) || 0;
        usedIds.set(baseId, count + 1);
        const id = count ? `${baseId}-${count + 1}` : baseId;
        if (level === 2 || level === 3) {
          headings.push({ id, level, text: rawTitle.replace(/[*`]/g, "") });
        }
        html.push(`<h${level} id="${id}">${renderInline(rawTitle)}</h${level}>`);
        i++;
        continue;
      }

      // Tabela Markdown
      if (line.includes("|") && i + 1 < lines.length && isTableDivider(lines[i + 1])) {
        const headerCells = splitTableRow(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].includes("|") && lines[i].trim()) {
          rows.push(splitTableRow(lines[i]));
          i++;
        }
        const thead = `<thead><tr>${headerCells.map(c => `<th>${renderInline(c)}</th>`).join("")}</tr></thead>`;
        const tbody = `<tbody>${rows.map(r => `<tr>${headerCells.map((_, idx) => `<td>${renderInline(r[idx] || "")}</td>`).join("")}</tr>`).join("")}</tbody>`;
        html.push(`<div class="diario-table-wrap"><table class="diario-table">${thead}${tbody}</table></div>`);
        continue;
      }

      // Citação >
      if (/^>\s?/.test(line)) {
        const quoteLines = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          quoteLines.push(lines[i].replace(/^>\s?/, ""));
          i++;
        }
        html.push(`<blockquote><p>${quoteLines.map(renderInline).join("<br />")}</p></blockquote>`);
        continue;
      }

      // Lista não-ordenada
      if (/^\s*[-*]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          items.push(`<li>${renderInline(lines[i].replace(/^\s*[-*]\s+/, ""))}</li>`);
          i++;
        }
        html.push(`<ul>${items.join("")}</ul>`);
        continue;
      }

      // Lista ordenada
      if (/^\s*\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          items.push(`<li>${renderInline(lines[i].replace(/^\s*\d+\.\s+/, ""))}</li>`);
          i++;
        }
        html.push(`<ol>${items.join("")}</ol>`);
        continue;
      }

      // Imagem isolada
      if (/^!\[([^\]]*)\]\(([^)]+)\)$/.test(line.trim())) {
        html.push(renderInline(line.trim()));
        i++;
        continue;
      }

      // Parágrafo
      const para = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{1,4}\s|```|\$\$|>\s?|\s*[-*]\s+|\s*\d+\.\s+|(\-{3,}|\*{3,})$)/.test(lines[i]) &&
        !(lines[i].includes("|") && i + 1 < lines.length && isTableDivider(lines[i + 1]))
      ) {
        para.push(lines[i]);
        i++;
      }
      html.push(`<p>${para.map(renderInline).join(" ")}</p>`);
    }

    return { html: html.join("\n"), headings };
  }

  // Carrega KaTeX sob demanda apenas se o texto tiver delimitadores de fórmula ($...$ ou $$...$$)
  let katexPromise = null;
  function loadKaTeX() {
    if (katexPromise) return katexPromise;
    katexPromise = new Promise((resolve, reject) => {
      if (!document.getElementById("katex-css")) {
        const link = document.createElement("link");
        link.id = "katex-css";
        link.rel = "stylesheet";
        link.href = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css";
        document.head.appendChild(link);
      }
      const loadScript = (src) => new Promise((res, rej) => {
        const s = document.createElement("script");
        s.src = src;
        s.onload = res;
        s.onerror = rej;
        document.head.appendChild(s);
      });
      loadScript("https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js")
        .then(() => loadScript("https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"))
        .then(resolve)
        .catch(reject);
    });
    return katexPromise;
  }

  function renderMathIfNeeded(el, rawText) {
    if (!el || !/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/.test(rawText || "")) return;
    loadKaTeX().then(() => {
      if (typeof window.renderMathInElement === "function") {
        window.renderMathInElement(el, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false
        });
      }
    }).catch(() => {});
  }

  function wireLightbox(rootEl) {
    const lb = document.getElementById("diario-lightbox");
    const lbMedia = document.getElementById("dlb-media");
    const lbCaption = document.getElementById("dlb-caption");
    if (!lb || !lbMedia || !rootEl) return;

    const closeLb = () => {
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
      lbMedia.innerHTML = "";
    };

    rootEl.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-zoom]");
      if (!trigger) return;
      const src = trigger.dataset.src || trigger.getAttribute("src");
      const caption = trigger.dataset.caption || trigger.getAttribute("alt") || "";
      if (!src) return;
      lbMedia.innerHTML = `<img src="${escapeHtml(src)}" alt="${escapeHtml(caption)}" />`;
      if (lbCaption) lbCaption.textContent = caption;
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
    });

    if (!lb.dataset.bound) {
      lb.dataset.bound = "1";
      lb.addEventListener("click", (e) => {
        if (e.target === lb || e.target.classList.contains("lightbox__close")) closeLb();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lb.classList.contains("is-open")) closeLb();
      });
    }
  }

  async function fetchPosts() {
    const res = await fetch("posts.json", { cache: "no-cache" });
    if (!res.ok) throw new Error("Erro ao carregar posts.json");
    const data = await res.json();
    return Array.isArray(data)
      ? data.slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")))
      : [];
  }

  function collectPostImages(post) {
    const imgs = [];
    const seen = new Set();
    const add = (src, caption) => {
      const safe = sanitizeUrl(src);
      if (safe && !seen.has(safe)) {
        seen.add(safe);
        imgs.push({ src: safe, caption: caption || post.title });
      }
    };
    if (post.cover) add(post.cover, post.title);
    if (Array.isArray(post.images)) {
      post.images.forEach(img => { if (img && img.src) add(img.src, img.caption); });
    }
    return imgs;
  }

  // =========================================================
  // MODO 1: Listagem (diario/index.html) — Grade ↔ Feed Social
  // =========================================================
  async function initFeed() {
    const grid = document.getElementById("diario-grid");
    const filters = document.getElementById("diario-filters");
    const tagsBar = document.getElementById("diario-tags-bar");
    const searchInput = document.getElementById("diario-search-input");
    const viewSwitch = document.getElementById("diario-view-switch");
    const countEl = document.getElementById("diario-count");
    if (!grid) return;

    let posts = [];
    let currentType = "all";
    let currentTag = "all";
    let query = "";
    let currentView = (window.LV && LV.storage.get(VIEW_KEY, "grid") === "feed") ? "feed" : "grid";
    const carouselState = new Map();

    try {
      posts = await fetchPosts();
    } catch {
      grid.innerHTML = `<div class="diario-empty">&gt; Erro ao carregar posts.json.</div>`;
      return;
    }

    function syncViewButtons() {
      grid.classList.toggle("is-feed", currentView === "feed");
      if (viewSwitch) {
        viewSwitch.querySelectorAll("button").forEach(b => {
          b.classList.toggle("is-active", b.dataset.view === currentView);
        });
      }
    }

    function renderTagsBar() {
      if (!tagsBar) return;
      const tagSet = new Set();
      posts.forEach(p => (p.tags || []).forEach(tg => { if (tg) tagSet.add(tg); }));
      const tags = Array.from(tagSet).sort((a, b) => a.localeCompare(b));
      if (!tags.length) {
        tagsBar.innerHTML = "";
        return;
      }
      tagsBar.innerHTML =
        `<button type="button" class="diario-tag-btn${currentTag === "all" ? " is-active" : ""}" data-tag="all">${escapeHtml(t("diary.allTags", "Todas as tags"))}</button>` +
        tags.map(tg => `<button type="button" class="diario-tag-btn${currentTag === tg ? " is-active" : ""}" data-tag="${escapeHtml(tg)}">#${escapeHtml(tg)}</button>`).join("");
    }

    function filteredPosts() {
      const q = query.trim().toLowerCase();
      return posts.filter(p => {
        if (currentType !== "all" && (p.type || "diario") !== currentType) return false;
        if (currentTag !== "all" && !(Array.isArray(p.tags) && p.tags.includes(currentTag))) return false;
        if (q) {
          const contentText = Array.isArray(p.content) ? p.content.join(" ") : (p.content || "");
          const hay = [p.title, p.summary, (p.tags || []).join(" "), p.type, p.course, p.institution, contentText].join(" ").toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
    }

    function renderCarouselHtml(post, imgs) {
      if (!imgs.length) return "";
      const idx = carouselState.get(post.slug) || 0;
      const safeIdx = Math.max(0, Math.min(idx, imgs.length - 1));
      const cur = imgs[safeIdx];
      const multi = imgs.length > 1;
      return `
        <div class="feed-carousel" data-slug="${escapeHtml(post.slug)}">
          <div class="feed-carousel__viewport" data-zoom="1" data-src="${escapeHtml(cur.src)}" data-caption="${escapeHtml(cur.caption)}">
            <img src="${escapeHtml(cur.src)}" alt="${escapeHtml(cur.caption)}" loading="lazy" />
          </div>
          ${multi ? `
            <button type="button" class="feed-carousel__nav feed-carousel__nav--prev" data-slide="-1" aria-label="Anterior">‹</button>
            <button type="button" class="feed-carousel__nav feed-carousel__nav--next" data-slide="1" aria-label="Próxima">›</button>
          ` : ""}
          <div class="feed-carousel__bar">
            <span>${escapeHtml(cur.caption)}</span>
            ${multi ? `
              <div class="feed-carousel__dots">
                ${imgs.map((_, i) => `<button type="button" class="feed-carousel__dot${i === safeIdx ? " is-active" : ""}" data-dot="${i}" aria-label="Imagem ${i + 1}"></button>`).join("")}
              </div>
            ` : ""}
          </div>
        </div>
      `;
    }

    function renderFeed() {
      syncViewButtons();
      renderTagsBar();
      const list = filteredPosts();

      if (countEl) {
        const unit = list.length === 1 ? t("diary.singular", "publicação") : t("diary.plural", "publicações");
        countEl.textContent = `${list.length} ${unit}`;
      }

      if (!list.length) {
        grid.innerHTML = `<div class="diario-empty">${escapeHtml(t("diary.empty", "> Nenhuma publicação encontrada com os filtros atuais."))}</div>`;
        return;
      }

      if (currentView === "feed") {
        grid.innerHTML = list.map(p => {
          const typeKey = p.type || "diario";
          const typeLabel = getTypeLabel(typeKey);
          const imgs = collectPostImages(p);
          const tags = Array.isArray(p.tags) ? p.tags.filter(Boolean) : [];
          const hasPdf = Array.isArray(p.attachments) && p.attachments.some(a => /\.pdf$/i.test(a.url || ""));
          const inlinePreview = Array.isArray(p.content)
            ? p.content.slice(0, 2).map(par => `<p class="feed-card__text">${renderInline(par)}</p>`).join("")
            : (p.summary ? `<p class="feed-card__text">${escapeHtml(p.summary)}</p>` : "");

          return `
            <article class="feed-card">
              <div class="feed-card__head">
                <div class="feed-card__author">
                  <img class="feed-card__avatar" src="../shared/assets/logo.png" alt="ヒロ // Hiro" />
                  <div>
                    <div class="feed-card__author-name">ヒロ // Hiro</div>
                    <div class="feed-card__author-date">${formatDate(p.date)}${p.course ? ` · ${escapeHtml(p.course)}` : ""}</div>
                  </div>
                </div>
                <span class="diario-badge">${escapeHtml(typeLabel)}${hasPdf ? " · PDF" : ""}</span>
              </div>

              <h3 class="feed-card__title"><a href="post.html?slug=${encodeURIComponent(p.slug)}">${escapeHtml(p.title)}</a></h3>
              ${inlinePreview}
              ${renderCarouselHtml(p, imgs)}

              <div class="feed-card__foot">
                <div class="feed-card__tags">
                  ${tags.map(tg => `<button type="button" class="diario-tag-btn${currentTag === tg ? " is-active" : ""}" data-tag="${escapeHtml(tg)}">#${escapeHtml(tg)}</button>`).join("")}
                </div>
                <a class="btn" href="post.html?slug=${encodeURIComponent(p.slug)}">${escapeHtml(t("diary.readMore", "Ler publicação →"))}</a>
              </div>
            </article>
          `;
        }).join("");
      } else {
        grid.innerHTML = list.map(p => {
          const typeKey = p.type || "diario";
          const typeLabel = getTypeLabel(typeKey);
          const cover = sanitizeUrl(p.cover);
          const tags = Array.isArray(p.tags) ? p.tags.filter(Boolean) : [];
          const imgCount = Array.isArray(p.images) ? p.images.length : 0;
          const hasPdf = Array.isArray(p.attachments) && p.attachments.some(a => /\.pdf$/i.test(a.url || ""));
          const tagLine = [
            ...tags.map(tg => "#" + tg),
            ...(imgCount > 0 ? [`${imgCount} img`] : []),
            ...(hasPdf ? ["PDF"] : [])
          ].join(" · ");

          return `
            <a class="diario-card" href="post.html?slug=${encodeURIComponent(p.slug)}">
              ${cover ? `<img class="diario-card__cover" src="${escapeHtml(cover)}" alt="${escapeHtml(p.title)}" loading="lazy" />` : ""}
              <div class="diario-card__meta">
                <span class="date">${formatDate(p.date)}</span>
                <span class="diario-badge">${escapeHtml(typeLabel)}</span>
              </div>
              <h3>${escapeHtml(p.title)}</h3>
              ${p.summary ? `<p>${escapeHtml(p.summary)}</p>` : ""}
              ${tagLine ? `<span class="tags">${escapeHtml(tagLine)}</span>` : ""}
            </a>
          `;
        }).join("");
      }
    }

    // Eventos de controle
    if (filters) {
      filters.addEventListener("click", (e) => {
        const btn = e.target.closest("button");
        if (!btn) return;
        filters.querySelectorAll("button").forEach(b => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        currentType = btn.dataset.type || "all";
        renderFeed();
      });
    }

    if (viewSwitch) {
      viewSwitch.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-view]");
        if (!btn) return;
        currentView = btn.dataset.view;
        if (window.LV) LV.storage.set(VIEW_KEY, currentView);
        renderFeed();
      });
    }

    const handleTagClick = (e) => {
      const btn = e.target.closest("button[data-tag]");
      if (!btn) return;
      const clicked = btn.dataset.tag;
      currentTag = (clicked === currentTag && clicked !== "all") ? "all" : clicked;
      renderFeed();
    };
    if (tagsBar) tagsBar.addEventListener("click", handleTagClick);

    grid.addEventListener("click", (e) => {
      // Tag clicada dentro de um card do feed
      if (e.target.closest("button[data-tag]")) {
        handleTagClick(e);
        return;
      }
      // Navegação do carrossel inline no feed
      const carousel = e.target.closest(".feed-carousel");
      if (!carousel) return;
      const slug = carousel.dataset.slug;
      const post = posts.find(p => p.slug === slug);
      if (!post) return;
      const imgs = collectPostImages(post);
      if (imgs.length <= 1) return;

      const slideBtn = e.target.closest("[data-slide]");
      const dotBtn = e.target.closest("[data-dot]");
      if (slideBtn) {
        const cur = carouselState.get(slug) || 0;
        const next = (cur + Number(slideBtn.dataset.slide) + imgs.length) % imgs.length;
        carouselState.set(slug, next);
        renderFeed();
      } else if (dotBtn) {
        carouselState.set(slug, Number(dotBtn.dataset.dot));
        renderFeed();
      }
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        query = searchInput.value;
        renderFeed();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "/" && document.activeElement !== searchInput && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
          e.preventDefault();
          searchInput.focus();
        }
      });
    }

    wireLightbox(grid);
    document.addEventListener("lv:langchange", renderFeed);
    renderFeed();
  }

  // =========================================================
  // MODO 2: Leitor de Artigo / Trabalho / Pesquisa (post.html)
  // =========================================================
  async function initPost() {
    const container = document.getElementById("diario-post");
    const readerWrap = document.getElementById("diario-reader");
    const tocEl = document.getElementById("diario-toc");
    if (!container) return;

    const params = new URLSearchParams(location.search);
    const slug = params.get("slug");

    let posts = [];
    try {
      posts = await fetchPosts();
    } catch {
      container.innerHTML = `<a class="diario-back" href="./">${escapeHtml(t("diary.back", "← Voltar ao Diário"))}</a><p class="mono">&gt; Erro ao carregar posts.json.</p>`;
      return;
    }

    const post = posts.find(p => p.slug === slug);
    if (!post) {
      container.innerHTML = `
        <a class="diario-back" href="./">${escapeHtml(t("diary.back", "← Voltar ao Diário"))}</a>
        <h1>${escapeHtml(t("diary.notFoundTitle", "Publicação não encontrada"))}</h1>
        <p>${escapeHtml(t("diary.notFoundDesc", "O registro solicitado não existe ou foi movido."))}</p>
      `;
      return;
    }

    document.title = `${post.title} · Diário · ヒロ // Hiro`;

    let rawMarkdown = "";
    if (post.file) {
      try {
        const res = await fetch(post.file, { cache: "no-cache" });
        if (!res.ok) throw new Error();
        rawMarkdown = await res.text();
      } catch {
        rawMarkdown = `> Não foi possível carregar o arquivo ${post.file}.`;
      }
    } else if (Array.isArray(post.content)) {
      rawMarkdown = post.content.join("\n\n");
    } else if (typeof post.content === "string" && post.content.trim()) {
      rawMarkdown = post.content;
    } else if (post.summary) {
      rawMarkdown = post.summary;
    }

    const parsed = parseMarkdown(rawMarkdown);
    const readMin = estimateReadingMinutes(rawMarkdown);
    const typeKey = post.type || "diario";
    const cover = sanitizeUrl(post.cover);
    const tags = Array.isArray(post.tags) ? post.tags.filter(Boolean) : [];
    const images = Array.isArray(post.images) ? post.images.filter(img => img && sanitizeUrl(img.src)) : [];
    const attachments = Array.isArray(post.attachments) ? post.attachments.filter(a => a && sanitizeUrl(a.url)) : [];
    const academicItems = [post.institution, post.course, post.author].filter(Boolean);

    function renderArticle() {
      const typeLabel = getTypeLabel(typeKey);
      const readLabel = `${readMin} ${t("diary.minRead", "min de leitura")}`;

      container.innerHTML = `
        <a class="diario-back" href="./">${escapeHtml(t("diary.back", "← Voltar ao Diário"))}</a>
        <header class="diario-post__header">
          <div class="diario-post__meta">
            <span class="date">${formatDate(post.date)}</span>
            <span class="diario-badge">${escapeHtml(typeLabel)}</span>
            <span class="diario-reading-time">· ${escapeHtml(readLabel)}</span>
          </div>
          <h1>${escapeHtml(post.title)}</h1>
          ${tags.length ? `<div class="diario-post__tags">${escapeHtml(tags.map(tg => "#" + tg).join(" · "))}</div>` : ""}
          ${academicItems.length ? `<div class="diario-academic-meta">${academicItems.map(x => `<span>${escapeHtml(x)}</span>`).join("")}</div>` : ""}
        </header>
        ${cover ? `<figure class="diario-post__cover"><img src="${escapeHtml(cover)}" alt="${escapeHtml(post.title)}" data-zoom="1" /></figure>` : ""}
        <div class="diario-post__body" id="diario-body">${parsed.html}</div>
        ${images.length ? `
          <section class="diario-gallery">
            <h2>${escapeHtml(t("diary.imagesHeading", "Imagens"))}</h2>
            <div class="diario-gallery__grid">
              ${images.map(img => `
                <figure class="diario-gallery__item" data-zoom="1" data-src="${escapeHtml(sanitizeUrl(img.src))}" data-caption="${escapeHtml(img.caption || post.title)}">
                  <img src="${escapeHtml(sanitizeUrl(img.src))}" alt="${escapeHtml(img.caption || post.title)}" loading="lazy" />
                  ${img.caption ? `<figcaption>${escapeHtml(img.caption)}</figcaption>` : ""}
                </figure>
              `).join("")}
            </div>
          </section>
        ` : ""}
        ${attachments.length ? `
          <section class="diario-attachments">
            <h2>${escapeHtml(t("diary.attachmentsHeading", "Anexos & Referências"))}</h2>
            <div class="diario-attachments__list">
              ${attachments.map((a, idx) => {
                const safeUrl = sanitizeUrl(a.url);
                const isPdf = /\.pdf$/i.test(safeUrl) || a.embed === true;
                return `
                  <a class="btn" href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener">${escapeHtml(a.label || "Abrir anexo")} →</a>
                  ${isPdf ? `<button type="button" class="btn btn--primary" data-pdf-toggle="${idx}" data-pdf-url="${escapeHtml(safeUrl)}">${escapeHtml(t("diary.pdfPreview", "Visualizar PDF aqui"))}</button>` : ""}
                `;
              }).join("")}
            </div>
            <div id="diario-pdf-slot"></div>
          </section>
        ` : ""}
      `;

      // Sumário automático lateral (TOC) quando há 2 ou mais seções
      if (tocEl && readerWrap) {
        if (parsed.headings.length >= 2) {
          readerWrap.classList.add("has-toc");
          tocEl.hidden = false;
          tocEl.innerHTML = `
            <h2 class="diario-toc__title">&gt; ${escapeHtml(t("diary.tocTitle", "Sumário"))}</h2>
            <ul>
              ${parsed.headings.map(h => `
                <li><a href="#${escapeHtml(h.id)}" class="${h.level === 3 ? "is-sub" : ""}" data-toc-id="${escapeHtml(h.id)}">${escapeHtml(h.text)}</a></li>
              `).join("")}
            </ul>
          `;
          setupTocScrollSpy(tocEl);
        } else {
          readerWrap.classList.remove("has-toc");
          tocEl.hidden = true;
          tocEl.innerHTML = "";
        }
      }

      // Renderiza LaTeX via KaTeX sob demanda se o artigo contiver fórmulas
      renderMathIfNeeded(document.getElementById("diario-body"), rawMarkdown);
    }

    function setupTocScrollSpy(tocContainer) {
      if (!("IntersectionObserver" in window)) return;
      const links = new Map();
      tocContainer.querySelectorAll("a[data-toc-id]").forEach(a => links.set(a.dataset.tocId, a));
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            links.forEach(a => a.classList.remove("is-active"));
            const active = links.get(entry.target.id);
            if (active) active.classList.add("is-active");
          }
        });
      }, { rootMargin: "-15% 0px -70% 0px" });
      links.forEach((_, id) => {
        const heading = document.getElementById(id);
        if (heading) observer.observe(heading);
      });
    }

    // Delegação: copiar código + preview embutido de PDF
    container.addEventListener("click", (e) => {
      const copyBtn = e.target.closest(".diario-code-copy");
      if (copyBtn) {
        const pre = copyBtn.parentElement.querySelector("code");
        if (pre && navigator.clipboard) {
          navigator.clipboard.writeText(pre.textContent || "").then(() => {
            copyBtn.textContent = t("diary.copied", "Copiado!");
            setTimeout(() => { copyBtn.textContent = t("diary.copyCode", "Copiar"); }, 1600);
          }).catch(() => {});
        }
        return;
      }

      const pdfBtn = e.target.closest("[data-pdf-toggle]");
      if (pdfBtn) {
        const slot = document.getElementById("diario-pdf-slot");
        if (!slot) return;
        const activeUrl = slot.dataset.activeUrl || "";
        const targetUrl = pdfBtn.dataset.pdfUrl || "";
        if (activeUrl === targetUrl) {
          slot.innerHTML = "";
          slot.dataset.activeUrl = "";
          pdfBtn.textContent = t("diary.pdfPreview", "Visualizar PDF aqui");
        } else {
          slot.dataset.activeUrl = targetUrl;
          slot.innerHTML = `<div class="diario-pdf-wrap"><iframe src="${escapeHtml(targetUrl)}" title="PDF Preview"></iframe></div>`;
          pdfBtn.textContent = t("diary.pdfHide", "Ocultar PDF");
        }
      }
    });

    wireLightbox(container);
    document.addEventListener("lv:langchange", renderArticle);
    renderArticle();
  }

  window.LVDiario = {
    parseMarkdown,
    estimateReadingMinutes,
    renderMathIfNeeded,
    formatDate,
    escapeHtml,
    sanitizeUrl,
    fetchPosts
  };

  document.addEventListener("DOMContentLoaded", () => {
    initFeed();
    initPost();
  });
})();
