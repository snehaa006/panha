import { useRef, type ReactNode } from 'react'
import { useInView } from 'framer-motion'

/** Section heading, brushed in from the left the first time it is seen. */
export default function Heading({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const isSeen = useInView(ref, { once: true, amount: 0.6 })
  return (
    <h2 ref={ref} className={`rv-h2 ${isSeen ? 'is-seen' : ''} ${className}`}>
      {children}
    </h2>
  )
}
