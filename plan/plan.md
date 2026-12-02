# NNCA Landing Page — Netlify Readiness (Frontend-Only)

The approved NN Consulting Australia landing page, prepared to run as a pure frontend static site on Netlify. The visual design, copy, logos, motion and chatbot stay exactly as approved; only what stops it working on a static host, plus the unused backend, is removed.

## Who it's for
- Nik (founder), who will publish the site on Netlify and needs enquiries to reach him without running a server.
- Australian SME decision-makers who visit the site and submit the enquiry form.

## Findings from the current build (answers to the three questions)
1. **Backend dependencies:** the backend has only two routes: a health message and one enquiry-saving route that writes to the database. There are no tracking, analytics or other third-party integrations in it. The only thing the front end depends on is the enquiry route.
2. **Contact form:** it is not front-end only today. It sends each submission to the backend enquiry route, so on a static Netlify site it would fail without a replacement.
3. **Build variables:** two matter. The backend address is only for the form and goes away with it. The chatbot key must be present when Netlify builds the site, because it is written into the page at build time. The remaining variables are for the preview environment only.
- Also found: the header logo and the logo crop used in other places load from hosted upload links rather than from the site's own files, which is fragile for a live site.

## Core features and experience
1. **Enquiry form on Netlify's built-in form inbox:** same six fields, same validation, same confirmation message. Submissions appear in the Netlify dashboard, with an email notification to Nik available there.
2. **Basic spam protection:** a hidden honeypot field on the form.
3. **Self-contained logo files:** every logo and favicon file ships inside the site itself, so nothing depends on temporary upload links.
4. **Static-host settings:** page routing, caching and the build instructions needed so the site loads correctly from Netlify.
5. **Frontend-only project:** the backend folder is deleted, and every backend address reference is removed from the front end code and its environment file, so the project contains only the static site.
6. **Chatbot unchanged:** the widget keeps working; its key stays as a build setting.
7. **Everything else unchanged:** copy, colours, logos, scroll motion, SEO and structured data, FAQ schema, robots, sitemap and the llms.txt file.

## User flow
Visitor lands on the page, reads, and submits the enquiry form → sees the same confirmation → the enquiry appears in Nik's Netlify form inbox (and by email if he switches on the notification) → Nik replies by phone or email.

## UI/UX feel
No visual change. The page keeps the approved editorial navy, teal and slate look, slow marquee, smooth scrolling and gentle reveal motion.

## Implementation phases
1. **Phase 1 (MVP, built now):** form switched to Netlify's inbox with honeypot; logo and favicon files bundled into the site; Netlify configuration added; backend folder removed; backend address removed from the front end and its environment file. The site is not published; the preview stays available.
2. **Phase 2 (later):** swap the placeholder domain in the canonical link, sitemap and robots file for the real address; set the email notification and any form-spam tightening in Netlify.
3. **Phase 3 (later):** secondary pages (services, sectors, case studies) and an optional enquiry archive if a database is wanted again.

## Assumptions
- Netlify's built-in form inbox is the destination for enquiries (chosen by the user); the existing database copy is dropped.
- Past database enquiries are not migrated (the preview database is empty).
- Removing the backend means the in-preview form submission can no longer be tested end to end, because Netlify's form inbox only works once the site is live on Netlify. In the preview the form will show its confirmation but not store anything.
- Deleting the backend may stop the preview's backend service from starting; the front end does not need it, but the preview environment may log a backend error until it is deployed on Netlify.
- The chatbot key is a public browser-side key already restricted to any origin, so providing it as a Netlify build setting is acceptable.
- The domain is not yet known, so the canonical, sitemap and robots addresses stay as placeholders until Phase 2.
- Nothing is deployed or published as part of this work; Nik publishes it himself.
- No design, copy or animation changes are made.
