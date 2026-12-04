/* =========================================================
   chrome.js — Header, Nav, Seletor de Idioma e Footer únicos
   Fonte única de verdade para todas as páginas do portfólio
   ========================================================= */
(function () {
  const scriptEl = document.currentScript;
  const rawSrc = scriptEl ? scriptEl.getAttribute("src") || "" : "";
  const BASE = rawSrc.replace(/shared\/js\/chrome\.js.*$/, "");

  const NAV_ITEMS = [
    { href: "index.html",       i18n: "nav.home",       label: "Home" },
    { href: "projetos.html",    i18n: "nav.projects",   label: "Projetos" },
    { href: "galeria.html",     i18n: "nav.gallery",    label: "Galeria" },
    { href: "beats.html",       i18n: "nav.beats",      label: "Beats" },
    { href: "prototipos.html",  i18n: "nav.prototypes", label: "Protótipos" },
    { href: "consultoria.html", i18n: "nav.services",   label: "Serviços" },
    { href: "diario/",          i18n: "nav.diary",      label: "Diário", diarioHref: "./" }
  ];

  function resolveHref(item) {
    if (BASE === "../" && item.diarioHref) return item.diarioHref;
    return BASE + item.href;
  }

  function buildHeader() {
    const header = document.querySelector('[data-chrome="header"], .site-header');
    if (!header) return;

    const lang = window.LVi18n ? LVi18n.getLang() : "pt";
    const navLinks = NAV_ITEMS.map(item =>
      `<a href="${resolveHref(item)}" data-i18n="${item.i18n}">${item.label}</a>`
    ).join("\n      ");

    header.className = "site-header";
    header.innerHTML = `
    <a class="site-logo" href="${BASE}index.html">
      <img src="${BASE}shared/assets/logo.png" alt="Logo ヒロ // Hiro" data-i18n-attr="alt:brand.logoAlt" />
      <span class="site-logo__text">ヒロ <span>// HIRO</span></span>
    </a>
    <nav class="site-nav" aria-label="Navegação principal" data-i18n-attr="aria-label:nav.ariaMain">
      ${navLinks}
    </nav>
    <div class="header-controls">
      <select class="lang-select" aria-label="Selecionar idioma" data-i18n-attr="aria-label:lang.label">
        <option value="pt"${lang === "pt" ? " selected" : ""}>PT</option>
        <option value="en"${lang === "en" ? " selected" : ""}>EN</option>
        <option value="fr"${lang === "fr" ? " selected" : ""}>FR</option>
        <option value="ja"${lang === "ja" ? " selected" : ""}>JA</option>
      </select>
      <button class="nav-toggle" type="button" aria-label="Abrir menu" aria-expanded="false" data-i18n-attr="aria-label:nav.openMenu">≡</button>
    </div>`;

    const select = header.querySelector(".lang-select");
    if (select) {
      select.addEventListener("change", (e) => {
        if (window.LVi18n) LVi18n.setLang(e.target.value);
      });
    }
  }

  function buildFooter() {
    const footer = document.querySelector('[data-chrome="footer"], .site-footer');
    if (!footer) return;
    const isDiary = footer.dataset.footer === "diario" || BASE === "../";
    const key = isDiary ? "footer.diary" : "footer.main";
    const year = new Date().getFullYear();

    footer.className = "site-footer";
    footer.innerHTML = `<p>© ${year} · <span data-i18n="${key}">ヒロ // Hiro · ATELIÊ DIGITAL // PORTFOLIO</span></p>`;
  }

  // Analytics leve e sem cookies (GoatCounter) — preencha seu código (ex: "hiro") para ativar
  const GOATCOUNTER_SITE = "";

  function initAnalytics() {
    if (!GOATCOUNTER_SITE || location.hostname === "localhost" || location.hostname === "127.0.0.1") return;
    if (document.querySelector('script[data-goatcounter]')) return;
    const s = document.createElement("script");
    s.async = true;
    s.src = "//gc.zgo.at/count.js";
    s.setAttribute("data-goatcounter", `https://${GOATCOUNTER_SITE}.goatcounter.com/count`);
    document.head.appendChild(s);
  }

  function mountChrome() {
    buildHeader();
    buildFooter();
    if (window.LVi18n) LVi18n.apply(document);
    initAnalytics();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountChrome, { once: true });
  } else {
    mountChrome();
  }
})();
