
import type { Anime } from '../data/catalog';

export const ANILIST_ENDPOINT = 'https://graphql.anilist.co';
export const ANILIST_ATTRIBUTION = 'Metadados e capas: AniList (app não oficial).';
const GENRE_PT: Record<string,string> = { Action:'Ação', Adventure:'Aventura', Comedy:'Comédia', Drama:'Drama', Fantasy:'Fantasia', Horror:'Terror', Mystery:'Mistério', Romance:'Romance', 'Sci-Fi':'Ficção científica', 'Slice of Life':'Cotidiano', Sports:'Esporte', Supernatural:'Sobrenatural', Thriller:'Suspense', Mecha:'Mecha', Music:'Música', Psychological:'Psicológico' };
export const KNOWN_GENRES = Object.values(GENRE_PT);
const COLORS: [string,string][] = [['#7c3aed','#ec4899'],['#0284c7','#22d3ee'],['#f59e0b','#ef4444'],['#16a34a','#a3e635'],['#334155','#818cf8']];
export type AniListMedia = any;
export function stripHtml(value?: string|null): string { return (value||'').replace(/<br\s*\/?>/gi,'\n').replace(/<[^>]+>/g,'').replace(/&quot;/g,'"').replace(/&#039;|&apos;/g,"'").replace(/&amp;/g,'&').trim(); }
export function mapAniListMedia(media: AniListMedia): Anime | null {
  if (!media?.id || media.isAdult) return null;
  const title = media.title?.english || media.title?.romaji || media.title?.native;
  if (!title) return null;
  const statusMap: Record<string, Anime['status']> = { RELEASING:'Em exibição', FINISHED:'Finalizado', NOT_YET_RELEASED:'Em exibição', CANCELLED:'Finalizado', HIATUS:'Em exibição' };
  return {
    id: `anilist-${media.id}`, title, originalTitle: media.title?.romaji || media.title?.native || title,
    year: media.seasonYear || media.startDate?.year || new Date().getFullYear(),
    rating: media.averageScore ? media.averageScore/10 : 0,
    popularity: media.popularity || 0, episodes: media.episodes || 0,
    status: statusMap[media.status] || 'Finalizado',
    genres: (media.genres||[]).map((g:string)=>GENRE_PT[g]||g),
    synopsis: stripHtml(media.description) || 'Sinopse não informada pela AniList.',
    colors: COLORS[media.id % COLORS.length], symbol: title.split(/\s+/).slice(0,2).map((w:string)=>w[0]).join('').toUpperCase(),
    legalProviders: [], audio: [], imageUrl: media.coverImage?.extraLarge || media.coverImage?.large || media.coverImage?.medium,
    bannerUrl: media.bannerImage || undefined, source:'AniList', sourceUrl: media.siteUrl,
    externalLinks: (media.externalLinks||[]).filter((l:any)=>l?.url && l?.site).map((l:any)=>({site:l.site,url:l.url,type:l.type})),
  };
}
const FIELDS = `id idMal isAdult siteUrl status seasonYear startDate{year} episodes averageScore popularity genres description(asHtml:false) title{romaji english native} coverImage{extraLarge large medium color} bannerImage externalLinks{site url type}`;
async function query(variables: Record<string,unknown>, fetcher: typeof fetch = fetch): Promise<Anime[]> {
  const controller = typeof AbortController !== 'undefined' ? new AbortController() : undefined;
  const timer = controller ? setTimeout(()=>controller.abort(), 12000) : undefined;
  try {
    const response = await fetcher(ANILIST_ENDPOINT, { method:'POST', headers:{'Content-Type':'application/json', Accept:'application/json'}, body: JSON.stringify({ query:`query($page:Int,$perPage:Int,$search:String,$genre:String,$sort:[MediaSort]){Page(page:$page,perPage:$perPage){media(type:ANIME,isAdult:false,search:$search,genre:$genre,sort:$sort){${FIELDS}}}}`, variables }), signal: controller?.signal });
    if (!response.ok) throw new Error(`AniList HTTP ${response.status}`);
    const json:any = await response.json();
    if (json.errors?.length) throw new Error(json.errors[0]?.message || 'Erro AniList');
    return (json.data?.Page?.media||[]).map(mapAniListMedia).filter(Boolean) as Anime[];
  } finally { if (timer) clearTimeout(timer); }
}
export function fetchPopularAnime(fetcher: typeof fetch = fetch) { return query({page:1,perPage:30,sort:['POPULARITY_DESC']}, fetcher); }
export function searchAnime(search?: string, genrePt?: string, fetcher: typeof fetch = fetch) {
  const genre = genrePt && genrePt !== 'Todos' ? Object.entries(GENRE_PT).find(([,pt])=>pt===genrePt)?.[0] : undefined;
  return query({page:1,perPage:30,search:search?.trim()||undefined,genre,sort:search?.trim()?['SEARCH_MATCH']:['POPULARITY_DESC']}, fetcher);
}
