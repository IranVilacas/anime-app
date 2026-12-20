import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme/theme';
import { ADSENSE_CONFIG, adsenseEnabled, adsenseSlotId, type AdFormat } from '../services/ads.web';

declare global {
  interface Window { adsbygoogle?: unknown[] }
}

let scriptPromise: Promise<boolean> | null = null;
function loadAdSenseScript(publisherId: string): Promise<boolean> {
  if (typeof document === 'undefined') return Promise.resolve(false);
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve) => {
      const script = document.createElement('script');
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(publisherId)}`;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.head.appendChild(script);
    });
  }
  return scriptPromise;
}

/**
 * Espaço de anúncio da versão web (Google AdSense).
 * Com publisher ID + slot preenchidos, exibe anúncio real; sem IDs,
 * mostra placeholder visível identificado como anúncio.
 */
export function AdSlot({ format, label }: { format: AdFormat; label: string }) {
  const hostRef = useRef<View>(null);
  const real = adsenseEnabled(format);

  useEffect(() => {
    if (!real || typeof document === 'undefined') return;
    let cancelled = false;
    void loadAdSenseScript(ADSENSE_CONFIG.publisherId).then((ok) => {
      if (!ok || cancelled) return;
      const host = hostRef.current as unknown as HTMLElement | null;
      if (!host || host.querySelector('ins.adsbygoogle')) return;
      const ins = document.createElement('ins');
      ins.className = 'adsbygoogle';
      ins.style.display = 'block';
      ins.setAttribute('data-ad-client', ADSENSE_CONFIG.publisherId);
      ins.setAttribute('data-ad-slot', adsenseSlotId(format));
      ins.setAttribute('data-ad-format', 'auto');
      ins.setAttribute('data-full-width-responsive', 'true');
      host.appendChild(ins);
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        // AdSense ainda não aprovou/preencheu: o espaço fica vazio sem quebrar a página.
      }
    });
    return () => { cancelled = true; };
  }, [real, format]);

  if (real) {
    return (
      <View style={styles.real} accessibilityLabel={label}>
        <Text style={styles.kicker}>ANÚNCIO</Text>
        <View ref={hostRef} style={styles.host} />
      </View>
    );
  }
  return (
    <View style={[styles.slot, format === 'native' && styles.native]} accessibilityLabel={`Espaço de anúncio ${label}`}>
      <Text style={styles.kicker}>ANÚNCIO</Text>
      <Text style={styles.title}>{label}</Text>
      <Text style={styles.text}>Espaço reservado ao Google AdSense — ativa com a conta aprovada</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  real: { alignItems: 'center', marginVertical: 14, width: '100%' },
  host: { width: '100%', minHeight: 90 },
  slot: { borderWidth: 1, borderStyle: 'dashed', borderColor: theme.colors.accent, backgroundColor: '#241327', borderRadius: theme.radius.md, padding: 16, alignItems: 'center', marginVertical: 14 },
  native: { paddingVertical: 24 },
  kicker: { color: theme.colors.accent, fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  title: { color: theme.colors.text, fontSize: 17, fontWeight: '800', marginTop: 5 },
  text: { color: theme.colors.muted, fontSize: 12, marginTop: 3, textAlign: 'center' },
});
