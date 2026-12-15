import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { PAGES, SITE_URL } from './src/data/pageMeta.js'

const escapeHtml = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function headTags(page) {
  const url = page.path ? `${SITE_URL}${page.path}/` : SITE_URL
  const title = escapeHtml(page.title)
  const description = escapeHtml(page.description)
  const image = `${SITE_URL}og/${page.og}.png`
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:type" content="${page.type || 'website'}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:site_name" content="Abdul Rehman Baseem" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${title}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    // The home page's first photo is otherwise only discovered once the script has run.
    page.path ? '' : '<link rel="preload" as="image" href="/portfolio/images/profile-hero.webp" fetchpriority="high" />',
  ]
    .filter(Boolean)
    .join('\n    ')
}

/**
 * Link previews are read by crawlers that do not run JavaScript, so every page needs its own HTML
 * file with its own tags. After the build, write dist/<path>/index.html for each entry in PAGES.
 */
function pagePreviews() {
  let outDir = 'dist'
  return {
    name: 'page-previews',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    closeBundle() {
      const template = readFileSync(join(outDir, 'index.html'), 'utf8')
      if (!template.includes('<!--page-meta-->')) throw new Error('index.html is missing <!--page-meta-->')
      for (const page of PAGES) {
        const dir = join(outDir, page.path)
        mkdirSync(dir, { recursive: true })
        writeFileSync(join(dir, 'index.html'), template.replace('<!--page-meta-->', () => headTags(page)))
      }
    },
  }
}

export default defineConfig({
  plugins: [react(), pagePreviews()],
  base: '/portfolio/',
})
