import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { projects } from './src/data/projects';
import { profile } from './src/data/profile';

const DEFAULT_SITE_URL = 'https://muhammed-hussien.vercel.app';

/**
 * - Replaces __SITE_URL__ in index.html (canonical + Open Graph tags).
 * - Emits sitemap.xml and robots.txt generated from the project list.
 */
function seoPlugin(siteUrl: string): Plugin {
  return {
    name: 'portfolio-seo',
    transformIndexHtml(html) {
      return html.replaceAll('__SITE_URL__', siteUrl);
    },
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10);
      const paths = ['/', ...projects.map((p) => `/projects/${p.slug}`)];
      const urls = paths
        .map(
          (p) =>
            `  <url>\n    <loc>${siteUrl}${p === '/' ? '/' : p}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${p === '/' ? '1.0' : '0.8'}</priority>\n  </url>`,
        )
        .join('\n');
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (env.VITE_SITE_URL || process.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '');

  // Use the first portrait file that exists — no broken image requests.
  const profilePhoto =
    profile.profileImageCandidates.find((p) => existsSync(fileURLToPath(new URL(`./public${p}`, import.meta.url)))) ?? null;

  return {
    plugins: [react(), tailwindcss(), seoPlugin(siteUrl)],
    define: {
      __PROFILE_PHOTO__: JSON.stringify(profilePhoto),
      __SITE_URL__: JSON.stringify(siteUrl),
    },
  };
});
