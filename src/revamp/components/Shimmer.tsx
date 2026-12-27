import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { frames } from '../assets'

/** Cycles four repaints of the same scene so the brushwork feels alive. Rests while off screen. */
export default function Shimmer({ scene, className = '' }: { scene: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const isVisible = useInView(ref)
  return (
    <div ref={ref} aria-hidden="true" className={`rv-shimmer ${isVisible ? '' : 'is-resting'} ${className}`}>
      {frames(scene).map((src) => (
        <img key={src} src={src} alt="" />
      ))}
    </div>
  )
}
