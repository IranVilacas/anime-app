# AdSense na versão web do AniLivre — como ativar

Na web o AdMob não roda; quem paga é o **Google AdSense**. A versão web
(https://iranvilacas.github.io/anime-app/) já tem os espaços de anúncio
visíveis (Home, Notícias, ficha e Originais). Sem IDs, eles mostram um
placeholder identificado como "ANÚNCIO"; com a conta aprovada e os IDs
preenchidos, anúncios reais entram automaticamente.

## O que o Iran faz (uma vez)
1. Criar a conta em https://adsense.google.com com o site
   `iranvilacas.github.io/anime-app` (país Brasil, moeda BRL).
2. Aguardar a aprovação do Google (o site precisa ter conteúdo próprio —
   a seção Originais com A Primeira Porta ajuda; catálogo de terceiros
   sem licença prejudica a aprovação).
3. Criar blocos de anúncio **responsivos**: um para banner e um nativo.
4. Mandar **só os IDs** para a Panam preencher: publisher ID
   (`ca-pub-...`) e o número de cada slot. Nunca mandar senha, CPF ou
   dados bancários no chat.

## Como os IDs entram no site
Preencher as variáveis de `.env.example`:
`EXPO_PUBLIC_ADSENSE_PUBLISHER_ID`, `EXPO_PUBLIC_ADSENSE_BANNER_SLOT` e
`EXPO_PUBLIC_ADSENSE_NATIVE_SLOT` — no build local (`.env`) e como
variáveis do repositório no GitHub Actions para o deploy do Pages.
O `src/components/AdSlot.web.tsx` carrega o script oficial do AdSense
somente quando há publisher ID + slot.

## Quanto ganha (estimativa, sem promessa)
Nicho entretenimento no Brasil: RPM de página em torno de R$ 3–9 por
mil visualizações (10 mil visitas/mês ≈ R$ 30–90; 100 mil ≈ R$ 300–900).
Varia por país do público, formato e época. Pagamento a partir de
US$ 100 acumulados. Nunca clicar nos próprios anúncios.
