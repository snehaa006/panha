import { useState } from 'react'
import { useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu } from 'lucide-react'
import { useLocation } from 'react-router'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import logo from '@/shared/images/logo.svg'
import { download, nav } from '@/shared/content'
import SiteLink from '@/shared/SiteLink'

export function Logo() {
  return (
    <SiteLink className="rv-logo" href="https://www.panhacare.com/">
      <img src={logo} alt="Panha logo" width={30} height={34} />
      Panha
    </SiteLink>
  )
}

interface SiteHeaderProps {
  /** Label of the menu entry this page belongs to. */
  current?: string
}

export default function SiteHeader({ current = 'Home' }: SiteHeaderProps) {
  const { pathname } = useLocation()
  const getAriaCurrent = (link: (typeof nav)[number]) =>
    link.label === current ? (link.href.endsWith(pathname) ? 'page' : true) : undefined
  const { scrollY } = useScroll()
  const [mode, setMode] = useState<'night' | 'dawn' | 'page'>(current === 'Home' ? 'night' : 'dawn')
  const [isTucked, setIsTucked] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const hero = document.getElementById('rv-hero')
    const heroEnd = hero ? hero.offsetHeight - window.innerHeight : 0
    if (!hero) setMode(y > 8 ? 'page' : 'dawn')
    else setMode(y > heroEnd + window.innerHeight - 90 ? 'page' : y > heroEnd * 0.43 ? 'dawn' : 'night')
    // Step aside while reading down the page, come back on the way up.
    const previous = scrollY.getPrevious() ?? 0
    if (Math.abs(y - previous) > 4) setIsTucked(y > previous && y > heroEnd)
  })

  return (
    <header className={`rv-header is-${mode} ${isTucked ? 'is-tucked' : ''}`}>
      <div className="rv-wrap rv-bar">
        <Logo />
        <nav aria-label="Main" className="rv-nav">
          {nav.map((link) => (
            <SiteLink key={link.label} href={link.href} aria-current={getAriaCurrent(link)}>
              {link.label}
            </SiteLink>
          ))}
        </nav>
        <Button asChild className="rv-btn rv-btn-small">
          <SiteLink href={download.href}>{download.label}</SiteLink>
        </Button>
        <Sheet>
          <SheetTrigger className="rv-menu-button" aria-label="Menu">
            <Menu size="1.625rem" strokeWidth={1.8} />
          </SheetTrigger>
          <SheetContent side="top" className="rv rv-sheet">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <SheetDescription className="sr-only">Main</SheetDescription>
            <nav aria-label="Main">
              {nav.map((link) => (
                <SiteLink key={link.label} href={link.href}>
                  {link.label}
                </SiteLink>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
