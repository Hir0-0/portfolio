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

## Exemplo: Adicionando um novo jogo jogável no portfólio
1. Publique a build web no GitHub Pages (como em `The Well — Aetheria: O Poço`) ou coloque os arquivos estáticos em `prototipos/<slug>/index.html`.
2. Adicione a entrada em `data/projects.json` com `"category": "games"`, `"status": "live"`, `"demoMode": "both"` e `"cover": "shared/assets/projects/<slug>-cover.webp"`.
3. Faça commit e push na `main` — o jogo aparecerá automaticamente na vitrine e na Home pronto para jogar embutido ou em tela cheia!

> **Privacidade:** por padrão, `data/projects.json` não inclui links públicos de repositórios GitHub.
