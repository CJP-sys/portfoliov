# Chrisjohn Pacay — Developer & Automation Portfolio

Personal portfolio website for **Chrisjohn Pacay** (`@CJP-sys`), Full-Stack Developer & Automation Builder. Built to showcase live web applications, starter workflow blueprints, AI/RAG architectures, and an interactive 3D funnel and site showcase—with a fixed desktop profile rail, animated WebGL contour background, custom bento views, and an app-style mobile layout.

**Stack:** Vite 6 · React 19 · TypeScript · CSS Custom Properties · Three.js · GSAP · Lenis · React Router 7 · Phosphor Icons · Geist / Inter / JetBrains Mono

---

## Preview

**Desktop — Home** (tall About anchor, Projects & Services bento cards, AI Builds, and Credentials)

![Desktop Home: Chrisjohn Pacay profile rail, headline, tools marquee, and custom bento grid](docs/screenshots/desktop.png)

**Desktop — Projects** (starter GoHighLevel automation blueprints, build plans, 3D funnels & sites reel, AI/RAG architectures, and live web apps)

![Desktop Projects: starter automation workflows, build plan, framework blueprints, 3D carousel card, AI agents, and live web apps](docs/screenshots/projects.png)

**Mobile** — responsive app-style interface below `1100px` with floating bottom tab bar, stats strip, and light/dark themes.

<p>
  <img src="docs/screenshots/mobile-light.png" alt="Mobile light theme: Chrisjohn Pacay profile header, headline, stats widget, tools row, and explore tiles" width="300">
  &nbsp;&nbsp;
  <img src="docs/screenshots/mobile-dark.png" alt="Mobile dark theme: Chrisjohn Pacay Home screen on dark navy background" width="300">
</p>

---

## Featured Live Web Apps

| Project | Summary | Live App | Repository |
|---|---|---|---|
| **InventoryPro** | Inventory management application for products, stock, suppliers, and sales | [inventory-00.web.app](https://inventory-00.web.app/) | [GitHub](https://github.com/CJP-sys/invtorypro) |
| **StudyDesk** | Study support web app for notes, tasks, flashcards, and progress | [studydesk.chrisjohnpacay1.workers.dev](https://studydesk.chrisjohnpacay1.workers.dev/) | [GitHub](https://github.com/CJP-sys/StudyDesk) |
| **E-Sweets** | Online sweets storefront for browsing and ordering products | [e-sweets-0.web.app](https://e-sweets-0.web.app/) | [GitHub](https://github.com/CJP-sys/e-sweets) |
| **Habit Tracker** | Habit tracking application for routines, streaks, and daily consistency | [habit-tracker-010.web.app](https://habit-tracker-010.web.app/) | [GitHub](https://github.com/CJP-sys/habit-tracker) |

---

## Local Development

```bash
npm install
npm run dev        # Start dev server at http://localhost:5173
npm run build      # Typecheck (tsc --noEmit) + production build to dist/
npm run preview    # Preview the production build locally
npm run lint       # Run ESLint across the codebase
```

---

## Project Structure

| Area | Path |
|---|---|
| Profile, stats & social links | `src/data/profile.ts` |
| Live web app listings | `src/data/projects.ts` |
| AI agent & RAG starter architectures | `src/data/ai-stack.ts` |
| Funnel & website showcase entries | `src/data/funnels.ts` |
| Starter blueprint documents | `public/blueprints/` |
| Starter workflow diagrams | `public/workflows/` |
| Home & Projects bento views | `src/components/HomeBento.tsx`, `src/components/ProjectsGrid.tsx`, `src/components/ProjectPanels.tsx` |
| Theme tokens & component styles | `src/styles/tokens.css`, `src/styles/` |
| Contact form handler | `src/lib/contact.ts` (opens visitor's email client by default; optional `VITE_CONTACT_ENDPOINT`) |

---

## Contact

- **Email:** [chrisjohnpacay1@gmail.com](mailto:chrisjohnpacay1@gmail.com)
- **GitHub:** [github.com/CJP-sys](https://github.com/CJP-sys)
- **LinkedIn:** [linkedin.com/in/chrisjohnsys](https://www.linkedin.com/in/chrisjohnsys/)
- **Timezone:** `GMT+8`

---

© 2026 Chrisjohn Pacay. All rights reserved. See [LICENSE](LICENSE) for license details.
