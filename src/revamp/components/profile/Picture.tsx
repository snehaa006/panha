import type { ReactNode } from 'react'
import { art } from '../../assets'

interface PictureProps {
  /** File name of the painting in `assets`. */
  name: string
  /** Hangs from a wire when true, as in the gallery of the home page. */
  isHung?: boolean
  children?: ReactNode
}

/** A framed painting. Decorative: the words next to it say the same. */
export default function Picture({ name, isHung = false, children }: PictureProps) {
  return (
    <span className="rv-painting">
      {isHung && (
        <svg viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M22 20 50 1 78 20" vectorEffect="non-scaling-stroke" />
        </svg>
      )}
      <img src={art(name)} alt="" loading="lazy" />
      {children}
    </span>
  )
}
