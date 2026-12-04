# Como publicar no Diário (Artigos, Trabalhos e Posts com Imagens)

O Diário funciona 100% estático no GitHub Pages (sem precisar de build). Tudo é controlado pelo arquivo `diario/posts.json`.

## Estrutura

- `diario/posts.json` → lista de publicações (exibidas automaticamente da mais recente para a mais antiga).
- `diario/posts/` → textos longos em Markdown (`.md`) para artigos e trabalhos de faculdade.
- `diario/midias/` → imagens (`.jpg`, `.png`, `.webp`), GIFs ou PDFs anexados aos posts.

---

## Opção 1 — Artigo longo ou Trabalho de Faculdade (Markdown + Imagens + PDF)

1. Suba suas imagens e/ou PDF dentro de `diario/midias/` (ex.: `diario/midias/meu-trabalho-capa.jpg`, `diario/midias/artigo.pdf`).
2. Crie um arquivo `.md` em `diario/posts/meu-artigo.md` usando Markdown normal (`## Subtítulo`, `**negrito**`, `> citação`, `![Legenda](midias/figura1.png)`).
3. Adicione um objeto no topo do array em `diario/posts.json`:

```json
{
  "slug": "meu-trabalho-faculdade",
  "title": "Título do Trabalho ou Artigo",
  "date": "2026-12-04",
  "type": "trabalho",
  "tags": ["faculdade", "pesquisa", "design"],
  "summary": "Resumo curto que aparece no card da página inicial do Diário.",
  "cover": "midias/meu-trabalho-capa.jpg",
  "file": "posts/meu-artigo.md",
  "images": [
    { "src": "midias/figura1.png", "caption": "Diagrama do projeto" },
    { "src": "midias/figura2.png", "caption": "Resultado final" }
  ],
  "attachments": [
    { "label": "Baixar PDF completo", "url": "midias/artigo.pdf" }
  ]
}
```

> Valores aceitos em `type`: `"artigo"`, `"trabalho"`, `"diario"`, `"nota"`.

---

## Opção 2 — Post rápido com fotos (estilo rede social, sem precisar criar `.md`)

Basta subir as imagens em `diario/midias/` e adicionar direto em `diario/posts.json` usando o campo `"content"`:

```json
{
  "slug": "sketch-do-dia",
  "title": "Estudos de hoje no caderno",
  "date": "2026-12-04",
  "type": "nota",
  "tags": ["sketch", "processo"],
  "summary": "Alguns rascunhos feitos entre uma aula e outra.",
  "cover": "midias/sketch-01.jpg",
  "content": [
    "Primeiro parágrafo do post rápido.",
    "Segundo parágrafo com **destaque** ou [link](https://github.com/Hir0-0)."
  ],
  "images": [
    { "src": "midias/sketch-01.jpg", "caption": "Página 1" },
    { "src": "midias/sketch-02.jpg", "caption": "Página 2" }
  ],
  "attachments": []
}
```
