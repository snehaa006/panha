import { Link } from 'react-router'
import { BadgeCheck } from 'lucide-react'
import CompareTable from '@/directory/CompareTable'
import type { GuideCopy } from '@/directory/content'
import Heading from '../Heading'
import Picture from '../profile/Picture'
import Questions from '../profile/Questions'

/** What follows the list: how it works, which kind of help fits, further reading and questions. */
export default function Guide({ copy, picture }: { copy: GuideCopy; picture: string }) {
  const { guide, compare, guides, faq } = copy
  return (
    <>
      <section className="rv-section rv-wrap rv-guide-intro">
        <Picture name={picture} />
        <div>
          <Heading>{guide.title}</Heading>
          <p className="rv-guide-badge">
            <BadgeCheck size="1.375rem" strokeWidth={1.8} />
            {guide.badge}
          </p>
          <p>{guide.text}</p>
        </div>
        <ul>
          {guide.points.map((point) => (
            <li key={point.title}>
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rv-section rv-wrap">
        <header className="rv-guide-head">
          <Heading>{compare.title}</Heading>
          <p className="rv-lead">{compare.text}</p>
        </header>
        <CompareTable copy={compare} />
      </section>

      <section className="rv-section rv-wrap rv-reading">
        {guides.map((list) => (
          <div key={list.title}>
            <Heading>{list.title}</Heading>
            <p className="rv-lead">{list.text}</p>
            <ul>
              {list.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <Questions copy={faq} />
    </>
  )
}
