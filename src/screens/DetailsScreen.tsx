import React from 'react';
import { Alert, Image, Linking, Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { Anime } from '../data/catalog';
import { AdSlot } from '../components/AdSlot';
import { theme } from '../theme/theme';

type Props = { anime: Anime | null; favorite: boolean; onClose: () => void; onToggleFavorite: (id: string) => void };
export function DetailsScreen({ anime, favorite, onClose, onToggleFavorite }: Props) {
  if (!anime) return null;
  return (
    <Modal visible animationType="slide" onRequestClose={onClose}>
      <ScrollView style={styles.page} contentContainerStyle={styles.content} showsVerticalScrollIndicator keyboardShouldPersistTaps="handled">
        <Pressable style={styles.back} onPress={onClose}><Text style={styles.backText}>← Voltar</Text></Pressable>
        <View style={[styles.hero, { backgroundColor: anime.colors[0] }]}>{anime.bannerUrl||anime.imageUrl ? <Image source={{uri:anime.bannerUrl||anime.imageUrl}} style={styles.heroImage} resizeMode="cover" /> : <><View style={[styles.orb, { backgroundColor: anime.colors[1] }]} /><Text style={styles.symbol}>{anime.symbol}</Text><Text style={styles.heroTitle}>{anime.title.toUpperCase()}</Text></>}</View>
        <Text style={styles.title}>{anime.title}</Text>
        <Text style={styles.meta}>★ {anime.rating.toFixed(1)} • {anime.year} • {anime.episodes || 'Episódios não informados'} {anime.episodes ? 'episódios' : ''} • {anime.status}</Text>
        <View style={styles.chips}>{anime.genres.map(g => <Text key={g} style={styles.chip}>{g}</Text>)}</View>
        <Text style={styles.synopsis}>{anime.synopsis}</Text>
        <Pressable style={styles.favorite} onPress={() => onToggleFavorite(anime.id)}><Text style={styles.favoriteText}>{favorite ? '♥ Remover dos favoritos' : '♡ Adicionar aos favoritos'}</Text></Pressable>
        <Text style={styles.section}>Onde assistir legalmente</Text>
        <Text style={styles.copy}>O AniLivre não reproduz episódios. A disponibilidade muda por país, plano, áudio e legenda; confirme sempre no serviço oficial antes de assinar ou assistir.</Text>
        {(anime.externalLinks||[]).filter(l=>!l.type || l.type==='STREAMING').slice(0,6).map(link=>(
          <Pressable key={link.url} style={styles.provider} onPress={()=>Linking.openURL(link.url)}>
            <View style={{flex:1}}><Text style={styles.providerName}>{link.site}</Text><Text style={styles.copy}>Link externo listado pela AniList — confirme disponibilidade no seu país.</Text></View><Text style={styles.open}>Abrir →</Text>
          </Pressable>))}
        {!(anime.externalLinks||[]).some(l=>!l.type||l.type==='STREAMING') && <View style={styles.provider}><View style={{flex:1}}><Text style={styles.providerName}>Confira nos serviços oficiais</Text><Text style={styles.copy}>Busque o título em plataformas licenciadas da sua região. Não afirmamos que ele está disponível em um serviço específico.</Text></View></View>}
        {!!anime.sourceUrl && <Pressable style={styles.source} onPress={()=>Linking.openURL(anime.sourceUrl!)}><Text style={styles.sourceText}>Fonte dos metadados: AniList (app não oficial) →</Text></Pressable>}
        <AdSlot format="native" label="Anúncio nativo na ficha" />
      </ScrollView>
    </Modal>
  );
}
const styles = StyleSheet.create({
  page: { flex: 1, minHeight: 0, backgroundColor: theme.colors.background }, content: { flexGrow: 1, padding: 18, paddingBottom: 40 },
  back: { alignSelf: 'flex-start', backgroundColor: theme.colors.surface, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 9, marginBottom: 14 }, backText: { color: '#fff', fontWeight: '800' },
  hero: { height: 300, borderRadius: 28, overflow: 'hidden', padding: 22, justifyContent: 'flex-end' }, heroImage:{position:'absolute',left:0,right:0,top:0,bottom:0,width:'100%',height:'100%'}, source:{marginTop:14}, sourceText:{color:'#c4b5fd',fontWeight:'800'}, orb: { position: 'absolute', width: 220, height: 220, borderRadius: 999, right: -70, top: -70, opacity: .85 },
  symbol: { position: 'absolute', top: 62, alignSelf: 'center', color: 'rgba(255,255,255,.92)', fontSize: 64, fontWeight: '900' }, heroTitle: { color: '#fff', fontSize: 28, fontWeight: '900' },
  title: { color: '#fff', fontSize: 32, fontWeight: '900', marginTop: 18 }, meta: { color: theme.colors.muted, marginTop: 6 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginVertical: 14 }, chip: { color: '#ddd6fe', backgroundColor: theme.colors.surface2, overflow: 'hidden', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  synopsis: { color: '#e5e7eb', fontSize: 16, lineHeight: 24 }, favorite: { backgroundColor: theme.colors.primary, borderRadius: 999, padding: 14, alignItems: 'center', marginVertical: 18 }, favoriteText: { color: '#fff', fontWeight: '900' },
  section: { color: '#fff', fontSize: 22, fontWeight: '900', marginBottom: 8 }, copy: { color: theme.colors.muted, lineHeight: 20 },
  provider: { backgroundColor: theme.colors.surface, borderRadius: 18, padding: 16, marginTop: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  providerName: { color: '#fff', fontWeight: '900', fontSize: 16 }, open: { color: '#c4b5fd', fontWeight: '900' },
});
