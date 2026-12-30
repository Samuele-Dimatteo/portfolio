import { defineConfig, fontProviders } from 'astro/config';
import node from '@astrojs/node';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

try {
  process.loadEnvFile();
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}

export default defineConfig({
  site: 'https://www.samueledimatteo.site',
  adapter: node({ mode: 'standalone' }),
  integrations: [
    react(),
    sitemap({
      serialize(item) {
        const home = ['/', '/en/'].includes(new URL(item.url).pathname);
        return home ? item : { ...item, url: item.url.replace(/\/$/, '') };
      },
    }),
  ],
  session: false,
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Figtree',
      cssVariable: '--font-figtree',
      weights: ['300 900'],
      styles: ['normal'],
      subsets: ['latin'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains',
      weights: ['100 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['monospace'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Schibsted Grotesk',
      cssVariable: '--font-schibsted',
      weights: [800],
      styles: ['normal'],
      subsets: ['latin'],
    },
  ],
  vite: { plugins: [tailwindcss()] },
});
