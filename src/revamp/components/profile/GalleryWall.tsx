import type { ReactNode } from 'react'
import { art } from '../../assets'
import Heading from '../Heading'

/** One wall of the gallery from the home page, with the two friends looking on. */
export default function GalleryWall({
  title,
  text,
  children,
}: {
  title: string
  text?: string
  children: ReactNode
}) {
  return (
    <section className="rv-wall">
      <div className="rv-wrap">
        <header className="rv-profile-head">
          <Heading>{title}</Heading>
          {text && <p className="rv-hand">{text}</p>}
        </header>
        <ul className="rv-wall-pictures">{children}</ul>
      </div>
      <img className="rv-wall-friends" src={art('walk-1')} alt="" loading="lazy" />
    </section>
  )
}
