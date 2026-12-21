import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const rootDir = path.dirname(fileURLToPath(import.meta.url))
const siteRoot = path.resolve(rootDir, '..')
const distDir = path.join(siteRoot, 'dist')
const origin = 'https://deburringtech.com'

const seriesIds = ['bb', 'bbp', 'bbr', 'brb', 'brp', 'hbb', 'r']
const routes = [
  '/',
  '/products',
  ...seriesIds.map((id) => `/products/${id}`),
  '/advantages',
  '/applications',
  '/factory',
  '/contact',
  '/guides/magnetic-vs-vacuum',
  '/guides/wet-vs-dry-dust',
  '/guides/laser-plasma-cut-parts',
  '/guides/choose-series',
  '/privacy',
  '/terms',
]

function outPathForRoute(route) {
  if (route === '/') return path.join(distDir, 'index.html')
  return path.join(distDir, route.slice(1), 'index.html')
}

function absoluteUrl(pathOrUrl = '/') {
  if (pathOrUrl.startsWith('http')) return pathOrUrl
  let normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`
  if (normalized === '/') return `${origin}/`
  if (/\.[a-zA-Z0-9]+$/.test(normalized)) return `${origin}${normalized}`
  if (!normalized.endsWith('/')) normalized += '/'
  return `${origin}${normalized}`
}

function applyHead(html, meta) {
  if (!meta) return html
  const url = absoluteUrl(meta.path)
  const image = absoluteUrl(meta.image || '/products/hero-machine.jpg')

  let next = html
  next = next.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
  next = next.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
  )
  next = next.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeAttr(url)}" />`,
  )
  next = next.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
  )
  next = next.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
  )
  next = next.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeAttr(url)}" />`,
  )
  next = next.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${escapeAttr(image)}" />`,
  )
  next = next.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
  )
  next = next.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
  )
  next = next.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${escapeAttr(image)}" />`,
  )
  return next
}

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function escapeAttr(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

const vite = await createServer({
  root: siteRoot,
  server: { middlewareMode: true },
  appType: 'custom',
  configFile: path.join(siteRoot, 'vite.config.ts'),
})

try {
  const template = await readFile(path.join(distDir, 'index.html'), 'utf8')
  const [{ render }, { getRouteMeta }] = await Promise.all([
    vite.ssrLoadModule('/src/entry-server.tsx'),
    vite.ssrLoadModule('/src/data/pageMeta.ts'),
  ])

  for (const route of routes) {
    const appHtml = render(route)
    const meta = getRouteMeta(route)
    let html = template.replace(
      /<div id="root"><\/div>/,
      `<div id="root">${appHtml}</div>`,
    )
    html = applyHead(html, meta)
    const outFile = outPathForRoute(route)
    await mkdir(path.dirname(outFile), { recursive: true })
    await writeFile(outFile, html, 'utf8')
    console.log(`prerendered ${route} -> ${path.relative(siteRoot, outFile)}`)
  }
} finally {
  await vite.close()
}

console.log(`Done. ${routes.length} routes prerendered.`)
