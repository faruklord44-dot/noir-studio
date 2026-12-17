import { AnnouncementBar } from '@/components/announcement-bar'
import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { FeaturedProducts } from '@/components/featured-products'
import { TrustBadges } from '@/components/trust-badges'
import { Faq } from '@/components/faq'
import { Lookbook } from '@/components/lookbook'
import { Reviews } from '@/components/reviews'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <Hero />
        <TrustBadges />
        <FeaturedProducts />
        <Lookbook />
        <Reviews />
        <Faq />
      </main>
      <SiteFooter />
    </>
  )
}
