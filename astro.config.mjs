import { defineConfig } from 'astro/config';

// Static site. Content is read from Sanity when the site is built (see src/lib/sanity.ts).
export default defineConfig({
  output: 'static',
  server: { port: 4321 },
  // Hide Astro's floating developer toolbar so local previews look like the real site.
  devToolbar: { enabled: false },
});
