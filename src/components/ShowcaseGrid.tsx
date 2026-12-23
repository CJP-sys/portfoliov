import Flagship from '@/components/Flagship'
import { profile } from '@/data/profile'

/**
 * ShowcaseGrid - the /showcase view on one glass sheet.
 *
 * A page head with a GitHub source link card on the right, then the Flagship
 * carousel showcasing all four deployed web projects. Same head and glass as
 * Projects and Services, so the shell reads as one system. Styles live in
 * src/styles/showcase.css (.ktools).
 */
export default function ShowcaseGrid() {
  const github = profile.socials.find((s) => s.label.toLowerCase().includes('github'))

  return (
    <section className="pgrid ktools" aria-labelledby="showcase-title">
      <header className="pgrid__head ktools__head">
        <div className="ktools__head-copy">
          <span className="pgrid__eyebrow">Showcase</span>
          <h1 className="pgrid__title" id="showcase-title">
            Four live web projects, built and deployed.
          </h1>
          <p className="pgrid__lede">
            Explore Inventory Pro, Esweets, StudyDesk, and DailyHabits—each link opens the live app and its public repository.
          </p>
        </div>

        <div className="ktools__vote">
          <p className="ktools__vote-label">
            Open source
            <span aria-hidden="true" className="ktools__vote-dot" />
            <span className="ktools__vote-ask">{profile.handle}</span>
          </p>
          <a
            className="ktools__vote-frame ktools__vote-card"
            href={github?.href ?? 'https://github.com/CJP-sys'}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Browse project repositories on GitHub"
          >
            <img src="/icons/ai/github.svg" alt="" width="36" height="36" />
            <span className="ktools__vote-text">
              Browse all project repositories on GitHub
            </span>
          </a>
        </div>
      </header>

      <div className="home__glass ktools__glass">
        <Flagship eyebrow="Live project" />
      </div>
    </section>
  )
}
