/* =========================================================
   i18n.js — sistema multilíngue (PT-BR, EN, FR, JA)
   Zero build, persistido em localStorage ("lv-lang")
   ========================================================= */
(function (global) {
  const STORAGE_KEY = "lv-lang";
  const SUPPORTED = ["pt", "en", "fr", "ja"];
  const HTML_LANG = { pt: "pt-BR", en: "en", fr: "fr", ja: "ja" };

  const DICT = {
    pt: {
      brand: {
        siteName: "ヒロ // Hiro · Ateliê Digital",
        logoAlt: "Logo ヒロ // Hiro"
      },
      nav: {
        ariaMain: "Navegação principal",
        openMenu: "Abrir menu",
        home: "Home",
        projects: "Projetos",
        gallery: "Galeria",
        beats: "Beats",
        prototypes: "Protótipos",
        services: "Serviços",
        diary: "Diário"
      },
      lang: {
        label: "Selecionar idioma"
      },
      theme: {
        aria: "Alternar tema"
      },
      loading: {
        text: "CARREGANDO"
      },
      footer: {
        main: "ヒロ // Hiro · ATELIÊ DIGITAL // PORTFOLIO · construtivismo digital",
        diary: "ヒロ // Hiro · diário · moleskine digital"
      },
      home: {
        eyebrow: "ヒロ // hiro · sessão iniciada",
        title1: "ATELIÊ_",
        title2: "DIGITAL",
        subHtml: "<b>Ilustrador</b> &middot; <b>Produtor</b> &middot; <b>Desenvolvedor</b> &middot; <b>Designer</b> &middot; <b>Consultor de Moda e Marketing</b>. Um laboratório interativo onde código, estética, traço e ritmo se encontram.",
        ctaPrimary: "Explorar Projetos & Demos →",
        ctaSecondary: "Ver Galeria",
        ctaServices: "Serviços",
        featuredEyebrow: "seleção // projetos em destaque",
        featuredTitle: "Projetos em Destaque",
        featuredAll: "Ver todos os projetos →",
        aboutEyebrow: "manifesto // disciplinas & stack",
        aboutTitle: "Entre código, estética e estratégia",
        aboutP1: "Meu trabalho cruza engenharia de software, direção visual, produção sonora e consultoria criativa de moda e marketing. Cada projeto nasce para ser funcional, memorável e interativo.",
        aboutP2: "De ferramentas SaaS e criptografia client-side a experiências jogáveis, ilustrações e trilhas — construo produtos digitais de ponta a ponta com identidade própria.",
        aboutCta: "Falar sobre um projeto →",
        stackEng: "Engenharia & Web",
        stackDesign: "Design & Ilustração",
        stackAudio: "Áudio & Games",
        stackMkt: "Moda & Marketing",
        diaryEyebrow: "moleskine // publicações recentes",
        diaryTitle: "Últimas do Diário",
        diaryAll: "Abrir Diário completo →"
      },
      projects: {
        title: "Projetos & Apps",
        subtitle: "Aplicações web, ferramentas interativas e sistemas autorais — filtre por categoria, tecnologia ou teste as demos diretamente.",
        searchPh: "Buscar projeto, tecnologia ou recurso... (atalho /)",
        all: "Todos",
        featuredOnly: "★ Destaques",
        cat_games: "Jogos",
        cat_saas: "SaaS & Marketing",
        cat_dev: "Dev & IA",
        cat_tools3d: "Ferramentas 3D/RPG",
        cat_experiments: "Experimentos",
        status_live: "Ao vivo",
        status_mvp: "MVP",
        status_indev: "Em desenvolvimento",
        status_study: "Estudo",
        stackAll: "Todas as stacks",
        btnDemo: "Demo ao Vivo ↗",
        btnEmbed: "Rodar Aqui ▶",
        btnDetails: "Detalhes",
        btnSoon: "Em breve",
        badgeFeatured: "★ Destaque",
        updated: "Atualizado",
        modalProblem: "Problema resolvido",
        modalArch: "Desafios & Arquitetura",
        modalHighlights: "Destaques técnicos",
        modalStack: "Stack técnica",
        modalClose: "Fechar",
        embedOpenTab: "Abrir em nova aba ↗",
        empty: "> Nenhum projeto encontrado com os filtros atuais.",
        singular: "projeto",
        plural: "projetos"
      },
      gallery: {
        title: "Galeria",
        subtitle: "Ilustrações, sketches, personagens e experimentos em movimento.",
        all: "Todos",
        digital: "Digital",
        sketch: "Sketch",
        character: "Personagem",
        motion: "Motion",
        processTitle: "Processo criativo"
      },
      beats: {
        title: "Beats",
        subtitle: "Toca-discos virtual. Produções autorais e o que está rolando no Radinho do estúdio.",
        tabOriginal: "Produções Autorais",
        tabRadio: "Mais Tocadas no Radinho",
        nothingPlaying: "Selecione uma faixa abaixo para tocar",
        prev: "Anterior",
        next: "Próxima",
        volume: "Volume",
        openExternal: "Abrir fonte ↗"
      },
      prototypes: {
        title: "Protótipos",
        subtitle: "Experimentos interativos. Cada protótipo roda direto no navegador.",
        openFull: "Abrir em tela cheia ↗"
      },
      services: {
        title: "Serviços",
        subtitle: "Consultoria de moda e marketing, design, desenvolvimento e encomendas de ilustração.",
        availBadge: "Disponível para projetos & consultorias · Resposta em até 24h",
        ctaQuote: "Solicitar orçamento ↓",
        ctaProcess: "Como funciona",
        ctaCases: "Cases",
        offerEyebrow: "disciplinas // escopo & entregas",
        offerHeading: "O que ofereço",
        offerLead: "Clique em qualquer serviço para ver os entregáveis completos ou vá direto para o orçamento com o assunto preenchido.",
        processEyebrow: "workflow // do briefing à entrega",
        processHeading: "Como funciona",
        casesEyebrow: "seleção // projetos em produção",
        casesHeading: "Cases",
        contactEyebrow: "contato // iniciar conversa",
        contactHeading: "Contato & Orçamento",
        contactLead: "Conte brevemente sobre a sua ideia, marca ou produto. A mensagem vai direto para o meu e-mail — sem burocracia.",
        labelName: "Nome",
        labelEmail: "E-mail",
        labelService: "Serviço de interesse",
        labelBudget: "Faixa de orçamento",
        labelTimeline: "Prazo desejado",
        labelSubject: "Assunto",
        labelMessage: "Detalhes do projeto",
        namePh: "Seu nome",
        emailPh: "voce@exemplo.com",
        subjectPh: "Ex: Site para marca autoral, dashboard, capa...",
        messagePh: "Conte-me sobre o projeto, referências e objetivos",
        sendBtn: "Enviar mensagem →",
        sendingBtn: "Enviando...",
        mailtoBtn: "Abrir no e-mail ↗",
        infoTitle: "// Informações rápidas",
        specStatusKey: "Status",
        specStatusVal: "● Agenda aberta",
        specResponseKey: "Resposta",
        specResponseVal: "Até 24h úteis",
        specLangsKey: "Idiomas",
        specModeKey: "Atendimento",
        specModeVal: "Remoto · Brasil & Global",
        directEmailTitle: "// E-mail direto",
        copyEmail: "Copiar",
        copiedEmail: "✓ Copiado!",
        socialsTitle: "// Redes & Portfólios",
        formInvalid: "> Preencha seu nome, um e-mail válido e os detalhes do projeto antes de enviar.",
        formSending: "> Transmitindo mensagem para poisedera@gmail.com...",
        formSuccess: "> Mensagem enviada com sucesso! Obrigado pelo contato — responderei em até 24h úteis.",
        formActivation: "> Envio registrado! Se este for o primeiro envio do formulário, basta confirmar o link de ativação enviado pelo FormSubmit para poisedera@gmail.com.",
        formError: "> Não foi possível enviar automaticamente agora (o serviço de entrega pode estar temporariamente indisponível). Use um dos atalhos abaixo com sua mensagem já preenchida:",
        formTimeout: "> O servidor demorou para responder. Use um dos atalhos abaixo para enviar sua mensagem já preenchida:",
        gmailBtn: "Enviar via Gmail ↗",
        copyMsgBtn: "Copiar mensagem",
        copiedMsgBtn: "✓ Mensagem copiada!"
      },
      diary: {
        title: "Diário",
        subtitle: "Moleskine digital — artigos, trabalhos acadêmicos, pesquisas, processos e registros com imagens.",
        searchPh: "Buscar artigos, trabalhos, tags... (atalho /)",
        viewGrid: "Grade",
        viewFeed: "Feed",
        all: "Todos",
        artigo: "Artigos",
        trabalho: "Trabalhos",
        pesquisa: "Pesquisa",
        diario: "Diário",
        nota: "Notas",
        back: "← Voltar ao Diário",
        readMore: "Ler publicação →",
        minRead: "min de leitura",
        tocTitle: "Sumário",
        pdfPreview: "Visualizar PDF aqui",
        pdfHide: "Ocultar PDF",
        copyCode: "Copiar",
        copied: "Copiado!",
        allTags: "Todas as tags",
        loading: "> Carregando publicação...",
        notFoundTitle: "Publicação não encontrada",
        notFoundDesc: "O registro solicitado não existe ou foi movido.",
        empty: "> Nenhuma publicação encontrada com os filtros atuais.",
        imagesHeading: "Imagens",
        attachmentsHeading: "Anexos & Referências",
        singular: "publicação",
        plural: "publicações"
      }
    },

    en: {
      brand: {
        siteName: "ヒロ // Hiro · Digital Atelier",
        logoAlt: "ヒロ // Hiro Logo"
      },
      nav: {
        ariaMain: "Main navigation",
        openMenu: "Open menu",
        home: "Home",
        projects: "Projects",
        gallery: "Gallery",
        beats: "Beats",
        prototypes: "Prototypes",
        services: "Services",
        diary: "Journal"
      },
      lang: {
        label: "Select language"
      },
      theme: {
        aria: "Toggle theme"
      },
      loading: {
        text: "LOADING"
      },
      footer: {
        main: "ヒロ // Hiro · DIGITAL ATELIER // PORTFOLIO · digital constructivism",
        diary: "ヒロ // Hiro · journal · digital moleskine"
      },
      home: {
        eyebrow: "ヒロ // hiro · session started",
        title1: "DIGITAL_",
        title2: "ATELIER",
        subHtml: "<b>Illustrator</b> &middot; <b>Producer</b> &middot; <b>Developer</b> &middot; <b>Designer</b> &middot; <b>Fashion &amp; Marketing Consultant</b>. An interactive lab where code, aesthetics, linework, and rhythm collide.",
        ctaPrimary: "Explore Projects & Demos →",
        ctaSecondary: "View Gallery",
        ctaServices: "Services",
        featuredEyebrow: "curated // featured work",
        featuredTitle: "Featured Projects",
        featuredAll: "View all projects →",
        aboutEyebrow: "manifesto // disciplines & stack",
        aboutTitle: "Where code, aesthetics & strategy meet",
        aboutP1: "My practice bridges software engineering, visual direction, sound production, and fashion & marketing consulting. Every project is built to be functional, memorable, and interactive.",
        aboutP2: "From SaaS tools and client-side cryptography to playable experiences, illustration, and beats — I craft end-to-end digital products with unmistakable identity.",
        aboutCta: "Start a conversation →",
        stackEng: "Engineering & Web",
        stackDesign: "Design & Illustration",
        stackAudio: "Audio & Games",
        stackMkt: "Fashion & Marketing",
        diaryEyebrow: "moleskine // latest entries",
        diaryTitle: "Latest from the Journal",
        diaryAll: "Open full Journal →"
      },
      projects: {
        title: "Projects & Apps",
        subtitle: "Web applications, interactive tools, and original systems — filter by category, tech stack, or launch live demos directly.",
        searchPh: "Search project, tech, or feature... (press /)",
        all: "All",
        featuredOnly: "★ Featured",
        cat_games: "Games",
        cat_saas: "SaaS & Marketing",
        cat_dev: "Dev & AI",
        cat_tools3d: "3D & RPG Tools",
        cat_experiments: "Experiments",
        status_live: "Live",
        status_mvp: "MVP",
        status_indev: "In Development",
        status_study: "Study",
        stackAll: "All stacks",
        btnDemo: "Live Demo ↗",
        btnEmbed: "Run Here ▶",
        btnDetails: "Details",
        btnSoon: "Coming soon",
        badgeFeatured: "★ Featured",
        updated: "Updated",
        modalProblem: "Problem Solved",
        modalArch: "Challenges & Architecture",
        modalHighlights: "Technical Highlights",
        modalStack: "Tech Stack",
        modalClose: "Close",
        embedOpenTab: "Open in new tab ↗",
        empty: "> No projects match the active filters.",
        singular: "project",
        plural: "projects"
      },
      gallery: {
        title: "Gallery",
        subtitle: "Illustrations, sketches, characters, and motion experiments.",
        all: "All",
        digital: "Digital",
        sketch: "Sketch",
        character: "Character",
        motion: "Motion",
        processTitle: "Creative process"
      },
      beats: {
        title: "Beats",
        subtitle: "Virtual turntable. Original productions and what's spinning on the studio radio.",
        tabOriginal: "Original Productions",
        tabRadio: "Studio Radio Picks",
        nothingPlaying: "Select a track below to start spinning",
        prev: "Previous",
        next: "Next",
        volume: "Volume",
        openExternal: "Open source ↗"
      },
      prototypes: {
        title: "Prototypes",
        subtitle: "Interactive experiments. Every prototype runs right in the browser.",
        openFull: "Open fullscreen ↗"
      },
      services: {
        title: "Services",
        subtitle: "Fashion & marketing consulting, design, development, and illustration commissions.",
        availBadge: "Available for projects & consulting · Reply within 24h",
        ctaQuote: "Request a quote ↓",
        ctaProcess: "How it works",
        ctaCases: "Cases",
        offerEyebrow: "disciplines // scope & deliverables",
        offerHeading: "What I offer",
        offerLead: "Click any service to inspect full deliverables or jump straight to the quote form with the service pre-selected.",
        processEyebrow: "workflow // from briefing to delivery",
        processHeading: "How it works",
        casesEyebrow: "curated // shipped work",
        casesHeading: "Selected Cases",
        contactEyebrow: "contact // start a conversation",
        contactHeading: "Contact & Quote",
        contactLead: "Tell me briefly about your idea, brand, or product. Your message goes straight to my inbox — no friction.",
        labelName: "Name",
        labelEmail: "Email",
        labelService: "Service of interest",
        labelBudget: "Estimated budget",
        labelTimeline: "Desired timeline",
        labelSubject: "Subject",
        labelMessage: "Project details",
        namePh: "Your name",
        emailPh: "you@example.com",
        subjectPh: "e.g., Brand website, SaaS dashboard, album cover...",
        messagePh: "Tell me about your project, references, and goals",
        sendBtn: "Send message →",
        sendingBtn: "Sending...",
        mailtoBtn: "Open in email ↗",
        infoTitle: "// Quick info",
        specStatusKey: "Status",
        specStatusVal: "● Open for projects",
        specResponseKey: "Response",
        specResponseVal: "Within 24 business hours",
        specLangsKey: "Languages",
        specModeKey: "Location",
        specModeVal: "Remote · Worldwide",
        directEmailTitle: "// Direct email",
        copyEmail: "Copy",
        copiedEmail: "✓ Copied!",
        socialsTitle: "// Socials & Portfolios",
        formInvalid: "> Please fill in your name, a valid email, and project details before sending.",
        formSending: "> Transmitting message to poisedera@gmail.com...",
        formSuccess: "> Message sent successfully! Thanks for reaching out — I'll reply within 24 business hours.",
        formActivation: "> Submission received! If this is the first form submission, confirm the one-time FormSubmit activation link sent to poisedera@gmail.com.",
        formError: "> Automatic delivery is temporarily unavailable right now. Use one of the pre-filled options below to send your message:",
        formTimeout: "> The form server timed out. Use one of the pre-filled options below to send your message:",
        gmailBtn: "Send via Gmail ↗",
        copyMsgBtn: "Copy message",
        copiedMsgBtn: "✓ Message copied!"
      },
      diary: {
        title: "Journal",
        subtitle: "Digital moleskine — articles, academic papers, research, process notes, and visual logs.",
        searchPh: "Search articles, papers, tags... (press /)",
        viewGrid: "Grid",
        viewFeed: "Feed",
        all: "All",
        artigo: "Articles",
        trabalho: "Papers",
        pesquisa: "Research",
        diario: "Journal",
        nota: "Notes",
        back: "← Back to Journal",
        readMore: "Read full entry →",
        minRead: "min read",
        tocTitle: "Contents",
        pdfPreview: "Preview PDF inline",
        pdfHide: "Hide PDF",
        copyCode: "Copy",
        copied: "Copied!",
        allTags: "All tags",
        loading: "> Loading entry...",
        notFoundTitle: "Entry not found",
        notFoundDesc: "The requested entry does not exist or has been moved.",
        empty: "> No entries match the active filters.",
        imagesHeading: "Images",
        attachmentsHeading: "Attachments & References",
        singular: "entry",
        plural: "entries"
      }
    },

    fr: {
      brand: {
        siteName: "ヒロ // Hiro · Atelier Numérique",
        logoAlt: "Logo ヒロ // Hiro"
      },
      nav: {
        ariaMain: "Navigation principale",
        openMenu: "Ouvrir le menu",
        home: "Accueil",
        projects: "Projets",
        gallery: "Galerie",
        beats: "Beats",
        prototypes: "Prototypes",
        services: "Services",
        diary: "Journal"
      },
      lang: {
        label: "Choisir la langue"
      },
      theme: {
        aria: "Changer le thème"
      },
      loading: {
        text: "CHARGEMENT"
      },
      footer: {
        main: "ヒロ // Hiro · ATELIER NUMÉRIQUE // PORTFOLIO · constructivisme digital",
        diary: "ヒロ // Hiro · journal · carnet numérique"
      },
      home: {
        eyebrow: "ヒロ // hiro · session démarrée",
        title1: "ATELIER_",
        title2: "DIGITAL",
        subHtml: "<b>Illustrateur</b> &middot; <b>Producteur</b> &middot; <b>Développeur</b> &middot; <b>Designer</b> &middot; <b>Consultant Mode &amp; Marketing</b>. Un laboratoire interactif où code, esthétique, trait et rythme se rencontrent.",
        ctaPrimary: "Explorer Projets & Démos →",
        ctaSecondary: "Voir la Galerie",
        ctaServices: "Services",
        featuredEyebrow: "sélection // projets phares",
        featuredTitle: "Projets en Vedette",
        featuredAll: "Voir tous les projets →",
        aboutEyebrow: "manifeste // disciplines & stack",
        aboutTitle: "Entre code, esthétique et stratégie",
        aboutP1: "Ma pratique croise ingénierie logicielle, direction visuelle, production sonore et conseil mode & marketing. Chaque projet est pensé pour être fonctionnel, marquant et interactif.",
        aboutP2: "Des outils SaaS et la cryptographie locale aux jeux web, illustrations et beats — je conçois des produits numériques complets à l'identité affirmée.",
        aboutCta: "Discuter d'un projet →",
        stackEng: "Ingénierie & Web",
        stackDesign: "Design & Illustration",
        stackAudio: "Audio & Jeux",
        stackMkt: "Mode & Marketing",
        diaryEyebrow: "carnet // publications récentes",
        diaryTitle: "Dernières du Journal",
        diaryAll: "Ouvrir tout le Journal →"
      },
      projects: {
        title: "Projets & Apps",
        subtitle: "Applications web, outils interactifs et systèmes originaux — filtrez par catégorie, stack technique ou testez les démos.",
        searchPh: "Rechercher un projet, une techno... (touche /)",
        all: "Tous",
        featuredOnly: "★ Vedettes",
        cat_games: "Jeux",
        cat_saas: "SaaS & Marketing",
        cat_dev: "Dev & IA",
        cat_tools3d: "Outils 3D/RPG",
        cat_experiments: "Expériences",
        status_live: "En ligne",
        status_mvp: "MVP",
        status_indev: "En développement",
        status_study: "Étude",
        stackAll: "Toutes les stacks",
        btnDemo: "Démo Live ↗",
        btnEmbed: "Lancer Ici ▶",
        btnDetails: "Détails",
        btnSoon: "Bientôt",
        badgeFeatured: "★ Vedette",
        updated: "Mis à jour",
        modalProblem: "Problème résolu",
        modalArch: "Défis & Architecture",
        modalHighlights: "Points techniques",
        modalStack: "Stack technique",
        modalClose: "Fermer",
        embedOpenTab: "Ouvrir dans un onglet ↗",
        empty: "> Aucun projet ne correspond à ces filtres.",
        singular: "projet",
        plural: "projets"
      },
      gallery: {
        title: "Galerie",
        subtitle: "Illustrations, croquis, personnages et expériences en mouvement.",
        all: "Tous",
        digital: "Digital",
        sketch: "Croquis",
        character: "Personnage",
        motion: "Motion",
        processTitle: "Processus créatif"
      },
      beats: {
        title: "Beats",
        subtitle: "Platine virtuelle. Productions originales et sélection de la radio du studio.",
        tabOriginal: "Productions Originales",
        tabRadio: "Radio du Studio",
        nothingPlaying: "Sélectionnez une piste ci-dessous pour écouter",
        prev: "Précédente",
        next: "Suivante",
        volume: "Volume",
        openExternal: "Ouvrir la source ↗"
      },
      prototypes: {
        title: "Prototypes",
        subtitle: "Expériences interactives. Chaque prototype tourne directement dans le navigateur.",
        openFull: "Ouvrir en plein écran ↗"
      },
      services: {
        title: "Services",
        subtitle: "Conseil mode & marketing, design, développement et commandes d'illustration.",
        availBadge: "Disponible pour projets & conseil · Réponse sous 24h",
        ctaQuote: "Demander un devis ↓",
        ctaProcess: "Fonctionnement",
        ctaCases: "Études de cas",
        offerEyebrow: "disciplines // périmètre & livrables",
        offerHeading: "Ce que je propose",
        offerLead: "Cliquez sur un service pour voir les livrables détaillés ou passez directement au formulaire pré-rempli.",
        processEyebrow: "workflow // du brief à la livraison",
        processHeading: "Comment ça fonctionne",
        casesEyebrow: "sélection // projets livrés",
        casesHeading: "Études de cas",
        contactEyebrow: "contact // lancer la discussion",
        contactHeading: "Contact & Devis",
        contactLead: "Présentez brièvement votre idée, marque ou produit. Votre message arrive directement dans ma boîte mail.",
        labelName: "Nom",
        labelEmail: "E-mail",
        labelService: "Service souhaité",
        labelBudget: "Budget estimé",
        labelTimeline: "Délai souhaité",
        labelSubject: "Sujet",
        labelMessage: "Détails du projet",
        namePh: "Votre nom",
        emailPh: "vous@exemple.com",
        subjectPh: "Ex : Site de marque, tableau de bord, couverture...",
        messagePh: "Parlez-moi de votre projet, de vos références et objectifs",
        sendBtn: "Envoyer le message →",
        sendingBtn: "Envoi en cours...",
        mailtoBtn: "Ouvrir dans l'e-mail ↗",
        infoTitle: "// Infos rapides",
        specStatusKey: "Statut",
        specStatusVal: "● Disponible",
        specResponseKey: "Réponse",
        specResponseVal: "Sous 24h ouvrées",
        specLangsKey: "Langues",
        specModeKey: "Mode",
        specModeVal: "À distance · International",
        directEmailTitle: "// E-mail direct",
        copyEmail: "Copier",
        copiedEmail: "✓ Copié !",
        socialsTitle: "// Réseaux & Portfolios",
        formInvalid: "> Veuillez renseigner votre nom, un e-mail valide et les détails du projet.",
        formSending: "> Transmission du message vers poisedera@gmail.com...",
        formSuccess: "> Message envoyé avec succès ! Merci — je vous répondrai sous 24h ouvrées.",
        formActivation: "> Envoi enregistré ! S'il s'agit du premier test du formulaire, confirmez le lien d'activation FormSubmit reçu sur poisedera@gmail.com.",
        formError: "> L'envoi automatique est temporairement indisponible. Utilisez l'une des options pré-remplies ci-dessous :",
        formTimeout: "> Le serveur a mis trop de temps à répondre. Utilisez l'une des options pré-remplies ci-dessous :",
        gmailBtn: "Envoyer via Gmail ↗",
        copyMsgBtn: "Copier le message",
        copiedMsgBtn: "✓ Message copié !"
      },
      diary: {
        title: "Journal",
        subtitle: "Carnet numérique — articles, travaux universitaires, recherches, processus et images.",
        searchPh: "Rechercher articles, travaux, tags... (touche /)",
        viewGrid: "Grille",
        viewFeed: "Fil",
        all: "Tous",
        artigo: "Articles",
        trabalho: "Travaux",
        pesquisa: "Recherche",
        diario: "Journal",
        nota: "Notes",
        back: "← Retour au Journal",
        readMore: "Lire la suite →",
        minRead: "min de lecture",
        tocTitle: "Sommaire",
        pdfPreview: "Aperçu PDF intégré",
        pdfHide: "Masquer le PDF",
        copyCode: "Copier",
        copied: "Copié !",
        allTags: "Tous les tags",
        loading: "> Chargement de la publication...",
        notFoundTitle: "Publication introuvable",
        notFoundDesc: "L'article demandé n'existe pas ou a été déplacé.",
        empty: "> Aucune publication ne correspond aux filtres.",
        imagesHeading: "Images",
        attachmentsHeading: "Pièces jointes & Références",
        singular: "publication",
        plural: "publications"
      }
    },

    ja: {
      brand: {
        siteName: "ヒロ // Hiro · デジタルアトリエ",
        logoAlt: "ヒロ // Hiro ロゴ"
      },
      nav: {
        ariaMain: "メインナビゲーション",
        openMenu: "メニューを開く",
        home: "ホーム",
        projects: "プロジェクト",
        gallery: "ギャラリー",
        beats: "ビーツ",
        prototypes: "プロトタイプ",
        services: "サービス",
        diary: "ダイアリー"
      },
      lang: {
        label: "言語を選択"
      },
      theme: {
        aria: "テーマを切り替え"
      },
      loading: {
        text: "読み込み中"
      },
      footer: {
        main: "ヒロ // Hiro · ATELIÊ DIGITAL // PORTFOLIO · デジタル構成主義",
        diary: "ヒロ // Hiro · ダイアリー · デジタルノート"
      },
      home: {
        eyebrow: "ヒロ // hiro · セッション開始",
        title1: "ATELIÊ_",
        title2: "DIGITAL",
        subHtml: "<b>イラストレーター</b> &middot; <b>プロデューサー</b> &middot; <b>開発者</b> &middot; <b>デザイナー</b> &middot; <b>ファッション＆マーケティングコンサルタント</b>。コード、造形、線、リズムが交差する実験的デジタルアトリエ。",
        ctaPrimary: "プロジェクト＆デモを見る →",
        ctaSecondary: "ギャラリーを見る",
        ctaServices: "サービス",
        featuredEyebrow: "ピックアップ // 代表作",
        featuredTitle: "注目プロジェクト",
        featuredAll: "すべてのプロジェクトを見る →",
        aboutEyebrow: "マニフェスト // 領域と技術",
        aboutTitle: "コード・美学・戦略の交差点",
        aboutP1: "ソフトウェア開発、ビジュアルデザイン、音楽制作、ファッション＆マーケティングコンサルティングを横断し、実用的で記憶に残るインタラクティブ体験を設計しています。",
        aboutP2: "SaaSツールやローカル暗号化スイートから、ブラウザゲーム・イラスト・ビート制作まで、独自の美意識で一貫してプロダクトを形にします。",
        aboutCta: "プロジェクトの相談をする →",
        stackEng: "開発・Web技術",
        stackDesign: "デザイン・イラスト",
        stackAudio: "サウンド・ゲーム",
        stackMkt: "ファッション＆マーケティング",
        diaryEyebrow: "ノート // 最新の投稿",
        diaryTitle: "最新のダイアリー",
        diaryAll: "ダイアリー一覧を見る →"
      },
      projects: {
        title: "プロジェクト＆アプリ",
        subtitle: "Webアプリ、インタラクティブツール、独自システム — カテゴリや技術スタックで絞り込み、デモを直接体験できます。",
        searchPh: "プロジェクト・技術で検索... ( / キー )",
        all: "すべて",
        featuredOnly: "★ ピックアップ",
        cat_games: "ゲーム",
        cat_saas: "SaaS・マーケティング",
        cat_dev: "開発・AI",
        cat_tools3d: "3D・RPGツール",
        cat_experiments: "実験作品",
        status_live: "公開中",
        status_mvp: "MVP",
        status_indev: "開発中",
        status_study: "研究",
        stackAll: "すべての技術",
        btnDemo: "デモを開く ↗",
        btnEmbed: "ここで実行 ▶",
        btnDetails: "詳細",
        btnSoon: "準備中",
        badgeFeatured: "★ ピックアップ",
        updated: "更新日",
        modalProblem: "解決する課題",
        modalArch: "設計と技術的挑戦",
        modalHighlights: "主な特徴",
        modalStack: "使用技術",
        modalClose: "閉じる",
        embedOpenTab: "新しいタブで開く ↗",
        empty: "> 条件に一致するプロジェクトが見つかりません。",
        singular: "件",
        plural: "件"
      },
      gallery: {
        title: "ギャラリー",
        subtitle: "イラスト、スケッチ、キャラクター、モーション実験。",
        all: "すべて",
        digital: "デジタル",
        sketch: "スケッチ",
        character: "キャラクター",
        motion: "モーション",
        processTitle: "制作プロセス"
      },
      beats: {
        title: "ビーツ",
        subtitle: "バーチャル・ターンテーブル。オリジナル楽曲とスタジオラジオのお気に入り。",
        tabOriginal: "オリジナル楽曲",
        tabRadio: "スタジオラジオ",
        nothingPlaying: "下のトラックを選んで再生",
        prev: "前へ",
        next: "次へ",
        volume: "音量",
        openExternal: "外部で開く ↗"
      },
      prototypes: {
        title: "プロトタイプ",
        subtitle: "インタラクティブな実験作品。すべてブラウザ上で動作します。",
        openFull: "全画面で開く ↗"
      },
      services: {
        title: "サービス",
        subtitle: "ファッション＆マーケティング相談、デザイン、開発、イラスト制作。",
        availBadge: "新規プロジェクト・相談受付中 · 24時間以内に返信",
        ctaQuote: "見積もりを依頼 ↓",
        ctaProcess: "制作の流れ",
        ctaCases: "制作事例",
        offerEyebrow: "領域 // 対応範囲と納品物",
        offerHeading: "提供サービス",
        offerLead: "各サービスをクリックすると納品物の詳細を確認できます。そのまま見積もりフォームへ自動入力も可能です。",
        processEyebrow: "ワークフロー // ヒアリングから納品まで",
        processHeading: "制作の流れ",
        casesEyebrow: "ピックアップ // 公開中の事例",
        casesHeading: "制作事例",
        contactEyebrow: "お問い合わせ // プロジェクト相談",
        contactHeading: "お問い合わせ・お見積もり",
        contactLead: "アイデアやブランド、プロダクトについてお気軽にお知らせください。メールボックスへ直接届きます。",
        labelName: "お名前",
        labelEmail: "メールアドレス",
        labelService: "ご希望のサービス",
        labelBudget: "ご予算の目安",
        labelTimeline: "ご希望の納期",
        labelSubject: "件名",
        labelMessage: "プロジェクト詳細",
        namePh: "お名前",
        emailPh: "you@example.com",
        subjectPh: "例：ブランドサイト制作、SaaSダッシュボード、カバーイラスト...",
        messagePh: "プロジェクトの内容、参考イメージ、目標などをお聞かせください",
        sendBtn: "メッセージを送信 →",
        sendingBtn: "送信中...",
        mailtoBtn: "メールアプリで開く ↗",
        infoTitle: "// 基本情報",
        specStatusKey: "受付状況",
        specStatusVal: "● 受付中",
        specResponseKey: "返信目安",
        specResponseVal: "1営業日（24時間）以内",
        specLangsKey: "対応言語",
        specModeKey: "対応形態",
        specModeVal: "リモート · グローバル対応",
        directEmailTitle: "// 直接メール",
        copyEmail: "コピー",
        copiedEmail: "✓ コピー完了",
        socialsTitle: "// SNS・ポートフォリオ",
        formInvalid: "> お名前、有効なメールアドレス、プロジェクト詳細を入力してください。",
        formSending: "> poisedera@gmail.com へメッセージを送信しています...",
        formSuccess: "> 送信が完了しました！お問い合わせありがとうございます。24時間以内にご返信いたします。",
        formActivation: "> 送信を受け付けました！初回送信の場合は poisedera@gmail.com 宛のFormSubmit有効化リンクをご確認ください。",
        formError: "> 自動送信サービスが一時的に利用できません。入力済みの内容で下のショートカットから送信できます：",
        formTimeout: "> サーバーからの応答がタイムアウトしました。下のショートカットから送信できます：",
        gmailBtn: "Gmailで送信 ↗",
        copyMsgBtn: "メッセージをコピー",
        copiedMsgBtn: "✓ コピーしました！"
      },
      diary: {
        title: "ダイアリー",
        subtitle: "デジタルノート — 記事、大学レポート、リサーチ、制作記録と写真。",
        searchPh: "記事・レポート・タグを検索... ( / キー )",
        viewGrid: "グリッド",
        viewFeed: "フィード",
        all: "すべて",
        artigo: "記事",
        trabalho: "レポート",
        pesquisa: "リサーチ",
        diario: "日記",
        nota: "ノート",
        back: "← ダイアリーへ戻る",
        readMore: "全文を読む →",
        minRead: "分で読了",
        tocTitle: "目次",
        pdfPreview: "PDFをここで表示",
        pdfHide: "PDFを閉じる",
        copyCode: "コピー",
        copied: "コピー完了",
        allTags: "すべてのタグ",
        loading: "> 記事を読み込み中...",
        notFoundTitle: "記事が見つかりません",
        notFoundDesc: "指定された記事は存在しないか、移動されました。",
        empty: "> 条件に一致する投稿がありません。",
        imagesHeading: "画像",
        attachmentsHeading: "添付・参考リンク",
        singular: "件",
        plural: "件"
      }
    }
  };

  function readSaved() {
    const saved = global.LV ? global.LV.storage.get(STORAGE_KEY, "pt") : "pt";
    return SUPPORTED.includes(saved) ? saved : "pt";
  }

  let currentLang = readSaved();
  document.documentElement.lang = HTML_LANG[currentLang] || "pt-BR";

  function lookup(obj, path) {
    return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function t(key, fallback) {
    const val = lookup(DICT[currentLang], key);
    if (val !== undefined) return val;
    const ptVal = lookup(DICT.pt, key);
    return ptVal !== undefined ? ptVal : (fallback !== undefined ? fallback : key);
  }

  function apply(root = document) {
    root.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    root.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });
    root.querySelectorAll("[data-i18n-glitch]").forEach((el) => {
      const text = t(el.dataset.i18nGlitch);
      el.textContent = text;
      el.setAttribute("data-text", text);
    });
    root.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":").map(s => s && s.trim());
        if (attr && key) el.setAttribute(attr, t(key));
      });
    });
    document.querySelectorAll(".lang-select").forEach((sel) => {
      if (sel.value !== currentLang) sel.value = currentLang;
    });
  }

  function setLang(lang) {
    if (!SUPPORTED.includes(lang) || lang === currentLang) return;
    currentLang = lang;
    if (global.LV) global.LV.storage.set(STORAGE_KEY, lang);
    document.documentElement.lang = HTML_LANG[lang] || "pt-BR";
    apply(document);
    document.dispatchEvent(new CustomEvent("lv:langchange", { detail: { lang } }));
  }

  function getLang() {
    return currentLang;
  }

  document.addEventListener("DOMContentLoaded", () => apply(document));

  global.LVi18n = { t, apply, setLang, getLang, SUPPORTED };
})(window);
