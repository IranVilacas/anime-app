# AniLivre — aplicativo de anime gratuito com anúncios

Protótipo navegável em **React Native + Expo + TypeScript** para Android, iOS e web/PWA.

**iPhone (Safari/PWA):** https://iranvilacas.github.io/anime-app/ — abra no Safari e use Compartilhar > Adicionar à Tela de Início. Detalhes em `docs/pwa-iphone.md`.

## Proposta legal

O AniLivre é um app de **descoberta**, não um serviço de streaming pirata:

- catálogo e busca;
- favoritos;
- recomendações;
- ficha detalhada;
- notícias/guias originais;
- perfil e preferências;
- “onde assistir legalmente”, direcionando para serviços licenciados;
- monetização com anúncios simulados e plano AdMob.

Catálogo real via AniList GraphQL (metadados/capas com atribuição, app não oficial), busca/gêneros/detalhes/favoritos e fallback fictício offline. Não há episódios, players ou downloads.

## Telas

- Início com populares, recomendações e banner simulado;
- Catálogo com busca, filtro por gênero e ordenação;
- Detalhes com sinopse, favoritos e provedores legais demonstrativos;
- Notícias com anúncio nativo simulado;
- Favoritos;
- Perfil, preferências, premiado simulado e conceito Premium sem anúncios.

## Como rodar

Pré-requisitos: Node.js LTS e Expo Go no celular ou emulador Android/iOS.

```bash
npm install
npm start
```

Depois, leia o QR Code com o Expo Go ou pressione `a` para Android / `i` para iOS em ambiente compatível.

Validação de tipos:

```bash
npm run typecheck
```

Export validado para Android/iOS/web e APK preview via EAS estão documentados em `docs/como-rodar-e-build.md`. O perfil `preview` do `eas.json` gera APK Android interno; iOS real exige Apple Developer.

## Estrutura

```text
App.tsx
src/
  components/   AdSlot, PosterCard, SectionHeader
  data/         catálogo e notícias fictícias
  screens/      Início, Catálogo, Detalhes, Notícias, Favoritos, Perfil
  services/     configuração e frequência de anúncios
  theme/        cores e raios
docs/
  admob-e-monetizacao.md
  legal-e-conteudo.md
  roadmap-android-ios.md
```

## Antes de publicar

1. Revisar termos AniList antes de monetizar em escala; licença comercial se receita passar de US$150/mês.
2. Confirmar disponibilidade legal por país e usar deep links oficiais.
3. Criar contas Google Play Console, Apple Developer e AdMob.
4. Integrar SDK de anúncios em development build, consentimento e privacidade.
5. Publicar política de privacidade, termos, suporte e exclusão de conta.
6. Testar acessibilidade, desempenho, classificação etária e formulários das lojas.

Veja os documentos em `docs/`.

---
<!-- marca-iran-vilacas -->
### ✦ Marca do autor

<p align="center"><img src="https://raw.githubusercontent.com/IranVilacas/IranVilacas/main/assets/marca-iran.jpg" alt="Marca de Iran Vilacas" width="420"></p>

**Iran Vilacas** — Analista de Desenvolvimento Jr. | Sistemas de Informação  
[GitHub](https://github.com/IranVilacas) · [LinkedIn](https://www.linkedin.com/in/iran-vilacas-0ba99320a/) · Rio das Ostras/RJ, Brasil

> Construído com curiosidade, código e persistência. — **Iran Vilacas**
