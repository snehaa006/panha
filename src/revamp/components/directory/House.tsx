import { useEffect, useRef, type CSSProperties } from 'react'
import { useInView } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { buddiesPage } from '@/directory/content'
import ProfilePhoto from '@/directory/ProfilePhoto'
import { APP_DOWNLOAD_URL } from '@/lib/constants'
import type { BuddyProfile } from '@/lib/types'
import { tidyBio } from '@/profile/content'
import SiteLink from '@/shared/SiteLink'
import { art } from '../../assets'

const { card } = buddiesPage
const paints = ['#f2bd8e', '#a5cfc0', '#f7dfa4', '#efb9aa']

interface HouseProps {
  number: number
  residents: BuddyProfile[]
  isOpen: boolean
  onArrive: () => void
}

/** One house of the street. Its shutters open the first time it comes into view. */
export default function House({ number, residents, isOpen, onArrive }: HouseProps) {
  const ref = useRef<HTMLUListElement>(null)
  const isSeen = useInView(ref, { once: true, amount: 0.08 })
  useEffect(() => {
    if (isSeen && number === 0) onArrive()
  }, [isSeen, number, onArrive])

  return (
    <section className="rv-row-house" style={{ '--paint': paints[number % paints.length] } as CSSProperties}>
      <ul ref={ref} className={isSeen || (isOpen && number === 0) ? 'is-awake' : ''}>
        {residents.map((buddy, index) => (
          <li key={buddy.id} style={{ '--order': index % 4 } as CSSProperties}>
            <div className="rv-window">
              <ProfilePhoto
                className="rv-window-photo"
                profile={buddy}
                alt={`${buddy.full_name} – Panha Trained Peer Listener Buddy`}
                loading={number === 0 && index < 4 ? 'eager' : 'lazy'}
              />
              <img className="rv-window-frame" src={art('window-frame')} alt="" loading="lazy" />
              <img className="rv-shutter rv-shutter-left" src={art('shutter-left')} alt="" loading="lazy" />
              <img className="rv-shutter rv-shutter-right" src={art('shutter-right')} alt="" loading="lazy" />
            </div>
            <h2>{buddy.full_name}</h2>
            <p className="rv-role">
              {card.role}{' '}
              <span className={buddy.is_online ? 'rv-live' : ''}>
                {buddy.is_online ? card.live : card.offline}
              </span>
            </p>
            <p className="rv-resident-bio">{tidyBio(buddy.short_bio)}</p>
            <div className="rv-actions">
              <Button asChild className="rv-btn rv-btn-small">
                <SiteLink href={APP_DOWNLOAD_URL}>{card.talk}</SiteLink>
              </Button>
              {/* Its hit area covers the window as well. */}
              <SiteLink
                className="rv-link"
                href={`https://www.panhacare.com/${buddy.slug}`}
                aria-label={`View ${buddy.full_name}'s profile`}
              >
                {card.profile}
              </SiteLink>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
