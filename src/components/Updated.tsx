/** Visible freshness signal for SEO / GEO. */
export function Updated({ date }: { date: string }) {
  const formatted = new Intl.DateTimeFormat('en', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))

  return (
    <p className="updated-stamp">
      Last updated: <time dateTime={date}>{formatted}</time>
    </p>
  )
}
