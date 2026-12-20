import { defineConfig } from 'astro/config';

// Static output, served from the domain root (custom domain hshygiene.com).
export default defineConfig({
  site: 'https://hshygiene.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  devToolbar: { enabled: false },
});
