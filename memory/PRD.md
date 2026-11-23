# NN Consulting Australia (NNCA) — Landing Page PRD

## Problem statement
Clean, editorial-style, single-page B2B consulting landing page for NN Consulting Australia (Sydney). Light theme (white / #F8FAFC bands), navy #0F2942, teal #1E7E8B, Plus Jakarta Sans + Inter. Built-in SEO/AEO/GEO. Preview only — do NOT deploy.

## Implemented (2026-07)
- Sticky header, hero, trust strip, pain-point cards, 4 capability pillars, 4-step stepper + interactive engagement selector, sectors + differentiator callout, FAQ accordion (5 Q&As), contact card (tel/mailto/copy email/LinkedIn placeholder), lead form with client validation.
- Backend: POST /api/enquiries saves to MongoDB (`enquiries`), server-side validation.
- SEO: title/meta/OG/canonical placeholder, ProfessionalService + FAQPage JSON-LD, robots.txt, sitemap.xml, llms.txt.
- Tested: backend 11/11, frontend flows desktop + mobile pass.

## Backlog
- P1: Mobile hamburger menu for nav links
- P1: Replace placeholders (canonical URL, sitemap/robots domain, LinkedIn URL)
- P2: Rate limiting/captcha on enquiries; email notification to Nik; admin view of enquiries
- P2: Service subpages, sector deep-dives, case studies

## Update — Scroll motion layer (2026-07)
- Added Lenis smooth scrolling, teal scroll-progress bar, hero line-by-line entrance + parallax/tilt, reveals on all sections, capabilities rule-draw, navy process fill, trust-strip marquee, micro-interactions; reduced-motion safe. Tested (iteration_2): all pass.
- Hero redesigned with brand graphic; navy How We Work band; Engagement split into own section; contact + footer navy.
