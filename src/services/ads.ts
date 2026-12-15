export type AdFormat = 'banner' | 'native' | 'interstitial' | 'rewarded';

export const ADS_CONFIG = {
  mode: 'simulated' as const,
  // Em produção, preencher via variáveis de ambiente/EAS Secrets.
  // Nunca versionar IDs reais se a política da conta exigir proteção.
  android: { banner: 'ca-app-pub-xxxxxxxxxxxxxxxx/yyyyyyyyyy', native: '', interstitial: '', rewarded: '' },
  ios: { banner: 'ca-app-pub-xxxxxxxxxxxxxxxx/yyyyyyyyyy', native: '', interstitial: '', rewarded: '' },
  frequency: { interstitialMinMinutes: 5, maxInterstitialPerSession: 3 },
};

export function shouldShowInterstitial(lastShownAt: number | null, shownThisSession: number, now = Date.now()) {
  if (shownThisSession >= ADS_CONFIG.frequency.maxInterstitialPerSession) return false;
  if (!lastShownAt) return true;
  return now - lastShownAt >= ADS_CONFIG.frequency.interstitialMinMinutes * 60_000;
}
