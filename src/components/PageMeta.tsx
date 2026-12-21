import { useEffect } from 'react'
import imageMeta from '../data/imageMeta.json'
import { absoluteUrl, site } from '../data/site'

type ImageMeta = { width: number; height: number }
const images = imageMeta as Record<string, ImageMeta>

type PageMetaProps = {
  title: string
  description?: string
  path?: string
  image?: string
  type?: 'website' | 'product' | 'article'
  noindex?: boolean
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function PageMeta({
  title,
  description,
  path = '/',
  image = site.defaultOgImage,
  type = 'website',
  noindex = false,
}: PageMetaProps) {
  useEffect(() => {
    const fullTitle = `${title} | ${site.brand}`
    const desc =
      description ??
      'EUCHIO metal deburring machines for laser-cut sheet metal — belt, brush, and hammer-disk systems.'
    const url = absoluteUrl(path)
    const ogImage = absoluteUrl(image)
    const ogSize = images[image]

    document.title = fullTitle

    upsertMeta('name', 'description', desc)
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large')
    upsertMeta('name', 'author', `${site.brand} ${site.productLine}`)
    upsertLink('canonical', url)

    upsertMeta('property', 'og:site_name', `${site.brand} · ${site.productLine}`)
    upsertMeta('property', 'og:locale', site.locale)
    upsertMeta('property', 'og:type', type === 'product' ? 'website' : type)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', desc)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:image', ogImage)
    if (ogSize) {
      upsertMeta('property', 'og:image:width', String(ogSize.width))
      upsertMeta('property', 'og:image:height', String(ogSize.height))
    }

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', desc)
    upsertMeta('name', 'twitter:image', ogImage)
  }, [title, description, path, image, type, noindex])

  return null
}
