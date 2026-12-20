/**
 * Web: AdMob não roda no navegador — quem paga na web é o Google AdSense.
 *
 * Sem publisher ID (variáveis EXPO_PUBLIC_ADSENSE_*), os espaços mostram
 * placeholder identificado como anúncio. Com a conta AdSense do Iran
 * aprovada e os IDs preenchidos (ver .env.example e docs/ADSENSE.md),
 * o AdSlot.web carrega o script oficial e exibe anúncios reais.
 * Nenhum ID é inventado aqui.
 */
export type AdFormat = 'banner' | 'native' | 'interstitial' | 'rewarded';

const env = (key: string): string => {
  const value = (process.env as Record<string, string | undefined>)[key];
  return value && !value.includes('xxxx') ? value.trim() : '';
};

export const ADSENSE_CONFIG = {
  publisherId: env('EXPO_PUBLIC_ADSENSE_PUBLISHER_ID'), // ca-pub-0000000000000000
  slots: {
    banner: env('EXPO_PUBLIC_ADSENSE_BANNER_SLOT'),
    native: env('EXPO_PUBLIC_ADSENSE_NATIVE_SLOT'),
  },
};

export function adsenseSlotId(format: AdFormat): string {
  if (format === 'banner') return ADSENSE_CONFIG.slots.banner;
  if (format === 'native') return ADSENSE_CONFIG.slots.native;
  return '';
}

/** true só quando há publisher ID + slot do formato. */
export function adsenseEnabled(format: AdFormat = 'banner'): boolean {
  return Boolean(ADSENSE_CONFIG.publisherId && adsenseSlotId(format));
}

// Compatibilidade com a interface do ads.ts nativo (AdMob não roda na web).
export const ADS_CONFIG = {
  appId: { android: '', ios: '' },
  android: { banner: '', native: '', interstitial: '', rewarded: '' },
  ios: { banner: '', native: '', interstitial: '', rewarded: '' },
  frequency: { interstitialMinMinutes: 5, maxInterstitialPerSession: 3 },
};
export function adUnitId(_format: AdFormat): string { return ''; }
export function adsEnabled(_format: AdFormat = 'banner'): boolean { return false; }
export const ADS_MODE: 'real' | 'simulated' = adsenseEnabled() ? 'real' : 'simulated';
export function shouldShowInterstitial(lastShownAt: number | null, shownThisSession: number, now = Date.now()) {
  if (shownThisSession >= ADS_CONFIG.frequency.maxInterstitialPerSession) return false;
  if (!lastShownAt) return true;
  return now - lastShownAt >= ADS_CONFIG.frequency.interstitialMinMinutes * 60_000;
}
export function loadMobileAds(): any | null { return null; }
export async function initializeAds(): Promise<boolean> { return false; }
export async function maybeShowInterstitial(): Promise<boolean> { return false; }
export async function showRewardedAd(): Promise<boolean> { return false; }
