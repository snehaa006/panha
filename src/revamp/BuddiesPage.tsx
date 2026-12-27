import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { buddies } from '@/data/profiles'
import { buddiesPage as copy } from '@/directory/content'
import Choices from '@/directory/Choices'
import PeopleSwitch from '@/directory/PeopleSwitch'
import SearchField from '@/directory/SearchField'
import { topics, useBuddySearch } from '@/directory/useBuddySearch'
import './revamp.css'
import './directory.css'
import { art } from './assets'
import Guide from './components/directory/Guide'
import House from './components/directory/House'
import Shell from './components/Shell'
import Shimmer from './components/Shimmer'

/** Buddies per house. Divides evenly into rows of two, three and four windows. */
const WINDOWS = 12

const topicOptions = topics.map((topic) => ({ value: topic.id, label: topic.label }))

/** The terrace of the opening scene turns out to be the roof of a street, with a buddy at every window. */
export default function BuddiesPage() {
  const { query, setQuery, topic, setTopicId, visible, reset } = useBuddySearch(buddies)
  // Drawn once per visit, so a filter does not shut and reopen every shutter.
  const [hasArrived, setHasArrived] = useState(false)
  const houses = Array.from({ length: Math.ceil(visible.length / WINDOWS) }, (_, index) =>
    visible.slice(index * WINDOWS, (index + 1) * WINDOWS),
  )

  return (
    <Shell current="Buddies">
      <section className="rv-rooftop">
        <Shimmer scene="sky-dawn" />
        <div className="rv-rooftop-scene" aria-hidden="true">
          <img src={art('city-dawn')} alt="" />
          <img src={art('terrace-dawn')} alt="" />
          <img src={art('friend')} alt="" />
        </div>
        <div className="rv-rooftop-copy">
          <PeopleSwitch copy={copy.switch} to="/therapist" />
          <h1>{copy.title}</h1>
          <p className="rv-lead">{copy.text}</p>
          <SearchField label={copy.search} value={query} onChange={setQuery} />
        </div>
      </section>

      <div className="rv-street">
        <div className="rv-signboard">
          <p>
            <b className="rv-live">
              {visible.length} {copy.live}
            </b>
            <span aria-live="polite">
              {topic.id === 'all'
                ? copy.filterTitle
                : `${copy.filteredBy} ${topic.label} (${visible.length} found)`}
            </span>
          </p>
          <Choices label={copy.filterTitle} options={topicOptions} value={topic.id} onChange={setTopicId} />
        </div>
        {houses.map((residents, index) => (
          <House
            key={index}
            number={index}
            residents={residents}
            isOpen={hasArrived}
            onArrive={() => setHasArrived(true)}
          />
        ))}
        {visible.length === 0 && (
          <div className="rv-nobody">
            <h2>{copy.empty.title}</h2>
            <p>{query ? copy.empty.noResult(query) : copy.empty.noMatch}</p>
            <Button className="rv-btn" onClick={reset}>
              {copy.empty.reset}
            </Button>
          </div>
        )}
        <img className="rv-passers-by" src={art('walk-1')} alt="" loading="lazy" />
      </div>
      {visible.length > 0 && <p className="rv-total">{copy.total(visible.length)}</p>}

      <Guide copy={copy} picture="service-bench" />
    </Shell>
  )
}
