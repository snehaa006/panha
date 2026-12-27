import { useRef } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { Button } from '@/components/ui/button'
import { art } from '../assets'
import { hero } from '@/shared/content'
import PaintedEdge from './PaintedEdge'
import Shimmer from './Shimmer'
import SiteLink from '@/shared/SiteLink'
import { useDawnBrush } from './useDawnBrush'

function Thought({ text, index, progress }: { text: string; index: number; progress: MotionValue<number> }) {
  const start = 0.03 + index * 0.025
  const opacity = useTransform(progress, [start, start + 0.2], [1, 0])
  const y = useTransform(progress, [start, start + 0.24], [0, -110])
  const filter = useTransform(progress, [start, start + 0.2], ['blur(0px)', 'blur(10px)'])
  return (
    <motion.span className={`rv-thought rv-thought-${index}`} style={{ opacity, y, filter }}>
      <span style={{ '--order': index } as React.CSSProperties}>{text}</span>
    </motion.span>
  )
}

/**
 * She sits on the terrace alone at night. Scrolling brings a friend to the empty seat,
 * the day breaks, and "Panha" rises from behind the skyline like the sun.
 */
export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const brushRef = useRef<HTMLCanvasElement>(null)
  const isCalm = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const story = useSpring(scrollYProgress, { stiffness: 160, damping: 34, mass: 0.4 })
  // With reduced motion the scene stays on its opening frame.
  const openingFrame = useMotionValue(0)
  const progress = isCalm ? openingFrame : story

  const copyOpacity = useTransform(progress, [0.05, 0.24], [1, 0])
  const copyY = useTransform(progress, [0.05, 0.28], [0, -90])
  const copyVisibility = useTransform(copyOpacity, (value) => (value < 0.02 ? 'hidden' : 'visible'))
  const moonset = useTransform(progress, [0, 0.6], ['5%', '12%'])
  // Daylight spreads outwards from the sun instead of fading in evenly, which would turn the sky grey.
  const daylight = useTransform(progress, [0.14, 0.6], [0, 135])
  const skyMask = useMotionTemplate`radial-gradient(circle at 50% 54%, #000 calc(${daylight}% - 35%), transparent ${daylight}%)`
  const day = useTransform(progress, [0.2, 0.5], [0, 1])
  const brushOpacity = useTransform(progress, [0, 0.16], [1, 0])
  // The friend is painted in from the seat upwards.
  const friendPaint = useTransform(progress, [0.34, 0.54], [10, 62])
  const friendMask = useMotionTemplate`linear-gradient(8deg, #000 ${friendPaint}%, transparent calc(${friendPaint}% + 7%))`
  const brandY = useTransform(progress, [0.46, 0.86], ['56vh', '0vh'])
  const brandVisibility = useTransform(progress, (value) => (value > 0.46 ? 'visible' : 'hidden'))
  const taglineOpacity = useTransform(progress, [0.78, 0.92], [0, 1])

  useDawnBrush(brushRef, !isCalm)

  return (
    <div id="rv-hero" ref={sectionRef} className={`rv-hero ${isCalm ? 'is-calm' : ''}`}>
      <div className="rv-stage">
        <motion.div className="rv-layer-full" style={{ y: moonset }}>
          <Shimmer scene="sky-night" className="rv-scene" />
        </motion.div>
        <motion.div className="rv-layer-full" style={{ maskImage: skyMask, WebkitMaskImage: skyMask }}>
          <Shimmer scene="sky-dawn" className="rv-scene" />
        </motion.div>
        <p className="rv-brand">
          <span className="rv-brand-rise">
            <motion.b style={isCalm ? undefined : { y: brandY, visibility: brandVisibility }}>
              {hero.brand}
            </motion.b>
          </span>
          <motion.span className="rv-tagline" style={isCalm ? undefined : { opacity: taglineOpacity }}>
            {hero.tagline}
          </motion.span>
        </p>
        <img className="rv-scene" src={art('city-night')} alt="" />
        <motion.img className="rv-scene" src={art('city-dawn')} alt="" style={{ opacity: day }} />
        <img className="rv-scene" src={art('terrace-night')} alt="" />
        <motion.img className="rv-scene" src={art('terrace-dawn')} alt="" style={{ opacity: day }} />
        <motion.div className="rv-layer-full" style={{ maskImage: friendMask, WebkitMaskImage: friendMask }}>
          <img className="rv-scene" src={art('friend')} alt="" />
        </motion.div>
        <motion.canvas
          ref={brushRef}
          className="rv-brush"
          aria-hidden="true"
          style={{ opacity: brushOpacity }}
        />
        {hero.thoughts.map((text, index) => (
          <Thought key={text} text={text} index={index} progress={progress} />
        ))}
        <motion.div
          className="rv-hero-copy"
          style={{ opacity: copyOpacity, y: copyY, visibility: copyVisibility }}
        >
          <h1>{hero.title}</h1>
          <Button asChild className="rv-btn rv-btn-light">
            <SiteLink href={hero.cta.href}>{hero.cta.label}</SiteLink>
          </Button>
        </motion.div>
        <PaintedEdge side="bottom" />
      </div>
    </div>
  )
}
