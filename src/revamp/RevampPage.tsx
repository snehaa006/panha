import { Toaster } from 'sonner'
import Seo from '@/components/common/Seo'
import { useBodyClass } from '@/hooks/useBodyClass'
import { useScrollToLocation } from '@/hooks/useScrollToLocation'
import './revamp.css'
import AppRiver from './components/AppRiver'
import Benefits from './components/Benefits'
import Buddies from './components/Buddies'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Press from './components/Press'
import Reviews from './components/Reviews'
import Services from './components/Services'
import SiteFooter from './components/SiteFooter'
import SiteHeader from './components/SiteHeader'
import Stats from './components/Stats'
import Stories from './components/Stories'
import WhatsAppPill from './components/WhatsAppPill'

export default function RevampPage() {
  useScrollToLocation()
  useBodyClass('rv-body')

  return (
    <div className="rv">
      <Seo />
      <Toaster />
      <SiteHeader />
      <main>
        <Hero />
        <Stats />
        <Stories />
        <Buddies />
        <Press />
        <Services />
        <Benefits />
        <Reviews />
        <AppRiver />
        <Contact />
      </main>
      <SiteFooter />
      <WhatsAppPill />
    </div>
  )
}
