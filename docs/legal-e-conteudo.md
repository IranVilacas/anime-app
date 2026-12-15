# Legalidade e conteúdo

## O que o app faz

- Ajuda a descobrir títulos;
- organiza favoritos e recomendações;
- informa disponibilidade em serviços licenciados;
- publica notícias/guias originais;
- direciona para páginas oficiais.

## O que o app não faz

- Não hospeda, reproduz, baixa ou incorpora episódios sem licença;
- não usa players de sites piratas;
- não contorna paywall, DRM, região ou autenticação;
- não copia capas, personagens, logos, sinopses ou notícias protegidas;
- não promete disponibilidade sem confirmar país e direitos.

## Produção

- Licenciar metadados/imagens ou usar API cuja licença permita uso comercial e exibição de anúncios;
- manter atribuições exigidas;
- criar processo de remoção/correção de direitos autorais;
- revisar classificação etária e conteúdo para menores;
- política de privacidade, termos, suporte, consentimento de anúncios e exclusão de dados;
- validar deep links e programas de afiliados de cada provedor.

## Catálogo real AniList (implementado)

- Fonte: AniList GraphQL pública (`https://graphql.anilist.co`), somente metadados/capas retornados pela API, com atribuição “Metadados e capas: AniList (app não oficial)”.
- Filtro `isAdult:false`; busca por título, filtro por gênero, populares, detalhes e favoritos.
- Sem episódios, player, download ou links piratas. Links externos de streaming só aparecem quando listados pela AniList, com aviso para confirmar país/plano/áudio/legenda; sem link, o app não afirma disponibilidade em serviço específico.
- Fallback offline: catálogo fictício local quando a API falha/sem rede.
- Termos AniList: uso não comercial gratuito; uso comercial abaixo de US$150/mês de receita sem permissão expressa; acima disso exige licença comercial (contact@anilist.co). Não usar como backup/armazenamento, coleta em massa ou serviço concorrente de lista/tracker. Respeitar rate limit (docs: 90/min, temporariamente 30/min em degradação).
- Antes de monetizar em escala/publicar, revisar termos vigentes e direitos das capas/sinopses.
