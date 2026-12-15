export type Anime = {
  id: string;
  title: string;
  originalTitle: string;
  year: number;
  rating: number;
  popularity: number;
  episodes: number;
  status: 'Em exibição' | 'Finalizado';
  genres: string[];
  synopsis: string;
  colors: [string, string];
  symbol: string;
  legalProviders: string[];
  audio: string[];
  imageUrl?: string;
  bannerUrl?: string;
  source?: 'AniList' | 'Demonstração offline';
  sourceUrl?: string;
  externalLinks?: { site: string; url: string; type?: string }[];
};

export const ANIME_CATALOG: Anime[] = [
  { id: 'neon-ronin', title: 'Neon Ronin', originalTitle: 'Neon Ronin', year: 2026, rating: 8.9, popularity: 98, episodes: 12, status: 'Em exibição', genres: ['Ação', 'Ficção científica'], synopsis: 'Um espadachim sem mestre protege uma cidade futurista onde memórias podem ser roubadas.', colors: ['#7c3aed', '#ec4899'], symbol: 'NR', legalProviders: ['Serviço licenciado A', 'Serviço licenciado B'], audio: ['Legendado', 'Dublado'] },
  { id: 'mare-azul', title: 'Maré Azul', originalTitle: 'Blue Tide', year: 2025, rating: 8.7, popularity: 94, episodes: 24, status: 'Finalizado', genres: ['Drama', 'Fantasia'], synopsis: 'Duas irmãs pescadoras descobrem uma cidade escondida sob as ondas durante a maré mais baixa do século.', colors: ['#0284c7', '#22d3ee'], symbol: 'MA', legalProviders: ['Serviço licenciado A'], audio: ['Legendado'] },
  { id: 'academia-estelar', title: 'Academia Estelar', originalTitle: 'Star Academy', year: 2026, rating: 8.5, popularity: 91, episodes: 13, status: 'Em exibição', genres: ['Aventura', 'Comédia'], synopsis: 'Estudantes de diferentes planetas competem para pilotar a última nave-escola da galáxia.', colors: ['#f59e0b', '#ef4444'], symbol: 'AE', legalProviders: ['Serviço licenciado C'], audio: ['Legendado', 'Dublado'] },
  { id: 'jardim-de-papel', title: 'Jardim de Papel', originalTitle: 'Paper Garden', year: 2024, rating: 9.1, popularity: 88, episodes: 12, status: 'Finalizado', genres: ['Romance', 'Drama'], synopsis: 'Uma restauradora de livros e um músico de rua trocam mensagens escondidas em páginas antigas.', colors: ['#16a34a', '#a3e635'], symbol: 'JP', legalProviders: ['Serviço licenciado B'], audio: ['Legendado'] },
  { id: 'detetive-lunar', title: 'Detetive Lunar', originalTitle: 'Moon Detective', year: 2025, rating: 8.4, popularity: 86, episodes: 26, status: 'Finalizado', genres: ['Mistério', 'Suspense'], synopsis: 'Casos impossíveis acontecem apenas nas noites de lua cheia em uma pequena cidade costeira.', colors: ['#334155', '#818cf8'], symbol: 'DL', legalProviders: ['Serviço licenciado A', 'Serviço licenciado C'], audio: ['Legendado', 'Dublado'] },
  { id: 'cozinha-magica', title: 'Cozinha Mágica da Mimi', originalTitle: "Mimi's Magic Kitchen", year: 2026, rating: 8.2, popularity: 84, episodes: 24, status: 'Em exibição', genres: ['Comédia', 'Fantasia'], synopsis: 'Cada receita resolve um problema da vila, mas sempre cria uma confusão ainda maior.', colors: ['#db2777', '#fb923c'], symbol: 'CM', legalProviders: ['Serviço licenciado B'], audio: ['Dublado'] },
  { id: 'ultimo-treno', title: 'O Último Trem', originalTitle: 'The Last Train', year: 2023, rating: 8.8, popularity: 81, episodes: 12, status: 'Finalizado', genres: ['Suspense', 'Ficção científica'], synopsis: 'Passageiros presos em um trem noturno precisam decidir qual estação representa seu futuro.', colors: ['#111827', '#0ea5e9'], symbol: 'UT', legalProviders: ['Serviço licenciado C'], audio: ['Legendado'] },
  { id: 'guardioes-do-vento', title: 'Guardiões do Vento', originalTitle: 'Wind Guardians', year: 2025, rating: 8.6, popularity: 90, episodes: 24, status: 'Em exibição', genres: ['Aventura', 'Fantasia'], synopsis: 'Jovens mensageiros voam entre ilhas flutuantes para impedir que as estações desapareçam.', colors: ['#0891b2', '#34d399'], symbol: 'GV', legalProviders: ['Serviço licenciado A'], audio: ['Legendado', 'Dublado'] },
  { id: 'clube-do-amanha', title: 'Clube do Amanhã', originalTitle: 'Tomorrow Club', year: 2024, rating: 8.1, popularity: 76, episodes: 12, status: 'Finalizado', genres: ['Escolar', 'Comédia'], synopsis: 'Um clube escolar tenta prever o futuro com ciência, sorte e muita imaginação.', colors: ['#9333ea', '#38bdf8'], symbol: 'CA', legalProviders: ['Serviço licenciado B', 'Serviço licenciado C'], audio: ['Legendado'] },
  { id: 'sinal-perdido', title: 'Sinal Perdido', originalTitle: 'Lost Signal', year: 2026, rating: 8.3, popularity: 79, episodes: 10, status: 'Em exibição', genres: ['Mistério', 'Drama'], synopsis: 'Uma radialista recebe chamadas de ouvintes que parecem viver em anos diferentes.', colors: ['#475569', '#f43f5e'], symbol: 'SP', legalProviders: ['Serviço licenciado A'], audio: ['Legendado'] },
  { id: 'reino-de-vidro', title: 'Reino de Vidro', originalTitle: 'Glass Kingdom', year: 2022, rating: 8.9, popularity: 83, episodes: 36, status: 'Finalizado', genres: ['Fantasia', 'Ação'], synopsis: 'Uma princesa artesã reconstrói um reino onde cada memória vira uma peça de vidro.', colors: ['#0f766e', '#67e8f9'], symbol: 'RV', legalProviders: ['Serviço licenciado C'], audio: ['Legendado', 'Dublado'] },
  { id: 'corrida-solar', title: 'Corrida Solar', originalTitle: 'Solar Race', year: 2025, rating: 7.9, popularity: 74, episodes: 13, status: 'Finalizado', genres: ['Esporte', 'Aventura'], synopsis: 'Equipes atravessam desertos em veículos movidos apenas pela luz do sol.', colors: ['#ea580c', '#facc15'], symbol: 'CS', legalProviders: ['Serviço licenciado B'], audio: ['Dublado'] },
];

export const NEWS = [
  { id: 'n1', category: 'Guia legal', title: 'Como descobrir onde um anime está disponível oficialmente', excerpt: 'Use a ficha do título, confira país, áudio e legenda e abra apenas o serviço licenciado.', readTime: '4 min' },
  { id: 'n2', category: 'Temporada', title: 'Cinco estreias fictícias para acompanhar nesta temporada', excerpt: 'Uma seleção editorial demonstrativa para testar notícias sem copiar conteúdo de terceiros.', readTime: '3 min' },
  { id: 'n3', category: 'Comunidade', title: 'Favoritos e recomendações: monte sua lista sem spoilers', excerpt: 'Organize por gênero, status e disponibilidade legal no seu país.', readTime: '5 min' },
  { id: 'n4', category: 'Produto', title: 'Anúncios no AniLivre: grátis sem prejudicar a experiência', excerpt: 'Banner e nativo discretos, intersticial limitado e premiado sempre opcional.', readTime: '2 min' },
];
