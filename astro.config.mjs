import { defineConfig } from 'astro/config';

// GitHub Pages serves the site from /<repo>/. Change both values if the repo is renamed.
export default defineConfig({
  site: 'https://hetanshpandya777-crypto.github.io',
  base: '/Hetansh_Pandya_Spiritual_Practices',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
