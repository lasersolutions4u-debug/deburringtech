import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = path.dirname(fileURLToPath(import.meta.url))
const siteRoot = path.resolve(rootDir, '..')
const distDir = path.join(siteRoot, 'dist')
const sitemapPath = path.join(siteRoot, 'public/sitemap.xml')
const origin = 'https://deburringtech.com'

function htmlPathForLoc(loc) {
  const pathname = new URL(loc).pathname
  if (pathname === '/') return path.join(distDir, 'index.html')
  return path.join(distDir, pathname.replace(/^\//, ''), 'index.html')
}

function collectImages(html) {
  const found = new Set()
  for (const match of html.matchAll(/\s(?:src|srcset)="([^"]+)"/g)) {
    for (const part of match[1].split(',')) {
      const url = part.trim().split(/\s+/)[0]
      if (!url || url.startsWith('http') || url.startsWith('data:')) continue
      if (!/\.(?:jpg|jpeg|png|webp)$/i.test(url.split('?')[0])) continue
      const clean = url.split('?')[0]
      if (clean.startsWith('/brand/')) continue
      // Prefer the JPEG/PNG fallback URL in the sitemap; skip hashed-unrelated variants.
      if (/\-\d+\.webp$/i.test(clean)) continue
      if (clean.endsWith('.webp')) continue
      found.add(clean)
    }
  }
  return [...found]
}

const sitemap = await readFile(sitemapPath, 'utf8')
const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
const blocks = []

for (const loc of locs) {
  const html = await readFile(htmlPathForLoc(loc), 'utf8').catch(() => '')
  const images = html ? collectImages(html) : []
  const lastmod = sitemap.match(new RegExp(`<loc>${loc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</loc>\\s*<lastmod>(.*?)</lastmod>`))
  const changefreq = sitemap.match(new RegExp(`<loc>${loc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</loc>[\\s\\S]*?<changefreq>(.*?)</changefreq>`))
  const priority = sitemap.match(new RegExp(`<loc>${loc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</loc>[\\s\\S]*?<priority>(.*?)</priority>`))
  const imageXml = images
    .map((src) => `    <image:image>\n      <image:loc>${origin}${src}</image:loc>\n    </image:image>`)
    .join('\n')
  blocks.push(`  <url>
    <loc>${loc}</loc>${lastmod ? `\n    <lastmod>${lastmod[1]}</lastmod>` : ''}
    <changefreq>${changefreq ? changefreq[1] : 'monthly'}</changefreq>
    <priority>${priority ? priority[1] : '0.5'}</priority>${imageXml ? `\n${imageXml}` : ''}
  </url>`)
}

const next = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${blocks.join('\n')}
</urlset>
`

await writeFile(sitemapPath, next, 'utf8')
await writeFile(path.join(distDir, 'sitemap.xml'), next, 'utf8')
console.log(`wrote image sitemap for ${locs.length} URLs`)
