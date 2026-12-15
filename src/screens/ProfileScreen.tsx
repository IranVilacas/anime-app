import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { theme } from '../theme/theme';

export function ProfileScreen({ favoritesCount, onRewarded }: { favoritesCount: number; onRewarded: () => void }) {
  const [dub, setDub] = useState(true); const [sub, setSub] = useState(true); const [news, setNews] = useState(false);
  const row = (label: string, value: boolean, set: (v: boolean) => void) => <View style={styles.row}><Text style={styles.rowText}>{label}</Text><Switch value={value} onValueChange={set} /></View>;
  return <ScrollView style={styles.scroll} contentContainerStyle={styles.page} showsVerticalScrollIndicator keyboardShouldPersistTaps="handled">
    <View style={styles.profile}><View style={styles.avatar}><Text style={styles.avatarText}>I</Text></View><View><Text style={styles.eyebrow}>PERFIL DEMONSTRATIVO</Text><Text style={styles.h1}>Olá, Iran</Text><Text style={styles.copy}>Grátis com anúncios • {favoritesCount} favorito(s)</Text></View></View>
    <View style={styles.card}><Text style={styles.title}>Preferências</Text>{row('Priorizar dublado', dub, setDub)}{row('Mostrar legendado', sub, setSub)}{row('Notícias de lançamentos', news, setNews)}</View>
    <View style={styles.card}><Text style={styles.title}>Monetização</Text><Text style={styles.copy}>Banner, nativo, intersticial limitado e premiado opcional.</Text><Pressable style={styles.primary} onPress={onRewarded}><Text style={styles.primaryText}>▶ Anúncio premiado simulado</Text></Pressable></View>
    <View style={styles.card}><Text style={styles.title}>Premium sem anúncios</Text><Text style={styles.copy}>Conceito futuro via Google Play Billing / App Store, com restauração de compra.</Text></View>
    <View style={styles.card}><Text style={styles.title}>Legal e privacidade</Text><Text style={styles.copy}>Sem hospedar episódios. Consentimento, política de privacidade e exclusão de conta antes do lançamento.</Text></View>
  </ScrollView>;
}
const styles = StyleSheet.create({ scroll: { flex: 1, minHeight: 0 }, page: { flexGrow: 1, padding: 18, paddingBottom: 110 }, profile: { flexDirection: 'row', gap: 16, alignItems: 'center', marginBottom: 18 }, avatar: { width: 72, height: 72, borderRadius: 999, backgroundColor: theme.colors.primary, alignItems: 'center', justifyContent: 'center' }, avatarText: { color: '#fff', fontSize: 30, fontWeight: '900' }, eyebrow: { color: theme.colors.accent, fontWeight: '900', fontSize: 11 }, h1: { color: '#fff', fontSize: 30, fontWeight: '900' }, copy: { color: theme.colors.muted, lineHeight: 21 }, card: { backgroundColor: theme.colors.surface, borderRadius: 20, padding: 18, marginBottom: 12 }, title: { color: '#fff', fontSize: 19, fontWeight: '900', marginBottom: 10 }, row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8 }, rowText: { color: '#fff' }, primary: { backgroundColor: theme.colors.primary, borderRadius: 999, padding: 13, alignItems: 'center', marginTop: 14 }, primaryText: { color: '#fff', fontWeight: '900' } });
