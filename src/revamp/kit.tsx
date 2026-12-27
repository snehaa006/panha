/** What the inner pages need from the design. */
import './revamp.css'
import './blocks.css'
import { useRef, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { ArtName } from '@/site/art'
import { art } from './assets'
import PaintedEdge from './components/PaintedEdge'
import Picture from './components/profile/Picture'
import Shimmer from './components/Shimmer'

export { default as Questions } from './components/profile/Questions'
export { default as Shell } from './components/Shell'

const paintings: Record<ArtName, string> = {
  anonymous: 'service-windows',
  bench: 'service-bench',
  books: 'credential-books',
  call: 'connect-call',
  campus: 'place-campus',
  chat: 'connect-chat',
  city: 'place-city',
  desk: 'place-desk',
  door: 'benefit-door',
  government: 'place-government',
  growth: 'benefit-plant',
  kites: 'benefit-kites',
  letter: 'benefit-letter',
  medal: 'credential-medal',
  office: 'place-office',
  room: 'service-room',
  school: 'place-school',
  tea: 'benefit-tea',
  umbrella: 'benefit-umbrella',
  video: 'connect-video',
}

export const button = {
  main: 'rv-btn',
  light: 'rv-btn rv-btn-light',
  quiet: 'rv-btn rv-btn-outline',
}

export const formClass = {
  form: 'rv-form',
  field: 'rv-field',
  input: 'rv-input',
  topics: 'rv-topics',
  full: 'rv-full',
}

export function Artwork({ name }: { name: ArtName }) {
  return <Picture name={paintings[name]} />
}

/** A painting that runs off the edge of the screen. */
export function OpeningArt({ name }: { name: ArtName }) {
  return (
    <div className="b-opening-art" style={{ backgroundImage: `url(${art(paintings[name])})` }}>
      <PaintedEdge side="bottom" variant={2} />
    </div>
  )
}

interface ClosingProps {
  id?: string
  title: string
  children: ReactNode
}

/** The river at dusk, with the last invitation of the page above it. */
export function Closing({ id, title, children }: ClosingProps) {
  const ref = useRef<HTMLElement>(null)
  const isCalm = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const boatX = useTransform(scrollYProgress, [0, 1], ['-10vw', '16vw'])
  return (
    <section ref={ref} id={id} className="b-closing">
      <Shimmer scene="river" />
      <motion.img src={art('boat')} alt="" loading="lazy" style={{ x: isCalm ? 0 : boatX }} />
      <div>
        <h2>{title}</h2>
        {children}
      </div>
      <PaintedEdge side="top" />
      <PaintedEdge side="bottom" variant={2} />
    </section>
  )
}
