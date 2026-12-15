import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { Anime } from '../data/catalog';
import { theme } from '../theme/theme';

type Props = { anime: Anime; favorite: boolean; onPress: () => void; onToggleFavorite: () => void };

export function PosterCard({ anime, favorite, onPress, onToggleFavorite }: Props) {
  return (
    <Pressable onPress={onPress} style={styles.card} accessibilityRole="button" accessibilityLabel={`Abrir ${anime.title}`}>
      <View style={[styles.poster, { backgroundColor: anime.colors[0] }]}>
        {anime.imageUrl ? <Image source={{ uri: anime.imageUrl }} style={styles.image} resizeMode="cover" accessibilityLabel={`Capa de ${anime.title}`} /> : <><View style={[styles.orb, { backgroundColor: anime.colors[1] }]} /><Text style={styles.symbol}>{anime.symbol}</Text><Text style={styles.posterTitle}>{anime.title.toUpperCase()}</Text></>}
        <Pressable onPress={onToggleFavorite} style={styles.heart} accessibilityLabel={favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}>
          <Text style={{ color: favorite ? '#fb7185' : '#fff', fontSize: 20 }}>{favorite ? '♥' : '♡'}</Text>
        </Pressable>
      </View>
      <Text numberOfLines={1} style={styles.title}>{anime.title}</Text>
      <Text style={styles.meta}>★ {anime.rating.toFixed(1)} • {anime.year} • {anime.episodes || '?'} eps</Text>
      <Text numberOfLines={1} style={styles.genres}>{anime.genres.join(' • ')}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: '31.5%', minWidth: 104, marginBottom: 18 },
  poster: { height: 190, borderRadius: theme.radius.md, overflow: 'hidden', padding: 10, justifyContent: 'flex-end' },
  image: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, width: '100%', height: '100%' }, orb: { position: 'absolute', width: 105, height: 105, borderRadius: 999, right: -34, top: -28, opacity: 0.85 },
  symbol: { position: 'absolute', top: 34, alignSelf: 'center', color: 'rgba(255,255,255,.92)', fontSize: 34, fontWeight: '900' },
  posterTitle: { color: '#fff', fontWeight: '900', fontSize: 13, lineHeight: 16 },
  heart: { position: 'absolute', top: 7, right: 7, width: 34, height: 34, borderRadius: 999, backgroundColor: 'rgba(0,0,0,.42)', alignItems: 'center', justifyContent: 'center' },
  title: { color: theme.colors.text, fontWeight: '800', marginTop: 8 },
  meta: { color: theme.colors.muted, fontSize: 12, marginTop: 2 },
  genres: { color: '#c4b5fd', fontSize: 11, marginTop: 2 },
});
