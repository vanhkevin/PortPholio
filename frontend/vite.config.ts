import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'
import { IS_ROADMAP_HIDDEN } from './src/lib/roadmapAccess'

const SITE_URL = 'https://portpholio.vanhkevin.workers.dev'

interface RouteMeta {
  route: string
  title: string
  description: string
  image: string
}

// Link previews (Zalo, Messenger, LinkedIn…) read the HTML before any JS runs, so each
// shareable route gets its own copy of index.html with its own title and thumbnail.
// Cloudflare serves these static files before the SPA fallback.
const ROUTE_META: RouteMeta[] = [
  {
    route: 'roadmap',
    title: 'Road to Big Tech · Study plan',
    description: 'Daily study plan from Nov 2026 to Oct 2027: DSA, CS fundamentals, system design, AI engineering and cybersecurity.',
    image: '/og-image.png',
  },
  {
    route: 'journey',
    title: 'Road to Big Tech · Hoang Cao Viet Anh',
    description: 'Learning in public: NeetCode progress, study hours, streaks and milestones, updated daily.',
    image: '/og-image.png',
  },
  {
    route: 'resume',
    title: 'Resume · Hoang Cao Viet Anh',
    description: 'Resume of Hoang Cao Viet Anh, full stack product engineer building RegTech and corporate services products with React, TypeScript and Supabase.',
    image: '/og-portfolio.png?v=2',
  },
]

const escapeHtml = (text: string) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function routeMetaPages(): Plugin {
  let outDir = 'dist'
  return {
    name: 'route-meta-pages',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      const base = fs.readFileSync(path.join(outDir, 'index.html'), 'utf-8')
      const pages = ROUTE_META.filter(({ route }) => !IS_ROADMAP_HIDDEN || route === 'resume')
      for (const meta of pages) {
        const title = escapeHtml(meta.title)
        const description = escapeHtml(meta.description)
        const image = `${SITE_URL}${meta.image}`
        const html = base
          .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
          .replace(/(<meta name="description" content=")[^"]*"/, `$1${description}"`)
          .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${title}"`)
          .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${description}"`)
          .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${SITE_URL}/${meta.route}"`)
          .replace(/(<meta property="og:image" content=")[^"]*"/, `$1${image}"`)
          .replace(/(<meta name="twitter:image" content=")[^"]*"/, `$1${image}"`)
          .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${SITE_URL}/${meta.route}"`)
        const dir = path.join(outDir, meta.route)
        fs.mkdirSync(dir, { recursive: true })
        fs.writeFileSync(path.join(dir, 'index.html'), html)
      }
    },
  }
}

// Split the bundle by how often each part changes. Libraries change rarely, the study content
// every week: kept apart, a content update only re-downloads the content chunk and returning
// visitors (the iPhone PWA) keep the cached libraries.
function manualChunks(id: string): string | undefined {
  const file = id.split(path.sep).join('/')
  if (file.includes('/node_modules/')) {
    if (/\/node_modules\/(react|react-dom|scheduler|react-router|react-router-dom)\//.test(file)) return 'vendor-react'
    if (/\/node_modules\/(framer-motion|motion-dom|motion-utils)\//.test(file)) return 'vendor-motion'
    if (file.includes('/node_modules/@supabase/')) return 'vendor-supabase'
    if (/\/node_modules\/(highlight\.js|lowlight)\//.test(file)) return 'vendor-highlight'
    if (/\/node_modules\/(react-markdown|remark-[^/]+|rehype-[^/]+|micromark[^/]*|mdast-[^/]+|hast-[^/]+|unified|unist-[^/]+|vfile[^/]*)\//.test(file)) return 'vendor-markdown'
    return undefined
  }
  if (file.includes('/src/data/lessons/') || file.includes('/src/data/roadmap/')) return 'study-content'
  return undefined
}

export default defineConfig({
  plugins: [react(), routeMetaPages()],
  build: {
    rollupOptions: {
      output: { manualChunks },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
})
