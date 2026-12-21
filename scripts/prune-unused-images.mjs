import { readdir, readFile, stat, unlink } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = path.dirname(fileURLToPath(import.meta.url))
const siteRoot = path.resolve(rootDir, '..')
const distDir = path.join(siteRoot, 'dist')
const imageMeta = JSON.parse(await readFile(path.join(siteRoot, 'src/data/imageMeta.json'), 'utf8'))

const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif'])
const CONTENT_DIRS = new Set(['products', 'applications', 'factory', 'selling', 'details'])
const KEEP_BRAND = new Set([
  '/brand/logo.png',
  '/brand/logo-dark.png',
  '/brand/favicon.svg',
  '/brand/icon-32.png',
  '/brand/icon-48.png',
  '/brand/apple-touch-icon.png',
  '/brand/icon-512.png',
  '/favicon.ico',
])

function addWithQueryless(keep, value) {
  if (!value) return
  keep.add(value.split('?')[0])
}

const keep = new Set(KEEP_BRAND)
for (const [src, info] of Object.entries(imageMeta)) {
  addWithQueryless(keep, src)
  addWithQueryless(keep, info.webp)
  for (const part of String(info.srcset || '').split(',')) {
    const url = part.trim().split(/\s+/)[0]
    addWithQueryless(keep, url)
  }
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) files.push(...(await walk(full)))
    else files.push(full)
  }
  return files
}

const distStat = await stat(distDir).catch(() => null)
if (!distStat) {
  throw new Error('dist/ is missing; run vite build first')
}

let removed = 0
let bytes = 0
for (const file of await walk(distDir)) {
  const ext = path.extname(file).toLowerCase()
  if (!IMAGE_EXT.has(ext)) continue
  const rel = `/${path.relative(distDir, file).split(path.sep).join('/')}`
  const top = rel.split('/')[1]
  const inContent = CONTENT_DIRS.has(top)
  const inBrand = rel.startsWith('/brand/') || rel === '/favicon.ico'
  if (!inContent && !inBrand) continue
  if (keep.has(rel)) continue
  const size = (await stat(file)).size
  await unlink(file)
  removed += 1
  bytes += size
  console.log(`pruned ${rel}`)
}

console.log(`pruned ${removed} unused dist images (${(bytes / 1e6).toFixed(1)} MB)`)
