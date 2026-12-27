import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import type { Question } from '@/profile/content'
import Heading from '../Heading'

interface QuestionsProps {
  copy: { title: string; text?: string; items: Question[] }
  /** Anchor for links to this section. */
  id?: string
  /** The open question, when the page needs to open one itself. */
  open?: string
  onOpenChange?: (question: string) => void
}

export default function Questions({ copy, id, open, onOpenChange }: QuestionsProps) {
  return (
    <section id={id} className="rv-section rv-wrap rv-questions">
      <div>
        <Heading>{copy.title}</Heading>
        {copy.text && <p className="rv-lead">{copy.text}</p>}
      </div>
      <Accordion type="single" collapsible value={open} onValueChange={onOpenChange}>
        {copy.items.map((item) => (
          <AccordionItem key={item.q} value={item.q}>
            <AccordionTrigger>{item.q}</AccordionTrigger>
            <AccordionContent>{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
