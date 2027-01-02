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
  '/products/wet-dust-collector',
  '/advantages',
  '/applications',
  '/blog',
  '/blog/sheet-metal-deburring-machine-price-factors',
  '/blog/edge-rounding-vs-deburring-laser-cut-parts',
  '/blog/deburring-grain-finishing-stainless-steel-sheet',
  '/blog/removing-slag-flame-cut-plasma-cut-plate',
  '/blog/deburring-aluminum-copper-sheet',
  '/blog/manual-vs-machine-deburring-cost',
  '/about',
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

const imageMeta = JSON.parse(await readFile(path.join(siteRoot, 'src/data/imageMeta.json'), 'utf8'))

function applyHead(html, meta) {
  if (!meta) return html
  const url = absoluteUrl(meta.path)
  const imagePath = meta.image || '/products/hero-application.jpg'
  const image = absoluteUrl(imagePath)
  const imageSize = imageMeta[imagePath]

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
  if (imageSize) {
    next = next.replace(
      /<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image:width" content="${imageSize.width}" />`,
    )
    next = next.replace(
      /<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image:height" content="${imageSize.height}" />`,
    )
  }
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
    if (route !== '/') {
      html = html.replace(
        /\s*<link\s+rel="preload"\s+as="image"[\s\S]*?\/>/,
        '',
      )
    } else if (imageMeta['/products/hero-application.jpg']?.srcset) {
      const hero = imageMeta['/products/hero-application.jpg']
      html = html.replace(
        /<link\s+rel="preload"\s+as="image"[\s\S]*?\/>/,
        `<link rel="preload" as="image" type="image/webp" href="${hero.webp}" imagesrcset="${hero.srcset}" imagesizes="100vw" fetchpriority="high" />`,
      )
    }
    if (route === '/products' && imageMeta['/products/1000BB.jpg']?.srcset) {
      const firstCard = imageMeta['/products/1000BB.jpg']
      html = html.replace(
        '</head>',
        `    <link rel="preload" as="image" type="image/webp" href="${firstCard.webp}" imagesrcset="${firstCard.srcset}" imagesizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw" fetchpriority="high" />\n  </head>`,
      )
    }
    const outFile = outPathForRoute(route)
    await mkdir(path.dirname(outFile), { recursive: true })
    await writeFile(outFile, html, 'utf8')
    console.log(`prerendered ${route} -> ${path.relative(siteRoot, outFile)}`)
  }

  const notFoundHtml = render('/404')
  let notFoundPage = template.replace(
    /<div id="root"><\/div>/,
    `<div id="root">${notFoundHtml}</div>`,
  )
  notFoundPage = notFoundPage.replace(
    /<title>[\s\S]*?<\/title>/,
    '<title>Page not found</title>',
  )
  notFoundPage = notFoundPage.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
    '<meta name="robots" content="noindex, nofollow" />',
  )
  notFoundPage = notFoundPage.replace(
    /\s*<link\s+rel="preload"\s+as="image"[\s\S]*?\/>/,
    '',
  )
  const notFoundFile = path.join(distDir, '404.html')
  await writeFile(notFoundFile, notFoundPage, 'utf8')
  console.log(`prerendered /404 -> ${path.relative(siteRoot, notFoundFile)}`)
} finally {
  await vite.close()
}

console.log(`Done. ${routes.length} routes prerendered, plus 404 fallback.`)
