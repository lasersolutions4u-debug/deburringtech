import { Link } from 'react-router-dom'
import { mailtoLink, site, whatsappLink } from '../data/site'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>
              Industrial deburring, edge rounding, drawing, and slag knock-off systems for
              laser-cut and flame-cut sheet metal — engineered in Jinan for global fabs.
            </p>
          </div>

          <div className="footer-col">
            <h3>Explore</h3>
            <Link to="/products">Product series</Link>
            <Link to="/advantages">Advantages</Link>
            <Link to="/applications">Applications</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">FAQ & contact</Link>
          </div>

          <div className="footer-col">
            <h3>Guides</h3>
            <Link to="/guides/laser-plasma-cut-parts">Laser and plasma cut parts</Link>
            <Link to="/guides/choose-series">Choose a series</Link>
            <Link to="/guides/magnetic-vs-vacuum">Magnetic vs vacuum</Link>
            <Link to="/guides/wet-vs-dry-dust">Wet vs dry dust</Link>
          </div>

          <div className="footer-col">
            <h3>Contact</h3>
            <a href={mailtoLink}>{site.email}</a>
            <a href={whatsappLink} target="_blank" rel="noreferrer">
              WhatsApp {site.whatsappDisplay}
            </a>
            <p>{site.address}</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            <a href={site.companyUrl}>{site.legalName}</a>
            {' · '}
            {site.brand} · {site.domain}
          </span>
          <span>
            <Link to="/privacy">Privacy</Link>
            {' · '}
            <Link to="/terms">Terms</Link>
            {' · '}
            <a href="/llms.txt">llms.txt</a>
            {' · '}
            <a href="/sitemap.xml">Sitemap</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
