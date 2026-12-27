import { Languages, Lock, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { BuddyProfile as Buddy } from '@/lib/types'
import { getBuddyCopy } from '@/profile/content'
import { art } from '../../assets'
import Heading from '../Heading'
import SiteLink from '@/shared/SiteLink'
import Arrival from './Arrival'
import Farewell from './Farewell'
import GalleryWall from './GalleryWall'
import Picture from './Picture'
import Questions from './Questions'

const connectPictures = ['connect-call', 'connect-chat', 'connect-video']
const pledgePictures = ['benefit-letter', 'benefit-door', 'benefit-plant']

export default function BuddyProfile({ profile }: { profile: Buddy }) {
  const copy = getBuddyCopy(profile)
  return (
    <>
      <Arrival copy={copy}>
        <ul className="rv-arrival-facts">
          <li>
            <Languages size="1.1875rem" />
            {copy.languages}
          </li>
          <li>
            <Sparkles size="1.1875rem" />
            {copy.offer}
          </li>
          <li>
            <Lock size="1.1875rem" />
            {copy.privacy}
          </li>
        </ul>
        <div className="rv-actions">
          <Button asChild className="rv-btn">
            <SiteLink href={copy.appUrl}>{copy.cta}</SiteLink>
          </Button>
          <small>{copy.ctaNote}</small>
        </div>
      </Arrival>

      <section className="rv-talk" style={{ backgroundImage: `url(${art('sky-night-1')})` }}>
        <Heading>{copy.topics.title}</Heading>
        <p className="rv-lead">{copy.topics.text}</p>
        <ul className="rv-hand">
          {copy.topics.items.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </section>

      <section className="rv-section rv-wrap">
        <header className="rv-profile-head">
          <Heading>{copy.connect.title}</Heading>
          <p>{copy.connect.text}</p>
        </header>
        <ul className="rv-connect">
          {copy.connect.items.map((way, index) => (
            <li key={way.title}>
              <Picture name={connectPictures[index]}>
                {index === 0 && <span className="rv-tag">{copy.connect.recommended}</span>}
              </Picture>
              <div>
                <h3>{way.title}</h3>
                <p>{way.text}</p>
                <Button asChild className="rv-btn">
                  <SiteLink href={copy.appUrl}>{way.cta}</SiteLink>
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <GalleryWall title={copy.pledge.title}>
        {copy.pledge.items.map((promise, index) => (
          <li key={promise}>
            <SiteLink href={copy.appUrl}>
              <Picture name={pledgePictures[index]} isHung />
              <h3>{promise}</h3>
            </SiteLink>
          </li>
        ))}
      </GalleryWall>

      <Questions copy={copy.faq} />
      <Farewell
        copy={copy}
        action={
          <Button asChild className="rv-btn rv-btn-small">
            <SiteLink href={copy.appUrl}>{copy.bar.cta}</SiteLink>
          </Button>
        }
      />
    </>
  )
}
