import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { NEWS } from '../data/catalog';
import { AdSlot } from '../components/AdSlot';
import { theme } from '../theme/theme';

export function NewsScreen() {
  return <ScrollView style={styles.scroll} contentContainerStyle={styles.page} showsVerticalScrollIndicator keyboardShouldPersistTaps="handled"><Text style={styles.eyebrow}>EDITORIAL ORIGINAL</Text><Text style={styles.h1}>Notícias e guias</Text><Text style={styles.copy}>Conteúdo demonstrativo, sem copiar textos ou imagens de terceiros.</Text>
    {NEWS.map((n, i) => <React.Fragment key={n.id}><View style={styles.card}><Text style={styles.category}>{n.category} • {n.readTime}</Text><Text style={styles.title}>{n.title}</Text><Text style={styles.excerpt}>{n.excerpt}</Text></View>{i === 1 && <AdSlot format="native" label="Anúncio nativo AdMob" />}</React.Fragment>)}
  </ScrollView>;
}
const styles = StyleSheet.create({ scroll: { flex: 1, minHeight: 0 }, page: { flexGrow: 1, padding: 18, paddingBottom: 110 }, eyebrow: { color: theme.colors.accent, fontWeight: '900', fontSize: 11, letterSpacing: 1.2 }, h1: { color: '#fff', fontSize: 34, fontWeight: '900', marginVertical: 8 }, copy: { color: theme.colors.muted, marginBottom: 18 }, card: { backgroundColor: theme.colors.surface, borderRadius: 20, padding: 18, marginBottom: 12 }, category: { color: '#c4b5fd', fontWeight: '800', fontSize: 12 }, title: { color: '#fff', fontSize: 20, fontWeight: '900', marginVertical: 8 }, excerpt: { color: theme.colors.muted, lineHeight: 21 } });
