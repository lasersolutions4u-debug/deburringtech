import { Outlet } from 'react-router-dom'
import { organizationSchema, websiteSchema } from '../data/schema'
import { Footer } from './Footer'
import { Header } from './Header'
import { JsonLd } from './JsonLd'
import { ScrollToTop } from './ScrollToTop'
import { PhoneFloat } from './PhoneFloat'
import { WhatsAppFloat } from './WhatsAppFloat'

export function Layout() {
  return (
    <>
      <JsonLd id="organization" data={organizationSchema} />
      <JsonLd id="website" data={websiteSchema} />
      <ScrollToTop />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <PhoneFloat />
      <WhatsAppFloat />
    </>
  )
}
