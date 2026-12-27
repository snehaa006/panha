import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { art } from '../assets'
import { app } from '@/shared/content'
import { photo } from '@/shared/images'
import Heading from './Heading'
import PaintedEdge from './PaintedEdge'
import Shimmer from './Shimmer'
import SiteLink from '@/shared/SiteLink'

const phones = [
  { name: 'topics', rise: 320, tilt: -7 },
  { name: 'privacy', rise: 200, tilt: 0 },
  { name: 'call', rise: 420, tilt: 7 },
]

export function StoreLinks({ stores }: { stores: typeof app.stores }) {
  return (
    <div className="rv-stores">
      {stores.map((store) => (
        <SiteLink key={store.label} href={store.href}>
          <small>{store.small}</small>
          {store.label}
        </SiteLink>
      ))}
    </div>
  )
}

function Phone({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const { name, rise, tilt } = phones[index]
  const isCalm = useReducedMotion()
  const y = useTransform(progress, [0.18, 0.68], [rise, 0])
  const rotate = useTransform(progress, [0.18, 0.68], [tilt * 2.2, tilt])
  return (
    <motion.img
      src={photo(`phone-${name}`)}
      alt={app.phones[index]}
      width={366}
      height={765}
      style={isCalm ? { rotate: tilt } : { y, rotate }}
    />
  )
}

type AppCopy = Pick<typeof app, 'title' | 'text' | 'stores' | 'closing'>

/** Dusk on the river. The boat drifts in as the page scrolls and the phones rise out of the painted shore. */
export default function AppRiver({ copy = app }: { copy?: AppCopy }) {
  const ref = useRef<HTMLElement>(null)
  const isCalm = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.5 })
  const boatX = useTransform(progress, [0.1, 0.95], ['-14vw', '9vw'])

  return (
    <section ref={ref} className="rv-app">
      <Shimmer scene="river" className="rv-river" />
      <div className="rv-wrap rv-app-copy">
        <Heading>{copy.title}</Heading>
        <p className="rv-lead">{copy.text}</p>
        <StoreLinks stores={copy.stores} />
        <p className="rv-app-closing">{copy.closing}</p>
      </div>
      <motion.div className="rv-boat" style={{ x: isCalm ? '3vw' : boatX }} aria-hidden="true">
        <img src={art('boat')} alt="" />
      </motion.div>
      <div className="rv-phones">
        {phones.map((phone, index) => (
          <Phone key={phone.name} index={index} progress={progress} />
        ))}
      </div>
      <PaintedEdge side="bottom" variant={2} />
    </section>
  )
}
