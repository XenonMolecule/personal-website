import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://michryan.com',
  // The site's two fonts, downloaded from Fontsource when the site builds and served with it.
  // Astro also makes size-matched stand-ins from the fallbacks, so text doesn't move when the
  // real fonts finish loading (Google counts that movement against the page, as "layout shift").
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Libre Caslon Text',
      cssVariable: '--font-caslon',
      weights: [400, 700],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Public Sans',
      cssVariable: '--font-public-sans',
      weights: [400, 500, 600, 700],
      styles: ['normal', 'italic'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});
