import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { ANIME_CATALOG, type Anime } from '../data/catalog';
import { PosterCard } from '../components/PosterCard';
import { theme } from '../theme/theme';

type Props = { favorites: string[]; onOpen: (a: Anime) => void; onToggleFavorite: (id: string) => void };
const GENRES = [...new Set(ANIME_CATALOG.flatMap(a => a.genres))].sort();

export function CatalogScreen({ favorites, onOpen, onToggleFavorite }: Props) {
  const [query, setQuery] = useState(''); const [genre, setGenre] = useState('Todos'); const [sort, setSort] = useState<'popular' | 'rating' | 'year'>('popular');
  const items = useMemo(() => ANIME_CATALOG.filter(a => {
    const q = query.trim().toLowerCase();
    return (!q || `${a.title} ${a.genres.join(' ')} ${a.synopsis}`.toLowerCase().includes(q)) && (genre === 'Todos' || a.genres.includes(genre));
  }).sort((a, b) => sort === 'rating' ? b.rating - a.rating : sort === 'year' ? b.year - a.year : b.popularity - a.popularity), [query, genre, sort]);
  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Text style={styles.eyebrow}>CATÁLOGO DEMONSTRATIVO</Text><Text style={styles.h1}>Buscar anime</Text>
      <Text style={styles.copy}>Títulos e capas fictícios. Em produção, usar metadados licenciados ou API com permissão.</Text>
      <TextInput value={query} onChangeText={setQuery} placeholder="Buscar título, gênero ou palavra-chave..." placeholderTextColor={theme.colors.muted} style={styles.search} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>{['Todos', ...GENRES].map(g => <Pressable key={g} onPress={() => setGenre(g)} style={[styles.chip, genre === g && styles.chipActive]}><Text style={styles.chipText}>{g}</Text></Pressable>)}</ScrollView>
      <View style={styles.sortRow}>{([['popular', 'Populares'], ['rating', 'Avaliação'], ['year', 'Recentes']] as const).map(([value, label]) => <Pressable key={value} onPress={() => setSort(value)} style={[styles.sort, sort === value && styles.sortActive]}><Text style={styles.chipText}>{label}</Text></Pressable>)}</View>
      <Text style={styles.count}>{items.length} resultado(s)</Text>
      <View style={styles.grid}>{items.map(a => <PosterCard key={a.id} anime={a} favorite={favorites.includes(a.id)} onPress={() => onOpen(a)} onToggleFavorite={() => onToggleFavorite(a.id)} />)}</View>
      {!items.length && <View style={styles.empty}><Text style={styles.emptyTitle}>Nada encontrado</Text><Pressable style={styles.primary} onPress={() => { setQuery(''); setGenre('Todos'); }}><Text style={styles.primaryText}>Limpar filtros</Text></Pressable></View>}
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  page: { padding: 18, paddingBottom: 110 }, eyebrow: { color: theme.colors.accent, fontWeight: '900', fontSize: 11, letterSpacing: 1.2 },
  h1: { color: '#fff', fontSize: 34, fontWeight: '900', marginVertical: 8 }, copy: { color: theme.colors.muted, lineHeight: 21 },
  search: { backgroundColor: theme.colors.surface, color: '#fff', borderColor: theme.colors.border, borderWidth: 1, borderRadius: 999, paddingHorizontal: 18, paddingVertical: 14, marginTop: 18 },
  chips: { gap: 8, paddingVertical: 14 }, chip: { backgroundColor: theme.colors.surface, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 9 },
  chipActive: { backgroundColor: theme.colors.primary }, chipText: { color: '#fff', fontWeight: '700' },
  sortRow: { flexDirection: 'row', gap: 8 }, sort: { borderColor: theme.colors.border, borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 8 }, sortActive: { backgroundColor: theme.colors.surface2 },
  count: { color: theme.colors.muted, marginVertical: 14 }, grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  empty: { alignItems: 'center', padding: 28 }, emptyTitle: { color: '#fff', fontSize: 20, fontWeight: '900', marginBottom: 14 },
  primary: { backgroundColor: theme.colors.primary, borderRadius: 999, paddingHorizontal: 18, paddingVertical: 12 }, primaryText: { color: '#fff', fontWeight: '900' },
});
