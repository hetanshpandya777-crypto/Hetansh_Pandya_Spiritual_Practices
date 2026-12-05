import { defineConfig } from 'astro/config';

// GitHub Pages serves the site from /<repo>/. Change both values if the repo is renamed.
export default defineConfig({
  site: 'https://hetanshpandya777-crypto.github.io',
  base: '/Hetansh_Pandya_Spiritual_Practices',
  trailingSlash: 'always',
  build: { format: 'directory' },
  vite: {
    build: {
      rollupOptions: {
        output: {
          // Every page shares one stylesheet. Name it for the book, not for whichever page the bundler met first.
          assetFileNames: (asset) => (asset.names?.some((n) => n.endsWith('.css')) ? '_astro/book.[hash][extname]' : '_astro/[name].[hash][extname]'),
        },
      },
    },
  },
});
