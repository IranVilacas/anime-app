import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme/theme';
import { adUnitId, adsEnabled, initializeAds, loadMobileAds, type AdFormat } from '../services/ads';

/** Banner real do AdMob quando há IDs; espaço simulado caso contrário. */
export function AdSlot({ format, label }: { format: AdFormat; label: string }) {
  const [failed, setFailed] = useState(false);
  const real = adsEnabled('banner') && !failed;
  useEffect(() => { if (real) void initializeAds(); }, [real]);

  if (real) {
    const sdk = loadMobileAds();
    if (sdk?.BannerAd) {
      const { BannerAd, BannerAdSize } = sdk;
      return (
        <View style={styles.real} accessibilityLabel={label}>
          <BannerAd
            unitId={adUnitId('banner')}
            size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
            onAdFailedToLoad={() => setFailed(true)}
          />
        </View>
      );
    }
  }
  return (
    <View style={[styles.slot, format === 'native' && styles.native]} accessibilityLabel={`Anúncio simulado ${label}`}>
      <Text style={styles.kicker}>ANÚNCIO SIMULADO</Text>
      <Text style={styles.title}>{label}</Text>
      <Text style={styles.text}>Espaço reservado ao AdMob em produção</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  real: { alignItems: 'center', marginVertical: 14 },
  slot: { borderWidth: 1, borderStyle: 'dashed', borderColor: theme.colors.accent, backgroundColor: '#241327', borderRadius: theme.radius.md, padding: 16, alignItems: 'center', marginVertical: 14 },
  native: { paddingVertical: 24 },
  kicker: { color: theme.colors.accent, fontSize: 11, fontWeight: '800', letterSpacing: 1.2 },
  title: { color: theme.colors.text, fontSize: 17, fontWeight: '800', marginTop: 5 },
  text: { color: theme.colors.muted, fontSize: 12, marginTop: 3 },
});
