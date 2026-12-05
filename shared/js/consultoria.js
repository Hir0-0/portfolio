/* =========================================================
   consultoria.js — Serviços, Cases Reais e Contato (4 idiomas)
   ========================================================= */
(function () {
  const DATA = {
    pt: {
      viewProject: "Ver no Portfólio →",
      liveDemo: "Demo ao Vivo ↗",
      services: [
        {
          title: "Consultoria de Moda & Marketing",
          meta: "estratégia · branding · moda",
          body: "Diagnóstico de marca, posicionamento criativo, direção estética para moda e plano editorial de marketing digital. Acompanhamento consultivo sob medida para marcas autorais e negócios criativos."
        },
        {
          title: "Desenvolvimento Web & Aplicações",
          meta: "full-stack · web apps · MVPs",
          body: "Criação de aplicações web interativas, dashboards comerciais, ferramentas SaaS, experiências em Canvas/WebGL e portfólios sob medida com foco em performance e identidade própria."
        },
        {
          title: "Design & Identidade Visual",
          meta: "UI/UX · marca · sistema visual",
          body: "Desenvolvimento de identidade visual, design de interfaces (UI/UX), sistemas tipográficos e manuais práticos prontos para web, editorial e campanhas."
        },
        {
          title: "Ilustração sob Encomenda",
          meta: "editorial · personagem · concept art",
          body: "Capas, retratos, personagens e peças autorais. Pacotes a partir de 1 peça finalizada em alta resolução com rodadas estruturadas de revisão."
        },
        {
          title: "Produção Musical & Sound Design",
          meta: "beats · trilhas · identidade sonora",
          body: "Beats autorais, trilhas originais, loops e design sonoro sob medida para jogos, apps, moda e vídeos curtos."
        }
      ],
      cases: [
        {
          title: "ヒロ // Hiro · Ateliê Digital",
          meta: "design · código · plataforma editorial",
          body: "Este próprio portfólio: arquitetura estática multilíngue (PT/EN/FR/JA) sem etapa de build, estética construtivista com modo terminal, fundos interativos 2D/3D, vitrine de apps com sandbox embutido e plataforma de diário/artigos."
        },
        {
          title: "TheLeadColectron",
          meta: "SaaS · inteligência comercial · marketing",
          body: "Aplicação de dashboard em TypeScript/React para coleta e qualificação de leads de marketing segmentados por nicho e região geográfica — acelerando a rotina de prospecção B2B para consultores e equipes comerciais.",
          projectId: "the-lead-colectron",
          demoUrl: "https://hir0-0.github.io/TheLeadColectron-demo-/"
        },
        {
          title: "Munsell 3D Color Analyzer",
          meta: "Three.js · ciência da cor · moda & design",
          body: "Analisador cromático interativo em 3D no espaço Munsell (Matiz, Valor e Croma) com clustering K-Means em CIELAB, harmonias 3D, Rosa dos Ventos de Matiz, auditoria WCAG e exportação PNG/SVG/JSON.",
          projectId: "munsell-3d-color-analyzer",
          demoUrl: "prototipos/munsell-3d-color-analyzer/index.html"
        },
        {
          title: "SocialMedia Planner",
          meta: "produto digital · planejamento editorial",
          body: "Ferramenta web de planejamento mensal para redes sociais que centraliza calendário editorial, formatos e campanhas criativas em uma interface limpa e ágil voltada a criadores e estrategistas de marketing.",
          projectId: "socialmedia-planner",
          demoUrl: "https://hir0-0.github.io/socialmedia-planner/"
        }
      ]
    },

    en: {
      viewProject: "View in Portfolio →",
      liveDemo: "Live Demo ↗",
      services: [
        {
          title: "Fashion & Marketing Consulting",
          meta: "strategy · branding · fashion",
          body: "Brand diagnosis, creative positioning, fashion aesthetic direction, and digital marketing editorial planning tailored for independent labels and creative businesses."
        },
        {
          title: "Web & App Development",
          meta: "full-stack · web apps · MVPs",
          body: "Interactive web applications, commercial dashboards, SaaS tools, Canvas/WebGL experiences, and bespoke digital products built with strong visual identity."
        },
        {
          title: "Design & Visual Identity",
          meta: "UI/UX · branding · design systems",
          body: "Visual identity creation, UI/UX interface design, typographic systems, and practical brand guidelines ready for web and campaigns."
        },
        {
          title: "Custom Illustration",
          meta: "editorial · character · concept art",
          body: "Covers, portraits, character design, and bespoke editorial artwork delivered in high resolution with structured revision rounds."
        },
        {
          title: "Music Production & Sound Design",
          meta: "beats · scores · sonic branding",
          body: "Original beats, soundtracks, loops, and bespoke sound design crafted for games, apps, fashion films, and short-form video."
        }
      ],
      cases: [
        {
          title: "ヒロ // Hiro · Digital Atelier",
          meta: "design · engineering · editorial platform",
          body: "This portfolio itself: zero-build multilingual static architecture (PT/EN/FR/JA), constructivist terminal aesthetics, reactive 2D/3D backgrounds, embedded demo sandbox, and a full journal/article platform."
        },
        {
          title: "TheLeadColectron",
          meta: "SaaS · lead intelligence · marketing",
          body: "TypeScript/React dashboard for collecting and qualifying marketing leads segmented by niche and geographic region — streamlining B2B prospecting for consultants and commercial teams.",
          projectId: "the-lead-colectron",
          demoUrl: "https://hir0-0.github.io/TheLeadColectron-demo-/"
        },
        {
          title: "Munsell 3D Color Analyzer",
          meta: "Three.js · color science · fashion & design",
          body: "Interactive 3D color-space analyzer in the Munsell system (Hue, Value, Chroma) featuring CIELAB K-Means clustering, 3D harmony lines, Hue Compass Rose, WCAG contrast auditing, and PNG/SVG/JSON export.",
          projectId: "munsell-3d-color-analyzer",
          demoUrl: "prototipos/munsell-3d-color-analyzer/index.html"
        },
        {
          title: "SocialMedia Planner",
          meta: "digital product · editorial ops",
          body: "Monthly social media planning workspace unifying editorial calendars, creative formats, and campaign tracking in a fast, clean workflow for creators and marketing strategists.",
          projectId: "socialmedia-planner",
          demoUrl: "https://hir0-0.github.io/socialmedia-planner/"
        }
      ]
    },

    fr: {
      viewProject: "Voir dans le Portfolio →",
      liveDemo: "Démo Live ↗",
      services: [
        {
          title: "Conseil Mode & Marketing",
          meta: "stratégie · branding · mode",
          body: "Diagnostic de marque, positionnement créatif, direction esthétique mode et plan éditorial marketing sur mesure pour marques indépendantes et projets créatifs."
        },
        {
          title: "Développement Web & Applications",
          meta: "full-stack · web apps · MVP",
          body: "Applications web interactives, tableaux de bord commerciaux, outils SaaS et expériences Canvas/WebGL conçus avec performance et identité affirmée."
        },
        {
          title: "Design & Identité Visuelle",
          meta: "UI/UX · marque · système visuel",
          body: "Création d'identité visuelle, design d'interfaces UI/UX, systèmes typographiques et mini-chartes prêtes pour le web et vos campagnes."
        },
        {
          title: "Illustration sur Commande",
          meta: "éditorial · personnage · concept art",
          body: "Couvertures, portraits, personnages et illustrations originales livrées en haute résolution avec étapes de révision."
        },
        {
          title: "Production Musicale & Sound Design",
          meta: "beats · bandes-son · identité sonore",
          body: "Beats originaux, boucles et design sonore sur mesure pour jeux, applications, mode et formats courts."
        }
      ],
      cases: [
        {
          title: "ヒロ // Hiro · Atelier Numérique",
          meta: "design · code · plateforme éditoriale",
          body: "Ce portfolio lui-même : architecture statique multilingue zéro-build (PT/EN/FR/JA), esthétique constructiviste/terminal, arrière-plans 2D/3D réactifs et plateforme de journal/articles."
        },
        {
          title: "TheLeadColectron",
          meta: "SaaS · intelligence commerciale · marketing",
          body: "Tableau de bord TypeScript/React dédié à la collecte et qualification de leads marketing par niche et région géographique.",
          projectId: "the-lead-colectron",
          demoUrl: "https://hir0-0.github.io/TheLeadColectron-demo-/"
        },
        {
          title: "Munsell 3D Color Analyzer",
          meta: "Three.js · science couleur · mode & design",
          body: "Analyseur chromatique 3D interactif dans l'espace Munsell (Teinte, Valeur, Chroma) avec K-Means CIELAB, harmonies 3D, Rose des Vents, audit WCAG et export PNG/SVG/JSON.",
          projectId: "munsell-3d-color-analyzer",
          demoUrl: "prototipos/munsell-3d-color-analyzer/index.html"
        },
        {
          title: "SocialMedia Planner",
          meta: "produit numérique · calendrier éditorial",
          body: "Outil de planification mensuelle pour réseaux sociaux centralisant calendrier éditorial, campagnes et créations dans une interface claire et rapide.",
          projectId: "socialmedia-planner",
          demoUrl: "https://hir0-0.github.io/socialmedia-planner/"
        }
      ]
    },

    ja: {
      viewProject: "ポートフォリオで見る →",
      liveDemo: "デモを開く ↗",
      services: [
        {
          title: "ファッション＆マーケティング相談",
          meta: "戦略 · ブランディング · ファッション",
          body: "ブランド診断、クリエイティブポジショニング、ファッション領域のディレクション、デジタルマーケティングの編集計画を一貫して支援します。"
        },
        {
          title: "Web・アプリ開発",
          meta: "フルスタック · Webアプリ · MVP",
          body: "インタラクティブなWebアプリ、商用ダッシュボード、SaaSツール、Canvas/WebGL体験を独自の美意識と実用性で設計・開発します。"
        },
        {
          title: "デザイン＆ビジュアルアイデンティティ",
          meta: "UI/UX · ロゴ · デザインシステム",
          body: "ブランドアイデンティティ、UI/UX設計、タイポグラフィシステムおよび実践的なガイドラインを制作します。"
        },
        {
          title: "イラスト制作（コミッション）",
          meta: "エディトリアル · キャラクター · コンセプトアート",
          body: "カバーアート、ポートレート、キャラクターデザイン、オリジナル作品を高解像度で納品します。"
        },
        {
          title: "音楽制作＆サウンドデザイン",
          meta: "ビート · 楽曲 · サウンドアイデンティティ",
          body: "ゲーム・アプリ・ファッション映像・ショート動画向けのオリジナルビートやサウンドデザインを制作します。"
        }
      ],
      cases: [
        {
          title: "ヒロ // Hiro · デジタルアトリエ",
          meta: "デザイン · 開発 · エディトリアル基盤",
          body: "本ポートフォリオ自体。ゼロビルドの4言語対応（PT/EN/FR/JA）、構成主義×ターミナルUI、2D/3D背景、埋め込みデモ実行環境、ブログ／研究プラットフォームを統合。"
        },
        {
          title: "TheLeadColectron",
          meta: "SaaS · 営業インテリジェンス · マーケティング",
          body: "ニッチ分野×地域別にマーケティングリードを収集・整理するTypeScript/React製ダッシュボード。B2B開拓業務を大幅に効率化。",
          projectId: "the-lead-colectron",
          demoUrl: "https://hir0-0.github.io/TheLeadColectron-demo-/"
        },
        {
          title: "Munsell 3D Color Analyzer",
          meta: "Three.js · 色彩解析 · ファッション＆デザイン",
          body: "マンセル色空間（色相・明度・彩度）の3Dカラーアナライザー。CIELAB K-Means代表色抽出、3D配色調和、WCAGコントラスト診断、PNG/SVG/JSON出力を搭載。",
          projectId: "munsell-3d-color-analyzer",
          demoUrl: "prototipos/munsell-3d-color-analyzer/index.html"
        },
        {
          title: "SocialMedia Planner",
          meta: "デジタルプロダクト · 編集運用",
          body: "SNSの月間編集カレンダーとキャンペーンを一元管理するWebプランナー。クリエイターとマーケターの実務フローに最適化。",
          projectId: "socialmedia-planner",
          demoUrl: "https://hir0-0.github.io/socialmedia-planner/"
        }
      ]
    }
  };

  function getPack() {
    const lang = window.LVi18n ? LVi18n.getLang() : "pt";
    return DATA[lang] || DATA.pt;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const sg = document.getElementById("svc-grid");
    const cg = document.getElementById("cases-grid");
    const modal = document.getElementById("modal");
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");
    if (!sg || !cg || !modal) return;

    function createCard(it) {
      const el = document.createElement("article");
      el.className = "svc-card";
      el.tabIndex = 0;
      el.setAttribute("role", "button");
      const h3 = document.createElement("h3");
      h3.textContent = it.title;
      const p = document.createElement("p");
      p.textContent = it.meta;
      el.append(h3, p);
      el.addEventListener("click", () => openModal(it));
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(it);
        }
      });
      return el;
    }

    function openModal(it) {
      const pack = getPack();
      document.getElementById("m-title").textContent = it.title;
      document.getElementById("m-meta").textContent = "> " + it.meta;
      const bodyEl = document.getElementById("m-body");
      bodyEl.innerHTML = "";
      const p = document.createElement("p");
      p.textContent = it.body;
      bodyEl.appendChild(p);

      if (it.projectId || it.demoUrl) {
        const actions = document.createElement("div");
        actions.style.display = "flex";
        actions.style.flexWrap = "wrap";
        actions.style.gap = "0.6rem";
        actions.style.marginTop = "1.2rem";

        if (it.demoUrl) {
          const demoA = document.createElement("a");
          demoA.className = "btn btn--primary";
          demoA.href = it.demoUrl;
          demoA.target = "_blank";
          demoA.rel = "noopener";
          demoA.textContent = pack.liveDemo;
          actions.appendChild(demoA);
        }
        if (it.projectId) {
          const projA = document.createElement("a");
          projA.className = "btn";
          projA.href = `projetos.html?id=${encodeURIComponent(it.projectId)}`;
          projA.textContent = pack.viewProject;
          actions.appendChild(projA);
        }
        bodyEl.appendChild(actions);
      }

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
    }

    function closeModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
    }

    function render() {
      const pack = getPack();
      sg.innerHTML = "";
      cg.innerHTML = "";
      pack.services.forEach(s => sg.appendChild(createCard(s)));
      pack.cases.forEach(c => cg.appendChild(createCard(c)));
    }

    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.classList.contains("modal__close")) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });

    if (contactForm && formStatus) {
      contactForm.addEventListener("submit", (e) => {
        const action = contactForm.getAttribute("action") || "";
        if (!action || action.includes("TODO_FORMSPREE_URL")) {
          e.preventDefault();
          formStatus.textContent = window.LVi18n
            ? LVi18n.t("services.formPending")
            : "> Formulário ainda sem endpoint Formspree configurado. Use o link de E-mail abaixo.";
        }
      });
    }

    document.addEventListener("lv:langchange", render);
    render();
  });
})();
