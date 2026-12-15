
import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import type { Anime } from '../data/catalog';
import { PosterCard } from '../components/PosterCard';
import { ANILIST_ATTRIBUTION, KNOWN_GENRES, searchAnime } from '../services/anilist';
import { theme } from '../theme/theme';

type Props = { catalog: Anime[]; sourceLabel: string; favorites: string[]; onOpen: (a: Anime) => void; onToggleFavorite: (id: string) => void; onResults: (items: Anime[]) => void };
export function CatalogScreen({ catalog, sourceLabel, favorites, onOpen, onToggleFavorite, onResults }: Props) {
  const [query, setQuery] = useState(''); const [genre, setGenre] = useState('Todos'); const [sort, setSort] = useState<'popular'|'rating'|'year'>('popular');
  const [remote, setRemote] = useState<Anime[]|null>(null); const [loading,setLoading]=useState(false); const [error,setError]=useState('');
  useEffect(()=>{ if(!query.trim() && genre==='Todos'){setRemote(null);setError('');return;} const t=setTimeout(async()=>{setLoading(true);try{const items=await searchAnime(query,genre);setRemote(items);onResults(items);setError('');}catch{setRemote(null);setError('Não foi possível consultar a AniList agora. Mostrando o catálogo já carregado/offline.');}finally{setLoading(false);}},450); return ()=>clearTimeout(t); },[query,genre]);
  const base = remote ?? catalog;
  const items = useMemo(()=>base.filter(a=>genre==='Todos'||a.genres.includes(genre)).filter(a=>{const q=query.trim().toLowerCase();return !remote && q ? `${a.title} ${a.originalTitle} ${a.genres.join(' ')}`.toLowerCase().includes(q):true;}).sort((a,b)=>sort==='rating'?b.rating-a.rating:sort==='year'?b.year-a.year:b.popularity-a.popularity),[base,query,genre,sort,remote]);
  return <ScrollView style={styles.scroll} contentContainerStyle={styles.page} showsVerticalScrollIndicator keyboardShouldPersistTaps="handled">
    <Text style={styles.eyebrow}>CATÁLOGO REAL • ANILIST</Text><Text style={styles.h1}>Buscar anime</Text>
    <Text style={styles.copy}>{sourceLabel}. {ANILIST_ATTRIBUTION} Sem episódios, player ou download no AniLivre.</Text>
    <TextInput value={query} onChangeText={setQuery} placeholder="Buscar título real..." placeholderTextColor={theme.colors.muted} style={styles.search} returnKeyType="search" />
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>{['Todos',...KNOWN_GENRES].map(g=><Pressable key={g} onPress={()=>setGenre(g)} style={[styles.chip,genre===g&&styles.chipActive]}><Text style={styles.chipText}>{g}</Text></Pressable>)}</ScrollView>
    <View style={styles.sortRow}>{([['popular','Populares'],['rating','Avaliação'],['year','Recentes']] as const).map(([v,l])=><Pressable key={v} onPress={()=>setSort(v)} style={[styles.sort,sort===v&&styles.sortActive]}><Text style={styles.chipText}>{l}</Text></Pressable>)}</View>
    {loading?<View style={styles.state}><ActivityIndicator color="#fff"/><Text style={styles.copy}>Consultando AniList...</Text></View>:null}
    {!!error&&<Text style={styles.error}>{error}</Text>}
    <Text style={styles.count}>{items.length} resultado(s)</Text>
    <View style={styles.grid}>{items.map(a=><PosterCard key={a.id} anime={a} favorite={favorites.includes(a.id)} onPress={()=>onOpen(a)} onToggleFavorite={()=>onToggleFavorite(a.id)} />)}</View>
    {!loading&&!items.length&&<View style={styles.empty}><Text style={styles.emptyTitle}>Nada encontrado</Text><Pressable style={styles.primary} onPress={()=>{setQuery('');setGenre('Todos');}}><Text style={styles.primaryText}>Limpar filtros</Text></Pressable></View>}
  </ScrollView>;
}
const styles=StyleSheet.create({scroll: { flex: 1, minHeight: 0 }, page:{flexGrow:1,padding:18,paddingBottom:110},eyebrow:{color:theme.colors.accent,fontWeight:'900',fontSize:11,letterSpacing:1.2},h1:{color:'#fff',fontSize:34,fontWeight:'900',marginVertical:8},copy:{color:theme.colors.muted,lineHeight:21},search:{backgroundColor:theme.colors.surface,color:'#fff',borderColor:theme.colors.border,borderWidth:1,borderRadius:999,paddingHorizontal:18,paddingVertical:14,marginTop:18},chips:{gap:8,paddingVertical:14},chip:{backgroundColor:theme.colors.surface,borderRadius:999,paddingHorizontal:14,paddingVertical:9},chipActive:{backgroundColor:theme.colors.primary},chipText:{color:'#fff',fontWeight:'700'},sortRow:{flexDirection:'row',gap:8},sort:{borderColor:theme.colors.border,borderWidth:1,borderRadius:999,paddingHorizontal:12,paddingVertical:8},sortActive:{backgroundColor:theme.colors.surface2},count:{color:theme.colors.muted,marginVertical:14},grid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'},empty:{alignItems:'center',padding:28},emptyTitle:{color:'#fff',fontSize:20,fontWeight:'900',marginBottom:14},primary:{backgroundColor:theme.colors.primary,borderRadius:999,paddingHorizontal:18,paddingVertical:12},primaryText:{color:'#fff',fontWeight:'900'},state:{flexDirection:'row',gap:10,alignItems:'center',marginTop:14},error:{color:'#fda4af',marginTop:12,lineHeight:20}});
