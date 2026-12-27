import { media, recognition } from '@/shared/content'
import { photo } from '@/shared/images'
import Heading from './Heading'
import SiteLink from '@/shared/SiteLink'

const logos: Record<string, string> = {
  DPIIT: 'logo-dpiit',
  MSME: 'logo-msme',
  DTU: 'logo-dtu',
  'IIM Ranchi': 'logo-iim-ranchi',
}

export default function Press() {
  return (
    <section className="rv-section rv-wrap rv-press">
      <ul className="rv-recognition">
        {recognition.map((item) => (
          <li key={item.alt ?? item.text}>
            {item.small && <small>{item.small}</small>}
            {item.alt && <img src={photo(logos[item.alt])} alt={item.alt} />}
            {item.text}
          </li>
        ))}
      </ul>
      <Heading>{media.title}</Heading>
      <ul className="rv-media">
        {media.items.map((item) => (
          <li key={item.name}>
            <SiteLink href={item.href}>
              <b>{item.name}</b>
              <span>{item.summary}</span>
              <em>{item.action}</em>
            </SiteLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
