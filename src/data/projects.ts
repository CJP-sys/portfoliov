export type AppStat = { value: string; label: string }

export type AppProject = {
  name: string
  tagline: string
  description: string
  /** Optional - omit for gradient placeholder cards */
  imageSrc?: string
  /** CSS object-position override. Defaults to 'top center'. */
  imagePosition?: string
  /** External brand color - not a site token. Passed via --app-color inline prop. */
  accentColor: string
  stats: AppStat[]
  badge: string
  sourceUrl?: string
  liveUrl?: string
}

/** @deprecated use AppProject */
export type MobileApp = AppProject

/**
 * Live web projects. Screenshots currently live in public/placeholders/
 * (960x514 or 16:10 desktop captures work well). Tech stack details will
 * be added once provided.
 */
export const mobileApps: MobileApp[] = [
  {
    name: 'Inventory Pro',
    tagline: 'Inventory management & operations dashboard',
    description:
      'Tracks products, low-stock and out-of-stock alerts, inventory value, suppliers, purchase orders, sales orders, and monthly revenue trends in a read-only demo.',
    imageSrc: '/placeholders/inventory.png',
    imagePosition: '50% 0%',
    accentColor: '#2563EB',
    stats: [
      { value: 'Stock', label: 'SKUs & alerts' },
      { value: 'Orders', label: 'PO & SO flow' },
    ],
    badge: 'Web app',
    sourceUrl: 'https://github.com/CJP-sys/invtorypro',
    liveUrl: 'https://inventory-00.web.app/',
  },
  {
    name: 'Esweets',
    tagline: 'Online cake & pastry storefront',
    description:
      'Bakery storefront where customers browse cakes, pastries, and treats, submit custom orders, search the catalog, and manage their cart and account.',
    imageSrc: '/placeholders/e-sweets.png',
    imagePosition: '50% 0%',
    accentColor: '#E11D48',
    stats: [
      { value: 'Shop', label: 'Catalog & cart' },
      { value: 'Custom', label: 'Order requests' },
    ],
    badge: 'Web app',
    sourceUrl: 'https://github.com/CJP-sys/e-sweets',
    liveUrl: 'https://e-sweets-0.web.app/',
  },
  {
    name: 'StudyDesk',
    tagline: 'All-in-one study workspace',
    description:
      'Brings notes, tasks, active-recall flashcards, study plans, progress tracking, and a study arcade together in a single interface.',
    imageSrc: '/placeholders/studydesk.png',
    imagePosition: '50% 0%',
    accentColor: '#7C3AED',
    stats: [
      { value: 'Recall', label: 'Flashcards' },
      { value: '6 tools', label: 'Notes to arcade' },
    ],
    badge: 'Web app',
    sourceUrl: 'https://github.com/CJP-sys/StudyDesk',
    liveUrl: 'https://studydesk.chrisjohnpacay1.workers.dev/',
  },
  {
    name: 'DailyHabits',
    tagline: 'Habit, routine & streak tracker',
    description:
      'Helps users track daily routines, build streaks, and monitor completion rates with an interactive live demo mode.',
    imageSrc: '/placeholders/habit-tracker.png',
    imagePosition: '50% 0%',
    accentColor: '#16A34A',
    stats: [
      { value: 'Streaks', label: 'Daily check-ins' },
      { value: 'Demo', label: 'Try live' },
    ],
    badge: 'Web app',
    sourceUrl: 'https://github.com/CJP-sys/habit-tracker',
    liveUrl: 'https://habit-tracker-010.web.app/',
  },
]

export const webApps: AppProject[] = mobileApps
