import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const key = '7f8287c3524900d6a0fd2eebe888629c'
const host = 'deburringtech.com'
const keyLocation = `https://${host}/${key}.txt`

const sitemap = await readFile(path.join(root, 'public/sitemap.xml'), 'utf8')
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])

const body = {
  host,
  key,
  keyLocation,
  urlList,
}

const endpoints = [
  'https://api.indexnow.org/indexnow',
  'https://www.bing.com/indexnow',
  'https://yandex.com/indexnow',
]

for (const endpoint of endpoints) {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body),
  })
  const text = await res.text()
  console.log(`${endpoint} -> ${res.status} ${text.slice(0, 200)}`)
}

console.log(`Submitted ${urlList.length} URLs for ${host}`)
