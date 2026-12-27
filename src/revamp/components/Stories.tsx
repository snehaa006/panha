import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { stories } from '@/shared/content'
import { photo } from '@/shared/images'
import Heading from './Heading'
import SiteLink from '@/shared/SiteLink'

/** Five stories side by side. The one being looked at opens up, and its quote takes the left column. */
export default function Stories() {
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState<number | null>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const show = (index: number) => {
    if (index === active) return
    setActive(index)
    setPlaying(null)
  }

  // On touch layouts the list scrolls sideways, and the centred story is the active one.
  const handleScroll = () => {
    const list = listRef.current
    if (!list || list.scrollWidth <= list.clientWidth + 1) return
    const middle = list.scrollLeft + list.clientWidth / 2
    const distances = [...list.children].map((child) => {
      const card = child as HTMLElement
      return Math.abs(card.offsetLeft - list.offsetLeft + card.offsetWidth / 2 - middle)
    })
    show(distances.indexOf(Math.min(...distances)))
  }

  return (
    <section className="rv-section rv-wrap rv-stories">
      <div className="rv-stories-copy">
        <Heading>{stories.title}</Heading>
        <div className="rv-swap">
          {stories.items.map((story, index) => (
            <div key={story.title} className={index === active ? 'is-active' : ''} inert={index !== active}>
              <p className="rv-hand">{story.quote}</p>
              <SiteLink className="rv-link" href={story.link.href}>
                {story.link.label}
              </SiteLink>
            </div>
          ))}
        </div>
      </div>
      <ul ref={listRef} className="rv-story-list" aria-label={stories.title} onScroll={handleScroll}>
        {stories.items.map((story, index) => {
          const isActive = index === active
          return (
            <li
              key={story.title}
              className={isActive ? 'is-active' : ''}
              onPointerEnter={(event) => event.pointerType === 'mouse' && playing === null && show(index)}
            >
              {playing === index ? (
                <video
                  src={story.video}
                  poster={photo(`story-${index + 1}`)}
                  controls
                  autoPlay
                  playsInline
                  aria-label={story.title}
                />
              ) : (
                <>
                  <img src={photo(`story-${index + 1}`)} alt={story.title} loading="lazy" />
                  <button
                    type="button"
                    aria-label={`Play: ${story.title}`}
                    onFocus={() => show(index)}
                    onClick={() => {
                      setActive(index)
                      setPlaying(index)
                    }}
                  >
                    <span>
                      <Play size={26} fill="currentColor" strokeWidth={0} />
                    </span>
                  </button>
                </>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
