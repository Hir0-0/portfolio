# Como publicar no Diário (Artigos, Trabalhos, Pesquisa e Feed com Imagens)

O Diário funciona 100% estático no GitHub Pages (zero build). Tudo é controlado por `diario/posts.json`.

> **Atalho visual (recomendado):** abra **`diario/compositor.html`** (no site publicado em `/portfolio/diario/compositor.html` ou rodando localmente com `npm run serve`). Preencha o formulário, veja o preview ao vivo com imagens/tabelas/LaTeX e clique em **Baixar `.md`** + **Baixar `posts.json` completo** já mesclado!

## Recursos suportados automaticamente
- **2 modos de visualização:** Grade estilo Blog e Feed estilo Rede Social (com carrossel de fotos inline).
- **Busca (`/`) + filtros por categoria e `#tags`.**
- **Leitor avançado:** tempo estimado de leitura, sumário automático lateral (**TOC** para posts com 2+ subtítulos `##`/`###`), tabelas Markdown, fórmulas **LaTeX** (`$E = mc^2$` e blocos `$$...$$`), botão de copiar código e **preview embutido de PDF**.

## Categorias aceitas em `type`
`"artigo"` · `"trabalho"` · `"pesquisa"` · `"diario"` · `"nota"`

## Exemplo completo (Artigo / Trabalho de Faculdade / Pesquisa)

```json
{
  "slug": "meu-trabalho-faculdade",
  "title": "Título do Trabalho ou Pesquisa",
  "date": "2026-12-04",
  "type": "trabalho",
  "institution": "Nome da Faculdade",
  "course": "Disciplina / Curso",
  "tags": ["pesquisa", "design", "faculdade"],
  "summary": "Resumo curto exibido no card e no feed.",
  "cover": "midias/capa.jpg",
  "file": "posts/meu-artigo.md",
  "images": [
    { "src": "midias/figura1.png", "caption": "Diagrama do projeto" }
  ],
  "attachments": [
    { "label": "Baixar PDF completo", "url": "midias/trabalho.pdf" }
  ]
}
```

> Qualquer anexo com extensão `.pdf` ganha automaticamente o botão **"Visualizar PDF aqui"** embutido na página!
