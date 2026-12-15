# AniLivre — como rodar e gerar builds

## Estado validado localmente

- Dependências instaladas e `package-lock.json` gerado.
- TypeScript aprovado com `tsc --noEmit`.
- Configuração Expo aprovada com `expo config --type public`.
- Export concluído para Android, iOS e web em `dist/`.
- Smoke test web aprovado servindo `dist/index.html` localmente.
- Anúncios continuam simulados; não há conteúdo pirata, player ou download.

## Rodar no celular com Expo Go

Pré-requisitos: Node.js 18–22, npm e Expo Go no Android/iOS.

```bash
npm install
npm start
```

Leia o QR Code com o Expo Go, na mesma rede Wi-Fi. Se a rede bloquear, use:

```bash
npm run start:tunnel
```

## Rodar na web

```bash
npm run web
```

Ou gere a versão estática:

```bash
npm run export:web
```

A saída fica em `dist-web/`.

## Export Android/iOS/web

```bash
npm run export:android-ios
npm run export:web
```

Isso valida os bundles Hermes Android/iOS e o bundle web, mas não gera APK/IPA instalável.

## APK preview com EAS

O perfil `preview` em `eas.json` gera APK Android de distribuição interna.

```bash
npm install -g eas-cli
eas login
eas build:configure
npm run build:preview:android
```

Para iOS preview:

```bash
npm run build:preview:ios
```

iOS em aparelho real/TestFlight exige conta Apple Developer e credenciais interativas. Android preview pode usar credenciais gerenciadas pelo Expo/EAS após login.

## Observação deste ambiente

Neste ambiente, `npm install` comum falhou por `EPERM: operation not permitted, chown`. A instalação foi concluída com:

```bash
npm install --no-audit --no-fund --ignore-scripts --no-bin-links --unsafe-perm=true
```

No computador do usuário, o comando normal `npm install` deve ser tentado primeiro.
