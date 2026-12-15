import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme/theme';

export function SectionHeader({ eyebrow, title, hint }: { eyebrow: string; title: string; hint?: string }) {
  return <View style={styles.wrap}><View><Text style={styles.eyebrow}>{eyebrow.toUpperCase()}</Text><Text style={styles.title}>{title}</Text></View>{hint ? <Text style={styles.hint}>{hint}</Text> : null}</View>;
}
const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12, marginTop: 22, marginBottom: 12 },
  eyebrow: { color: theme.colors.accent, fontSize: 11, fontWeight: '900', letterSpacing: 1.2 },
  title: { color: theme.colors.text, fontSize: 24, fontWeight: '900', marginTop: 3 },
  hint: { color: theme.colors.muted, fontSize: 12, flexShrink: 1, textAlign: 'right' },
});
