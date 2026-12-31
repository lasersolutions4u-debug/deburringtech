import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { PageMeta } from '../components/PageMeta'
import { QuoteClose } from '../components/QuoteClose'
import { blogPosts, buyerGuides } from '../data/blog'

export function Blog() {
  const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <>
      <PageMeta
        title="Deburring Process Notes"
        description="Process notes on deburring laser-cut and flame-cut sheet metal. Buyer guides for series, table type, and dust collection stay on their own pages."
        path="/blog"
      />

      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Blog' },
            ]}
          />
          <div className="eyebrow">Blog</div>
          <h1>Deburring process notes</h1>
          <p>
            Articles on cutting residue, edge finish, and shop questions will appear here.
            Buying decisions stay in the four buyer guides below.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Articles</div>
            <h2>Latest notes</h2>
            <p>Process and application articles, newest first.</p>
          </div>

          {posts.length === 0 ? (
            <div className="blog-empty">
              <h3>No articles published yet</h3>
              <p>
                This listing is ready for process notes. Until the first article is published,
                use the buyer guides for series choice, cut-part finishing, table type, and
                dust collection.
              </p>
              <div className="btn-group">
                <Link to="/guides/choose-series" className="btn btn-ghost">
                  Open a buyer guide
                </Link>
                <Link to="/contact#quote" className="btn btn-primary">
                  Get a quote
                </Link>
              </div>
            </div>
          ) : (
            <div className="blog-list">
              {posts.map((post) => (
                <article className="blog-card" key={post.slug}>
                  <div className="blog-card-meta">
                    <time dateTime={post.date}>{post.date}</time>
                    <span>{post.topic}</span>
                  </div>
                  <h3>
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p>{post.summary}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Guides</div>
            <h2>Buyer guides</h2>
            <p>Structured answers for series choice, cut parts, hold-down, and dust collection.</p>
          </div>
          <div className="guide-link-grid">
            {buyerGuides.map((guide) => (
              <Link to={guide.to} className="guide-link" key={guide.to}>
                <span className="eyebrow">{guide.index}</span>
                <strong>{guide.title}</strong>
                <span>{guide.summary}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <QuoteClose />
    </>
  )
}
