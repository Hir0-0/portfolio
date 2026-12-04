/* =========================================================
   diario.js — motor estático do Diário / Blog (GitHub Pages)
   Lê diario/posts.json + arquivos Markdown (.md) opcionais
   ========================================================= */
(function () {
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

  function renderInline(text) {
    let out = escapeHtml(text);
    // Código inline
    out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
    // Imagens inline ![alt](src)
    out = out.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => {
      const safe = sanitizeUrl(src);
      if (!safe) return "";
      return `<figure><img src="${escapeHtml(safe)}" alt="${alt}" loading="lazy" data-zoom="1" />${alt ? `<figcaption>${alt}</figcaption>` : ""}</figure>`;
    });
    // Links [texto](url)
    out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
      const safe = sanitizeUrl(url);
      if (!safe) return label;
      const isExt = /^https?:\/\//i.test(safe);
      return `<a href="${escapeHtml(safe)}"${isExt ? ' target="_blank" rel="noopener"' : ""}>${label}</a>`;
    });
    // Negrito e itálico
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return out;
  }

  // Parser Markdown enxuto e seguro para artigos, trabalhos e notas
  function parseMarkdown(md) {
    const lines = String(md ?? "").replace(/\r\n/g, "\n").split("\n");
    const html = [];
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
        html.push(`<pre><code${lang ? ` class="language-${lang}"` : ""}>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
        continue;
      }

      // Linha em branco
      if (!line.trim()) {
        i++;
        continue;
      }

      // Separador horizontal
      if (/^(\-{3,}|\*{3,})$/.test(line.trim())) {
        html.push("<hr />");
        i++;
        continue;
      }

      // Títulos #, ##, ###
      const hMatch = line.match(/^(#{1,4})\s+(.+)$/);
      if (hMatch) {
        const level = hMatch[1].length;
        html.push(`<h${level}>${renderInline(hMatch[2].trim())}</h${level}>`);
        i++;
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

      // Lista não-ordenada (- ou *)
      if (/^\s*[-*]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          items.push(`<li>${renderInline(lines[i].replace(/^\s*[-*]\s+/, ""))}</li>`);
          i++;
        }
        html.push(`<ul>${items.join("")}</ul>`);
        continue;
      }

      // Lista ordenada (1. )
      if (/^\s*\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          items.push(`<li>${renderInline(lines[i].replace(/^\s*\d+\.\s+/, ""))}</li>`);
          i++;
        }
        html.push(`<ol>${items.join("")}</ol>`);
        continue;
      }

      // Imagem isolada em linha própria
      const imgMatch = line.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (imgMatch) {
        html.push(renderInline(line.trim()));
        i++;
        continue;
      }

      // Parágrafo normal
      const para = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{1,4}\s|```|>\s?|\s*[-*]\s+|\s*\d+\.\s+|(\-{3,}|\*{3,})$)/.test(lines[i])
      ) {
        para.push(lines[i]);
        i++;
      }
      html.push(`<p>${para.map(renderInline).join(" ")}</p>`);
    }

    return html.join("\n");
  }

  async function fetchPosts() {
    const res = await fetch("posts.json", { cache: "no-cache" });
    if (!res.ok) throw new Error("Não foi possível carregar posts.json");
    const data = await res.json();
    return Array.isArray(data)
      ? data.slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")))
      : [];
  }

  // Modo 1: Feed (diario/index.html)
  async function initFeed() {
    const grid = document.getElementById("diario-grid");
    const filters = document.getElementById("diario-filters");
    const countEl = document.getElementById("diario-count");
    if (!grid) return;

    let posts = [];
    let currentType = "all";

    try {
      posts = await fetchPosts();
    } catch {
      grid.innerHTML = `<div class="diario-empty">&gt; Erro ao carregar posts.json.</div>`;
      return;
    }

    function renderFeed() {
      const list = currentType === "all"
        ? posts
        : posts.filter(p => (p.type || "diario") === currentType);

      if (countEl) {
        const unit = list.length === 1 ? t("diary.singular", "publicação") : t("diary.plural", "publicações");
        countEl.textContent = `${list.length} ${unit}`;
      }

      if (!list.length) {
        grid.innerHTML = `<div class="diario-empty">${escapeHtml(t("diary.empty", "> Nenhuma publicação nesta categoria ainda."))}</div>`;
        return;
      }

      grid.innerHTML = list.map(p => {
        const typeKey = p.type || "diario";
        const typeLabel = getTypeLabel(typeKey);
        const cover = sanitizeUrl(p.cover);
        const tags = Array.isArray(p.tags) ? p.tags.filter(Boolean) : [];
        const imgCount = Array.isArray(p.images) ? p.images.length : 0;
        const tagLine = [...tags, ...(imgCount > 0 ? [`${imgCount} img`] : [])].join(" · ");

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

    document.addEventListener("lv:langchange", renderFeed);
    renderFeed();
  }

  // Modo 2: Leitor de post/artigo (diario/post.html?slug=...)
  async function initPost() {
    const container = document.getElementById("diario-post");
    if (!container) return;

    const params = new URLSearchParams(location.search);
    const slug = params.get("slug");

    let posts = [];
    try {
      posts = await fetchPosts();
    } catch {
      container.innerHTML = `<a class="diario-back" href="./">← Voltar ao Diário</a><p class="mono">&gt; Erro ao carregar posts.json.</p>`;
      return;
    }

    const post = posts.find(p => p.slug === slug);
    if (!post) {
      container.innerHTML = `
        <a class="diario-back" href="./">← Voltar ao Diário</a>
        <h1>Publicação não encontrada</h1>
        <p>O registro solicitado não existe ou foi movido.</p>
      `;
      return;
    }

    document.title = `${post.title} · Diário · Portfolio`;

    let bodyHtml = "";
    if (post.file) {
      try {
        const res = await fetch(post.file, { cache: "no-cache" });
        if (!res.ok) throw new Error();
        const md = await res.text();
        bodyHtml = parseMarkdown(md);
      } catch {
        bodyHtml = `<p class="mono">&gt; Não foi possível carregar o arquivo ${escapeHtml(post.file)}.</p>`;
      }
    } else if (Array.isArray(post.content)) {
      bodyHtml = post.content.map(p => `<p>${renderInline(p)}</p>`).join("");
    } else if (typeof post.content === "string" && post.content.trim()) {
      bodyHtml = parseMarkdown(post.content);
    } else if (post.summary) {
      bodyHtml = `<p>${renderInline(post.summary)}</p>`;
    }

    const typeKey = post.type || "diario";
    const typeLabel = getTypeLabel(typeKey);
    const cover = sanitizeUrl(post.cover);
    const tags = Array.isArray(post.tags) ? post.tags.filter(Boolean) : [];
    const images = Array.isArray(post.images) ? post.images.filter(img => img && sanitizeUrl(img.src)) : [];
    const attachments = Array.isArray(post.attachments) ? post.attachments.filter(a => a && sanitizeUrl(a.url)) : [];

    container.innerHTML = `
      <a class="diario-back" href="./" data-i18n="diary.back">${escapeHtml(t("diary.back", "← Voltar ao Diário"))}</a>
      <header class="diario-post__header">
        <div class="diario-post__meta">
          <span class="date">${formatDate(post.date)}</span>
          <span class="diario-badge" data-i18n="diary.${escapeHtml(typeKey)}">${escapeHtml(typeLabel)}</span>
        </div>
        <h1>${escapeHtml(post.title)}</h1>
        ${tags.length ? `<div class="diario-post__tags">${escapeHtml(tags.join(" · "))}</div>` : ""}
      </header>
      ${cover ? `<figure class="diario-post__cover"><img src="${escapeHtml(cover)}" alt="${escapeHtml(post.title)}" data-zoom="1" /></figure>` : ""}
      <div class="diario-post__body">${bodyHtml}</div>
      ${images.length ? `
        <section class="diario-gallery">
          <h2 data-i18n="diary.imagesHeading">${escapeHtml(t("diary.imagesHeading", "Imagens"))}</h2>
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
          <h2 data-i18n="diary.attachmentsHeading">${escapeHtml(t("diary.attachmentsHeading", "Anexos & Referências"))}</h2>
          <div class="diario-attachments__list">
            ${attachments.map(a => `
              <a class="btn" href="${escapeHtml(sanitizeUrl(a.url))}" target="_blank" rel="noopener">${escapeHtml(a.label || "Abrir anexo")} →</a>
            `).join("")}
          </div>
        </section>
      ` : ""}
    `;

    // Lightbox para ampliar imagens do artigo ou galeria
    const lb = document.getElementById("diario-lightbox");
    const lbMedia = document.getElementById("dlb-media");
    const lbCaption = document.getElementById("dlb-caption");
    if (lb && lbMedia) {
      const closeLb = () => {
        lb.classList.remove("is-open");
        lb.setAttribute("aria-hidden", "true");
        lbMedia.innerHTML = "";
      };

      container.addEventListener("click", (e) => {
        const trigger = e.target.closest("[data-zoom]");
        if (!trigger) return;
        const src = trigger.dataset.src || trigger.getAttribute("src");
        const caption = trigger.dataset.caption || trigger.getAttribute("alt") || "";
        if (!src) return;
        lbMedia.innerHTML = `<img src="${escapeHtml(src)}" alt="${escapeHtml(caption)}" />`;
        if (lbCaption) lbCaption.textContent = caption || post.title;
        lb.classList.add("is-open");
        lb.setAttribute("aria-hidden", "false");
      });

      lb.addEventListener("click", (e) => {
        if (e.target === lb || e.target.classList.contains("lightbox__close")) closeLb();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lb.classList.contains("is-open")) closeLb();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initFeed();
    initPost();
  });
})();
