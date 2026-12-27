import { BadgeCheck, CalendarDays, Languages, ShieldCheck } from 'lucide-react'
import { BookingDialog } from '@/components/booking/BookingDialog'
import { Button } from '@/components/ui/button'
import { therapists } from '@/data/profiles'
import { therapistsPage as copy } from '@/directory/content'
import Choices from '@/directory/Choices'
import PeopleSwitch from '@/directory/PeopleSwitch'
import ProfilePhoto from '@/directory/ProfilePhoto'
import SearchField from '@/directory/SearchField'
import SelectField from '@/directory/SelectField'
import { concerns, languages, sortOptions, useTherapistSearch } from '@/directory/useTherapistSearch'
import type { NextSlot } from '@/lib/schedule'
import type { TherapistProfile } from '@/lib/types'
import { getSessionCount } from '@/profile/content'
import '@/profile/booking.css'
import SiteLink from '@/shared/SiteLink'
import './revamp.css'
import './directory.css'
import { art } from './assets'
import Guide from './components/directory/Guide'
import Heading from './components/Heading'
import PaintedEdge from './components/PaintedEdge'
import Picture from './components/profile/Picture'
import Shell from './components/Shell'

const { card } = copy
const VISIBLE_SPECIALTIES = 3
const concernOptions = concerns.map((concern) => ({ value: concern, label: concern }))
const languageOptions = languages.map((language) => ({
  value: language,
  label: language === 'All' ? copy.allLanguages : language,
}))

function Portrait({ therapist, nextSlot }: { therapist: TherapistProfile; nextSlot: NextSlot | null }) {
  const { specialties } = therapist
  return (
    <li>
      <span className="rv-painting">
        <svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M22 20 50 1 78 20" vectorEffect="non-scaling-stroke" />
        </svg>
        <ProfilePhoto
          profile={therapist}
          alt={`${therapist.full_name} – ${therapist.title} on Panha`}
          loading="lazy"
        />
      </span>
      <div>
        <h3>
          {therapist.full_name}
          <BadgeCheck size="1.375rem" strokeWidth={1.8} aria-label="Verified Psychologist" />
        </h3>
        <p className="rv-hand">{therapist.title}</p>
        <p className="rv-portrait-years">
          <b>{therapist.experienceYears}</b>
          <b>{getSessionCount(therapist, card.sessions)}</b>
        </p>
        <p className="rv-portrait-line">
          <Languages size="1.125rem" />
          {therapist.languages.join(' • ')}
        </p>
        <ul className="rv-specialties">
          {specialties.slice(0, VISIBLE_SPECIALTIES).map((specialty) => (
            <li key={specialty}>{specialty}</li>
          ))}
          {specialties.length > VISIBLE_SPECIALTIES && <li>+{specialties.length - VISIBLE_SPECIALTIES}</li>}
        </ul>
        <p className="rv-resident-bio">{therapist.short_bio}</p>
        <p className="rv-portrait-line">
          <CalendarDays size="1.125rem" />
          <b>{nextSlot?.label ?? card.noSlot}</b>
        </p>
        <p className="rv-portrait-line">
          <ShieldCheck size="1.125rem" />
          {card.privacy}
        </p>
        <div className="rv-actions">
          <BookingDialog
            therapist={therapist}
            className="rv bk"
            trigger={<Button className="rv-btn rv-btn-small">{card.book}</Button>}
          />
          <SiteLink className="rv-link" href={`https://www.panhacare.com/${therapist.slug}`}>
            {card.profile}
          </SiteLink>
        </div>
      </div>
    </li>
  )
}

/** The counselling room at the top, and below it a gallery wall hung with everybody's portrait. */
export default function TherapistsPage() {
  const search = useTherapistSearch(therapists)
  return (
    <Shell current="Therapist">
      <section className="rv-consulting">
        <div>
          <PeopleSwitch copy={copy.switch} to="/buddies" />
          <h1>{copy.title}</h1>
          <p className="rv-lead">{copy.text}</p>
          <SearchField label={copy.search} value={search.query} onChange={search.setQuery} />
        </div>
        <div className="rv-consulting-room" style={{ backgroundImage: `url(${art('service-room')})` }}>
          <PaintedEdge side="bottom" variant={2} />
        </div>
      </section>
      <div className="rv-wrap rv-filters">
        <Choices
          label={copy.topic}
          options={concernOptions}
          value={search.concern}
          onChange={search.setConcern}
        />
        <div>
          <SelectField
            label={copy.language}
            options={languageOptions}
            value={search.language}
            onChange={search.setLanguage}
          />
          <SelectField
            label={copy.sort}
            options={sortOptions}
            value={search.sortBy}
            onChange={search.setSortBy}
          />
          {search.isFiltered && (
            <button type="button" className="rv-link" onClick={search.reset}>
              {copy.clear}
            </button>
          )}
        </div>
      </div>

      <section className="rv-wall rv-portraits">
        <div className="rv-wrap">
          <Heading>{copy.available(search.visible.length)}</Heading>
          {search.visible.length === 0 ? (
            <div className="rv-nobody">
              <h3>{copy.empty.title}</h3>
              <p>{copy.empty.text}</p>
              <Button className="rv-btn" onClick={search.reset}>
                {copy.empty.reset}
              </Button>
            </div>
          ) : (
            <ul>
              <li className="rv-instant">
                <Picture name="service-bench" isHung />
                <div>
                  <h3>{copy.instant.title}</h3>
                  <p>{copy.instant.text}</p>
                  <Button asChild className="rv-btn">
                    <SiteLink href={`https://www.panhacare.com${copy.instant.href}`}>
                      <span className="rv-uncapped">{copy.instant.cta}</span>
                    </SiteLink>
                  </Button>
                </div>
              </li>
              {search.visible.map(({ therapist, nextSlot }) => (
                <Portrait key={therapist.id} therapist={therapist} nextSlot={nextSlot} />
              ))}
            </ul>
          )}
        </div>
        <img className="rv-wall-friends" src={art('walk-1')} alt="" loading="lazy" />
      </section>

      <Guide copy={copy} picture="benefit-tea" />
    </Shell>
  )
}
