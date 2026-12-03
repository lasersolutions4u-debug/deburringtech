import { useEffect } from 'react'

type JsonLdProps = {
  id: string
  data: Record<string, unknown> | Record<string, unknown>[]
}

/** Injects / updates a JSON-LD script in document head for SEO + GEO parsers. */
export function JsonLd({ id, data }: JsonLdProps) {
  useEffect(() => {
    const scriptId = `jsonld-${id}`
    let el = document.getElementById(scriptId) as HTMLScriptElement | null
    if (!el) {
      el = document.createElement('script')
      el.type = 'application/ld+json'
      el.id = scriptId
      document.head.appendChild(el)
    }
    el.textContent = JSON.stringify(data)
    return () => {
      el?.remove()
    }
  }, [id, data])

  return null
}
