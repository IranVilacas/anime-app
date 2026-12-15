# AniLivre — Android, iOS e Web

Validado localmente em 2026-12-15: TypeScript aprovado e `expo export` Android + iOS + Web aprovado (bundles gerados).

- Android: package `br.com.anilivre.app`, perfil EAS `preview` gera APK interno; `production` gera AAB.
- iOS: bundle `br.com.anilivre.app`, perfil EAS `preview` (device) e `production`; build/TestFlight exige conta Apple Developer ativa + credenciais/2FA do titular.
- Web: `npm run web` (dev) e `npm run export:web` (estático em `dist-web/`), bundler Metro, favicon configurado.

Anúncios continuam simulados até conta AdMob + development build. Catálogo fictício/legal até licenciamento.
