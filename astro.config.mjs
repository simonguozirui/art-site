// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  // TODO: set this to your real production domain — used for canonical
  // and absolute Open Graph URLs.
  site: 'https://simon.scribbles',

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [mdx()]
});