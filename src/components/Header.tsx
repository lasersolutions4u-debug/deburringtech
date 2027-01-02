import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { nav } from '../data/site'
import { isProductsPath, scrollToQuoteForm } from '../lib/quote'
import { Logo } from './Logo'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const onProducts = isProductsPath(pathname)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  function onQuoteClick() {
    setOpen(false)
    if (!onProducts) return
    window.history.replaceState(null, '', '/products/#quote')
    scrollToQuoteForm()
  }

  const quoteCta = onProducts ? (
    <a href="#quote" className="btn btn-primary nav-cta-mobile" onClick={onQuoteClick}>
      Get a quote
    </a>
  ) : (
    <Link to="/contact#quote" className="btn btn-primary nav-cta-mobile" onClick={() => setOpen(false)}>
      Get a quote
    </Link>
  )

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className={`nav${open ? ' open' : ''}`} aria-label="Primary">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          {quoteCta}
        </nav>

        {onProducts ? (
          <a href="#quote" className="btn btn-primary header-cta" onClick={onQuoteClick}>
            Get a quote
          </a>
        ) : (
          <Link to="/contact#quote" className="btn btn-primary header-cta">
            Get a quote
          </Link>
        )}

        <button
          type="button"
          className={`menu-toggle${open ? ' is-open' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
      {open ? <button type="button" className="nav-backdrop" aria-label="Close menu" onClick={() => setOpen(false)} /> : null}
    </header>
  )
}
