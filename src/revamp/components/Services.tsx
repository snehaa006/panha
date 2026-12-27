import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { art } from '../assets'
import { services } from '@/shared/content'
import Heading from './Heading'
import SiteLink from '@/shared/SiteLink'

const scenes = ['bench', 'room', 'windows'] as const

function ServiceCanvas({ index }: { index: number }) {
  const service = services.items[index]
  const scene = scenes[index]
  const ref = useRef<HTMLLIElement>(null)
  const isCalm = useReducedMotion()
  const arriving = useScroll({ target: ref, offset: ['start end', 'start start'] }).scrollYProgress
  const leaving = useScroll({ target: ref, offset: ['start start', 'end start'] }).scrollYProgress
  const zoom = useTransform(arriving, [0, 1], [1.18, 1])
  const isLast = index === services.items.length - 1
  const scale = useTransform(leaving, [0, 1], [1, isLast ? 1 : 0.93])

  return (
    <li ref={ref}>
      <motion.article className={`rv-canvas is-${scene}`} style={isCalm ? undefined : { scale }}>
        <div className="rv-canvas-art">
          <motion.img
            src={art(`service-${scene}`)}
            alt={service.alt}
            style={isCalm ? undefined : { scale: zoom }}
          />
        </div>
        <div className="rv-canvas-copy">
          <h3>{service.title}</h3>
          <p>{service.text}</p>
          <blockquote className="rv-hand">{service.quote}</blockquote>
          <div className="rv-canvas-foot">
            <Button asChild className="rv-btn rv-btn-light">
              <SiteLink href={service.cta.href}>{service.cta.label}</SiteLink>
            </Button>
            <span>{service.meta}</span>
          </div>
        </div>
      </motion.article>
    </li>
  )
}

/** Three painted canvases that stack over one another, each with a panel mixed from its own palette. */
export default function Services() {
  return (
    <section className="rv-section rv-services">
      <header className="rv-wrap">
        <Heading>{services.title}</Heading>
        <p className="rv-lead">{services.intro}</p>
      </header>
      <ul>
        {services.items.map((service, index) => (
          <ServiceCanvas key={service.title} index={index} />
        ))}
      </ul>
    </section>
  )
}
