import type { ImgHTMLAttributes } from 'react'
import imageMeta from '../data/imageMeta.json'

type Meta = { webp: string; width: number; height: number; srcset?: string }
const meta = imageMeta as Record<string, Meta>

export const imageSizes = {
  hero: '100vw',
  split: '(max-width: 900px) 100vw, 50vw',
  card: '(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw',
  gallery: '(max-width: 720px) 100vw, 50vw',
} as const

function stripQuery(src: string) {
  const q = src.indexOf('?')
  return q === -1 ? src : src.slice(0, q)
}

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'width' | 'height'> & {
  src: string
  /** Prefer high for LCP hero only. */
  priority?: boolean
}

/** Serves WebP when available, keeps original as fallback, and reserves layout space. */
export function OptimizedImage({
  src,
  alt = '',
  priority = false,
  className,
  style,
  sizes = imageSizes.split,
  ...rest
}: Props) {
  const clean = stripQuery(src)
  const info = meta[clean]
  const loading = priority ? 'eager' : (rest.loading ?? 'lazy')
  const fetchPriority = priority ? 'high' : rest.fetchPriority

  if (!info) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        style={style}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        sizes={sizes}
        {...rest}
      />
    )
  }

  return (
    <picture>
      <source srcSet={info.srcset ?? info.webp} type="image/webp" sizes={sizes} />
      <img
        src={src}
        alt={alt}
        className={className}
        style={style}
        width={info.width}
        height={info.height}
        loading={loading}
        decoding="async"
        fetchPriority={fetchPriority}
        sizes={sizes}
        {...rest}
      />
    </picture>
  )
}
