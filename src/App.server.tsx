import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { About } from './pages/About'
import { Advantages } from './pages/Advantages'
import { Applications } from './pages/Applications'
import { Blog } from './pages/Blog'
import { BlogPost } from './pages/BlogPost'
import { Contact } from './pages/Contact'
import { ChooseSeries } from './pages/guides/ChooseSeries'
import { LaserPlasmaCutParts } from './pages/guides/LaserPlasmaCutParts'
import { MagneticVsVacuum } from './pages/guides/MagneticVsVacuum'
import { WetVsDryDust } from './pages/guides/WetVsDryDust'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Privacy } from './pages/Privacy'
import { ProductDetail } from './pages/ProductDetail'
import { Products } from './pages/Products'
import { Terms } from './pages/Terms'
import { WetDustCollector } from './pages/WetDustCollector'

/** Eager route tree for prerender. Client App lazy-loads non-landing pages. */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
        <Route path="products/wet-dust-collector" element={<WetDustCollector />} />
        <Route path="products/:id" element={<ProductDetail />} />
        <Route path="advantages" element={<Advantages />} />
        <Route path="applications" element={<Applications />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogPost />} />
        <Route path="about" element={<About />} />
        <Route path="factory" element={<Navigate to="/about" replace />} />
        <Route path="contact" element={<Contact />} />
        <Route path="guides/magnetic-vs-vacuum" element={<MagneticVsVacuum />} />
        <Route path="guides/wet-vs-dry-dust" element={<WetVsDryDust />} />
        <Route path="guides/laser-plasma-cut-parts" element={<LaserPlasmaCutParts />} />
        <Route path="guides/choose-series" element={<ChooseSeries />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
