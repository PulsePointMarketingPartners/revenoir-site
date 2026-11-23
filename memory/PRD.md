# Villa Rêve Noir — PRD

## Original problem statement
"build this site: https://www.villarevenoir.com/"

User choices: reuse villa's own photos & text; reservation requests saved + emailed to info@villarevenoir.com; pages Home, Gallery, Rates, Reviews, Blog, Contact; fresh, more upscale redesign.

## Architecture
- React (CRA) + framer-motion + lenis; FastAPI + MongoDB; Emergent managed email (Resend proxy) in backend/emailer.py
- JWT admin auth (single seeded admin from .env), Bearer token in localStorage + httpOnly cookie
- 92 original villa photos saved to /frontend/public/images; logo recoloured from original; favicon.svg/png

## Personas
- Prospective luxury guests browsing & requesting dates
- Villa owner/manager handling requests, availability and reviews

## Core requirements
- Cinematic home (preloader, masked hero reveal, 3D tilt + parallax, marquee, bento, amenities, services, showcase, journal, CTA)
- Gallery with Interiors/Exteriors filter + lightbox
- Rates: 3 seasons (Inquire for pricing), availability calendar from booked ranges, policy tabs
- Reservation drawer (season + minimum-night hint, booked-date warning) → saved + emailed
- Reviews: guest submission, admin approval before publishing
- Journal: 4 original posts + article pages
- Contact form → saved + emailed
- Owner portal /admin: reservations (status), messages, availability blocks, reviews moderation

## Implemented (2026-11-19)
- All above; hero overlap on short viewports fixed (hero grows instead of sliding under header)
- Design-rules pass: removed marquee, preloader, grain, glass blur, hover zooms, numbered labels, kickers, italic serif, cream palette, giant stats, em dashes in site copy; new palette ink/white/sea-teal, Tenor Sans headings, 16px body; rates as rows, amenities as columns
- Intro photo reframed: terrace photo beside text, aerial as full-width 21:9 band with captions
- Guest confirmation email (render_guest_confirmation) sent to the guest after each reservation request; max 3 per address per 24h
- Room-by-room tour on /gallery#rooms (4 bedrooms + matching bath photo, captions describe only what's visible; suite names not confirmed by owner); linked from home Details
- Featured guest quotes on home ("From our guests"), hidden until owner adds reviews via portal → Reviews → "Add a review from Google" (auto-published + featured) or features an approved site review
- Fuchsia added as the accent (user request): #ee3d9c on black (#b0136a on ivory) for links, stars, open service titles, button hover and selected calendar dates; bronze #a8865c kept for booked dates
- Rates (owner-provided, assumed USD): Low US$10,000, High US$20,000, Festive US$50,000 per night, shown on Rates; reservation drawer shows estimated villa rate (per-night by season) before 13% tax + 10% service
- Mobile pass (390/768): no horizontal overflow on any page; enlarged tap areas (.tap) for small links, gallery filters, footer links, review stars; gallery 2 columns on phones; owner inbox reservations as cards on phones
- Date selection fix: native date inputs replaced by a tap-to-select range calendar (shared AvailabilityCalendar) in the reservation drawer and on Rates; booked/past days disabled, departure allowed on a booked block's first day, ranges spanning booked dates restart; Rates "Request these dates" pre-fills the drawer
- Palette changed (user request): black #0b0b0b, white #faf8f3, ivory #f1ece2 (Amenities + guest quotes sections via .theme-ivory), smoked-bronze accent #a8865c (#7d5f3c on ivory); no blue
- Room-by-room tour removed (user request)
- Rates: original site lists no prices, only "Daily rate: Inquire for pricing" — restored exact wording; awaiting real nightly rates from owner
- Home hero now uses the original site's header drone video (first 33s, muted loop; 1600px 7.5MB desktop / 960px 4MB mobile, poster image, pause button, respects reduced motion)
- 3 real Google reviews (Ashley Clark, Sharon D, Adrienne Collins; from owner's screenshots) seeded once on startup (seeds.google_reviews_v1) as approved + featured with short pull quotes; full text on /reviews; Google block shows 5.0 from 11 reviews
- Google reviews section (/api/google-reviews, Places API New, 24h Mongo cache) — live comments shown once GOOGLE_MAPS_API_KEY is added; until then a "5.0 on Google" block (rating hard-coded, read 2026-11-19) links to the owner's share link https://share.google/cb9CM4ipGptYPFXfo on Reviews page and home CTA

## Backlog
- P1: Guest auto-confirmation email; season-specific price display once owner shares rates
- P2: Gallery captions per room; owner password change in portal; SEO/sitemap
