import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { endNotes } from '@/profile/content'
import AppRiver from '../AppRiver'
import type { app } from '@/shared/content'

interface FarewellProps {
  copy: {
    app: Pick<typeof app, 'title' | 'text' | 'stores' | 'closing'>
    photo: string
    thumbnailAlt: string
    bar: { title: string; text: string }
  }
  /** Button of the bar that stays at the bottom of small screens. */
  action: ReactNode
}

/** The river at dusk, the small print, and the bar that keeps the way to talk in reach on phones. */
export default function Farewell({ copy, action }: FarewellProps) {
  return (
    <>
      <div className="rv-section">
        <AppRiver copy={copy.app} />
      </div>
      <footer className="rv-wrap rv-end-notes" data-nosnippet="">
        <p>
          <span>{endNotes.promise}</span>
          <b>{endNotes.brand}</b>
          {endNotes.links.map((link) => (
            <Link key={link.href} to={link.href}>
              {link.label}
            </Link>
          ))}
        </p>
        <p>{endNotes.crisis}</p>
      </footer>
      <div className="rv-bar-fixed">
        <img src={copy.photo} alt={copy.thumbnailAlt} />
        <p>
          <b>{copy.bar.title}</b>
          <small>{copy.bar.text}</small>
        </p>
        {action}
      </div>
    </>
  )
}
