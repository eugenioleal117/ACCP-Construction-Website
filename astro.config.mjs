import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://eugenioleal117.github.io',
  base: '/ACCP-Construction-Website',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
