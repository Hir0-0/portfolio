# ヒロ // Hiro — ATELIÊ DIGITAL // PORTFOLIO

Plataforma estática multilíngue (**PT-BR · EN · FR · JA**) hospedada no GitHub Pages — **HTML/CSS/JS puros (zero build)** + Three.js & KaTeX sob demanda.

- **Site publicado:** https://hir0-0.github.io/portfolio/

## Estrutura

```
/                       → páginas principais (index, projetos, galeria, beats, prototipos, consultoria, 404)
data/                   → catálogo central de projetos (projects.json + guia)
shared/                 → CSS, JS compartilhados (i18n, chrome, temas, fundos 2D/3D) e assets (logo, favicons, og-cover, diskette.mp3)
galeria/                → items.json + pastas galeria/categorias/{digital,sketch,personagem,motion}/
prototipos/             → experimentos interativos (campo-vetorial, sphere-glitch, typo-construct, audio-bars, auroria)
diario/                 → plataforma editorial/feed (posts.json, posts/*.md, midias/, compositor.html)
```

## Rodar localmente

```bash
npm run serve
# ou diretamente:
python3 -m http.server 8080
```

## Guias de Conteúdo (sem mexer em código)
- **Adicionar Projetos / Apps ou plugar o jogo do AI Studio:** [`data/README.md`](data/README.md)
- **Publicar Artigos, Trabalhos de Faculdade, Pesquisas e Fotos:** [`diario/README.md`](diario/README.md) ou use o editor visual em `diario/compositor.html`
- **Subir artes reais na Galeria:** [`galeria/README.md`](galeria/README.md)

## Ativações opcionais
- **Formulário de contato (FormSubmit.co):** já configurado em `consultoria.html` com envio AJAX direto para `poisedera@gmail.com` (no 1º envio publicado, basta clicar no link de ativação única enviado pelo FormSubmit para esse e-mail).
- **Analytics sem cookies (GoatCounter):** em `shared/js/chrome.js`, preencha `GOATCOUNTER_SITE = "seu-codigo"`.

## Deploy no GitHub Pages

1. Commit e push na branch `main`.
2. Em **Settings → Pages**: source = branch `main`, pasta `/ (root)`.
