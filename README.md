# Portfolio / Diário Criativo

Site estático para GitHub Pages — HTML/CSS/JS puros + Three.js (CDN).

- **Site publicado:** https://hir0-0.github.io/portfolio/

## Estrutura

```
/                       → páginas estáticas (index, galeria, beats, prototipos, consultoria)
shared/                 → CSS, JS e assets compartilhados (logo.png, diskette.mp3)
galeria/                → mídias da galeria
prototipos/             → cada protótipo interativo em sua própria pasta
diario/                 → blog/diário estático orientado a JSON + Markdown (posts.json, posts/, midias/)
```

## Rodar localmente

```bash
npm run serve
# ou diretamente:
python3 -m http.server 8080
```

## Publicar no Diário (Artigos, Trabalhos e Imagens)

Consulte o guia rápido em [`diario/README.md`](diario/README.md) para adicionar novos artigos, trabalhos de faculdade ou posts com imagens editando apenas `diario/posts.json`.

## Deploy no GitHub Pages

1. Faça commit das alterações na branch `main`.
2. Em **Settings → Pages**: source = branch `main`, pasta `/ (root)`.

## Próximos ajustes de conteúdo

- Adicionar mídias reais em `galeria/categorias/` e atualizar `galeria.html`.
- Configurar endpoint real do Formspree em `consultoria.html` (`<form action="...">`) e atualizar o e-mail de contato.
- Substituir os placeholders de `audio-bars` e `sphere-glitch` em `prototipos/`.
