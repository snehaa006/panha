import type { ReactNode } from 'react'
import { Toaster } from 'sonner'
import Seo from '@/components/common/Seo'
import { useBodyClass } from '@/hooks/useBodyClass'
import { useScrollToLocation } from '@/hooks/useScrollToLocation'
import '../revamp.css'
import SiteFooter from './SiteFooter'
import SiteHeader from './SiteHeader'
import WhatsAppPill from './WhatsAppPill'

/** What surrounds every full page of this design. */
export default function Shell({ current, children }: { current?: string; children: ReactNode }) {
  useScrollToLocation()
  useBodyClass('rv-body')
  return (
    <div className="rv">
      <Seo />
      <Toaster />
      <SiteHeader current={current} />
      <main>{children}</main>
      <SiteFooter />
      <WhatsAppPill />
    </div>
  )
}
