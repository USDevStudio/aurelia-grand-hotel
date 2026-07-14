import { SiteProvider } from '@/components/site-provider'
import { LoadingScreen } from '@/components/loading-screen'
import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Rooms } from '@/components/rooms'
import { Restaurant } from '@/components/restaurant'
import { Wellness } from '@/components/wellness'
import { Beach } from '@/components/beach'
import { Gallery } from '@/components/gallery'
import { Reviews } from '@/components/reviews'
import { Location } from '@/components/location'
import { Faq } from '@/components/faq'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { BackToTop } from '@/components/back-to-top'

export default function Page() {
  return (
    <SiteProvider>
      <LoadingScreen />
      <Navbar />
      <main className="overflow-x-hidden">
        <Hero />
        <About />
        <Rooms />
        <Restaurant />
        <Wellness />
        <Beach />
        <Gallery />
        <Reviews />
        <Location />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </SiteProvider>
  )
}
