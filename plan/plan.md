# NN Consulting Australia (NNCA) — Editorial Landing Page

A single-page, light-themed B2B consulting site for a Sydney boutique consultancy, built to turn visiting SME owners into enquiries.
Typography- and geometry-led, with a distinctive motion-driven editorial feel and built-in SEO, answer-engine and AI-crawler optimisation.

## Who it's for
- Owners and managers of small and medium Australian businesses (education/RTOs, infrastructure and rail, supply chain, health and aged care, trades and professional services) who want hands-on help with sales follow-up, processes, practical AI and LinkedIn presence.
- Nikheel Naidu, the founder, who needs a credible, low-maintenance site that generates leads.
- Search engines and AI assistants that need clear facts about the business.

## Core features and experience
- **Sticky header:** geometric NN monogram plus "NN Consulting Australia" wordmark, smooth-scroll links (Capabilities, How We Work, Sectors, FAQ) and a navy "Start a Conversation" button with a teal hover.
- **Hero:** eyebrow "SYDNEY, NSW • SERVICING AUSTRALIA-WIDE", H1 "Grow smarter. Operate better.", the specified subheadline and supporting copy, a primary "Start a Conversation" CTA (scrolls to the form), a ghost "Explore Capabilities" CTA, and a trust strip (Commercial Growth • Business Improvement • Workforce Development • Practical AI).
- **When businesses call us:** 2x2 hairline-bordered cards with teal accent bars, each pairing the quoted pain point with the solution.
- **Four ways we can help:** numbered 01–04 editorial grid (Business Improvement, Sales & Business Development, AI & Automation Solutions, Content & Social Media) with the specified service lists.
- **Flexible support:** horizontal 4-step stepper (Discovery, Action Plan, Delivery, Review) and an interactive selector for the four engagement models (Targeted Sprints, Monthly Support, Project Coordination, Specialist Collaboration).
- **Built for your business:** five sector badges and the "What sets us apart" callout with the exact copy.
- **Common questions:** accessible accordion with five direct 40–60 word answers.
- **Contact:** founder card (Nikheel Naidu, phone link, mailto link with one-click copy and "Copied" feedback, LinkedIn placeholder link) plus a lead form (Full Name, Company Name, Work Email, Phone, Primary Priority dropdown, Message) with client-side validation and a confirmation state.
- **Footer:** © 2026 notice, "Sydney, NSW • Australia-Wide Service", anchor links, LinkedIn placeholder.
- **Search and AI visibility:**
  - Semantic HTML with a single H1 → H2 → H3 hierarchy.
  - The specified title, meta description, Open Graph tags, canonical placeholder, robots and viewport meta tags.
  - `ProfessionalService` and `FAQPage` JSON-LD in the head.
  - `robots.txt`, `sitemap.xml` and `llms.txt`.

## User flow
1. A visitor lands on the hero and sees the headline animate in.
2. They scroll through pain points, capabilities, process and engagement models, sectors and FAQs.
3. They click "Start a Conversation" at any point and are taken to the contact section.
4. They fill in the form (validation shown inline) and see a confirmation message. Or they call, email or copy the address.

## UI/UX feel
- **Palette:** white and slate-tint (#F8FAFC) bands, deep navy (#0F2942) text and buttons, muted teal (#1E7E8B) accents, light blue (#E6F4F6) badges and hover states, 1px #E2E8F0 hairlines. No dark mode, neon, gradients, glows or glassmorphism.
- **Type:** Plus Jakarta Sans for headings, Inter for body. Large, confident editorial scale. Asymmetric grid, generous whitespace, numbered indices and a custom SVG NN monogram, which also serves as the favicon.
- **Motion (the ambitious layer, kept refined):**
  - A large hero with a masked line-by-line headline reveal on load.
  - One subtle parallax / depth moment built from layered geometric shapes behind the hero.
  - One very subtle, understated, slow marquee of the service and sector keywords (low contrast, small type, hairline-bordered strip) to keep the corporate consulting feel.
  - Smooth momentum scrolling.
  - Staggered scroll-reveals on each section, with micro-interactions on cards, buttons, tabs and the accordion.
  - Motion respects the "reduced motion" setting.
- **Imagery:** no photography. The visual interest comes from typography, geometric shapes and the monogram.

## Implementation phases
1. **Phase 1 — MVP (built now):** the full single-page site as described above, with all motion, SEO/AEO/GEO files and the visual-only contact form. Preview only, not published.
2. **Phase 2 — Not built now:** deep service pages, sector pages and case studies. Real LinkedIn URL and final domain/canonical URL.
3. **Phase 3 — Not built now:** real enquiry handling (saving leads and emailing Nikheel), analytics, and an optional blog or insights area.

## Assumptions
- The site is previewed only, never deployed or published.
- The form shows validation and a confirmation message only. Nothing is stored or emailed in Phase 1.
- The phone link uses `tel:0452543330`, correcting the missing digit in the brief. The displayed text stays "0452 543 330".
- Reading "real product photography" as not applicable: you chose typography and geometry only, and this is a services business, so there are no photos.
- The brand name stays "NN Consulting Australia" / "NNCA" as specified, not a new product name.
- The logo is an original SVG monogram (NN lockup with an NNCA badge variant), used in the header and as the favicon.
- Sticking to your brief's rules, the design stays light and clean despite the push for bolder visuals. The boldness comes from scale, layout and motion, not from dark or gradient styling.
- The canonical URL and sitemap URLs use a placeholder domain (e.g. nncaustralia.com.au) to be replaced once the real domain is known.
- Marquee text uses only the brief's existing terms (capabilities and sectors). No new claims, testimonials or statistics are invented.
- FAQ answers are written by me in the 40–60 word range and mirrored exactly in the FAQPage schema. Engagement-model and process copy follows your text verbatim.
- The LinkedIn links are placeholders (`href="#"`, `title="LinkedIn page coming soon"`, `data-placeholder="linkedin-url"`).
