/* =========================================================
   compositor.js — Compositor visual de posts para o Diário
   Gera e exporta .md + posts.json mesclado com preview 1:1
   ========================================================= */
(function () {
  const DRAFT_KEY = "lv-diario-draft-v1";
  const localPreviews = new Map(); // "midias/foo.png" -> blob URL para preview imediato

  function slugify(str) {
    return String(str ?? "")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 70);
  }

  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  document.addEventListener("DOMContentLoaded", async () => {
    const els = {
      title: document.getElementById("c-title"),
      slug: document.getElementById("c-slug"),
      date: document.getElementById("c-date"),
      type: document.getElementById("c-type"),
      mode: document.getElementById("c-mode"),
      institution: document.getElementById("c-institution"),
      course: document.getElementById("c-course"),
      tags: document.getElementById("c-tags"),
      summary: document.getElementById("c-summary"),
      cover: document.getElementById("c-cover"),
      coverPick: document.getElementById("c-cover-pick"),
      body: document.getElementById("c-body"),
      imagesList: document.getElementById("c-images-list"),
      addImageBtn: document.getElementById("c-add-image"),
      pickImagesInput: document.getElementById("c-pick-images"),
      attachList: document.getElementById("c-attach-list"),
      addAttachBtn: document.getElementById("c-add-attach"),
      preview: document.getElementById("c-preview"),
      jsonOut: document.getElementById("c-json-out"),
      status: document.getElementById("c-status"),
      slugWarn: document.getElementById("c-slug-warn"),
      dlMd: document.getElementById("c-dl-md"),
      dlJson: document.getElementById("c-dl-json"),
      copyJson: document.getElementById("c-copy-json"),
      copyMd: document.getElementById("c-copy-md"),
      resetBtn: document.getElementById("c-reset"),
      toolbar: document.getElementById("c-md-toolbar")
    };

    if (!els.title || !els.body) return;

    let existingPosts = [];
    let slugTouched = false;

    try {
      existingPosts = await window.LVDiario.fetchPosts();
    } catch {
      existingPosts = [];
    }

    let images = [];
    let attachments = [];

    function flash(msg) {
      if (!els.status) return;
      els.status.textContent = "> " + msg;
    }

    function createRowInput(placeholder, value, onChange) {
      const inp = document.createElement("input");
      inp.type = "text";
      inp.placeholder = placeholder;
      inp.value = value || "";
      inp.addEventListener("input", () => { onChange(inp.value); update(); });
      return inp;
    }

    function renderImagesEditor() {
      els.imagesList.innerHTML = "";
      images.forEach((img, idx) => {
        const row = document.createElement("div");
        row.className = "comp-row";
        row.appendChild(createRowInput("midias/foto.jpg", img.src, v => { img.src = v; }));
        row.appendChild(createRowInput("Legenda da imagem", img.caption, v => { img.caption = v; }));
        const del = document.createElement("button");
        del.type = "button";
        del.className = "comp-del";
        del.textContent = "×";
        del.setAttribute("aria-label", "Remover imagem");
        del.onclick = () => { images.splice(idx, 1); renderImagesEditor(); update(); };
        row.appendChild(del);
        els.imagesList.appendChild(row);
      });
    }

    function renderAttachEditor() {
      els.attachList.innerHTML = "";
      attachments.forEach((att, idx) => {
        const row = document.createElement("div");
        row.className = "comp-row";
        row.appendChild(createRowInput("Rótulo (ex: Baixar PDF)", att.label, v => { att.label = v; }));
        row.appendChild(createRowInput("midias/trabalho.pdf", att.url, v => { att.url = v; }));
        const del = document.createElement("button");
        del.type = "button";
        del.className = "comp-del";
        del.textContent = "×";
        del.setAttribute("aria-label", "Remover anexo");
        del.onclick = () => { attachments.splice(idx, 1); renderAttachEditor(); update(); };
        row.appendChild(del);
        els.attachList.appendChild(row);
      });
    }

    function buildEntry() {
      const slug = slugify(els.slug.value || els.title.value) || "novo-post";
      const mode = els.mode.value;
      const tags = els.tags.value.split(",").map(s => s.trim()).filter(Boolean);
      const cleanImages = images.filter(i => i.src.trim()).map(i => ({
        src: i.src.trim(),
        caption: i.caption.trim()
      }));
      const cleanAttach = attachments.filter(a => a.url.trim()).map(a => ({
        label: a.label.trim() || "Abrir anexo",
        url: a.url.trim()
      }));

      const entry = {
        slug,
        title: els.title.value.trim() || "Sem título",
        date: els.date.value || todayIso(),
        type: els.type.value || "artigo",
        tags,
        summary: els.summary.value.trim(),
        cover: els.cover.value.trim()
      };

      if (els.institution.value.trim()) entry.institution = els.institution.value.trim();
      if (els.course.value.trim()) entry.course = els.course.value.trim();

      if (mode === "markdown") {
        entry.file = `posts/${slug}.md`;
      } else {
        entry.content = els.body.value
          .split(/\n\s*\n/)
          .map(p => p.trim())
          .filter(Boolean);
      }

      entry.images = cleanImages;
      entry.attachments = cleanAttach;
      return entry;
    }

    function resolvePreviewImg(src) {
      const clean = String(src || "").trim();
      return localPreviews.get(clean) || clean;
    }

    function saveDraft() {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify({
          title: els.title.value,
          slug: els.slug.value,
          slugTouched,
          date: els.date.value,
          type: els.type.value,
          mode: els.mode.value,
          institution: els.institution.value,
          course: els.course.value,
          tags: els.tags.value,
          summary: els.summary.value,
          cover: els.cover.value,
          body: els.body.value,
          images,
          attachments
        }));
      } catch {}
    }

    function loadDraft() {
      try {
        const raw = localStorage.getItem(DRAFT_KEY);
        if (!raw) {
          els.date.value = todayIso();
          return;
        }
        const d = JSON.parse(raw);
        els.title.value = d.title || "";
        els.slug.value = d.slug || "";
        slugTouched = Boolean(d.slugTouched);
        els.date.value = d.date || todayIso();
        els.type.value = d.type || "artigo";
        els.mode.value = d.mode || "markdown";
        els.institution.value = d.institution || "";
        els.course.value = d.course || "";
        els.tags.value = d.tags || "";
        els.summary.value = d.summary || "";
        els.cover.value = d.cover || "";
        els.body.value = d.body || "";
        images = Array.isArray(d.images) ? d.images : [];
        attachments = Array.isArray(d.attachments) ? d.attachments : [];
      } catch {
        els.date.value = todayIso();
      }
    }

    function update() {
      saveDraft();
      const entry = buildEntry();
      const isMd = els.mode.value === "markdown";

      // Aviso se o slug já existir em posts.json
      const dup = existingPosts.some(p => p.slug === entry.slug);
      if (els.slugWarn) {
        els.slugWarn.textContent = dup
          ? `⚠ Slug "${entry.slug}" já existe em posts.json — ao baixar o posts.json completo ele será atualizado.`
          : "";
      }

      if (els.dlMd) {
        els.dlMd.disabled = !isMd;
        els.dlMd.textContent = `⬇ Baixar ${entry.slug}.md`;
      }

      // JSON formatado
      els.jsonOut.textContent = JSON.stringify(entry, null, 2);

      // Preview ao vivo usando exatamente o parser de diario.js
      const { parseMarkdown, estimateReadingMinutes, renderMathIfNeeded, formatDate, escapeHtml } = window.LVDiario;
      const rawMd = els.body.value || entry.summary || "";
      const parsed = parseMarkdown(rawMd);
      const readMin = estimateReadingMinutes(rawMd);
      const coverSrc = resolvePreviewImg(entry.cover);
      const academic = [entry.institution, entry.course].filter(Boolean);

      els.preview.innerHTML = `
        <header class="diario-post__header">
          <div class="diario-post__meta">
            <span class="date">${formatDate(entry.date)}</span>
            <span class="diario-badge">${escapeHtml(entry.type)}</span>
            <span class="diario-reading-time">· ${readMin} min de leitura</span>
          </div>
          <h1>${escapeHtml(entry.title)}</h1>
          ${entry.tags.length ? `<div class="diario-post__tags">${escapeHtml(entry.tags.map(t => "#" + t).join(" · "))}</div>` : ""}
          ${academic.length ? `<div class="diario-academic-meta">${academic.map(x => `<span>${escapeHtml(x)}</span>`).join("")}</div>` : ""}
        </header>
        ${coverSrc ? `<figure class="diario-post__cover"><img src="${escapeHtml(coverSrc)}" alt="${escapeHtml(entry.title)}" /></figure>` : ""}
        <div class="diario-post__body" id="comp-preview-body">${parsed.html}</div>
        ${entry.images.length ? `
          <section class="diario-gallery">
            <h2>Imagens (${entry.images.length})</h2>
            <div class="diario-gallery__grid">
              ${entry.images.map(im => `
                <figure class="diario-gallery__item">
                  <img src="${escapeHtml(resolvePreviewImg(im.src))}" alt="${escapeHtml(im.caption || entry.title)}" />
                  ${im.caption ? `<figcaption>${escapeHtml(im.caption)}</figcaption>` : ""}
                </figure>
              `).join("")}
            </div>
          </section>
        ` : ""}
        ${entry.attachments.length ? `
          <section class="diario-attachments">
            <h2>Anexos (${entry.attachments.length})</h2>
            <div class="diario-attachments__list">
              ${entry.attachments.map(a => `<span class="btn">${escapeHtml(a.label)} →</span>`).join("")}
            </div>
          </section>
        ` : ""}
      `;

      // Substitui caminhos de imagens inline locais por preview blob se selecionadas nesta sessão
      els.preview.querySelectorAll("img").forEach(img => {
        const rawAttr = img.getAttribute("src");
        if (localPreviews.has(rawAttr)) img.src = localPreviews.get(rawAttr);
      });

      renderMathIfNeeded(document.getElementById("comp-preview-body"), rawMd);
    }

    // Inserção de snippets na barra de ferramentas Markdown
    function insertSnippet(before, after, sample) {
      const ta = els.body;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;
      const selected = ta.value.slice(start, end) || sample;
      const replacement = before + selected + after;
      ta.value = ta.value.slice(0, start) + replacement + ta.value.slice(end);
      ta.focus();
      ta.setSelectionRange(start + before.length, start + before.length + selected.length);
      update();
    }

    if (els.toolbar) {
      els.toolbar.addEventListener("click", (e) => {
        const btn = e.target.closest("button[data-md]");
        if (!btn) return;
        const kind = btn.dataset.md;
        if (kind === "h2") insertSnippet("\n## ", "\n", "Subtítulo da seção");
        else if (kind === "h3") insertSnippet("\n### ", "\n", "Subseção");
        else if (kind === "bold") insertSnippet("**", "**", "texto em destaque");
        else if (kind === "italic") insertSnippet("*", "*", "itálico");
        else if (kind === "quote") insertSnippet("\n> ", "\n", "Citação ou nota importante.");
        else if (kind === "list") insertSnippet("\n- ", "\n- Item 2\n", "Item 1");
        else if (kind === "code") insertSnippet("\n```js\n", "\n```\n", "console.log('olá');");
        else if (kind === "table") insertSnippet("\n| Coluna 1 | Coluna 2 | Coluna 3 |\n| --- | --- | --- |\n| ", " | Valor B | Valor C |\n", "Valor A");
        else if (kind === "math") insertSnippet("\n$$\n", "\n$$\n", "E = mc^2");
        else if (kind === "img") insertSnippet("\n![Legenda da imagem](midias/", ")\n", "figura.png");
      });
    }

    // Eventos de formulário
    els.title.addEventListener("input", () => {
      if (!slugTouched) els.slug.value = slugify(els.title.value);
      update();
    });
    els.slug.addEventListener("input", () => { slugTouched = true; update(); });
    [els.date, els.type, els.mode, els.institution, els.course, els.tags, els.summary, els.cover, els.body]
      .forEach(el => el.addEventListener("input", update));

    // Seletor de arquivo local para capa (preenche midias/<nome> + preview instantâneo)
    if (els.coverPick) {
      els.coverPick.addEventListener("change", () => {
        const file = els.coverPick.files[0];
        if (!file) return;
        const rel = `midias/${file.name}`;
        localPreviews.set(rel, URL.createObjectURL(file));
        els.cover.value = rel;
        update();
        flash(`Capa apontada para "${rel}". Lembre-se de salvar o arquivo em diario/midias/.`);
        els.coverPick.value = "";
      });
    }

    // Galeria de imagens
    els.addImageBtn.addEventListener("click", () => {
      images.push({ src: "midias/", caption: "" });
      renderImagesEditor();
      update();
    });

    if (els.pickImagesInput) {
      els.pickImagesInput.addEventListener("change", () => {
        const files = Array.from(els.pickImagesInput.files || []);
        files.forEach(file => {
          const rel = `midias/${file.name}`;
          localPreviews.set(rel, URL.createObjectURL(file));
          images.push({ src: rel, caption: file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ") });
        });
        renderImagesEditor();
        update();
        if (files.length) flash(`${files.length} imagem(ns) adicionada(s). Salve os arquivos em diario/midias/.`);
        els.pickImagesInput.value = "";
      });
    }

    // Anexos / PDFs
    els.addAttachBtn.addEventListener("click", () => {
      attachments.push({ label: "Baixar PDF completo", url: "midias/" });
      renderAttachEditor();
      update();
    });

    // Exportações de 1 clique
    els.dlMd.addEventListener("click", () => {
      const entry = buildEntry();
      downloadFile(`${entry.slug}.md`, els.body.value.trim() + "\n", "text/markdown;charset=utf-8");
      flash(`Arquivo "${entry.slug}.md" baixado! Salve-o em diario/posts/${entry.slug}.md.`);
    });

    els.dlJson.addEventListener("click", () => {
      const entry = buildEntry();
      const merged = [entry, ...existingPosts.filter(p => p.slug !== entry.slug)];
      downloadFile("posts.json", JSON.stringify(merged, null, 2) + "\n", "application/json;charset=utf-8");
      flash(`"posts.json" mesclado (${merged.length} publicações) baixado! Substitua diario/posts.json.`);
    });

    els.copyJson.addEventListener("click", () => {
      const txt = JSON.stringify(buildEntry(), null, 2);
      navigator.clipboard?.writeText(txt).then(() => flash("Objeto JSON copiado para a área de transferência!"));
    });

    els.copyMd.addEventListener("click", () => {
      navigator.clipboard?.writeText(els.body.value).then(() => flash("Conteúdo Markdown copiado para a área de transferência!"));
    });

    els.resetBtn.addEventListener("click", () => {
      if (!confirm("Limpar todo o rascunho atual?")) return;
      localStorage.removeItem(DRAFT_KEY);
      slugTouched = false;
      els.title.value = "";
      els.slug.value = "";
      els.date.value = todayIso();
      els.type.value = "artigo";
      els.mode.value = "markdown";
      els.institution.value = "";
      els.course.value = "";
      els.tags.value = "";
      els.summary.value = "";
      els.cover.value = "";
      els.body.value = "";
      images = [];
      attachments = [];
      renderImagesEditor();
      renderAttachEditor();
      update();
      flash("Rascunho limpo.");
    });

    loadDraft();
    renderImagesEditor();
    renderAttachEditor();
    update();
  });
})();
