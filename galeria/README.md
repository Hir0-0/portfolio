# Galeria — Como adicionar suas obras reais

A Galeria (`galeria.html`) agora é controlada 100% pelo arquivo **`galeria/items.json`** (sem editar HTML).

## Passo a passo
1. Suba suas imagens ou vídeos curtos na subpasta correspondente:
   - `galeria/categorias/digital/`
   - `galeria/categorias/sketch/`
   - `galeria/categorias/personagem/`
   - `galeria/categorias/motion/`
   - Formatos aceitos: `.webp`, `.png`, `.jpg`, `.gif`, `.mp4`, `.webm`.
2. Abra `galeria/items.json` e substitua ou adicione itens no formato:

```json
{
  "src": "galeria/categorias/digital/minha-obra.webp",
  "cat": "digital",
  "title": "Título da Obra",
  "year": "2026",
  "desc": "Descrição breve da peça.",
  "process": "Notas de processo criativo, técnica e ferramentas usadas."
}
```

3. Faça commit e push na `main` — a grade Masonry, os filtros e o Lightbox (com navegação por setas `← / →`) atualizam automaticamente!
