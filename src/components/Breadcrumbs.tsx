import { Link } from 'react-router-dom'
import { JsonLd } from './JsonLd'
import { absoluteUrl } from '../data/site'

export type Crumb = { label: string; path?: string }

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      ...(item.path ? { item: absoluteUrl(item.path) } : {}),
    })),
  }

  return (
    <>
      <JsonLd id="breadcrumbs" data={schema} />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <ol>
          {items.map((item, i) => {
            const last = i === items.length - 1
            return (
              <li key={`${item.label}-${i}`}>
                {last || !item.path ? (
                  <span aria-current={last ? 'page' : undefined}>{item.label}</span>
                ) : (
                  <Link to={item.path}>{item.label}</Link>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}
