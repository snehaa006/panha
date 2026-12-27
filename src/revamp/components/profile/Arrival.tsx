import type { ReactNode } from 'react'
import { BadgeCheck, Check, Share2 } from 'lucide-react'
import { useShareLink } from '@/hooks/useShareLink'
import { share } from '@/profile/content'
import { art } from '../../assets'
import PaintedEdge from '../PaintedEdge'

interface ArrivalProps {
  copy: {
    title: string
    role: string
    status: string
    statusNote: string
    verified: string
    bio: string
    photo: string
    photoAlt: string
  }
  children: ReactNode
}

/** You arrive below the person's own window of the painted house, and its shutters swing open. */
export default function Arrival({ copy, children }: ArrivalProps) {
  const { isCopied, shareLink } = useShareLink()
  return (
    <section className="rv-arrival">
      <div className="rv-arrival-copy">
        <div className="rv-arrival-status">
          <p>
            <span className="rv-live">{copy.status}</span> <span>{copy.statusNote}</span>
          </p>
          <button type="button" className="rv-share" title={share.title} onClick={shareLink}>
            {isCopied ? <Check size="1.0625rem" /> : <Share2 size="1.0625rem" />}
            <span aria-live="polite">{isCopied ? share.done : share.label}</span>
          </button>
        </div>
        <h1>{copy.title}</h1>
        <p className="rv-hand rv-arrival-role">{copy.role}</p>
        <p className="rv-arrival-bio">{copy.bio}</p>
        {children}
      </div>
      <div className="rv-arrival-wall">
        <div className="rv-arrival-window">
          <div className="rv-window">
            <img className="rv-window-photo" src={copy.photo} alt={copy.photoAlt} fetchPriority="high" />
            <img className="rv-window-frame" src={art('window-frame-big')} alt="" />
            <img className="rv-shutter rv-shutter-left" src={art('shutter-left-big')} alt="" />
            <img className="rv-shutter rv-shutter-right" src={art('shutter-right-big')} alt="" />
          </div>
          <p>
            <BadgeCheck size="1.375rem" strokeWidth={1.8} />
            {copy.verified}
          </p>
        </div>
        <PaintedEdge side="bottom" />
      </div>
    </section>
  )
}
