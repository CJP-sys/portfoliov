export type QA = { q: string; a: string }

/**
 * The questions people ask before they email. One list, used by the FAQ
 * accordion on the Contact view (and the legacy long-scroll FAQ section).
 * Five questions, two or three sentences each: the accordion sits in a
 * fixed panel and more than that pushes the email row off the plate.
 */
export const FAQS: QA[] = [
  {
    q: 'What do you do?',
    a: 'I build business websites, web apps, GoHighLevel funnels, and automations to help teams capture leads and reduce repetitive work.',
  },
  {
    q: 'How fast can you start?',
    a: 'Availability and project timelines can be discussed by email.',
  },
  {
    q: 'How much do you charge?',
    a: 'Please contact me to discuss the project scope and pricing.',
  },
  {
    q: 'Where are you based?',
    a: 'My timezone is GMT+8.',
  },
  {
    q: 'What happens after I write?',
    a: 'Send me a note with a little context about what you need, and I will follow up to discuss next steps.',
  },
]
