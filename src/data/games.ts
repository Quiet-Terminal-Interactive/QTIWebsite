export type GameStatus = 'In development' | 'Coming soon' | 'Pre-production' | 'Released';

export interface Game {
  slug: string;
  name: string;
  status: GameStatus;
  genre: string;
  summary: string;
  cover: string;
  accent: string;
  href?: string;
  external?: boolean;
}

export const games: Game[] = [
  {
    slug: 'bearly-magical',
    name: 'Bearly Magical',
    status: 'In development',
    genre: 'Physics party game · 1–4 players',
    summary:
      'A physics party game for up to four bear magicians. Each trick you pull off means another swig of Stage Elixir, so your bear gets harder to control as the show goes on.',
    cover: 'https://cdn.quietterminal.co.uk/misc/bearly-magical/KeyArt.jpg',
    accent: '#f2c200',
    href: '/games/bearly-magical/',
  },
];

export const upcoming = [
  { name: 'The World of Babble', status: 'Pre-production' },
  { name: 'Racemakers', status: 'Pre-production' },
  { name: 'Neos Mythos', status: 'Pre-production' },
];

export const bears = [
  { name: 'Bearemy', img: '/images/bearly/bears/bearemy.png' },
  { name: 'Beart', img: '/images/bearly/bears/beart.png' },
  { name: 'Bearthany', img: '/images/bearly/bears/bearthany.png' },
  { name: 'Grizear', img: '/images/bearly/bears/grizear.png' },
];
