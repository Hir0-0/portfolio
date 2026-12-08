/* =========================================================
   consultoria.js — Serviços, Processo, Cases Reais e Contato
   FormSubmit.co AJAX + Fallback mailto + 4 idiomas (PT/EN/FR/JA)
   ========================================================= */
(function () {
  const CONTACT_EMAIL = "poisedera@gmail.com";

  const DATA = {
    pt: {
      detailsBtn: "Detalhes",
      quoteBtn: "Orçamento →",
      requestServiceBtn: "Solicitar este serviço →",
      similarBtn: "Quero algo parecido →",
      deliverablesHeading: "Principais entregáveis",
      timelinePrefix: "Prazo médio estimado:",
      viewProject: "Ver no Portfólio →",
      liveDemo: "Demo ao Vivo ↗",
      servicePlaceholder: "Selecione um serviço...",
      otherServiceOption: "Outro / Projeto multidisciplinar",
      subjectPrefix: "Orçamento: ",
      similarPrefix: "Projeto similar a ",
      budgets: [
        { value: "A definir", label: "A definir / Conversar sobre escopo" },
        { value: "Até R$ 1.500", label: "Até R$ 1.500" },
        { value: "R$ 1.500 – R$ 5.000", label: "R$ 1.500 – R$ 5.000" },
        { value: "R$ 5.000 – R$ 15.000", label: "R$ 5.000 – R$ 15.000" },
        { value: "Acima de R$ 15.000", label: "Acima de R$ 15.000" }
      ],
      timelines: [
        { value: "Flexível", label: "Flexível / Sem urgência" },
        { value: "Urgente (1–2 semanas)", label: "Urgente (1–2 semanas)" },
        { value: "Curto prazo (~1 mês)", label: "Curto prazo (~1 mês)" },
        { value: "Médio/longo prazo (2+ meses)", label: "Médio/longo prazo (2+ meses)" }
      ],
      services: [
        {
          id: "consultoria-moda-marketing",
          code: "01 //",
          accent: "#F2A03D",
          title: "Consultoria de Moda & Marketing",
          meta: "estratégia · branding · direção criativa",
          timeline: "2–4 semanas",
          summary: "Posicionamento criativo, direção estética para moda e plano editorial de marketing digital para marcas autorais.",
          body: "Diagnóstico completo de marca, posicionamento criativo, direção estética para coleções e campanhas de moda, além de plano editorial de marketing digital. Acompanhamento consultivo sob medida para marcas autorais e negócios criativos que buscam consistência entre estética e conversão.",
          deliverables: [
            "Diagnóstico de marca, público e posicionamento",
            "Direção estética, paleta cromática e moodboard",
            "Plano editorial mensal e estratégia de conteúdo",
            "Sessões de acompanhamento e revisão de campanha"
          ]
        },
        {
          id: "dev-web-apps",
          code: "02 //",
          accent: "#04B2D9",
          title: "Desenvolvimento Web & Aplicações",
          meta: "full-stack · web apps · Three.js · MVPs",
          timeline: "1–6 semanas",
          summary: "Web apps interativos, dashboards SaaS, landing pages autorais e experiências em Canvas/WebGL de alta performance.",
          body: "Criação de aplicações web interativas, dashboards comerciais, ferramentas SaaS, experiências em Canvas/WebGL (Three.js) e portfólios sob medida — da arquitetura à publicação, com foco em velocidade, responsividade e identidade visual marcante.",
          deliverables: [
            "Interface responsiva (desktop & mobile) com código limpo",
            "Integração de APIs, persistência local/nuvem ou formulários",
            "Otimização de performance, SEO e acessibilidade",
            "Deploy em produção + documentação de manutenção"
          ]
        },
        {
          id: "design-identidade",
          code: "03 //",
          accent: "#F25430",
          title: "Design & Identidade Visual",
          meta: "UI/UX · marca · sistema visual",
          timeline: "1–3 semanas",
          summary: "Identidades visuais memoráveis, design de interfaces (UI/UX) e sistemas tipográficos prontos para web e campanhas.",
          body: "Desenvolvimento de identidade visual autoral, design de interfaces (UI/UX), sistemas tipográficos e manuais práticos prontos para aplicação em produtos digitais, editorial, embalagens e redes sociais.",
          deliverables: [
            "Logotipo, variações de marca e sistema tipográfico",
            "Paleta cromática testada em contraste (WCAG)",
            "Protótipos navegáveis de UI/UX (web ou app)",
            "Mini-manual da marca + arquivos vetoriais (SVG/PDF)"
          ]
        },
        {
          id: "ilustracao",
          code: "04 //",
          accent: "#54D930",
          title: "Ilustração sob Encomenda",
          meta: "editorial · personagem · concept art",
          timeline: "5–10 dias",
          summary: "Capas, retratos, personagens e peças autorais em alta resolução com rodadas estruturadas de revisão.",
          body: "Criação de capas musicais ou editoriais, retratos estilizados, design de personagens, concept art e ilustrações autorais. Trabalho em etapas claras (rascunho, linha/cor e finalização) com arquivos prontos para impressão e digital.",
          deliverables: [
            "Exploração inicial de composição e rascunhos (sketches)",
            "Até 2 rodadas estruturadas de revisão",
            "Arte final em alta resolução (PNG/TIFF/CMYK se impresso)",
            "Licenciamento claro de uso pessoal ou comercial"
          ]
        },
        {
          id: "producao-musical",
          code: "05 //",
          accent: "#05AFF2",
          title: "Produção Musical & Sound Design",
          meta: "beats · trilhas · identidade sonora",
          timeline: "3–7 dias",
          summary: "Beats autorais, trilhas originais, loops e design sonoro sob medida para jogos, apps, moda e vídeos curtos.",
          body: "Produção de beats originais, trilhas sonoras atmosféricas, loops interativos e sound design (SFX e micro-interações) sob medida para jogos indie, aplicativos, fashion films, podcasts e campanhas em vídeo.",
          deliverables: [
            "Faixa original mixada e masterizada (WAV 24-bit + MP3)",
            "Stems separados e versões em loop sob demanda",
            "Sound effects (SFX) para UI, jogos ou transições",
            "Direitos de uso alinhados ao canal de publicação"
          ]
        }
      ],
      process: [
        {
          num: "01 //",
          title: "Briefing",
          desc: "Você envia sua ideia pelo formulário ou e-mail. Alinhamos objetivos, referências estéticas, escopo e prazo."
        },
        {
          num: "02 //",
          title: "Proposta & Escopo",
          desc: "Em até 48h você recebe um plano claro com entregáveis, cronograma, rodadas de revisão e valor fechado."
        },
        {
          num: "03 //",
          title: "Produção & Checkpoints",
          desc: "Execução em ciclos curtos com prévias navegáveis ou visuais para validar cada decisão sem surpresas."
        },
        {
          num: "04 //",
          title: "Entrega & Suporte",
          desc: "Arquivos finais em alta resolução ou deploy publicado em produção, guia de uso e suporte pós-entrega."
        }
      ],
      cases: [
        {
          title: "TheLeadColectron",
          tag: "SaaS · Marketing",
          meta: "TypeScript · React · Inteligência Comercial",
          accent: "#04B2D9",
          cover: "shared/assets/projects/leadcolectron-cover.webp",
          body: "Aplicação de dashboard em TypeScript/React para coleta e qualificação de leads de marketing segmentados por nicho e região geográfica — acelerando a rotina de prospecção B2B para consultores e equipes comerciais.",
          projectId: "the-lead-colectron",
          demoUrl: "https://hir0-0.github.io/TheLeadColectron-demo-/",
          relatedServiceId: "dev-web-apps"
        },
        {
          title: "Munsell 3D Color Analyzer",
          tag: "Three.js · Moda & Cor",
          meta: "WebGL · CIELAB K-Means · Auditoria WCAG",
          accent: "#F2A03D",
          cover: "shared/assets/projects/munsell-3d-cover.webp",
          body: "Analisador cromático interativo em 3D no espaço Munsell (Matiz, Valor e Croma) com clustering K-Means em CIELAB, harmonias 3D, Rosa dos Ventos de Matiz, auditoria WCAG e exportação PNG/SVG/JSON.",
          projectId: "munsell-3d-color-analyzer",
          demoUrl: "prototipos/munsell-3d-color-analyzer/index.html",
          relatedServiceId: "consultoria-moda-marketing"
        },
        {
          title: "CifraChain",
          tag: "Dev & Segurança",
          meta: "Web Crypto · NIST PQC · Zero-Server",
          accent: "#54D930",
          cover: "shared/assets/projects/cifrachain-cover.webp",
          body: "Suíte 100% client-side para cifragem em cadeia de arquivos e mensagens com Criptografia Pós-Quântica (NIST ML-KEM / ML-DSA / SLH-DSA), cofre local e simulador interativo do protocolo quântico BB84.",
          projectId: "cifrachain",
          demoUrl: "https://hir0-0.github.io/CifraChain-cryptFiles/",
          relatedServiceId: "dev-web-apps"
        },
        {
          title: "The Well — Aetheria: O Poço",
          tag: "Game Dev · 2.5D",
          meta: "Three.js · WFC Procedural · Editor In-Game",
          accent: "#F25430",
          cover: "shared/assets/projects/the-well-cover.webp",
          body: "RPG roguelike de sobrevivência com renderizador híbrido 2D Canvas e 2.5D Three.js, mundo procedural em chunks, 100 andares abissais, editor integrado in-game [F1] e save offline/nuvem.",
          projectId: "the-well",
          demoUrl: "https://hir0-0.github.io/The-Well/",
          relatedServiceId: "dev-web-apps"
        },
        {
          title: "SocialMedia Planner",
          tag: "Marketing Ops",
          meta: "React · IndexedDB · Calendário Editorial",
          accent: "#F2A03D",
          cover: "shared/assets/projects/socialmedia-planner-cover.webp",
          body: "Ferramenta web de planejamento mensal para redes sociais que centraliza calendário editorial, formatos, campanhas criativas e exportação PDF para criadores e estrategistas de marketing.",
          projectId: "socialmedia-planner",
          demoUrl: "https://hir0-0.github.io/socialmedia-planner/",
          relatedServiceId: "consultoria-moda-marketing"
        },
        {
          title: "ヒロ // Hiro · Ateliê Digital",
          tag: "Design & Editorial",
          meta: "Zero-Build · 4 Idiomas · Construtivismo",
          accent: "#05AFF2",
          cover: "shared/assets/og-cover.png",
          body: "Este próprio portfólio: arquitetura estática multilíngue (PT/EN/FR/JA) sem etapa de build, estética construtivista com modo terminal, fundos interativos 2D/3D, vitrine de apps com sandbox embutido e plataforma de diário/artigos.",
          demoUrl: "index.html",
          relatedServiceId: "design-identidade"
        }
      ]
    },

    en: {
      detailsBtn: "Details",
      quoteBtn: "Get Quote →",
      requestServiceBtn: "Request this service →",
      similarBtn: "Build something similar →",
      deliverablesHeading: "Key deliverables",
      timelinePrefix: "Estimated turnaround:",
      viewProject: "View in Portfolio →",
      liveDemo: "Live Demo ↗",
      servicePlaceholder: "Select a service...",
      otherServiceOption: "Other / Multidisciplinary project",
      subjectPrefix: "Quote: ",
      similarPrefix: "Project similar to ",
      budgets: [
        { value: "To be discussed", label: "To be discussed / Open scope" },
        { value: "Under $500", label: "Under $500" },
        { value: "$500 – $1,500", label: "$500 – $1,500" },
        { value: "$1,500 – $4,000", label: "$1,500 – $4,000" },
        { value: "$4,000+", label: "$4,000+" }
      ],
      timelines: [
        { value: "Flexible", label: "Flexible / No rush" },
        { value: "Urgent (1–2 weeks)", label: "Urgent (1–2 weeks)" },
        { value: "Short-term (~1 month)", label: "Short-term (~1 month)" },
        { value: "Long-term (2+ months)", label: "Long-term (2+ months)" }
      ],
      services: [
        {
          id: "consultoria-moda-marketing",
          code: "01 //",
          accent: "#F2A03D",
          title: "Fashion & Marketing Consulting",
          meta: "strategy · branding · creative direction",
          timeline: "2–4 weeks",
          summary: "Creative positioning, fashion aesthetic direction, and digital marketing editorial planning for independent labels.",
          body: "Comprehensive brand diagnosis, creative positioning, fashion aesthetic direction for collections and campaigns, and structured digital marketing editorial plans tailored for independent brands and creative businesses.",
          deliverables: [
            "Brand, audience, and positioning diagnosis",
            "Aesthetic direction, color palette & moodboard",
            "Monthly editorial plan and content strategy",
            "Ongoing advisory and campaign review sessions"
          ]
        },
        {
          id: "dev-web-apps",
          code: "02 //",
          accent: "#04B2D9",
          title: "Web & App Development",
          meta: "full-stack · web apps · Three.js · MVPs",
          timeline: "1–6 weeks",
          summary: "Interactive web apps, SaaS dashboards, custom landing pages, and high-performance Canvas/WebGL experiences.",
          body: "End-to-end engineering of interactive web applications, commercial dashboards, SaaS tools, Canvas/WebGL (Three.js) experiences, and bespoke digital products built with speed, responsiveness, and unmistakable visual identity.",
          deliverables: [
            "Responsive UI (desktop & mobile) with clean architecture",
            "API integrations, local/cloud storage, or custom forms",
            "Performance, SEO, and accessibility optimization",
            "Production deployment + concise handover docs"
          ]
        },
        {
          id: "design-identidade",
          code: "03 //",
          accent: "#F25430",
          title: "Design & Visual Identity",
          meta: "UI/UX · branding · design systems",
          timeline: "1–3 weeks",
          summary: "Distinctive visual identities, UI/UX interface design, and typographic systems ready for web and campaigns.",
          body: "Original visual identity creation, UI/UX interface design, typographic hierarchies, and practical brand guidelines ready for digital products, editorial layouts, packaging, and campaigns.",
          deliverables: [
            "Logo suite, brand marks, and typography system",
            "WCAG-checked color system for web & print",
            "Interactive UI/UX prototypes (web or app)",
            "Practical brand guide + vector source files (SVG/PDF)"
          ]
        },
        {
          id: "ilustracao",
          code: "04 //",
          accent: "#54D930",
          title: "Custom Illustration",
          meta: "editorial · character · concept art",
          timeline: "5–10 days",
          summary: "Covers, portraits, character designs, and original editorial art delivered in high resolution with structured revisions.",
          body: "Bespoke album or editorial covers, stylized portraits, character design, and concept art delivered through transparent stages (rough sketches, line/color, final polish) in print and digital formats.",
          deliverables: [
            "Initial composition exploration and rough sketches",
            "Up to 2 structured revision rounds",
            "High-resolution master files (PNG/TIFF/CMYK if print)",
            "Clear personal or commercial usage licensing"
          ]
        },
        {
          id: "producao-musical",
          code: "05 //",
          accent: "#05AFF2",
          title: "Music Production & Sound Design",
          meta: "beats · scores · sonic branding",
          timeline: "3–7 days",
          summary: "Original beats, scores, loops, and bespoke sound design crafted for games, apps, fashion films, and video.",
          body: "Production of original beats, atmospheric soundtracks, seamless game loops, and bespoke sound design (SFX & UI micro-interactions) tailored for indie games, apps, fashion films, and short-form video.",
          deliverables: [
            "Mixed & mastered original track (24-bit WAV + MP3)",
            "Separated stems and seamless loop cuts on request",
            "Custom SFX for UI, games, or motion graphics",
            "Usage rights tailored to your release channels"
          ]
        }
      ],
      process: [
        {
          num: "01 //",
          title: "Briefing",
          desc: "Share your idea via the form or email. We align on goals, visual references, scope, and target timeline."
        },
        {
          num: "02 //",
          title: "Proposal & Scope",
          desc: "Within 48h you receive a clear roadmap with deliverables, milestones, revision rounds, and fixed pricing."
        },
        {
          num: "03 //",
          title: "Build & Checkpoints",
          desc: "Short iterative cycles with live previews or visual checkpoints so every decision is validated early."
        },
        {
          num: "04 //",
          title: "Delivery & Support",
          desc: "High-res final assets or live production deployment, practical documentation, and post-launch support."
        }
      ],
      cases: [
        {
          title: "TheLeadColectron",
          tag: "SaaS · Marketing",
          meta: "TypeScript · React · Lead Intelligence",
          accent: "#04B2D9",
          cover: "shared/assets/projects/leadcolectron-cover.webp",
          body: "TypeScript/React dashboard for collecting and qualifying marketing leads segmented by niche and geographic region — streamlining B2B prospecting for consultants and commercial teams.",
          projectId: "the-lead-colectron",
          demoUrl: "https://hir0-0.github.io/TheLeadColectron-demo-/",
          relatedServiceId: "dev-web-apps"
        },
        {
          title: "Munsell 3D Color Analyzer",
          tag: "Three.js · Color Science",
          meta: "WebGL · CIELAB K-Means · WCAG Audit",
          accent: "#F2A03D",
          cover: "shared/assets/projects/munsell-3d-cover.webp",
          body: "Interactive 3D color-space analyzer in the Munsell system (Hue, Value, Chroma) featuring CIELAB K-Means clustering, 3D harmony lines, Hue Compass Rose, WCAG contrast auditing, and PNG/SVG/JSON export.",
          projectId: "munsell-3d-color-analyzer",
          demoUrl: "prototipos/munsell-3d-color-analyzer/index.html",
          relatedServiceId: "consultoria-moda-marketing"
        },
        {
          title: "CifraChain",
          tag: "Dev & Security",
          meta: "Web Crypto · NIST PQC · Zero-Server",
          accent: "#54D930",
          cover: "shared/assets/projects/cifrachain-cover.webp",
          body: "100% client-side cipher-chaining suite for files and messages with NIST Post-Quantum Cryptography (ML-KEM / ML-DSA / SLH-DSA), local encrypted vault, and an interactive BB84 quantum simulator.",
          projectId: "cifrachain",
          demoUrl: "https://hir0-0.github.io/CifraChain-cryptFiles/",
          relatedServiceId: "dev-web-apps"
        },
        {
          title: "The Well — Aetheria",
          tag: "Game Dev · 2.5D",
          meta: "Three.js · WFC Procedural · In-Game Editor",
          accent: "#F25430",
          cover: "shared/assets/projects/the-well-cover.webp",
          body: "Hybrid 2D Canvas + 2.5D Three.js survival roguelike RPG with chunk-based procedural worlds, 100 abyssal floors, built-in [F1] content editor, and offline/cloud saves.",
          projectId: "the-well",
          demoUrl: "https://hir0-0.github.io/The-Well/",
          relatedServiceId: "dev-web-apps"
        },
        {
          title: "SocialMedia Planner",
          tag: "Marketing Ops",
          meta: "React · IndexedDB · Editorial Calendar",
          accent: "#F2A03D",
          cover: "shared/assets/projects/socialmedia-planner-cover.webp",
          body: "Monthly social media planning workspace unifying editorial calendars, creative formats, campaign tracking, and PDF export in a clean workflow for creators and marketing strategists.",
          projectId: "socialmedia-planner",
          demoUrl: "https://hir0-0.github.io/socialmedia-planner/",
          relatedServiceId: "consultoria-moda-marketing"
        },
        {
          title: "ヒロ // Hiro · Digital Atelier",
          tag: "Design & Editorial",
          meta: "Zero-Build · 4 Languages · Constructivism",
          accent: "#05AFF2",
          cover: "shared/assets/og-cover.png",
          body: "This portfolio itself: zero-build multilingual static architecture (PT/EN/FR/JA), constructivist terminal aesthetics, reactive 2D/3D backgrounds, embedded demo sandbox, and a full journal/article platform.",
          demoUrl: "index.html",
          relatedServiceId: "design-identidade"
        }
      ]
    },

    fr: {
      detailsBtn: "Détails",
      quoteBtn: "Devis →",
      requestServiceBtn: "Demander ce service →",
      similarBtn: "Projet similaire →",
      deliverablesHeading: "Livrables principaux",
      timelinePrefix: "Délai moyen estimé :",
      viewProject: "Voir dans le Portfolio →",
      liveDemo: "Démo Live ↗",
      servicePlaceholder: "Choisir un service...",
      otherServiceOption: "Autre / Projet multidisciplinaire",
      subjectPrefix: "Devis : ",
      similarPrefix: "Projet similaire à ",
      budgets: [
        { value: "À définir", label: "À définir / Discuter du périmètre" },
        { value: "Moins de 500 €", label: "Moins de 500 €" },
        { value: "500 € – 1 500 €", label: "500 € – 1 500 €" },
        { value: "1 500 € – 4 000 €", label: "1 500 € – 4 000 €" },
        { value: "Plus de 4 000 €", label: "Plus de 4 000 €" }
      ],
      timelines: [
        { value: "Flexible", label: "Flexible / Sans urgence" },
        { value: "Urgent (1–2 semaines)", label: "Urgent (1–2 semaines)" },
        { value: "Court terme (~1 mois)", label: "Court terme (~1 mois)" },
        { value: "Moyen/long terme (2+ mois)", label: "Moyen/long terme (2+ mois)" }
      ],
      services: [
        {
          id: "consultoria-moda-marketing",
          code: "01 //",
          accent: "#F2A03D",
          title: "Conseil Mode & Marketing",
          meta: "stratégie · branding · direction créative",
          timeline: "2–4 semaines",
          summary: "Positionnement créatif, direction esthétique mode et plan éditorial marketing sur mesure pour marques indépendantes.",
          body: "Diagnostic de marque, positionnement créatif, direction esthétique pour collections et campagnes mode, ainsi qu'un plan éditorial marketing digital conçu pour allier singularité et performance.",
          deliverables: [
            "Diagnostic de marque, cible et positionnement",
            "Direction esthétique, palette chromatique et moodboard",
            "Calendrier éditorial mensuel et stratégie de contenu",
            "Sessions de suivi et révision de campagnes"
          ]
        },
        {
          id: "dev-web-apps",
          code: "02 //",
          accent: "#04B2D9",
          title: "Développement Web & Applications",
          meta: "full-stack · web apps · Three.js · MVP",
          timeline: "1–6 semaines",
          summary: "Applications web interactives, tableaux de bord SaaS et expériences Canvas/WebGL rapides et identitaires.",
          body: "Conception et développement d'applications web interactives, tableaux de bord commerciaux, outils SaaS et expériences Canvas/WebGL (Three.js) — de l'architecture au déploiement en production.",
          deliverables: [
            "Interface responsive (desktop & mobile) au code soigné",
            "Intégration d'API, stockage local/cloud ou formulaires",
            "Optimisation performance, SEO et accessibilité",
            "Mise en ligne + documentation de prise en main"
          ]
        },
        {
          id: "design-identidade",
          code: "03 //",
          accent: "#F25430",
          title: "Design & Identité Visuelle",
          meta: "UI/UX · marque · système visuel",
          timeline: "1–3 semaines",
          summary: "Identités visuelles mémorables, interfaces UI/UX et systèmes typographiques prêts pour le web et l'éditorial.",
          body: "Création d'identité visuelle originale, design d'interfaces UI/UX, systèmes typographiques et mini-chartes pratiques prêtes pour vos produits numériques, éditions et campagnes.",
          deliverables: [
            "Logotype, déclinaisons et système typographique",
            "Palette de couleurs vérifiée WCAG",
            "Maquettes/prototypes UI/UX interactifs",
            "Mini-charte graphique + sources vectorielles (SVG/PDF)"
          ]
        },
        {
          id: "ilustracao",
          code: "04 //",
          accent: "#54D930",
          title: "Illustration sur Commande",
          meta: "éditorial · personnage · concept art",
          timeline: "5–10 jours",
          summary: "Couvertures, portraits, personnages et œuvres originales livrées en haute résolution avec révisions cadrées.",
          body: "Couvertures d'albums ou éditoriales, portraits stylisés, character design et concept art réalisés par étapes transparentes (croquis, couleur, finalisation) prêts pour le web et l'impression.",
          deliverables: [
            "Recherches de composition et croquis préliminaires",
            "Jusqu'à 2 tours de révisions structurés",
            "Fichiers finaux haute résolution (PNG/TIFF/CMJN)",
            "Cession de droits claire (personnel ou commercial)"
          ]
        },
        {
          id: "producao-musical",
          code: "05 //",
          accent: "#05AFF2",
          title: "Production Musicale & Sound Design",
          meta: "beats · bandes-son · identité sonore",
          timeline: "3–7 jours",
          summary: "Beats originaux, bandes-son, boucles et design sonore sur mesure pour jeux, apps, mode et formats courts.",
          body: "Production de beats originaux, musiques atmosphériques, boucles de jeu et sound design (SFX & micro-interactions) sur mesure pour jeux indépendants, applications, fashion films et vidéos.",
          deliverables: [
            "Piste originale mixée et masterisée (WAV 24-bit + MP3)",
            "Stems séparés et versions bouclables sur demande",
            "Effets sonores (SFX) pour UI, jeux ou motion",
            "Droits d'utilisation adaptés à vos canaux"
          ]
        }
      ],
      process: [
        {
          num: "01 //",
          title: "Briefing",
          desc: "Partagez votre idée par formulaire ou e-mail. Nous clarifions objectifs, références visuelles, périmètre et délai."
        },
        {
          num: "02 //",
          title: "Proposition & Devis",
          desc: "Sous 48h, vous recevez un plan précis avec livrables, calendrier, révisions incluses et tarif fixe."
        },
        {
          num: "03 //",
          title: "Production & Jalons",
          desc: "Avancement par cycles courts avec aperçus interactifs ou visuels pour valider chaque étape sans surprise."
        },
        {
          num: "04 //",
          title: "Livraison & Suivi",
          desc: "Fichiers finaux haute résolution ou mise en ligne, documentation pratique et accompagnement post-livraison."
        }
      ],
      cases: [
        {
          title: "TheLeadColectron",
          tag: "SaaS · Marketing",
          meta: "TypeScript · React · Intelligence Commerciale",
          accent: "#04B2D9",
          cover: "shared/assets/projects/leadcolectron-cover.webp",
          body: "Tableau de bord TypeScript/React dédié à la collecte et qualification de leads marketing par niche et région géographique.",
          projectId: "the-lead-colectron",
          demoUrl: "https://hir0-0.github.io/TheLeadColectron-demo-/",
          relatedServiceId: "dev-web-apps"
        },
        {
          title: "Munsell 3D Color Analyzer",
          tag: "Three.js · Couleur",
          meta: "WebGL · CIELAB K-Means · Audit WCAG",
          accent: "#F2A03D",
          cover: "shared/assets/projects/munsell-3d-cover.webp",
          body: "Analyseur chromatique 3D interactif dans l'espace Munsell (Teinte, Valeur, Chroma) avec K-Means CIELAB, harmonies 3D, Rose des Vents, audit WCAG et export PNG/SVG/JSON.",
          projectId: "munsell-3d-color-analyzer",
          demoUrl: "prototipos/munsell-3d-color-analyzer/index.html",
          relatedServiceId: "consultoria-moda-marketing"
        },
        {
          title: "CifraChain",
          tag: "Dev & Sécurité",
          meta: "Web Crypto · NIST PQC · Zéro-Serveur",
          accent: "#54D930",
          cover: "shared/assets/projects/cifrachain-cover.webp",
          body: "Suite 100 % locale de chiffrement en chaîne avec cryptographie post-quantique NIST (ML-KEM / ML-DSA / SLH-DSA), coffre chiffré et simulateur quantique BB84.",
          projectId: "cifrachain",
          demoUrl: "https://hir0-0.github.io/CifraChain-cryptFiles/",
          relatedServiceId: "dev-web-apps"
        },
        {
          title: "The Well — Aetheria",
          tag: "Jeu Web · 2.5D",
          meta: "Three.js · Monde WFC · Éditeur Intégré",
          accent: "#F25430",
          cover: "shared/assets/projects/the-well-cover.webp",
          body: "RPG roguelike de survie à double moteur Canvas 2D + Three.js 2.5D, monde procédural en chunks, donjon abyssal de 100 étages et éditeur de contenu intégré [F1].",
          projectId: "the-well",
          demoUrl: "https://hir0-0.github.io/The-Well/",
          relatedServiceId: "dev-web-apps"
        },
        {
          title: "SocialMedia Planner",
          tag: "Marketing Ops",
          meta: "React · IndexedDB · Calendrier Éditorial",
          accent: "#F2A03D",
          cover: "shared/assets/projects/socialmedia-planner-cover.webp",
          body: "Outil de planification mensuelle pour réseaux sociaux centralisant calendrier éditorial, campagnes, créations et export PDF dans une interface claire et rapide.",
          projectId: "socialmedia-planner",
          demoUrl: "https://hir0-0.github.io/socialmedia-planner/",
          relatedServiceId: "consultoria-moda-marketing"
        },
        {
          title: "ヒロ // Hiro · Atelier Numérique",
          tag: "Design & Éditorial",
          meta: "Zéro-Build · 4 Langues · Constructivisme",
          accent: "#05AFF2",
          cover: "shared/assets/og-cover.png",
          body: "Ce portfolio lui-même : architecture statique multilingue zéro-build (PT/EN/FR/JA), esthétique constructiviste/terminal, arrière-plans 2D/3D réactifs et plateforme de journal/articles.",
          demoUrl: "index.html",
          relatedServiceId: "design-identidade"
        }
      ]
    },

    ja: {
      detailsBtn: "詳細",
      quoteBtn: "見積もり →",
      requestServiceBtn: "このサービスを相談する →",
      similarBtn: "似た案件を相談する →",
      deliverablesHeading: "主な納品物",
      timelinePrefix: "目安納期：",
      viewProject: "ポートフォリオで見る →",
      liveDemo: "デモを開く ↗",
      servicePlaceholder: "サービスを選択...",
      otherServiceOption: "その他 / 複合プロジェクト",
      subjectPrefix: "お見積もり相談：",
      similarPrefix: "類似プロジェクト相談：",
      budgets: [
        { value: "要相談", label: "未定 / スコープに応じて相談" },
        { value: "〜7万円", label: "〜7万円（〜$500）" },
        { value: "7万〜20万円", label: "7万〜20万円（$500–$1,500）" },
        { value: "20万〜60万円", label: "20万〜60万円（$1,500–$4,000）" },
        { value: "60万円〜", label: "60万円〜（$4,000+）" }
      ],
      timelines: [
        { value: "柔軟に対応", label: "柔軟 / 急ぎではない" },
        { value: "急ぎ（1〜2週間）", label: "急ぎ（1〜2週間）" },
        { value: "短期（約1ヶ月）", label: "短期（約1ヶ月）" },
        { value: "中長期（2ヶ月以上）", label: "中長期（2ヶ月以上）" }
      ],
      services: [
        {
          id: "consultoria-moda-marketing",
          code: "01 //",
          accent: "#F2A03D",
          title: "ファッション＆マーケティング相談",
          meta: "戦略 · ブランディング · ディレクション",
          timeline: "2〜4週間",
          summary: "ブランド診断、ファッション領域のビジュアル方向性、デジタルマーケティング編集計画を一貫支援。",
          body: "ブランド診断、クリエイティブポジショニング、ファッションコレクション・キャンペーンの美学設計、デジタルマーケティングの編集計画を一貫して伴走支援します。",
          deliverables: [
            "ブランド・ターゲット・ポジショニング診断",
            "ビジュアル方向性・カラーパレット・ムードボード",
            "月間編集カレンダーおよびコンテンツ戦略",
            "定例レビューおよびキャンペーン改善支援"
          ]
        },
        {
          id: "dev-web-apps",
          code: "02 //",
          accent: "#04B2D9",
          title: "Web・アプリ開発",
          meta: "フルスタック · Webアプリ · Three.js · MVP",
          timeline: "1〜6週間",
          summary: "インタラクティブWebアプリ、SaaSダッシュボード、Canvas/WebGL体験を設計から公開まで一貫開発。",
          body: "インタラクティブなWebアプリ、商用ダッシュボード、SaaSツール、Canvas/WebGL（Three.js）体験を独自の美意識と実用性で設計・開発・公開します。",
          deliverables: [
            "デスクトップ＆モバイル対応レスポンシブUI",
            "API連携・ローカル/クラウド保存・フォーム構築",
            "表示速度・SEO・アクセシビリティ最適化",
            "本番デプロイおよび運用ドキュメント"
          ]
        },
        {
          id: "design-identidade",
          code: "03 //",
          accent: "#F25430",
          title: "デザイン＆ビジュアルアイデンティティ",
          meta: "UI/UX · ロゴ · デザインシステム",
          timeline: "1〜3週間",
          summary: "ブランドアイデンティティ、UI/UX設計、実践的なガイドラインをWeb・キャンペーン向けに制作。",
          body: "ロゴ・シンボル設計、UI/UXインターフェースデザイン、タイポグラフィ体系および実践的なブランドガイドラインをWeb・印刷・キャンペーン横断で制作します。",
          deliverables: [
            "ロゴ展開およびタイポグラフィシステム",
            "WCAGコントラスト検証済みカラーパレット",
            "操作可能なUI/UXプロトタイプ",
            "ミニガイドライン＋ベクターデータ（SVG/PDF）"
          ]
        },
        {
          id: "ilustracao",
          code: "04 //",
          accent: "#54D930",
          title: "イラスト制作（コミッション）",
          meta: "エディトリアル · キャラクター · コンセプトアート",
          timeline: "5〜10日",
          summary: "カバーアート、ポートレート、キャラクターデザインを段階的レビュー付きで高解像度納品。",
          body: "音楽ジャケットや記事カバー、ポートレート、キャラクターデザイン、コンセプトアートをラフ・着彩・仕上げの明確なステップで制作し、印刷・デジタル両対応で納品します。",
          deliverables: [
            "構図案とラフスケッチの提案",
            "最大2回の構成・仕上げ修正ラウンド",
            "高解像度マスターデータ（PNG/TIFF/印刷CMYK対応）",
            "個人・商用利用条件の明確化"
          ]
        },
        {
          id: "producao-musical",
          code: "05 //",
          accent: "#05AFF2",
          title: "音楽制作＆サウンドデザイン",
          meta: "ビート · 楽曲 · サウンドアイデンティティ",
          timeline: "3〜7日",
          summary: "ゲーム・アプリ・ファッション映像・ショート動画向けのオリジナルビートや効果音を制作。",
          body: "オリジナルビート、世界観に寄り添うBGM、ゲーム用ループ楽曲、UI・映像向け効果音（SFX）をゲーム・アプリ・ファッション映像向けにオーダーメイド制作します。",
          deliverables: [
            "ミックス＆マスタリング済みマスター（24bit WAV + MP3）",
            "ご要望に応じたステムデータ・ループ版",
            "UI・ゲーム・トランジション用SFX",
            "公開媒体に合わせた利用許諾"
          ]
        }
      ],
      process: [
        {
          num: "01 //",
          title: "ヒアリング",
          desc: "フォームまたはメールでご相談内容を共有。目的・参考イメージ・範囲・ご希望時期を整理します。"
        },
        {
          num: "02 //",
          title: "ご提案・お見積もり",
          desc: "48時間以内に納品物・スケジュール・修正回数・確定金額をまとめたプランをご提示します。"
        },
        {
          num: "03 //",
          title: "制作・中間確認",
          desc: "短いサイクルで実機プレビューやビジュアル案を共有し、認識ズレなく各工程を進行します。"
        },
        {
          num: "04 //",
          title: "納品・サポート",
          desc: "高解像度データ納品または本番公開、運用ガイドのお渡しと納品後サポートまで対応します。"
        }
      ],
      cases: [
        {
          title: "TheLeadColectron",
          tag: "SaaS · 営業支援",
          meta: "TypeScript · React · 営業インテリジェンス",
          accent: "#04B2D9",
          cover: "shared/assets/projects/leadcolectron-cover.webp",
          body: "ニッチ分野×地域別にマーケティングリードを収集・整理するTypeScript/React製ダッシュボード。B2B開拓業務を大幅に効率化。",
          projectId: "the-lead-colectron",
          demoUrl: "https://hir0-0.github.io/TheLeadColectron-demo-/",
          relatedServiceId: "dev-web-apps"
        },
        {
          title: "Munsell 3D Color Analyzer",
          tag: "Three.js · 色彩解析",
          meta: "WebGL · CIELAB K-Means · WCAG監査",
          accent: "#F2A03D",
          cover: "shared/assets/projects/munsell-3d-cover.webp",
          body: "マンセル色空間（色相・明度・彩度）の3Dカラーアナライザー。CIELAB K-Means代表色抽出、3D配色調和、WCAGコントラスト診断、PNG/SVG/JSON出力を搭載。",
          projectId: "munsell-3d-color-analyzer",
          demoUrl: "prototipos/munsell-3d-color-analyzer/index.html",
          relatedServiceId: "consultoria-moda-marketing"
        },
        {
          title: "CifraChain",
          tag: "開発・セキュリティ",
          meta: "Web Crypto · NIST PQC · ゼロサーバー",
          accent: "#54D930",
          cover: "shared/assets/projects/cifrachain-cover.webp",
          body: "NIST耐量子暗号（ML-KEM / ML-DSA / SLH-DSA）とBB84量子鍵配送シミュレーターを搭載した100%クライアントサイド暗号化スイート。",
          projectId: "cifrachain",
          demoUrl: "https://hir0-0.github.io/CifraChain-cryptFiles/",
          relatedServiceId: "dev-web-apps"
        },
        {
          title: "The Well — Aetheria",
          tag: "ゲーム開発 · 2.5D",
          meta: "Three.js · WFC生成 · ゲーム内エディタ",
          accent: "#F25430",
          cover: "shared/assets/projects/the-well-cover.webp",
          body: "2D CanvasとThree.js 2.5Dを動的切替できるサバイバルローグライクRPG。全100層の深淵ダンジョンと[F1]ゲーム内コンテンツエディタを統合。",
          projectId: "the-well",
          demoUrl: "https://hir0-0.github.io/The-Well/",
          relatedServiceId: "dev-web-apps"
        },
        {
          title: "SocialMedia Planner",
          tag: "マーケティング運用",
          meta: "React · IndexedDB · 編集カレンダー",
          accent: "#F2A03D",
          cover: "shared/assets/projects/socialmedia-planner-cover.webp",
          body: "SNSの月間編集カレンダーとキャンペーン・PDF出力を一元管理するWebプランナー。クリエイターとマーケターの実務フローに最適化。",
          projectId: "socialmedia-planner",
          demoUrl: "https://hir0-0.github.io/socialmedia-planner/",
          relatedServiceId: "consultoria-moda-marketing"
        },
        {
          title: "ヒロ // Hiro · デジタルアトリエ",
          tag: "デザイン・開発",
          meta: "ゼロビルド · 4言語対応 · 構成主義UI",
          accent: "#05AFF2",
          cover: "shared/assets/og-cover.png",
          body: "本ポートフォリオ自体。ゼロビルドの4言語対応（PT/EN/FR/JA）、構成主義×ターミナルUI、2D/3D背景、埋め込みデモ実行環境、ブログ／研究プラットフォームを統合。",
          demoUrl: "index.html",
          relatedServiceId: "design-identidade"
        }
      ]
    }
  };

  function getPack() {
    const lang = window.LVi18n ? LVi18n.getLang() : "pt";
    return DATA[lang] || DATA.pt;
  }

  function t(key, fallback) {
    return window.LVi18n ? LVi18n.t(key, fallback) : (fallback || key);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const sg = document.getElementById("svc-grid");
    const pg = document.getElementById("process-grid");
    const cg = document.getElementById("cases-grid");
    const modal = document.getElementById("modal");
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");
    const nameInput = document.getElementById("f-name");
    const emailInput = document.getElementById("f-email");
    const serviceSelect = document.getElementById("f-service");
    const budgetSelect = document.getElementById("f-budget");
    const timelineSelect = document.getElementById("f-timeline");
    const subjectInput = document.getElementById("f-subject");
    const hiddenSubject = document.getElementById("f-hidden-subject");
    const messageInput = document.getElementById("f-message");
    const charCount = document.getElementById("f-char-count");
    const submitBtn = document.getElementById("f-submit");
    const mailtoDirect = document.getElementById("f-mailto-direct");
    const copyEmailBtn = document.getElementById("copy-email-btn");

    if (!sg || !cg || !modal) return;

    let lastAutoSubject = "";

    /* ---------- Helpers de formulário ---------- */
    function populateSelects() {
      const pack = getPack();

      if (serviceSelect) {
        const prev = serviceSelect.value;
        serviceSelect.innerHTML = "";
        const ph = document.createElement("option");
        ph.value = "";
        ph.textContent = pack.servicePlaceholder;
        serviceSelect.appendChild(ph);

        pack.services.forEach((s) => {
          const opt = document.createElement("option");
          opt.value = s.id;
          opt.textContent = `${s.code} ${s.title}`;
          serviceSelect.appendChild(opt);
        });

        const other = document.createElement("option");
        other.value = "outro";
        other.textContent = pack.otherServiceOption;
        serviceSelect.appendChild(other);

        if (prev) serviceSelect.value = prev;
      }

      if (budgetSelect) {
        const prevIdx = budgetSelect.selectedIndex;
        budgetSelect.innerHTML = "";
        pack.budgets.forEach((b) => {
          const opt = document.createElement("option");
          opt.value = b.value;
          opt.textContent = b.label;
          budgetSelect.appendChild(opt);
        });
        if (prevIdx >= 0 && prevIdx < budgetSelect.options.length) {
          budgetSelect.selectedIndex = prevIdx;
        }
      }

      if (timelineSelect) {
        const prevIdx = timelineSelect.selectedIndex;
        timelineSelect.innerHTML = "";
        pack.timelines.forEach((tm) => {
          const opt = document.createElement("option");
          opt.value = tm.value;
          opt.textContent = tm.label;
          timelineSelect.appendChild(opt);
        });
        if (prevIdx >= 0 && prevIdx < timelineSelect.options.length) {
          timelineSelect.selectedIndex = prevIdx;
        }
      }
    }

    function getSelectedServiceLabel() {
      if (!serviceSelect || !serviceSelect.value) return "";
      const opt = serviceSelect.options[serviceSelect.selectedIndex];
      return opt ? opt.textContent.replace(/^\d+\s*\/\/\s*/, "").trim() : "";
    }

    async function copyText(str) {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(str);
          return true;
        }
      } catch (_e) {}

      const ta = document.createElement("textarea");
      ta.value = str;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (_e) {}
      document.body.removeChild(ta);
      return ok;
    }

    function buildMessageParts() {
      const name = (nameInput && nameInput.value.trim()) || "";
      const email = (emailInput && emailInput.value.trim()) || "";
      const serviceLabel = getSelectedServiceLabel();
      const budget = (budgetSelect && budgetSelect.value) || "";
      const timeline = (timelineSelect && timelineSelect.value) || "";
      const customSubject = (subjectInput && subjectInput.value.trim()) || "";
      const message = (messageInput && messageInput.value.trim()) || "";

      const subjParts = ["[Portfólio Hiro]"];
      if (serviceLabel) subjParts.push(serviceLabel);
      if (customSubject) subjParts.push(customSubject);
      const subject = subjParts.join(" — ");

      const lines = [];
      if (name) lines.push(`Nome: ${name}`);
      if (email) lines.push(`E-mail: ${email}`);
      if (serviceLabel) lines.push(`Serviço: ${serviceLabel}`);
      if (budget) lines.push(`Orçamento: ${budget}`);
      if (timeline) lines.push(`Prazo: ${timeline}`);
      if (lines.length) lines.push("");
      if (message) lines.push(message);
      const body = lines.join("\n");

      const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      const plainText = `Para: ${CONTACT_EMAIL}\nAssunto: ${subject}\n\n${body}`;

      return { subject, body, plainText, mailtoHref, gmailHref };
    }

    function syncMailtoLink() {
      if (mailtoDirect) {
        mailtoDirect.href = buildMessageParts().mailtoHref;
      }
    }

    function prefillAndScrollToForm(serviceId, customSubject) {
      closeModal(false);
      const pack = getPack();

      if (serviceSelect && serviceId) {
        serviceSelect.value = serviceId;
      }

      if (subjectInput) {
        const current = subjectInput.value.trim();
        if (!current || current === lastAutoSubject) {
          let nextSubject = customSubject || "";
          if (!nextSubject && serviceId) {
            const svc = pack.services.find((s) => s.id === serviceId);
            if (svc) nextSubject = pack.subjectPrefix + svc.title;
          }
          if (nextSubject) {
            subjectInput.value = nextSubject;
            lastAutoSubject = nextSubject;
          }
        }
      }

      syncMailtoLink();

      const contactSection = document.getElementById("contato");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      if (contactForm) {
        contactForm.classList.remove("is-highlighted");
        void contactForm.offsetWidth;
        contactForm.classList.add("is-highlighted");
        setTimeout(() => contactForm.classList.remove("is-highlighted"), 1800);
      }

      setTimeout(() => {
        if (nameInput && !nameInput.value.trim()) {
          nameInput.focus({ preventScroll: true });
        } else if (messageInput) {
          messageInput.focus({ preventScroll: true });
        }
      }, 450);
    }

    /* ---------- Cards de Serviço ---------- */
    function createServiceCard(svc, pack) {
      const el = document.createElement("article");
      el.className = "svc-card";
      el.style.setProperty("--card-accent", svc.accent || "var(--accent)");

      const top = document.createElement("div");
      top.className = "svc-card__top";
      const code = document.createElement("span");
      code.className = "svc-card__code";
      code.textContent = svc.code;
      const time = document.createElement("span");
      time.className = "svc-card__time";
      time.textContent = svc.timeline;
      top.append(code, time);

      const h3 = document.createElement("h3");
      h3.textContent = svc.title;

      const meta = document.createElement("p");
      meta.className = "svc-card__meta";
      meta.textContent = svc.meta;

      const summary = document.createElement("p");
      summary.className = "svc-card__summary";
      summary.textContent = svc.summary;

      const list = document.createElement("ul");
      list.className = "svc-card__list";
      svc.deliverables.slice(0, 3).forEach((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
      });

      const actions = document.createElement("div");
      actions.className = "svc-card__actions";

      const detailBtn = document.createElement("button");
      detailBtn.type = "button";
      detailBtn.className = "btn";
      detailBtn.textContent = pack.detailsBtn;
      detailBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openServiceModal(svc, detailBtn);
      });

      const quoteBtn = document.createElement("button");
      quoteBtn.type = "button";
      quoteBtn.className = "btn btn--primary";
      quoteBtn.textContent = pack.quoteBtn;
      quoteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        prefillAndScrollToForm(svc.id);
      });

      actions.append(detailBtn, quoteBtn);
      el.append(top, h3, meta, summary, list, actions);

      el.addEventListener("click", () => openServiceModal(svc, detailBtn));
      return el;
    }

    /* ---------- Passos do Processo ---------- */
    function renderProcess(pack) {
      if (!pg) return;
      pg.innerHTML = "";
      pack.process.forEach((step) => {
        const card = document.createElement("article");
        card.className = "process-step";

        const num = document.createElement("span");
        num.className = "process-step__num";
        num.textContent = step.num;

        const h3 = document.createElement("h3");
        h3.textContent = step.title;

        const p = document.createElement("p");
        p.textContent = step.desc;

        card.append(num, h3, p);
        pg.appendChild(card);
      });
    }

    /* ---------- Cards de Cases com Thumbnails ---------- */
    function createCaseCard(cs, pack) {
      const el = document.createElement("article");
      el.className = "case-card";
      el.style.setProperty("--card-accent", cs.accent || "var(--accent)");

      const media = document.createElement("div");
      media.className = "case-card__media";

      const img = document.createElement("img");
      img.src = cs.cover;
      img.alt = cs.title;
      img.loading = "lazy";
      img.decoding = "async";

      const tag = document.createElement("span");
      tag.className = "case-card__tag";
      tag.textContent = cs.tag;

      media.append(img, tag);

      const body = document.createElement("div");
      body.className = "case-card__body";

      const h3 = document.createElement("h3");
      h3.textContent = cs.title;

      const meta = document.createElement("p");
      meta.className = "case-card__meta";
      meta.textContent = cs.meta;

      const desc = document.createElement("p");
      desc.className = "case-card__desc";
      desc.textContent = cs.body;

      const footer = document.createElement("div");
      footer.className = "case-card__footer";

      if (cs.demoUrl) {
        const demoA = document.createElement("a");
        demoA.className = "btn btn--primary";
        demoA.href = cs.demoUrl;
        demoA.target = "_blank";
        demoA.rel = "noopener";
        demoA.textContent = pack.liveDemo;
        demoA.addEventListener("click", (e) => e.stopPropagation());
        footer.appendChild(demoA);
      }

      const detailsBtn = document.createElement("button");
      detailsBtn.type = "button";
      detailsBtn.className = "btn";
      detailsBtn.textContent = pack.detailsBtn;
      detailsBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openCaseModal(cs, detailsBtn);
      });
      footer.appendChild(detailsBtn);

      body.append(h3, meta, desc, footer);
      el.append(media, body);

      el.addEventListener("click", () => openCaseModal(cs, detailsBtn));
      return el;
    }

    /* ---------- Modais ---------- */
    let lastFocusedEl = null;

    function openServiceModal(svc, triggerEl) {
      const pack = getPack();
      document.getElementById("m-title").textContent = `${svc.code} ${svc.title}`;
      document.getElementById("m-meta").textContent = `> ${svc.meta}`;

      const bodyEl = document.getElementById("m-body");
      bodyEl.innerHTML = "";

      const p = document.createElement("p");
      p.textContent = svc.body;
      bodyEl.appendChild(p);

      if (svc.deliverables && svc.deliverables.length) {
        const box = document.createElement("div");
        box.className = "modal-deliverables";
        const h4 = document.createElement("h4");
        h4.textContent = pack.deliverablesHeading;
        const ul = document.createElement("ul");
        svc.deliverables.forEach((d) => {
          const li = document.createElement("li");
          li.textContent = d;
          ul.appendChild(li);
        });
        box.append(h4, ul);
        bodyEl.appendChild(box);
      }

      if (svc.timeline) {
        const tm = document.createElement("p");
        tm.className = "modal-timeline";
        tm.textContent = `> ${pack.timelinePrefix} ${svc.timeline}`;
        bodyEl.appendChild(tm);
      }

      const actions = document.createElement("div");
      actions.className = "modal-actions";

      const reqBtn = document.createElement("button");
      reqBtn.type = "button";
      reqBtn.className = "btn btn--primary";
      reqBtn.textContent = pack.requestServiceBtn;
      reqBtn.addEventListener("click", () => prefillAndScrollToForm(svc.id));
      actions.appendChild(reqBtn);

      bodyEl.appendChild(actions);
      openModalShell(triggerEl);
    }

    function openCaseModal(cs, triggerEl) {
      const pack = getPack();
      document.getElementById("m-title").textContent = cs.title;
      document.getElementById("m-meta").textContent = `> ${cs.meta}`;

      const bodyEl = document.getElementById("m-body");
      bodyEl.innerHTML = "";

      if (cs.cover) {
        const img = document.createElement("img");
        img.className = "modal-cover";
        img.src = cs.cover;
        img.alt = cs.title;
        bodyEl.appendChild(img);
      }

      const p = document.createElement("p");
      p.textContent = cs.body;
      bodyEl.appendChild(p);

      const actions = document.createElement("div");
      actions.className = "modal-actions";

      if (cs.demoUrl) {
        const demoA = document.createElement("a");
        demoA.className = "btn btn--primary";
        demoA.href = cs.demoUrl;
        demoA.target = "_blank";
        demoA.rel = "noopener";
        demoA.textContent = pack.liveDemo;
        actions.appendChild(demoA);
      }

      if (cs.projectId) {
        const projA = document.createElement("a");
        projA.className = "btn";
        projA.href = `projetos.html?id=${encodeURIComponent(cs.projectId)}`;
        projA.textContent = pack.viewProject;
        actions.appendChild(projA);
      }

      const simBtn = document.createElement("button");
      simBtn.type = "button";
      simBtn.className = "btn btn--warn";
      simBtn.textContent = pack.similarBtn;
      simBtn.addEventListener("click", () => {
        prefillAndScrollToForm(cs.relatedServiceId || "outro", pack.similarPrefix + cs.title);
      });
      actions.appendChild(simBtn);

      bodyEl.appendChild(actions);
      openModalShell(triggerEl);
    }

    function openModalShell(triggerEl) {
      lastFocusedEl = triggerEl || document.activeElement;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      const closeBtn = modal.querySelector(".modal__close");
      if (closeBtn) closeBtn.focus();
    }

    function closeModal(restoreFocus = true) {
      if (!modal.classList.contains("is-open")) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      if (restoreFocus && lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
      lastFocusedEl = null;
    }

    /* ---------- Status do formulário ---------- */
    function setStatus(type, text, includeFallbackActions) {
      if (!formStatus) return;
      formStatus.className = "mono form-status";
      formStatus.innerHTML = "";
      if (!text) return;

      formStatus.classList.add("is-visible", `form-status--${type}`);
      const p = document.createElement("p");
      p.style.margin = "0";
      p.textContent = text;
      formStatus.appendChild(p);

      if (includeFallbackActions) {
        const parts = buildMessageParts();
        const bar = document.createElement("div");
        bar.className = "form-status__actions";

        const gmailA = document.createElement("a");
        gmailA.className = "btn btn--primary";
        gmailA.href = parts.gmailHref;
        gmailA.target = "_blank";
        gmailA.rel = "noopener";
        gmailA.textContent = t("services.gmailBtn", "Enviar via Gmail ↗");

        const mailtoA = document.createElement("a");
        mailtoA.className = "btn";
        mailtoA.href = parts.mailtoHref;
        mailtoA.textContent = t("services.mailtoBtn", "Abrir no e-mail ↗");

        const copyBtn = document.createElement("button");
        copyBtn.type = "button";
        copyBtn.className = "btn";
        copyBtn.textContent = t("services.copyMsgBtn", "Copiar mensagem");
        copyBtn.addEventListener("click", async () => {
          const ok = await copyText(buildMessageParts().plainText);
          if (ok) {
            copyBtn.textContent = t("services.copiedMsgBtn", "✓ Mensagem copiada!");
            setTimeout(() => {
              copyBtn.textContent = t("services.copyMsgBtn", "Copiar mensagem");
            }, 2200);
          }
        });

        bar.append(gmailA, mailtoA, copyBtn);
        formStatus.appendChild(bar);
      }
    }

    async function fetchWithTimeout(url, options, timeoutMs) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        return await fetch(url, { ...options, signal: controller.signal });
      } finally {
        clearTimeout(timer);
      }
    }

    async function submitToBackend(fields) {
      const actionAttr = (contactForm.getAttribute("action") || "").trim();
      const formspreeUrl = (contactForm.dataset.formspree || (/^https:\/\/formspree\.io\/f\//.test(actionAttr) ? actionAttr : "")).trim();
      const web3formsKey = (contactForm.dataset.web3formsKey || "").trim();
      const formsubmitUrl = (contactForm.dataset.ajaxEndpoint || `https://formsubmit.co/ajax/${CONTACT_EMAIL}`).trim();

      // 1. Formspree (prioridade máxima quando configurado em data-formspree ou action)
      if (formspreeUrl && /^https:\/\/formspree\.io\/f\//.test(formspreeUrl)) {
        const res = await fetchWithTimeout(formspreeUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: fields.name,
            email: fields.email,
            _replyto: fields.email,
            service: fields.service,
            budget: fields.budget,
            timeline: fields.timeline,
            subject: fields.subject,
            message: fields.message,
            _subject: fields.composedSubject
          })
        }, 12000);
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.ok !== false) return { status: "ok" };
        const errList = Array.isArray(data.errors) ? data.errors.map((x) => x.message).join("; ") : "";
        return { status: "error", detail: errList || data.error || `HTTP ${res.status}` };
      }

      // 2. Web3Forms (quando configurado em data-web3forms-key)
      if (web3formsKey) {
        const res = await fetchWithTimeout("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: web3formsKey,
            from_name: fields.name,
            name: fields.name,
            email: fields.email,
            replyto: fields.email,
            subject: fields.composedSubject,
            service: fields.service,
            budget: fields.budget,
            timeline: fields.timeline,
            message: fields.message
          })
        }, 12000);
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.success === true) return { status: "ok" };
        return { status: "error", detail: data.message || "" };
      }

      // 3. FormSubmit.co (padrão sem conta — inclui _url para navegadores com Referrer estrito)
      const pageUrl = /^https?:\/\//.test(window.location.href)
        ? window.location.href.split("#")[0]
        : "https://hir0-0.github.io/portfolio/consultoria.html";

      const res = await fetchWithTimeout(formsubmitUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: fields.name,
          email: fields.email,
          _replyto: fields.email,
          service: fields.service,
          budget: fields.budget,
          timeline: fields.timeline,
          subject: fields.subject,
          message: fields.message,
          _subject: fields.composedSubject,
          _template: "table",
          _captcha: "false",
          _url: pageUrl
        })
      }, 12000);

      const data = await res.json().catch(() => ({}));
      const msgLower = String(data.message || "").toLowerCase();

      if (res.ok && (data.success === "true" || data.success === true)) {
        return { status: "ok" };
      }
      if (msgLower.includes("activat") || msgLower.includes("confirm")) {
        return { status: "activation" };
      }
      return { status: "error", detail: data.message || `HTTP ${res.status}` };
    }

    /* ---------- Envio AJAX do formulário ---------- */
    if (contactForm && formStatus) {
      const fieldsToWatch = [nameInput, emailInput, serviceSelect, budgetSelect, timelineSelect, subjectInput, messageInput];
      fieldsToWatch.forEach((f) => {
        if (!f) return;
        f.addEventListener("input", () => {
          f.classList.remove("is-invalid");
          syncMailtoLink();
        });
        f.addEventListener("change", () => {
          f.classList.remove("is-invalid");
          syncMailtoLink();
        });
      });

      if (messageInput && charCount) {
        const updateCount = () => {
          charCount.textContent = `${messageInput.value.length} / ${messageInput.maxLength || 2000}`;
        };
        messageInput.addEventListener("input", updateCount);
        updateCount();
      }

      contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Anti-spam honeypot checkbox (seguro contra autofill)
        const honey = contactForm.querySelector('input[name="_gotcha"]');
        if (honey && honey.checked) {
          contactForm.reset();
          setStatus("ok", t("services.formSuccess"));
          return;
        }

        const name = (nameInput && nameInput.value.trim()) || "";
        const email = (emailInput && emailInput.value.trim()) || "";
        const message = (messageInput && messageInput.value.trim()) || "";
        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (nameInput) nameInput.classList.toggle("is-invalid", !name);
        if (emailInput) emailInput.classList.toggle("is-invalid", !emailValid);
        if (messageInput) messageInput.classList.toggle("is-invalid", !message);

        if (!name || !emailValid || !message) {
          setStatus("warn", t("services.formInvalid"));
          if (!name && nameInput) nameInput.focus();
          else if (!emailValid && emailInput) emailInput.focus();
          else if (!message && messageInput) messageInput.focus();
          return;
        }

        const serviceLabel = getSelectedServiceLabel() || "Geral";
        const customSubject = (subjectInput && subjectInput.value.trim()) || "";
        const composedSubject = `[Portfólio Hiro] ${serviceLabel}${customSubject ? " — " + customSubject : ""}`;

        if (hiddenSubject) hiddenSubject.value = composedSubject;

        const originalBtnText = submitBtn ? submitBtn.textContent : "";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = t("services.sendingBtn", "Enviando...");
        }
        setStatus("info", t("services.formSending"));

        try {
          const result = await submitToBackend({
            name,
            email,
            service: serviceLabel,
            budget: (budgetSelect && budgetSelect.value) || "-",
            timeline: (timelineSelect && timelineSelect.value) || "-",
            subject: customSubject || serviceLabel,
            message,
            composedSubject
          });

          if (result.status === "ok") {
            setStatus("ok", t("services.formSuccess"));
            contactForm.reset();
            lastAutoSubject = "";
            if (charCount) charCount.textContent = `0 / ${messageInput ? messageInput.maxLength || 2000 : 2000}`;
            syncMailtoLink();
          } else if (result.status === "activation") {
            setStatus("warn", t("services.formActivation"), true);
          } else {
            setStatus("err", t("services.formError"), true);
          }
        } catch (err) {
          const isTimeout = err && err.name === "AbortError";
          setStatus("err", isTimeout ? t("services.formTimeout") : t("services.formError"), true);
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = t("services.sendBtn", originalBtnText);
          }
        }
      });
    }

    /* ---------- Botão de copiar e-mail ---------- */
    if (copyEmailBtn) {
      let copyTimer = null;
      copyEmailBtn.addEventListener("click", async () => {
        const email = copyEmailBtn.dataset.email || CONTACT_EMAIL;
        const ok = await copyText(email);
        if (ok) {
          copyEmailBtn.classList.add("is-copied");
          copyEmailBtn.textContent = t("services.copiedEmail", "✓ Copiado!");
          clearTimeout(copyTimer);
          copyTimer = setTimeout(() => {
            copyEmailBtn.classList.remove("is-copied");
            copyEmailBtn.textContent = t("services.copyEmail", "Copiar");
          }, 2200);
        }
      });
    }

    /* ---------- Render principal & eventos ---------- */
    function render() {
      const pack = getPack();
      sg.innerHTML = "";
      cg.innerHTML = "";
      pack.services.forEach((s) => sg.appendChild(createServiceCard(s, pack)));
      renderProcess(pack);
      pack.cases.forEach((c) => cg.appendChild(createCaseCard(c, pack)));
      populateSelects();
      syncMailtoLink();
    }

    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.classList.contains("modal__close")) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
    });

    document.addEventListener("lv:langchange", render);
    render();

    // Suporte a deep-link: consultoria.html?servico=dev-web-apps#contato
    try {
      const params = new URLSearchParams(window.location.search);
      const preService = params.get("servico") || params.get("service");
      if (preService && serviceSelect) {
        const exists = Array.from(serviceSelect.options).some((o) => o.value === preService);
        if (exists) {
          serviceSelect.value = preService;
          syncMailtoLink();
        }
      }
    } catch (_e) {}
  });
})();
