import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Products } from './pages/Products'
import { routeLoaders } from './routeLoaders'

const Home = lazy(() => routeLoaders.home().then((module) => ({ default: module.Home })))
const ProductDetail = lazy(() =>
  routeLoaders.productDetail().then((module) => ({ default: module.ProductDetail })),
)
const WetDustCollector = lazy(() =>
  routeLoaders.wetDustCollector().then((module) => ({ default: module.WetDustCollector })),
)
const Advantages = lazy(() =>
  routeLoaders.advantages().then((module) => ({ default: module.Advantages })),
)
const Applications = lazy(() =>
  routeLoaders.applications().then((module) => ({ default: module.Applications })),
)
const Blog = lazy(() => routeLoaders.blog().then((module) => ({ default: module.Blog })))
const BlogPost = lazy(() =>
  routeLoaders.blogPost().then((module) => ({ default: module.BlogPost })),
)
const About = lazy(() => routeLoaders.about().then((module) => ({ default: module.About })))
const Contact = lazy(() => routeLoaders.contact().then((module) => ({ default: module.Contact })))
const MagneticVsVacuum = lazy(() =>
  routeLoaders.magneticVsVacuum().then((module) => ({ default: module.MagneticVsVacuum })),
)
const WetVsDryDust = lazy(() =>
  routeLoaders.wetVsDryDust().then((module) => ({ default: module.WetVsDryDust })),
)
const LaserPlasmaCutParts = lazy(() =>
  routeLoaders.laserPlasmaCutParts().then((module) => ({ default: module.LaserPlasmaCutParts })),
)
const ChooseSeries = lazy(() =>
  routeLoaders.chooseSeries().then((module) => ({ default: module.ChooseSeries })),
)
const Privacy = lazy(() => routeLoaders.privacy().then((module) => ({ default: module.Privacy })))
const Terms = lazy(() => routeLoaders.terms().then((module) => ({ default: module.Terms })))
const NotFound = lazy(() =>
  routeLoaders.notFound().then((module) => ({ default: module.NotFound })),
)

export default function App() {
  return (
    <Suspense fallback={null}>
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
    </Suspense>
  )
}
