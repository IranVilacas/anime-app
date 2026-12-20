// Conteúdo próprio ou autorizado do AniLivre.
// Regra: só entra aqui obra de autoria de Iran Vilacas ou de terceiros com
// permissão/licença documentada (campo `license` obrigatório e verificável).
// Nunca adicionar anime/episódio de terceiros sem licença — pirataria não entra.
export type OriginalEpisode = { number: number; title: string; youtubeUrl: string };
export type OriginalWork = {
  id: string;
  title: string;
  author: string;
  synopsis: string;
  license: string; // ex.: "Obra original do autor" ou referência da permissão
  episodes: OriginalEpisode[];
};

export const ORIGINALS: OriginalWork[] = [
  {
    id: 'a-primeira-porta',
    title: 'A Primeira Porta',
    author: 'Iran Vilacas',
    synopsis:
      'Mangá narrado original: um rapaz atravessa uma porta misteriosa, encontra uma mulher de cabelos prateados e promete protegê-la das sombras. Novos episódios todos os dias.',
    license: 'Obra original de Iran Vilacas — vídeos do canal oficial @PesteNegracr no YouTube.',
    episodes: [
      { number: 1, title: 'A Primeira Porta — Ep. 1', youtubeUrl: 'https://youtube.com/shorts/IoOm_NOxFqM' },
      { number: 2, title: 'A Primeira Porta — Ep. 2', youtubeUrl: 'https://youtube.com/shorts/UFbX-UfbekU' },
      { number: 3, title: 'A Primeira Porta — Ep. 3', youtubeUrl: 'https://youtube.com/shorts/c9Leq_y8wDY' },
      { number: 4, title: 'A Primeira Porta — Ep. 4', youtubeUrl: 'https://youtube.com/shorts/R3n5AfFeTd0' },
      { number: 5, title: 'A Primeira Porta — Ep. 5', youtubeUrl: 'https://youtube.com/shorts/19fa-t0U5nw' },
      { number: 6, title: 'A Primeira Porta — Ep. 6', youtubeUrl: 'https://youtube.com/shorts/kTXYdFH0n5g' },
    ],
  },
  // Para obras de terceiros autorizadas, adicionar aqui somente com
  // permissão/licença documentada no campo `license`.
];
