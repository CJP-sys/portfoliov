import { useState, useCallback, useEffect, useRef } from 'react'
import {
  ArrowSquareOut,
  Package,
  Storefront,
  BookOpen,
  CheckCircle,
  Pause,
  Play,
  Code,
} from '@/components/slab'
import type { Icon } from '@/components/slab'
import { mobileApps, type AppProject } from '@/data/projects'

/**
 * Flagship - Featured live web projects showcase. Used at the bottom of
 * Projects and as the body of the /showcase page. Displays all four real
 * deployed applications from src/data/projects.ts inside a browser-frame
 * carousel with keyboard-accessible tabs, a Pause/Play control (WCAG 2.2.2),
 * and live-region caption updates.
 */

const AUTO_ADVANCE_MS = 6000

const PROJECT_ICONS: Record<string, Icon> = {
  'Inventory Pro': Package,
  Esweets: Storefront,
  StudyDesk: BookOpen,
  DailyHabits: CheckCircle,
}

function getHost(url?: string): string {
  if (!url) return ''
  try {
    return new URL(url).host
  } catch {
    return url
  }
}

export default function Flagship({ eyebrow = 'Selected live work' }: { eyebrow?: string }) {
  const projects: AppProject[] = mobileApps
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hoverPaused, setHoverPaused] = useState(false)
  const [inView, setInView] = useState(true)
  const ref = useRef<HTMLDivElement | null>(null)

  const isAutoPaused = paused || hoverPaused || !inView

  // Pause auto-advance when the carousel is offscreen so we are not
  // running an interval the user cannot see.
  useEffect(() => {
    const node = ref.current
    if (!node) return
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 },
    )
    obs.observe(node)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (isAutoPaused) return
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % projects.length)
    }, AUTO_ADVANCE_MS)
    return () => window.clearInterval(id)
  }, [isAutoPaused, projects.length])

  const onTabKey = useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
      let next = -1
      if (e.key === 'ArrowRight') next = (index + 1) % projects.length
      else if (e.key === 'ArrowLeft') next = (index - 1 + projects.length) % projects.length
      else if (e.key === 'Home') next = 0
      else if (e.key === 'End') next = projects.length - 1
      if (next < 0) return

      e.preventDefault()
      setActive(next)
      const buttons = e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
        'button[role="tab"]',
      )
      buttons?.[next]?.focus()
    },
    [projects.length],
  )

  const current = projects[active] ?? projects[0]
  const host = getHost(current.liveUrl)
  const panelId = `flagship-panel-${active}`

  return (
    <aside className="flagship" aria-labelledby="flagship-heading" ref={ref}>
      <header className="flagship__header">
        <span className="flagship__eyebrow">{eyebrow}</span>
        <h3 className="flagship__title" id="flagship-heading">
          {current.name}
        </h3>
        <p className="flagship__desc">{current.description}</p>
        {current.liveUrl && (
          <a
            className="flagship__cta"
            href={current.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${current.name} live site`}
          >
            Open live site
            <ArrowSquareOut weight="bold" size={16} aria-hidden="true" />
          </a>
        )}
      </header>

      <div
        className="flagship__showcase"
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
        onFocus={() => setHoverPaused(true)}
        onBlur={() => setHoverPaused(false)}
      >
        <div className="flagship__device">
          <div className="flagship__device-bar" aria-hidden="true">
            <span className="flagship__dot flagship__dot--red" />
            <span className="flagship__dot flagship__dot--amber" />
            <span className="flagship__dot flagship__dot--green" />
            <span className="flagship__device-url">
              <span className="flagship__device-url-host">{host}</span>
              <span className="flagship__device-url-path">/</span>
            </span>
          </div>
          <div
            className="flagship__device-screen"
            role="tabpanel"
            id={panelId}
            aria-labelledby={`flagship-tab-${active}`}
          >
            <div className="flagship__shot-wrap" key={current.name}>
              {current.imageSrc && (
                <img
                  className="flagship__shot"
                  src={current.imageSrc}
                  alt={`${current.name} — ${current.tagline}`}
                  style={{ objectPosition: current.imagePosition ?? '50% 0%' }}
                  decoding="async"
                />
              )}
            </div>
          </div>
        </div>

        <div className="flagship__panel">
          <div className="flagship__controls">
            <div className="flagship__tabs" role="tablist" aria-label="Featured web projects">
              {projects.map((project, i) => {
                const TabIcon = PROJECT_ICONS[project.name] ?? Package
                const selected = i === active
                return (
                  <button
                    key={project.name}
                    id={`flagship-tab-${i}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`flagship-panel-${i}`}
                    tabIndex={selected ? 0 : -1}
                    className={`flagship__tab${selected ? ' is-active' : ''}`}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => onTabKey(e, i)}
                  >
                    <span className="flagship__tab-icon" aria-hidden="true">
                      <TabIcon size={16} weight="bold" />
                    </span>
                    <span>{project.name}</span>
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              className="flagship__pause"
              onClick={() => setPaused((v) => !v)}
              aria-pressed={paused}
              aria-label={paused ? 'Resume project slideshow' : 'Pause project slideshow'}
            >
              {paused ? (
                <Play weight="fill" size={14} aria-hidden="true" />
              ) : (
                <Pause weight="fill" size={14} aria-hidden="true" />
              )}
              <span>{paused ? 'Play' : 'Pause'}</span>
            </button>
          </div>

          <div className="flagship__caption-row">
            <p className="flagship__caption" aria-live="polite">
              <strong>{current.tagline}.</strong> {current.description}
            </p>
            {current.sourceUrl && (
              <a
                className="flagship__source-link"
                href={current.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${current.name} source code on GitHub`}
              >
                <Code size={15} weight="bold" aria-hidden="true" />
                <span>Source code</span>
                <ArrowSquareOut size={13} weight="bold" aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="flagship__progress" aria-hidden="true">
            {projects.map((project, i) => (
              <span
                key={project.name}
                className={`flagship__progress-bar${i === active ? ' is-active' : ''}${isAutoPaused ? ' is-paused' : ''}`}
              />
            ))}
          </div>
        </div>
      </div>
    </aside>
  )
}
