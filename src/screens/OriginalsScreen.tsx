import React from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ORIGINALS } from '../data/originals';
import { theme } from '../theme/theme';

export function OriginalsScreen() {
  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Originais</Text>
      <Text style={styles.subtitle}>
        Animes e mangás narrados de autoria própria ou com permissão documentada. Toque em um episódio para assistir no YouTube.
      </Text>
      {ORIGINALS.map((work) => (
        <View key={work.id} style={styles.card}>
          <Text style={styles.workTitle}>{work.title}</Text>
          <Text style={styles.author}>por {work.author}</Text>
          <Text style={styles.synopsis}>{work.synopsis}</Text>
          <Text style={styles.license}>{work.license}</Text>
          {work.episodes.map((ep) => (
            <Pressable
              key={ep.number}
              style={styles.episode}
              accessibilityRole="button"
              accessibilityLabel={`Assistir ${ep.title}`}
              onPress={() => Linking.openURL(ep.youtubeUrl)}
            >
              <Text style={styles.episodeText}>▶ Ep. {ep.number}</Text>
            </Pressable>
          ))}
        </View>
      ))}
      <Text style={styles.note}>
        Quer publicar sua obra aqui? Só aceitamos conteúdo com permissão/licença do autor — nada de pirataria.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: 16, gap: 16 },
  title: { color: theme.colors.text, fontSize: 26, fontWeight: '800' },
  subtitle: { color: theme.colors.muted, fontSize: 14, lineHeight: 20 },
  card: { backgroundColor: theme.colors.surface, borderRadius: theme.radius.md, padding: 16, gap: 8, borderWidth: 1, borderColor: theme.colors.border },
  workTitle: { color: theme.colors.text, fontSize: 20, fontWeight: '800' },
  author: { color: theme.colors.accent, fontSize: 13, fontWeight: '700' },
  synopsis: { color: theme.colors.muted, fontSize: 14, lineHeight: 20 },
  license: { color: theme.colors.success, fontSize: 12 },
  episode: { backgroundColor: theme.colors.surface2, borderRadius: theme.radius.sm, paddingVertical: 12, paddingHorizontal: 14 },
  episodeText: { color: theme.colors.text, fontSize: 15, fontWeight: '700' },
  note: { color: theme.colors.muted, fontSize: 12, lineHeight: 18 },
});
