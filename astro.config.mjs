// @ts-check
import { defineConfig } from 'astro/config';

import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  // Canonical origin: absolute URLs for the canonical link, link previews and sitemap.
  site: "https://hayounk.com",
  integrations: [icon()],
  // One page and ~16KB of CSS: inlining it saves a render-blocking round trip before first paint.
  build: { inlineStylesheets: "always" },
//   vite: {
//     ssr: {
//         noExternal: [
//             'gsap'
//         ]
//     }
// }
});