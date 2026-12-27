import type { ComponentProps } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import { sendOnWhatsApp } from '@/lib/home-forms'
import { contact } from '@/shared/content'
import Heading from './Heading'
import SiteLink from '@/shared/SiteLink'

function Field({ label, prefix, ...props }: ComponentProps<'input'> & { label: string; prefix?: string }) {
  const id = `rv-${props.name}`
  return (
    <div className="rv-field">
      <Label htmlFor={id}>{label}</Label>
      <div className="rv-input">
        {prefix && <span>{prefix}</span>}
        <Input id={id} required {...props} />
      </div>
    </div>
  )
}

export default function Contact() {
  const { fields } = contact

  return (
    <section className="rv-section rv-wrap rv-contact">
      <div>
        <Heading>{contact.title}</Heading>
        <h3>{contact.waysTitle}</h3>
        <ul className="rv-ways">
          {contact.ways.map((way) => (
            <li key={way.title}>
              <h4>{way.title}</h4>
              <p>{way.text}</p>
              <SiteLink className="rv-link" href={way.link.href}>
                {way.link.label}
              </SiteLink>
            </li>
          ))}
        </ul>
      </div>
      <form className="rv-form" onSubmit={sendOnWhatsApp}>
        <RadioGroup
          name="topic"
          defaultValue={contact.topics[0]}
          aria-label={contact.title}
          className="rv-topics"
        >
          {contact.topics.map((topic, index) => (
            <div key={topic}>
              <RadioGroupItem id={`rv-topic-${index}`} value={topic} className="peer sr-only" />
              <Label htmlFor={`rv-topic-${index}`}>{topic}</Label>
            </div>
          ))}
        </RadioGroup>
        <Field label={fields.firstName} name="firstName" autoComplete="given-name" />
        <Field label={fields.lastName} name="lastName" autoComplete="family-name" />
        <Field label={fields.email} name="email" type="email" autoComplete="email" />
        <Field label={fields.company} name="company" autoComplete="organization" />
        <div className="rv-full">
          <Field
            label={fields.phone}
            name="phone"
            type="tel"
            autoComplete="tel-national"
            prefix={contact.phonePrefix}
          />
        </div>
        <div className="rv-field rv-full">
          <Label htmlFor="rv-issue">{fields.issue}</Label>
          <Textarea id="rv-issue" name="issue" rows={4} required placeholder={contact.issuePlaceholder} />
        </div>
        <Button type="submit" className="rv-btn rv-full">
          {contact.submit}
        </Button>
      </form>
    </section>
  )
}
