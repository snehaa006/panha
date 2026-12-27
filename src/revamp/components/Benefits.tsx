import { useLayoutEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { art } from '../assets'
import { benefits } from '@/shared/content'

const paintings = ['letter', 'tea', 'umbrella', 'door', 'kites', 'plant']
/** How crooked each painting hangs, in degrees, before the visitors reach it. */
const crooked = [-2.4, 2, -1.6, 2.6, -2.2, 1.8]
/** Horizontal pixels covered per pixel scrolled. */
const PACE = 1.35
const STRIDE = 64

interface Layout {
  run: number
  centers: number[]
  viewport: number
}

function Painting({ index, walked, layout }: { index: number; walked: MotionValue<number>; layout: Layout }) {
  const benefit = benefits.items[index]
  const center = layout.centers[index] ?? 0
  // Straightens as it comes in from the right edge towards the middle of the room.
  const rotate = useTransform(walked, (distance) => {
    const position = (center - distance) / (layout.viewport || 1)
    return crooked[index] * Math.min(1, Math.max(0, (position - 0.55) / 0.4))
  })
  return (
    <li>
      <motion.div className="rv-painting" style={{ rotate }}>
        <svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M22 20 50 1 78 20" vectorEffect="non-scaling-stroke" />
        </svg>
        <img src={art(`benefit-${paintings[index]}`)} alt={benefit.alt} />
      </motion.div>
      <h3>{benefit.title}</h3>
      <ul>
        {benefit.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </li>
  )
}

/** The two friends walk through a gallery together; scrolling moves them along the wall. */
export default function Benefits() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const isCalm = useReducedMotion() ?? false
  const [layout, setLayout] = useState<Layout>({ run: 0, centers: [], viewport: 0 })
  const [step, setStep] = useState(0)

  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track || isCalm) return
    const measure = () => {
      const viewport = document.documentElement.clientWidth
      const items = track.querySelectorAll<HTMLElement>('.rv-gallery > li')
      setLayout({
        run: Math.max(0, track.scrollWidth - viewport),
        centers: [...items].map((item) => item.offsetLeft + item.offsetWidth / 2),
        viewport,
      })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    observer.observe(document.documentElement)
    return () => observer.disconnect()
  }, [isCalm])

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 36, mass: 0.4 })
  const walked = useTransform(smooth, (value) => value * layout.run)
  const x = useTransform(walked, (value) => -value)
  const wall = useTransform(walked, (value) => `${-value}px 0`)
  const bob = useTransform(walked, (value) => -Math.abs(Math.sin((value / STRIDE) * Math.PI)) * 5)

  useMotionValueEvent(walked, 'change', (value) => setStep(Math.floor(value / STRIDE) % 2))

  return (
    <section
      ref={sectionRef}
      className={`rv-benefits ${isCalm ? 'is-calm' : ''}`}
      style={isCalm ? undefined : { height: `calc(100svh + ${layout.run / PACE}px)` }}
    >
      <div className="rv-room">
        <motion.div className="rv-room-wall" style={{ backgroundPosition: wall }} aria-hidden="true" />
        <motion.div className="rv-room-dado" style={{ backgroundPosition: wall }} aria-hidden="true" />
        <motion.div className="rv-room-floor" style={{ backgroundPosition: wall }} aria-hidden="true" />
        <motion.div ref={trackRef} className="rv-track" style={{ x: isCalm ? 0 : x }}>
          <h2 className="rv-h2 is-seen">{benefits.title}</h2>
          <ul className="rv-gallery">
            {benefits.items.map((benefit, index) => (
              <Painting key={benefit.title} index={index} walked={walked} layout={layout} />
            ))}
          </ul>
        </motion.div>
        <motion.div className="rv-walkers" style={{ y: bob }} aria-hidden="true">
          <img src={art('walk-1')} alt="" style={{ opacity: step === 0 ? 1 : 0 }} />
          <img src={art('walk-2')} alt="" style={{ opacity: step === 1 ? 1 : 0 }} />
        </motion.div>
      </div>
    </section>
  )
}
