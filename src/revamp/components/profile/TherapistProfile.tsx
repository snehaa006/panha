import { useState } from 'react'
import { Check } from 'lucide-react'
import { BookingDialog } from '@/components/booking/BookingDialog'
import { Button } from '@/components/ui/button'
import type { TherapistProfile as Therapist } from '@/lib/types'
import { getTherapistCopy } from '@/profile/content'
import Heading from '../Heading'
import SiteLink from '@/shared/SiteLink'
import Arrival from './Arrival'
import Farewell from './Farewell'
import GalleryWall from './GalleryWall'
import Picture from './Picture'
import Questions from './Questions'

/** Specialties listed before the rest folds behind a "+N more". */
const VISIBLE_SPECIALTIES = 6

export default function TherapistProfile({ profile }: { profile: Therapist }) {
  const copy = getTherapistCopy(profile)
  const [areAllShown, setAreAllShown] = useState(false)
  const [openQuestion, setOpenQuestion] = useState('')
  const specialties = areAllShown ? copy.specialties : copy.specialties.slice(0, VISIBLE_SPECIALTIES)
  const hiddenCount = copy.specialties.length - specialties.length
  const { honours, degree } = copy.credentials

  const booking = { therapist: profile, initialSessionType: 'audio_call', className: 'rv bk' } as const

  const showHowTherapyWorks = () => {
    setOpenQuestion(copy.faq.items[0].q)
    document.getElementById('therapy-faq')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Arrival copy={copy}>
        <ul className="rv-specialties">
          {specialties.map((specialty) => (
            <li key={specialty}>{specialty}</li>
          ))}
          {hiddenCount > 0 && (
            <li>
              <button type="button" onClick={() => setAreAllShown(true)}>
                +{hiddenCount} more
              </button>
            </li>
          )}
        </ul>
        {copy.highlight && <p className="rv-highlight">{copy.highlight}</p>}
        <div className="rv-actions">
          <BookingDialog {...booking} trigger={<Button className="rv-btn">{copy.book}</Button>} />
          <Button asChild className="rv-btn rv-btn-outline">
            <SiteLink href={copy.appUrl}>{copy.instant}</SiteLink>
          </Button>
          <small>{copy.ctaNote}</small>
        </div>
      </Arrival>

      <dl className="rv-wrap rv-facts">
        {copy.facts.map((fact) => (
          <div key={fact.label}>
            <dd>{fact.value}</dd>
            <dt>{fact.label}</dt>
          </div>
        ))}
        {copy.details.map((detail) => (
          <div key={detail.label} className="is-text">
            <dt>{detail.label}</dt>
            <dd>{detail.value}</dd>
          </div>
        ))}
      </dl>

      <section className="rv-section rv-wrap rv-recommended">
        <Picture name="service-room" />
        <div>
          <Heading>{copy.recommended.title}</Heading>
          <ul>
            {copy.recommended.items.map((item) => (
              <li key={item}>
                <Check size="1.25rem" strokeWidth={2.4} />
                {item}
              </li>
            ))}
          </ul>
          <BookingDialog {...booking} trigger={<Button className="rv-btn">{copy.recommended.cta}</Button>} />
        </div>
      </section>

      <section className="rv-section rv-wrap">
        <ul className="rv-credentials">
          <li>
            <Picture name="credential-medal" />
            <h3>{honours.title}</h3>
            {honours.items.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </li>
          <li>
            <Picture name="credential-books" />
            <h3>
              {degree.titles.map((title) => (
                <span key={title}>{title}</span>
              ))}
            </h3>
            <p>{degree.text}</p>
            <p>{degree.specialties}</p>
          </li>
        </ul>
      </section>

      <GalleryWall title={copy.paths.title} text={copy.paths.text}>
        <li>
          <BookingDialog
            {...booking}
            trigger={
              <button type="button">
                <Picture name="benefit-door" isHung />
                <h3>{copy.paths.first}</h3>
              </button>
            }
          />
        </li>
        <li>
          <BookingDialog
            {...booking}
            trigger={
              <button type="button">
                <Picture name="benefit-plant" isHung />
                <h3>{copy.paths.followUp}</h3>
              </button>
            }
          />
        </li>
        <li>
          <button type="button" onClick={showHowTherapyWorks}>
            <Picture name="benefit-letter" isHung />
            <h3>{copy.paths.learn}</h3>
          </button>
        </li>
      </GalleryWall>

      <Questions id="therapy-faq" copy={copy.faq} open={openQuestion} onOpenChange={setOpenQuestion} />

      <section className="rv-section rv-wrap rv-therapy-benefits">
        <div>
          <Heading>{copy.benefits.title}</Heading>
          <p className="rv-lead">{copy.benefits.text}</p>
        </div>
        <ul>
          {copy.benefits.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <Farewell
        copy={copy}
        action={
          <BookingDialog
            {...booking}
            trigger={<Button className="rv-btn rv-btn-small">{copy.bar.cta}</Button>}
          />
        }
      />
    </>
  )
}
