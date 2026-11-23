# NNCA Landing Page — Scroll Motion Layer

A motion pass over the existing NN Consulting Australia landing page: smooth momentum scrolling, a scroll-progress bar, a signature hero entrance, parallax on the hero graphic, and choreographed reveals on every section. Copy, colours, layout and SEO/AEO/GEO data stay exactly as approved. Preview only, not published.

## Who it's for
- Australian SME owners and decision-makers evaluating the consultancy; the motion should read as calm, executive and precise.
- Nik (founder), who wants the page to feel premium without losing speed or clarity.

## Core features and experience
1. **Smooth momentum scrolling** across the whole page, with anchor links (nav, CTAs, mobile menu) gliding to their sections.
2. **Scroll progress bar**: 3px Muted Teal line pinned to the bottom edge of the sticky header, filling left to right as the page is read.
3. **Hero signature moment on load**: the headline "Grow smarter. Operate better." reveals line by line from behind a clean mask; eyebrow, subheadline, supporting copy and buttons follow in staggered order.
4. **Hero parallax (subtle)**: the "NN" wireframe, the Deep Navy block and the two editorial cards drift a few dozen pixels at different speeds as the page scrolls. A very light pointer-driven tilt on the card stack is the single 3D touch on desktop.
5. **Capabilities (01–04)**: cards enter in a stagger; the horizontal teal rule on each card draws left to right as it enters view, then the icon badge settles in.
6. **How We Work (navy)**: the progress line fills across steps 01 → 04 as the section scrolls in, with each step badge lighting up in sequence.
7. **Section choreography**: eyebrow rule draws, heading lines rise from a mask, then pain-point cards, sector columns 01–05, FAQ rows, and the Contact card and form reveal with clean staggered timing.
8. **Slow editorial marquee**: the navy trust strip (Commercial Growth • Business Improvement • Workforce Development • Practical AI) becomes a slow, continuous full-width marquee that pauses on hover.
9. **Micro-interactions**: refined hover/press states on buttons, cards, tabs and form fields (small lifts, line draws, colour shifts only).

## User flow
Land on page → hero reveals line by line → scroll: progress bar fills, hero graphic drifts, each section's eyebrow, heading and content reveal in turn → navy process line fills → engagement tabs, FAQ and form behave as before → anchor clicks glide to the target → enquiry form submits as before.

## UI/UX feel
- Executive and restrained: long, smooth cubic-bezier ease-out curves; no bounce, elastic, overshoot, glow or neon.
- Movement is short (roughly 16–40px) and fades are soft; stagger gaps are small and consistent.
- Palette unchanged: Deep Navy, Muted Teal, Soft Teal, Slate, white.
- Reduced-motion users get no smooth-scroll, no parallax, no marquee movement and no reveal travel; content simply appears.
- Mobile: lighter effects (no tilt, reduced parallax), no horizontal overflow, touch scrolling stays native-feeling.

## Implementation phases
1. **Phase 1 (MVP, built now):** smooth scrolling, progress bar, hero line-by-line entrance, hero parallax and tilt, capabilities rule-draw, navy process-line fill, reveals across all sections, slow marquee, micro-interactions, reduced-motion and mobile safeguards.
2. **Phase 2 (later):** sticky-section storytelling (e.g. pinned process steps), animated number/index counters, page-load transition.
3. **Phase 3 (later):** secondary pages (service, sector, case study) reusing the same motion system.

## Assumptions
- Reveals **play once** and stay in place when scrolling back up.
- Hero parallax is **subtle** (small drift), per the answers given.
- Using the standard animation and smooth-scroll libraries for the motion work.
- Existing brand identity is kept: name "NN Consulting Australia / NNCA", the current monogram logo and favicon, all approved copy, colours and structured data. No rename, no new logo.
- No photography is added; the page stays typographic and geometric, as the original brief prohibits stock photos.
- The trust strip turns into a marquee, which the earlier "slow marquee" wording implied; its content and colours are unchanged.
- Pointer-driven 3D tilt applies on desktop only and is disabled on touch devices and for reduced-motion.
- The enquiry form, validation, saving, FAQ, engagement tabs and mobile menu keep their current behaviour.
- Nothing is deployed or published.
