# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Prospective freelance and consulting clients (small businesses and founders) looking for someone to build practical web apps, conversion funnels, websites, or business automations.
- **Situation & job:** Evaluating Chrisjohn Pacay's capabilities, reviewing live software examples, and deciding whether to send a project inquiry or book a discovery call.

## Product Purpose

A personal portfolio website for Chrisjohn Pacay (`@CJP-sys`) designed to convert prospective freelance/consulting visitors into project inquiries and discovery calls, while serving as a deployable foundation that can be updated incrementally with new client work.

## Positioning

Full-stack developer and automation builder focused on solving practical business problems across the full delivery spectrum—web apps, conversion funnels, websites, business automations, AI agents, and RAG chatbots—backed by working, inspectable live applications rather than static mockups.

## Operating Context

- **Evaluation flow:** Visitors inspect live web app demos, GitHub repositories, service offerings, and funnel/website samples, then reach out via the contact form, email (`chrisjohnpacay1@gmail.com`), or social links.
- **Maintenance workflow:** Deployed early to start client outreach, with placeholder sections (funnels, websites, services, testimonials) kept in the codebase so real client projects, case studies, and testimonials can be swapped in over time.

## Capabilities and Constraints

- **Existing capabilities:** Multi-route portfolio (`Home`, `Projects`, `Services`, `Showcase`, `About`, `Contact`, `Privacy`, `ToS`, `ThankYou`) with desktop rail + bento layout, 3D carousel/modal for funnel and website samples, and an app-style mobile layout below `1100px`.
- **Contact handling:** Contact form defaults to opening the visitor's email client (`src/lib/contact.ts`) unless `VITE_CONTACT_ENDPOINT` is configured.
- **Preserve existing code:** Keep the template's existing sections and code intact (including the Testimonials section) even before real testimonials exist; do not delete unpopulated sections.
- **No fabrication:** Never invent client testimonials, benchmarks, or completed client projects. Placeholder content must remain clearly swap-ready until replaced with real work.
- **License constraint:** Built on a PolyForm Noncommercial 1.0.0 portfolio template (permitted for Chrisjohn Pacay's own portfolio promoting paid services; not for resale or building portfolios for others).

## Brand Commitments

- **Name & Handle:** Chrisjohn Pacay (`@CJP-sys`)
- **Role:** Full-Stack Developer · Automation Builder
- **Core message:** "Business problems, solved." — practical web apps, funnels, and automations that solve real business problems.
- **Timezone & Contact:** `GMT+8`, `chrisjohnpacay1@gmail.com`, `+639941095483`, GitHub (`CJP-sys`), LinkedIn (`chrisjohnsys`).
- **Planned service pillars:** Web apps, automations, funnels & websites, AI agents, and RAG chatbots.

## Evidence on Hand

- **Live Web Apps (`src/data/projects.ts` & `public/placeholders/`):**
  - `InventoryPro` — Inventory management application (`public/placeholders/inventory.png`, live: `https://inventory-00.web.app/`, source: `https://github.com/CJP-sys/invtorypro`)
  - `StudyDesk` — Study support web application (`public/placeholders/studydesk.png`, live: `https://studydesk.chrisjohnpacay1.workers.dev/`, source: `https://github.com/CJP-sys/StudyDesk`)
  - `E-Sweets` — Online sweets storefront (`public/placeholders/e-sweets.png`, live: `https://e-sweets-0.web.app/`, source: `https://github.com/CJP-sys/e-sweets`)
  - `Habit Tracker` — Habit tracking application (`public/placeholders/habit-tracker.png`, live: `https://habit-tracker-010.web.app/`, source: `https://github.com/CJP-sys/habit-tracker`)
- **Absences (do not fabricate):** Real client testimonials, real client funnel/website case studies, and real AI agent / RAG chatbot client deployments are not yet on hand and currently use template placeholders (`src/data/funnels.ts`, `src/components/ServicesGrid.tsx`, `src/components/TestimonialsGrid.tsx`).

## Product Principles

1. **Lead with working proof:** Highlight live, inspectable applications and clear business outcomes over abstract claims.
2. **Make inquiry frictionless:** Keep the path to sending a project inquiry or booking a discovery call obvious from every surface.
3. **Truth over filler:** Keep placeholder slots clearly swap-ready rather than inventing fake testimonials or client results.
4. **Preserve optionality:** Retain existing section code (such as testimonials and funnel carousels) so new client work can be dropped in without rebuilding.

## Accessibility & Inclusion

- Preserves the site's existing accessibility controls (`AccessMenu` / `QuickMenu`), skip-to-main-content link, and `prefers-reduced-motion` / manual Reduce Motion support, alongside automatic performance tiering (`src/lib/perf.ts`) for low-power devices.
