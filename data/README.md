# Como adicionar novos projetos em `data/projects.json`

A vitrine de **Projetos & Apps** (`projetos.html`) lê tudo de `data/projects.json` (sem build, compatível com GitHub Pages).

## Onde salvar capas, screenshots e GIFs/vídeos
- Salve imagens (`.webp`, `.png`, `.jpg`, `.gif`) ou vídeos curtos (`.mp4`, `.webm`) em `shared/assets/projects/`.
- Referencie com caminho relativo: `"cover": "shared/assets/projects/meu-app.webp"`.
- Se `"cover"` ficar vazio (`""`), o portfólio gera automaticamente um banner construtivista elegante com o selo e a cor de destaque do projeto.

## Como configurar o modo de abertura da Demo (`demoMode`)
- `"external"` → botão **Demo ao Vivo ↗** abre em nova aba.
- `"embed"` → botão **Rodar Aqui ▶** abre o app/jogo embutido em modal interativo dentro do portfólio.
- `"both"` → oferece ambos (**Rodar Aqui ▶** e **Demo ao Vivo ↗**).
- `"none"` → exibe **Em breve** (ideal para projetos ainda sem demo publicada).

## Exemplo: Plugando o futuro jogo do AI Studio para rodar dentro do portfólio
1. Coloque os arquivos do build do jogo em `prototipos/meu-jogo-aistudio/index.html` (ou `apps/meu-jogo/index.html`).
2. No item `"id": "aistudio-game"` dentro de `data/projects.json`, atualize:
   - `"title"`: nome oficial do jogo
   - `"status"`: `"live"` ou `"mvp"`
   - `"demoUrl"`: `"prototipos/meu-jogo-aistudio/index.html"`
   - `"demoMode"`: `"embed"` (ou `"both"`)
   - `"cover"`: `"shared/assets/projects/meu-jogo-capa.webp"`
3. Faça commit e push na `main` — o jogo aparecerá automaticamente na vitrine e na Home pronto para jogar dentro do site!

> **Privacidade:** por padrão, `data/projects.json` não inclui links públicos de repositórios GitHub.
