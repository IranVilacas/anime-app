import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { Anime } from '../data/catalog';
import { PosterCard } from '../components/PosterCard';
import { theme } from '../theme/theme';

type Props = { catalog: Anime[]; favorites: string[]; onOpen: (a: Anime) => void; onToggleFavorite: (id: string) => void; onCatalog: () => void };
export function FavoritesScreen({ catalog, favorites, onOpen, onToggleFavorite, onCatalog }: Props) {
  const items = catalog.filter(a => favorites.includes(a.id));
  return <ScrollView style={styles.scroll} contentContainerStyle={styles.page} showsVerticalScrollIndicator keyboardShouldPersistTaps="handled"><Text style={styles.eyebrow}>SUA LISTA</Text><Text style={styles.h1}>Favoritos</Text><Text style={styles.copy}>Salvos nesta sessão. Favoritar um título real mantém a ficha na sua lista.</Text>
    <View style={styles.grid}>{items.map(a => <PosterCard key={a.id} anime={a} favorite onPress={() => onOpen(a)} onToggleFavorite={() => onToggleFavorite(a.id)} />)}</View>
    {!items.length && <View style={styles.empty}><Text style={styles.emptyTitle}>Sua lista está vazia</Text><Text style={styles.copy}>Toque no coração de um título para salvar.</Text><Pressable style={styles.primary} onPress={onCatalog}><Text style={styles.primaryText}>Explorar catálogo</Text></Pressable></View>}
  </ScrollView>;
}
const styles = StyleSheet.create({ scroll: { flex: 1, minHeight: 0 }, page: { flexGrow: 1, padding: 18, paddingBottom: 110 }, eyebrow: { color: theme.colors.accent, fontWeight: '900', fontSize: 11, letterSpacing: 1.2 }, h1: { color: '#fff', fontSize: 34, fontWeight: '900', marginVertical: 8 }, copy: { color: theme.colors.muted, marginBottom: 18 }, grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }, empty: { alignItems: 'center', padding: 30 }, emptyTitle: { color: '#fff', fontSize: 21, fontWeight: '900', marginBottom: 8 }, primary: { backgroundColor: theme.colors.primary, borderRadius: 999, paddingHorizontal: 18, paddingVertical: 12 }, primaryText: { color: '#fff', fontWeight: '900' } });
