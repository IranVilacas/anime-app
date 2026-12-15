import React from 'react';
import { Alert, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { Anime } from '../data/catalog';
import { AdSlot } from '../components/AdSlot';
import { theme } from '../theme/theme';

type Props = { anime: Anime | null; favorite: boolean; onClose: () => void; onToggleFavorite: (id: string) => void };
export function DetailsScreen({ anime, favorite, onClose, onToggleFavorite }: Props) {
  if (!anime) return null;
  return (
    <Modal visible animationType="slide" onRequestClose={onClose}>
      <ScrollView style={styles.page} contentContainerStyle={styles.content}>
        <Pressable style={styles.back} onPress={onClose}><Text style={styles.backText}>← Voltar</Text></Pressable>
        <View style={[styles.hero, { backgroundColor: anime.colors[0] }]}><View style={[styles.orb, { backgroundColor: anime.colors[1] }]} /><Text style={styles.symbol}>{anime.symbol}</Text><Text style={styles.heroTitle}>{anime.title.toUpperCase()}</Text></View>
        <Text style={styles.title}>{anime.title}</Text>
        <Text style={styles.meta}>★ {anime.rating.toFixed(1)} • {anime.year} • {anime.episodes} episódios • {anime.status}</Text>
        <View style={styles.chips}>{anime.genres.map(g => <Text key={g} style={styles.chip}>{g}</Text>)}</View>
        <Text style={styles.synopsis}>{anime.synopsis}</Text>
        <Pressable style={styles.favorite} onPress={() => onToggleFavorite(anime.id)}><Text style={styles.favoriteText}>{favorite ? '♥ Remover dos favoritos' : '♡ Adicionar aos favoritos'}</Text></Pressable>
        <Text style={styles.section}>Onde assistir legalmente</Text>
        <Text style={styles.copy}>Disponibilidade demonstrativa. Em produção, confirmar país, áudio e legenda e abrir somente o serviço oficial.</Text>
        {anime.legalProviders.map(provider => (
          <Pressable key={provider} style={styles.provider} onPress={() => Alert.alert('Serviço licenciado', `Em produção, este botão abriria a página oficial de ${provider}. Nenhum episódio é reproduzido no AniLivre.`)}>
            <View><Text style={styles.providerName}>{provider}</Text><Text style={styles.copy}>{anime.audio.join(' • ')}</Text></View><Text style={styles.open}>Abrir oficial →</Text>
          </Pressable>
        ))}
        <AdSlot format="native" label="Anúncio nativo na ficha" />
      </ScrollView>
    </Modal>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: theme.colors.background }, content: { padding: 18, paddingBottom: 40 },
  back: { alignSelf: 'flex-start', backgroundColor: theme.colors.surface, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 9, marginBottom: 14 }, backText: { color: '#fff', fontWeight: '800' },
  hero: { height: 260, borderRadius: 28, overflow: 'hidden', padding: 22, justifyContent: 'flex-end' }, orb: { position: 'absolute', width: 220, height: 220, borderRadius: 999, right: -70, top: -70, opacity: .85 },
  symbol: { position: 'absolute', top: 62, alignSelf: 'center', color: 'rgba(255,255,255,.92)', fontSize: 64, fontWeight: '900' }, heroTitle: { color: '#fff', fontSize: 28, fontWeight: '900' },
  title: { color: '#fff', fontSize: 32, fontWeight: '900', marginTop: 18 }, meta: { color: theme.colors.muted, marginTop: 6 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginVertical: 14 }, chip: { color: '#ddd6fe', backgroundColor: theme.colors.surface2, overflow: 'hidden', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  synopsis: { color: '#e5e7eb', fontSize: 16, lineHeight: 24 }, favorite: { backgroundColor: theme.colors.primary, borderRadius: 999, padding: 14, alignItems: 'center', marginVertical: 18 }, favoriteText: { color: '#fff', fontWeight: '900' },
  section: { color: '#fff', fontSize: 22, fontWeight: '900', marginBottom: 8 }, copy: { color: theme.colors.muted, lineHeight: 20 },
  provider: { backgroundColor: theme.colors.surface, borderRadius: 18, padding: 16, marginTop: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  providerName: { color: '#fff', fontWeight: '900', fontSize: 16 }, open: { color: '#c4b5fd', fontWeight: '900' },
});
