import React, { useEffect, useMemo, useState } from 'react';
import { Alert, Platform, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { ANIME_CATALOG, type Anime } from './src/data/catalog';
import { HomeScreen } from './src/screens/HomeScreen';
import { CatalogScreen } from './src/screens/CatalogScreen';
import { NewsScreen } from './src/screens/NewsScreen';
import { OriginalsScreen } from './src/screens/OriginalsScreen';
import { FavoritesScreen } from './src/screens/FavoritesScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { DetailsScreen } from './src/screens/DetailsScreen';
import { fetchPopularAnime } from './src/services/anilist';
import { theme } from './src/theme/theme';

type Tab = 'home' | 'catalog' | 'originals' | 'news' | 'favorites' | 'profile';
const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'home', label: 'Início', icon: '⌂' }, { id: 'catalog', label: 'Catálogo', icon: '⌕' },
  { id: 'originals', label: 'Originais', icon: '▶' }, { id: 'news', label: 'Notícias', icon: '▤' }, { id: 'favorites', label: 'Favoritos', icon: '♥' },
  { id: 'profile', label: 'Perfil', icon: '●' },
];

export default function App() {
  const [tab, setTab] = useState<Tab>('home');
  const [catalog, setCatalog] = useState<Anime[]>(ANIME_CATALOG);
  const [sourceLabel, setSourceLabel] = useState('Carregando catálogo real AniList...');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [favoriteItems, setFavoriteItems] = useState<Record<string,Anime>>({});
  const [selected, setSelected] = useState<Anime | null>(null);
  const [detailsOpened, setDetailsOpened] = useState(0);
  const [showInstallHint, setShowInstallHint] = useState(false);
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof navigator === 'undefined') return;
    const ua = navigator.userAgent || '';
    const isIOS = /iPhone|iPad|iPod/.test(ua) || (ua.includes('Macintosh') && 'ontouchend' in document);
    const standalone = (navigator as any).standalone === true || window.matchMedia?.('(display-mode: standalone)').matches;
    if (isIOS && !standalone) setShowInstallHint(true);
  }, []);

  useEffect(()=>{let alive=true;fetchPopularAnime().then(items=>{if(alive&&items.length){setCatalog(items);setSourceLabel('Populares reais via AniList');}}).catch(()=>{if(alive)setSourceLabel('Offline: catálogo fictício de demonstração');});return()=>{alive=false};},[]);
  const mergeCatalog=(items:Anime[])=>setCatalog(current=>{const map=new Map(current.map(a=>[a.id,a]));items.forEach(a=>map.set(a.id,a));return [...map.values()];});
  const toggleFavorite = (id: string) => { const item=catalog.find(a=>a.id===id)||favoriteItems[id]; if(item) setFavoriteItems(current=>({...current,[id]:item})); setFavorites(current => current.includes(id) ? current.filter(x => x !== id) : [...current, id]); };
  const recommendations = useMemo(() => {
    const favoriteGenres = new Set(catalog.filter(a => favorites.includes(a.id)).flatMap(a => a.genres));
    return catalog.filter(a => !favorites.includes(a.id))
      .sort((a, b) => {
        const score = (x: Anime) => x.genres.filter(g => favoriteGenres.has(g)).length * 10 + x.popularity / 10;
        return score(b) - score(a);
      }).slice(0, 6);
  }, [favorites, catalog]);

  const openDetails = (anime: Anime) => {
    const next = detailsOpened + 1; setDetailsOpened(next); setSelected(anime);
    if (next % 4 === 0) setTimeout(() => Alert.alert('Anúncio intersticial simulado', 'Em produção, exibir AdMob com limite de frequência e nunca bloquear conteúdo essencial.'), 350);
  };

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar style="light" />
      <View style={styles.topbar}>
        <View style={styles.brand}><View style={styles.logo}><Text style={styles.logoText}>A</Text></View><Text style={styles.brandText}>Ani<Text style={{ color: theme.colors.accent }}>Livre</Text></Text></View>
        <Pressable style={styles.premium} onPress={() => Alert.alert('AniLivre Premium', 'Conceito futuro: remover anúncios via compra na loja oficial.')}><Text style={styles.premiumText}>★ Premium</Text></Pressable>
      </View>
      {showInstallHint && (
        <View style={styles.installHint}>
          <Text style={styles.installHintText}>📱 Instale no iPhone: toque em Compartilhar ⬆ e depois em “Adicionar à Tela de Início”.</Text>
          <Pressable onPress={() => setShowInstallHint(false)} accessibilityRole="button" accessibilityLabel="Fechar aviso de instalação"><Text style={styles.installHintClose}>✕</Text></Pressable>
        </View>
      )}
      <View style={styles.body}>
        {tab === 'home' && <HomeScreen catalog={catalog} sourceLabel={sourceLabel} favorites={favorites} recommendations={recommendations} onOpen={openDetails} onToggleFavorite={toggleFavorite} onCatalog={() => setTab('catalog')} />}
        {tab === 'catalog' && <CatalogScreen catalog={catalog} sourceLabel={sourceLabel} onResults={mergeCatalog} favorites={favorites} onOpen={openDetails} onToggleFavorite={toggleFavorite} />}
        {tab === 'originals' && <OriginalsScreen />}
        {tab === 'news' && <NewsScreen />}
        {tab === 'favorites' && <FavoritesScreen catalog={[...catalog, ...Object.values(favoriteItems).filter(a=>!catalog.some(c=>c.id===a.id))]} favorites={favorites} onOpen={openDetails} onToggleFavorite={toggleFavorite} onCatalog={() => setTab('catalog')} />}
        {tab === 'profile' && <ProfileScreen favoritesCount={favorites.length} onRewarded={() => Alert.alert('Anúncio premiado simulado', 'Recompensa demonstrativa liberada. Em produção, usar AdMob Rewarded sempre opcional.')} />}
      </View>
      <View style={styles.bottomNav}>{TABS.map(item => (
        <Pressable key={item.id} onPress={() => setTab(item.id)} style={styles.navItem} accessibilityRole="button" accessibilityState={{ selected: tab === item.id }}>
          <Text style={[styles.navIcon, tab === item.id && styles.navActive]}>{item.icon}</Text>
          <Text style={[styles.navLabel, tab === item.id && styles.navActive]}>{item.label}</Text>
        </Pressable>
      ))}</View>
      <DetailsScreen anime={selected} favorite={!!selected && favorites.includes(selected.id)} onClose={() => setSelected(null)} onToggleFavorite={toggleFavorite} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, minHeight: 0, height: '100%', maxHeight: '100%', backgroundColor: theme.colors.background, width: '100%', maxWidth: 640, alignSelf: 'center' },
  topbar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 18, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: theme.colors.border },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 }, logo: { width: 38, height: 38, borderRadius: 12, backgroundColor: theme.colors.primary, alignItems: 'center', justifyContent: 'center' },
  logoText: { color: '#fff', fontWeight: '900', fontSize: 20 }, brandText: { color: '#fff', fontSize: 21, fontWeight: '900' },
  installHint: { flexDirection: 'row', alignItems: 'center', gap: 10, marginHorizontal: 14, marginTop: 10, padding: 12, borderRadius: 14, backgroundColor: '#1c1c33', borderWidth: 1, borderColor: theme.colors.border },
  installHintText: { flex: 1, color: '#fff', fontSize: 13, lineHeight: 18, fontWeight: '600' },
  installHintClose: { color: theme.colors.muted, fontSize: 16, fontWeight: '900', paddingHorizontal: 4 },
  premium: { borderWidth: 1, borderColor: '#f59e0b', borderRadius: 999, paddingHorizontal: 13, paddingVertical: 8 }, premiumText: { color: '#fbbf24', fontWeight: '900' },
  body: { flex: 1, minHeight: 0, overflow: 'hidden' }, bottomNav: { position: 'absolute', left: 0, right: 0, bottom: 0, flexDirection: 'row', backgroundColor: 'rgba(13,13,26,.97)', borderTopWidth: 1, borderTopColor: theme.colors.border, paddingTop: 8, paddingBottom: Platform.OS === 'web' ? ('calc(10px + env(safe-area-inset-bottom))' as any) : 10 },
  navItem: { flex: 1, alignItems: 'center', gap: 2 }, navIcon: { color: theme.colors.muted, fontSize: 19 }, navLabel: { color: theme.colors.muted, fontSize: 11, fontWeight: '700' }, navActive: { color: '#fff' },
});
