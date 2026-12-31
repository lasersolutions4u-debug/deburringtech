import { Link, useParams } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { MarkdownBody } from '../components/MarkdownBody'
import { PageMeta } from '../components/PageMeta'
import { QuoteClose } from '../components/QuoteClose'
import { Updated } from '../components/Updated'
import { getBlogPost } from '../data/blog'
import { NotFound } from './NotFound'

export function BlogPost() {
  const { slug } = useParams()
  const post = slug ? getBlogPost(slug) : undefined

  if (!post) return <NotFound />

  return (
    <>
      <PageMeta
        title={post.title}
        description={post.summary}
        path={`/blog/${post.slug}`}
        type="article"
      />

      <section className="page-hero">
        <div className="container narrow">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Blog', path: '/blog' },
              { label: post.title },
            ]}
          />
          <div className="eyebrow">Blog</div>
          <h1>{post.title}</h1>
          <Updated date={post.date} />
        </div>
      </section>

      <section className="section">
        <div className="container narrow prose">
          <MarkdownBody markdown={post.body} />
          <div className="btn-group" style={{ marginTop: '1.75rem' }}>
            <Link to="/contact#quote" className="btn btn-primary">
              Get a quote
            </Link>
            <Link to="/blog" className="btn btn-ghost">
              Back to blog
            </Link>
          </div>
        </div>
      </section>

      <QuoteClose />
    </>
  )
}
