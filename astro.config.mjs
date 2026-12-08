import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://quietterminal.co.uk',
  trailingSlash: 'always',
  redirects: {
    '/about-codex': '/technology/',
  },
});
