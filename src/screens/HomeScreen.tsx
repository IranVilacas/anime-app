import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { Anime } from '../data/catalog';
import { AdSlot } from '../components/AdSlot';
import { PosterCard } from '../components/PosterCard';
import { SectionHeader } from '../components/SectionHeader';
import { theme } from '../theme/theme';

type Props = { catalog: Anime[]; sourceLabel: string; favorites: string[]; recommendations: Anime[]; onOpen: (a: Anime) => void; onToggleFavorite: (id: string) => void; onCatalog: () => void };

export function HomeScreen({ catalog, sourceLabel, favorites, recommendations, onOpen, onToggleFavorite, onCatalog }: Props) {
  const popular = [...catalog].sort((a, b) => b.popularity - a.popularity).slice(0, 6);
  const grid = (items: Anime[]) => <View style={styles.grid}>{items.map(a => <PosterCard key={a.id} anime={a} favorite={favorites.includes(a.id)} onPress={() => onOpen(a)} onToggleFavorite={() => onToggleFavorite(a.id)} />)}</View>;
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.page} showsVerticalScrollIndicator keyboardShouldPersistTaps="handled">
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>100% LEGAL • SEM STREAMING PIRATA</Text>
        <Text style={styles.h1}>Descubra seu próximo anime favorito.</Text>
        <Text style={styles.copy}>Catálogo real com metadados AniList, favoritos, recomendações e onde conferir em serviços oficiais. Grátis, sustentado por anúncios.</Text>
        <Pressable style={styles.primary} onPress={onCatalog}><Text style={styles.primaryText}>Explorar catálogo</Text></Pressable>
        <View style={styles.stats}><Text style={styles.stat}><Text style={styles.strong}>{catalog.length}</Text> títulos</Text><Text style={styles.stat}><Text style={styles.strong}>0</Text> episódios piratas</Text><Text style={styles.stat}><Text style={styles.strong}>Grátis</Text> com anúncios</Text></View>
      </View>
      <AdSlot format="banner" label="Banner adaptativo AdMob" />
      <SectionHeader eyebrow={sourceLabel} title="Populares agora" />
      {grid(popular)}
      <SectionHeader eyebrow="Para você" title="Recomendações" hint={favorites.length ? 'Baseadas nos favoritos' : 'Gêneros em destaque'} />
      {grid(recommendations)}
      <View style={styles.legal}><Text style={styles.legalText}><Text style={styles.strong}>Como funciona:</Text> o AniLivre não hospeda nem reproduz episódios. Você consulta a disponibilidade e abre o serviço oficial licenciado.</Text></View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  scroll: { flex: 1, minHeight: 0 }, page: { flexGrow: 1, padding: 18, paddingBottom: 110 },
  hero: { backgroundColor: '#1b1233', borderRadius: 28, padding: 24, overflow: 'hidden' },
  eyebrow: { color: '#f9a8d4', fontWeight: '900', fontSize: 11, letterSpacing: 1.2 },
  h1: { color: '#fff', fontSize: 36, lineHeight: 40, fontWeight: '900', marginVertical: 12 },
  copy: { color: '#ddd6fe', fontSize: 16, lineHeight: 23 },
  primary: { backgroundColor: theme.colors.primary, alignSelf: 'flex-start', paddingHorizontal: 18, paddingVertical: 13, borderRadius: 999, marginTop: 18 },
  primaryText: { color: '#fff', fontWeight: '900' },
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: 14, marginTop: 20 },
  stat: { color: theme.colors.muted }, strong: { color: '#fff', fontWeight: '900' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  legal: { backgroundColor: '#10251c', borderColor: '#166534', borderWidth: 1, borderRadius: 16, padding: 16 },
  legalText: { color: '#bbf7d0', lineHeight: 21 },
});
