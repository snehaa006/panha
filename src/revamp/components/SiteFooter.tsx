import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { joinNewsletter } from '@/lib/home-forms'
import { art, frames } from '../assets'
import { footer, hero } from '@/shared/content'
import { StoreLinks } from './AppRiver'
import PaintedEdge from './PaintedEdge'
import SiteLink from '@/shared/SiteLink'

/** Where in the town the lights come on, in order: [left %, top %, delay]. */
const lamps = [
  [52, 72, 0],
  [22, 66, 0.1],
  [80, 60, 0.18],
  [6, 80, 0.3],
  [94, 80, 0.38],
]

/** Night again, as in the opening scene, but this time the windows light up one after another. */
export default function SiteFooter() {
  const townRef = useRef<HTMLDivElement>(null)
  const isCalm = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: townRef, offset: ['start 0.8', 'end 0.7'] })
  const maskImage = useTransform(scrollYProgress, (progress) =>
    lamps
      .map(([left, top, delay]) => {
        const reach = Math.max(0, progress - delay) * 62
        return `radial-gradient(circle at ${left}% ${top}%, #000 ${reach * 0.72}%, transparent ${reach}%)`
      })
      .join(','),
  )

  return (
    <footer className="rv-footer">
      <div ref={townRef} className="rv-town" aria-hidden="true">
        <img src={frames('sky-night')[0]} alt="" />
        <img src={art('city-night')} alt="" />
        <motion.img
          src={art('city-lit')}
          alt=""
          style={isCalm ? undefined : { maskImage, WebkitMaskImage: maskImage }}
        />
        <PaintedEdge side="top" variant={2} />
      </div>
      <div className="rv-wrap rv-footer-body">
        <div className="rv-footer-main">
          <div className="rv-newsletter">
            <SiteLink className="rv-wordmark" href="https://www.panhacare.com/">
              {hero.brand}
            </SiteLink>
            <p>{footer.newsletter}</p>
            <form onSubmit={joinNewsletter}>
              <Label htmlFor="rv-newsletter">{footer.emailLabel}</Label>
              <div>
                <Input
                  id="rv-newsletter"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={footer.emailPlaceholder}
                />
                <Button type="submit" className="rv-btn rv-btn-light">
                  {footer.subscribe}
                </Button>
              </div>
              <small>{footer.privacy}</small>
            </form>
          </div>
          {footer.columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h3>{column.title}</h3>
              {column.links.map((link) => (
                <SiteLink key={link.label} href={link.href}>
                  {link.label}
                </SiteLink>
              ))}
            </nav>
          ))}
        </div>
        <div className="rv-footer-row">
          <nav className="rv-guides" aria-label={footer.guides.title}>
            <h3>{footer.guides.title}</h3>
            {footer.guides.links.map((link) => (
              <SiteLink key={link.label} href={link.href}>
                {link.label}
              </SiteLink>
            ))}
          </nav>
          <div className="rv-footer-app">
            <h3>{footer.appTitle}</h3>
            <StoreLinks stores={footer.stores} />
            <p>
              {footer.emailPrefix} <SiteLink href={footer.email.href}>{footer.email.label}</SiteLink>
            </p>
          </div>
        </div>
        <div className="rv-footer-end">
          <p>{footer.legal}</p>
          <div>
            {footer.social.map((link) => (
              <SiteLink key={link.label} href={link.href}>
                {link.label}
              </SiteLink>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
