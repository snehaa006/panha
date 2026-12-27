import { useRef, useState, type CSSProperties } from 'react'
import { useInView } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { art } from '../assets'
import { buddies } from '@/shared/content'
import { photo } from '@/shared/images'
import Heading from './Heading'
import SiteLink from '@/shared/SiteLink'

/** A house front with a buddy at every window. Choosing a window opens it and introduces the person. */
export default function Buddies() {
  const [selected, setSelected] = useState(0)
  const houseRef = useRef<HTMLUListElement>(null)
  const isAwake = useInView(houseRef, { once: true, amount: 0.35 })

  return (
    <section className="rv-section rv-wrap rv-buddies">
      <div className="rv-buddies-copy">
        <div className="rv-buddies-title">
          <Heading>{buddies.title}</Heading>
          <SiteLink className="rv-link" href={buddies.viewAll.href}>
            {buddies.viewAll.label}
          </SiteLink>
        </div>
        <div className="rv-swap" aria-live="polite">
          {buddies.items.map((buddy, index) => (
            <article
              key={buddy.slug}
              className={index === selected ? 'is-active' : ''}
              inert={index !== selected}
            >
              <h3>{buddy.name}</h3>
              <p className="rv-role">
                {buddy.role} <span className="rv-live">{buddy.status}</span>
              </p>
              <p className="rv-bio">{buddy.bio}</p>
              <div className="rv-actions">
                <Button asChild className="rv-btn">
                  <SiteLink href={buddy.talk.href}>{buddy.talk.label}</SiteLink>
                </Button>
                <SiteLink className="rv-link" href={buddy.profile.href}>
                  {buddy.profile.label}
                </SiteLink>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="rv-house">
        <ul ref={houseRef} className={isAwake ? 'is-awake' : ''}>
          {buddies.items.map((buddy, index) => (
            <li key={buddy.slug} style={{ '--order': index } as CSSProperties}>
              <button type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>
                <span className="rv-window">
                  <img className="rv-window-photo" src={photo(`buddy-${buddy.slug}`)} alt={buddy.alt} />
                  <img className="rv-window-frame" src={art('window-frame')} alt="" />
                  <img className="rv-shutter rv-shutter-left" src={art('shutter-left')} alt="" />
                  <img className="rv-shutter rv-shutter-right" src={art('shutter-right')} alt="" />
                </span>
                <span className="rv-window-name" aria-hidden="true">
                  {buddy.name}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
