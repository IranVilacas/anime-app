# AniLivre no iPhone (versão web / PWA)

APK é só para Android. No iPhone, o AniLivre roda como **PWA** pelo Safari, sem custo e sem conta Apple Developer:

**https://iranvilacas.github.io/anime-app/**

## Adicionar à Tela de Início

1. Abra o link acima no **Safari** do iPhone.
2. Toque no botão **Compartilhar** (quadrado com seta para cima).
3. Toque em **Adicionar à Tela de Início**.
4. Confirme em **Adicionar**. O ícone do AniLivre aparece como um app, em tela cheia.

O próprio app mostra esse passo a passo num aviso quando aberto no Safari do iPhone.

## Como é publicado

- `npm run export:web:pwa` exporta a versão web do Expo e injeta manifest, ícones Apple, meta tags e service worker (`scripts/prepare-pwa.mjs`).
- O workflow `.github/workflows/pages.yml` publica no **GitHub Pages** a cada push na `main` (grátis em repositório público).
- Se o Pages ainda não estiver ativo: GitHub > repositório `anime-app` > Settings > Pages > Build and deployment > Source: **GitHub Actions**.

## Limites do PWA no iPhone

- Sem notificações push nativas e sem compras dentro do app (Premium/AdMob nativos exigem app de loja).
- Catálogo real via AniList precisa de internet; o service worker guarda a casca do app para abrir rápido/offline com o fallback local.
