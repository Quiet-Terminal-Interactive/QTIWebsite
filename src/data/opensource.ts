const gh = (r: string) => `https://github.com/quiet-terminal-interactive/${r}`;

export const featuredRepos = [
  {
    name: 'Clockwork',
    lang: 'TypeScript',
    blurb:
      'A game engine written in TypeScript. It has an ECS, a scheduler, events, asset loading, audio and a WebGL2 renderer, and it builds for desktop through Tauri. The packages are on npm.',
    href: gh('Clockwork'),
    site: 'https://clockwork.quietterminal.co.uk/',
  },
  {
    name: 'Neon',
    lang: 'Python · Java',
    blurb:
      'Our UDP multiplayer library. Clients find each other by destination ID and talk over DTLS. Neon-Relay is the relay server: we host a public one, and the repo includes a config for running your own.',
    href: gh('QTINeon'),
    extra: { label: 'Neon-Relay', href: gh('Neon-Relay') },
  },
  {
    name: 'SpectatorStreamExporter',
    lang: 'C++',
    blurb:
      'A GDExtension that sends a Godot SubViewport to OBS, Resolume or TouchDesigner as a live video source, so you don’t need window capture. It uses PipeWire on Linux, Spout 2 on Windows and Syphon on macOS.',
    href: gh('SpectatorStreamExporter'),
    license: 'MIT',
  },
  {
    name: 'Ledger',
    lang: 'Go',
    blurb:
      'A self-hosted workspace for small teams that runs as a single binary. It covers files, tasks, a wiki, budgets and search, and keeps an audit log.',
    href: gh('Ledger'),
    license: 'MIT',
  },
  {
    name: 'AVRON',
    lang: 'Java',
    blurb: 'A Very Readable Object Notation. It’s a data format meant to be easy to write by hand and easy to read back later.',
    href: gh('AVRON'),
    license: 'MIT',
  },
  {
    name: 'clockwork-example',
    lang: 'JavaScript',
    blurb: 'A small game made with Clockwork. Read through it to see how the engine fits together before you start your own project.',
    href: gh('clockwork-example'),
    license: 'MIT',
  },
];
