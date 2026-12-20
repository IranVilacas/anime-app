// Conteúdo próprio ou autorizado do AniLivre: animes e filmes.
// Regra: só entra aqui obra de autoria de Iran Vilacas ou de terceiros com
// permissão/licença documentada (campo `license` obrigatório e verificável).
// Nunca adicionar anime/filme/episódio de terceiros sem licença — pirataria não entra.
export type WorkKind = 'anime' | 'filme' | 'manga-narrado';

export type OriginalItem = {
  number: number;
  title: string;
  /** Link do vídeo (YouTube ou página oficial do autor). */
  videoUrl: string;
  /** URL de embed opcional (ex.: https://www.youtube.com/embed/ID). */
  embedUrl?: string;
};

/** Compatibilidade: episódio é um item de obra seriada. */
export type OriginalEpisode = OriginalItem & { youtubeUrl: string };

export type OriginalWork = {
  id: string;
  kind: WorkKind;
  title: string;
  author: string; // crédito do autor, obrigatório
  synopsis: string;
  license: string; // ex.: "Obra original do autor" ou referência da permissão
  /** Itens da obra: episódios (anime/série) ou o filme completo. */
  items: OriginalItem[];
};

export const WORK_KIND_LABEL: Record<WorkKind, string> = {
  anime: 'Anime',
  filme: 'Filme',
  'manga-narrado': 'Mangá narrado',
};

const yt = (number: number, title: string, id: string): OriginalItem => ({
  number,
  title,
  videoUrl: `https://youtube.com/shorts/${id}`,
  embedUrl: `https://www.youtube.com/embed/${id}`,
});

export const ORIGINALS: OriginalWork[] = [
  {
    id: 'a-primeira-porta',
    kind: 'manga-narrado',
    title: 'A Primeira Porta',
    author: 'Iran Vilacas',
    synopsis:
      'Mangá narrado original: um rapaz atravessa uma porta misteriosa, encontra uma mulher de cabelos prateados e promete protegê-la das sombras. Novos episódios todos os dias.',
    license: 'Obra original de Iran Vilacas — vídeos do canal oficial @PesteNegracr no YouTube.',
    items: [
      yt(1, 'A Primeira Porta — Ep. 1', 'IoOm_NOxFqM'),
      yt(2, 'A Primeira Porta — Ep. 2', 'UFbX-UfbekU'),
      yt(3, 'A Primeira Porta — Ep. 3', 'c9Leq_y8wDY'),
      yt(4, 'A Primeira Porta — Ep. 4', 'R3n5AfFeTd0'),
      yt(5, 'A Primeira Porta — Ep. 5', '19fa-t0U5nw'),
      yt(6, 'A Primeira Porta — Ep. 6', 'kTXYdFH0n5g'),
    ],
  },
  // Para animes/filmes de terceiros autorizados, adicionar aqui somente com
  // permissão/licença documentada no campo `license`, crédito em `author`
  // e `kind: 'anime'` ou `kind: 'filme'`. Exemplo de formato:
  // {
  //   id: 'exemplo-autorizado',
  //   kind: 'filme',
  //   title: 'Título do filme',
  //   author: 'Nome do autor/estúdio',
  //   synopsis: 'Sinopse curta.',
  //   license: 'Permissão escrita do autor em DD/MM/AAAA para exibição no AniLivre.',
  //   items: [{ number: 1, title: 'Filme completo', videoUrl: 'https://youtube.com/watch?v=ID', embedUrl: 'https://www.youtube.com/embed/ID' }],
  // },
];

export function originalsByKind(kind: WorkKind | 'todos'): OriginalWork[] {
  return kind === 'todos' ? ORIGINALS : ORIGINALS.filter((w) => w.kind === kind);
}
