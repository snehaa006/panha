import { useRef, useState } from 'react'
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
  type MotionValue,
} from 'framer-motion'
import { Button } from '@/components/ui/button'
import { art } from '../assets'
import { reviews } from '@/shared/content'
import Stars from '@/shared/Stars'
import Heading from './Heading'
import SiteLink from '@/shared/SiteLink'

type Review = (typeof reviews.rows)[number][number]

const papers = ['white', 'yellow', 'blue']

interface ClotheslineProps {
  items: Review[]
  /** Drift in cards per second; the sign sets the direction. */
  drift: number
  sway: MotionValue<number>
}

/** Reviews pegged to a washing line. It drifts on its own, stops under the pointer, and can be dragged. */
function Clothesline({ items, drift, sway }: ClotheslineProps) {
  const ref = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const isVisible = useInView(ref)
  const isCalm = useReducedMotion() ?? false
  const [isHeld, setIsHeld] = useState(false)
  // Counted in rounds. The track holds the cards twice, so one round is half its width, whatever the card size.
  const offset = useMotionValue(drift > 0 ? -0.5 : 0)
  const x = useTransform(offset, (rounds) => `${wrap(-1, 0, rounds) * 50}%`)

  useAnimationFrame((_, delta) => {
    if (!isVisible || isHeld || isCalm) return
    offset.set(offset.get() + (drift * Math.min(delta, 50)) / 1000 / items.length)
  })

  return (
    <motion.div
      ref={ref}
      className="rv-line"
      onPointerEnter={(event) => event.pointerType === 'mouse' && setIsHeld(true)}
      onPointerLeave={() => setIsHeld(false)}
      onPan={(_, info) =>
        offset.set(offset.get() + info.delta.x / ((trackRef.current?.offsetWidth ?? 1) / 2))
      }
    >
      <motion.div ref={trackRef} className="rv-line-track" style={{ x }}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1}>
            {items.map((review, index) => (
              <li key={review.name}>
                <svg className="rv-rope" viewBox="0 0 366 40" aria-hidden="true">
                  <path d="M0 24Q30 24 62 10 183 26 304 10 336 24 366 24" />
                </svg>
                <motion.div
                  className="rv-paper"
                  style={{ skewX: sway, backgroundImage: `url(${art(`paper-${papers[index % 3]}`)})` }}
                >
                  <Stars count={review.stars} />
                  <p>{review.text}</p>
                  <footer>
                    <b>{review.name}</b>
                    <time>{review.date}</time>
                  </footer>
                </motion.div>
                <i className="rv-peg" />
                <i className="rv-peg" />
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </motion.div>
  )
}

export default function Reviews() {
  const { scrollY } = useScroll()
  // Scrolling sends a breeze through the washing lines.
  const velocity = useVelocity(scrollY)
  const breeze = useTransform(velocity, [-2400, 2400], [5, -5], { clamp: true })
  const sway = useSpring(breeze, { stiffness: 38, damping: 5, mass: 0.7 })
  const kiteTilt = useTransform(sway, [-5, 5], [-14, 14])

  return (
    <section className="rv-reviews" style={{ backgroundImage: `url(${art('sky-day')})` }}>
      <motion.img className="rv-kite" src={art('kite')} alt="" style={{ rotate: kiteTilt }} />
      <div className="rv-wrap rv-reviews-copy">
        <Heading>{reviews.title}</Heading>
        <div className="rv-actions">
          <Button asChild className="rv-btn">
            <SiteLink href={reviews.primary.href}>{reviews.primary.label}</SiteLink>
          </Button>
          <SiteLink className="rv-link" href={reviews.secondary.href}>
            {reviews.secondary.label}
          </SiteLink>
        </div>
      </div>
      <Clothesline items={reviews.rows[0]} drift={-0.07} sway={sway} />
      <Clothesline items={reviews.rows[1]} drift={0.055} sway={sway} />
    </section>
  )
}
