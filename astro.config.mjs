import { defineConfig } from 'astro/config';

// Static site. No integrations yet (Sanity, sitemap and Netlify come later).
export default defineConfig({
  output: 'static',
  server: { port: 4321 },
  // Hide Astro's floating developer toolbar so local previews look like the real site.
  devToolbar: { enabled: false },
});
