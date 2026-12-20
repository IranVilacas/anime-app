import React, { useState } from 'react';
import { Linking, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AdSlot } from '../components/AdSlot';
import { WORK_KIND_LABEL, originalsByKind, type OriginalItem, type WorkKind } from '../data/originals';
import { theme } from '../theme/theme';

type Filter = WorkKind | 'todos';
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'anime', label: 'Animes' },
  { id: 'filme', label: 'Filmes' },
  { id: 'manga-narrado', label: 'Mangá narrado' },
];

function itemLabel(kind: WorkKind, item: OriginalItem): string {
  if (kind === 'filme') return `▶ ${item.title}`;
  return `▶ Ep. ${item.number}`;
}

export function OriginalsScreen() {
  const [filter, setFilter] = useState<Filter>('todos');
  const works = originalsByKind(filter);

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Originais e autorizados</Text>
      <Text style={styles.subtitle}>
        Animes, filmes e mangás narrados de autoria própria ou com permissão documentada do autor.
        Toque para assistir{Platform.OS === 'web' ? ' no YouTube' : ''}.
      </Text>

      <View style={styles.filters}>
        {FILTERS.map((f) => (
          <Pressable
            key={f.id}
            style={[styles.chip, filter === f.id && styles.chipActive]}
            accessibilityRole="button"
            accessibilityLabel={`Filtrar ${f.label}`}
            onPress={() => setFilter(f.id)}
          >
            <Text style={[styles.chipText, filter === f.id && styles.chipTextActive]}>{f.label}</Text>
          </Pressable>
        ))}
      </View>

      {works.length === 0 ? (
        <Text style={styles.note}>
          Nenhuma obra nesta categoria ainda. Animes e filmes entram aqui somente com permissão do autor.
        </Text>
      ) : (
        works.map((work, index) => (
          <React.Fragment key={work.id}>
            <View style={styles.card}>
              <Text style={styles.kind}>{WORK_KIND_LABEL[work.kind]}</Text>
              <Text style={styles.workTitle}>{work.title}</Text>
              <Text style={styles.author}>por {work.author}</Text>
              <Text style={styles.synopsis}>{work.synopsis}</Text>
              <Text style={styles.license}>{work.license}</Text>
              {work.items.map((item) => (
                <Pressable
                  key={item.number}
                  style={styles.episode}
                  accessibilityRole="button"
                  accessibilityLabel={`Assistir ${item.title}`}
                  onPress={() => Linking.openURL(item.videoUrl)}
                >
                  <Text style={styles.episodeText}>{itemLabel(work.kind, item)}</Text>
                </Pressable>
              ))}
            </View>
            {index === 0 && <AdSlot format="banner" label="Banner nos Originais" />}
          </React.Fragment>
        ))
      )}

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
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { borderWidth: 1, borderColor: theme.colors.border, borderRadius: 999, paddingVertical: 8, paddingHorizontal: 14, backgroundColor: theme.colors.surface },
  chipActive: { backgroundColor: theme.colors.accent, borderColor: theme.colors.accent },
  chipText: { color: theme.colors.muted, fontSize: 13, fontWeight: '700' },
  chipTextActive: { color: '#fff' },
  card: { backgroundColor: theme.colors.surface, borderRadius: theme.radius.md, padding: 16, gap: 8, borderWidth: 1, borderColor: theme.colors.border },
  kind: { color: theme.colors.accent, fontSize: 11, fontWeight: '800', letterSpacing: 1.2, textTransform: 'uppercase' },
  workTitle: { color: theme.colors.text, fontSize: 20, fontWeight: '800' },
  author: { color: theme.colors.accent, fontSize: 13, fontWeight: '700' },
  synopsis: { color: theme.colors.muted, fontSize: 14, lineHeight: 20 },
  license: { color: theme.colors.success, fontSize: 12 },
  episode: { backgroundColor: theme.colors.surface2, borderRadius: theme.radius.sm, paddingVertical: 12, paddingHorizontal: 14 },
  episodeText: { color: theme.colors.text, fontSize: 15, fontWeight: '700' },
  note: { color: theme.colors.muted, fontSize: 12, lineHeight: 18 },
});
