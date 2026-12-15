# Plano AdMob e monetização

## Estado atual

Todos os anúncios são **simulados**. Nenhum ID real, SDK de anúncios ou cobrança foi conectado.

## Formatos planejados

| Formato | Onde | Regra de experiência |
|---|---|---|
| Banner adaptativo | Início | Não cobrir navegação nem conteúdo essencial |
| Nativo | Notícias e ficha | Sempre rotulado “Anúncio” |
| Intersticial | Transições naturais | Máximo inicial: 1 a cada 5 min e 3 por sessão |
| Premiado | Perfil/recompensa opcional | Usuário escolhe assistir; nunca bloquear função básica |
| Premium | Assinatura/compra na loja | Remover anúncios e restaurar compra |

## Integração futura

1. Criar app e blocos no AdMob para Android e iOS separadamente.
2. Usar development build do Expo, pois SDKs nativos de anúncios não rodam plenamente no Expo Go.
3. Configurar `app-ads.txt`, consentimento/UMP quando aplicável, ATT no iOS e política de privacidade.
4. Guardar IDs em configuração de build/EAS Secrets quando apropriado.
5. Testar apenas com anúncios de teste durante desenvolvimento.
6. Medir retenção, sessões, cliques em “onde assistir”, receita por usuário e impacto dos intersticiais.
7. Ajustar frequência para não prejudicar avaliação nas lojas.

## Receita complementar legal

- Premium sem anúncios;
- links de afiliado apenas quando o programa do serviço licenciado permitir e com divulgação clara;
- patrocínios editoriais identificados;
- produtos próprios, sem usar marcas/personagens protegidos sem licença.
