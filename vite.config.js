import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// `base: './'` keeps asset paths relative, so the built site works on
// GitHub Pages project sites (user.github.io/repo/), custom domains, and
// any static host without extra configuration.
const SITE_URL = 'https://radiancecoaching.co.ke';

// The privacy policy, terms and webinar sign-up get their own web addresses (/privacy/, /terms/ and
// /webinar/). Static hosts like GitHub Pages only serve a path if a file exists there, so the build
// writes a copy of the home page for each one, with its own title, description and canonical address.
// The site then shows the right page from the path. A page may also name a share `image`, which is
// what WhatsApp and social sites show when its link is shared.
const STATIC_PAGES = {
  privacy: {
    title: 'Privacy policy | Radiance Coaching',
    description:
      'How Radiance Coaching collects, uses and protects your personal information, and the choices you have under the Kenya Data Protection Act, 2019.',
  },
  terms: {
    title: 'Terms of service | Radiance Coaching',
    description:
      'How booking, payment, changes and cancellations work at Radiance Coaching with Anne Kibet.',
  },
  webinar: {
    title: 'Free Betrayal Trauma webinar series | Radiance Coaching',
    description:
      'When trust breaks, the journey forward begins with understanding. Join Anne Kibet for a free online webinar series on betrayal trauma, on 9th and 16th December 2026, 8:00–9:00 p.m. EAT (Nairobi Time).',
    image: `${SITE_URL}/webinars/betrayal-trauma-webinar-share.jpg`,
  },
};

function legalPages() {
  return {
    name: 'legal-pages',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const home = bundle['index.html'];
      if (!home || home.type !== 'asset') return;
      const source = String(home.source);

      for (const [slug, page] of Object.entries(STATIC_PAGES)) {
        const url = `${SITE_URL}/${slug}/`;
        const html = source
          // The copy sits one folder down, so files that were found at ./ are now at ../
          .replace(/(src|href)="\.\//g, '$1="../')
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${page.title}</title>`)
          .replace(/(<meta\s+name="description"\s+content=")[^"]*"/, `$1${page.description}"`)
          .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
          .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
          .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${page.title}"`)
          .replace(/(<meta\s+property="og:description"\s+content=")[^"]*"/, `$1${page.description}"`)
          .replace(/(<meta name="twitter:title" content=")[^"]*"/, `$1${page.title}"`)
          .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*"/, `$1${page.description}"`)
          .replace(/(<meta property="og:image" content=")[^"]*"/, `$1${page.image ?? `${SITE_URL}/anne.jpg`}"`)
          .replace(/(<meta name="twitter:card" content=")[^"]*"/, `$1${page.image ? 'summary_large_image' : 'summary'}"`);
        this.emitFile({ type: 'asset', fileName: `${slug}/index.html`, source: html });
      }
    },
  };
}

// `base: './'` keeps asset paths relative, so the built site works on
// GitHub Pages project sites (user.github.io/repo/), custom domains, and
// any static host without extra configuration.
export default defineConfig({
  base: process.env.VITE_BASE_PATH || './',
  plugins: [react(), tailwindcss(), legalPages()],
});
