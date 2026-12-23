/**
 * YOUR IDENTITY - start here.
 *
 * Everything that says who you are lives in this file: name, handle, photo,
 * socials, email and the Home headline. Every value below is a PLACEHOLDER.
 * Replace the text, or hand this file to your AI assistant and tell it what
 * to put in each field.
 *
 * Page-specific copy (projects, services, testimonials, FAQs) lives in the
 * other files in src/data/ and at the top of each view component.
 */

import { Briefcase, SealCheck, Clock, type Icon } from '@/components/slab'

export type SocialLink = {
  label: string
  href: string
  iconPath: string
}

/** A proof fact on the phone's Home: a glyph, a short value, a caption. */
export type Stat = { value: string; label: string; Icon: Icon }

export type Profile = {
  name: string
  /** First name, used in "Hi, I'm ___." on About. */
  firstName: string
  handle: string
  /** Short role line under the handle on phones. */
  role: string
  /** Square image. An SVG, WebP or PNG with a transparent background looks best. */
  avatarSrc: string
  /** Tooltip / screen-reader label on the verified tick next to your name. */
  verifiedLabel: string
  email: string
  phone: string
  location: string
  /** Three short proof facts shown on phones under the Home lede. */
  stats: Stat[]
  displayName: { line1: string; line2: string }
  hero: {
    body: string
    portraitSrc: string
    portraitAlt: string
  }
  socials: SocialLink[]
}

export const profile: Profile = {
  name: 'Chrisjohn Pacay',
  firstName: 'Chrisjohn Pacay',
  handle: '@CJP-sys',
  role: 'Full-Stack Developer · Automation Builder',
  avatarSrc: '/avatar.svg',
  verifiedLabel: 'Full-stack developer',
  email: 'chrisjohnpacay1@gmail.com',
  phone: '+639941095483',
  location: 'GMT+8',
  // Pick any icon from https://phosphoricons.com and import it above.
  stats: [
    { value: '2 yrs', label: 'Coding', Icon: Briefcase },
    { value: '4', label: 'Projects', Icon: SealCheck },
    { value: 'GMT+8', label: 'Timezone', Icon: Clock },
  ],
  // The intro types this line, then flies it into the Home headline.
  // Keep it short: two halves, 5-8 words total.
  displayName: { line1: 'Business problems,', line2: 'solved.' },
  hero: {
    body: 'Full-stack developer building practical web apps, funnels, and automations that help businesses solve real problems.',
    portraitSrc: '/avatar.svg',
    portraitAlt: 'Chrisjohn Pacay',
  },
  socials: [
    { label: 'GitHub · CJP-sys', href: 'https://github.com/CJP-sys', iconPath: '/icons/ai/github.svg' },
    { label: 'LinkedIn · Chris John B. Pacay', href: 'https://www.linkedin.com/in/chrisjohnsys/', iconPath: '/icons/linkedin.svg' },
  ],
}
