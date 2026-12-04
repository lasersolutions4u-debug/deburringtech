import type { ImgHTMLAttributes } from 'react'
import imageMeta from '../data/imageMeta.json'

type Meta = { webp: string; width: number; height: number }
const meta = imageMeta as Record<string, Meta>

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
export function OptimizedImage({ src, alt = '', priority = false, className, style, ...rest }: Props) {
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
        {...rest}
      />
    )
  }

  return (
    <picture>
      <source srcSet={info.webp} type="image/webp" />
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
        {...rest}
      />
    </picture>
  )
}
