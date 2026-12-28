import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const PUBLIC_PAGES = [ '/', '/login', '/register', '/privacy', '/terms' ]

// fills the site address into index.html and creates robots.txt, sitemap.xml and analytics
const seo = (env) => {
  const siteUrl = (env.VITE_SITE_URL || 'http://localhost:5173').replace(/\/$/, '')
  const analyticsId = env.VITE_UMAMI_WEBSITE_ID

  return {
    name: 'seo',
    transformIndexHtml: (html) => ({
      html: html.replaceAll('__SITE_URL__', siteUrl),
      tags: analyticsId
        ? [ { tag: 'script', attrs: { defer: true, src: 'https://cloud.umami.is/script.js', 'data-website-id': analyticsId }, injectTo: 'head' } ]
        : [],
    }),
    generateBundle() {
      const urls = PUBLIC_PAGES.map((path) => `  <url><loc>${siteUrl}${path}</loc></url>`).join('\n')

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\nDisallow: /interview/\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [ react(), seo(loadEnv(mode, process.cwd())) ],
  build: {
    rollupOptions: {
      output: {
        // the animation library changes rarely, so let browsers cache it on its own
        manualChunks: (id) => /node_modules\/(motion|motion-dom|motion-utils|framer-motion)\//.test(id) ? 'motion' : undefined,
      },
    },
  },
}))
