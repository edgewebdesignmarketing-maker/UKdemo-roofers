---
name: demo
description: Build a one-page demo website for a UK tradesperson (roofer, electrician, plumber...) in this repo. Use when the user types /demo, optionally followed by trade, company name and town.
---

# /demo — one-page UK trades demo site

The user may pass details after the command, e.g. `/demo roofer, Oakridge Roofing, Maidstone`.
Arguments: $ARGUMENTS

Fill the VARIABLES from the arguments. Anything not given: use the defaults below. If no trade is given, read README.md / the repo name for a hint (e.g. "UKdemo-roofers" means a roofer). Do not stop to ask for details that have a default; start building.

Ground rules: fictional business, never presented as client work; no fake reviews, ratings or accreditations (placeholder slots, swapped for real data per lead); phones from the Ofcom fictional ranges 01632 960xxx / 07700 900xxx.

You are a senior product designer who also writes production front-end code. Build a ONE-PAGE DEMO website for a UK tradesperson. Its purpose: when a UK tradesperson opens it, they think "that looks better than anything I have, I want that for my business" within 5 seconds. It will be reused per lead by swapping ~10 variables.

## VARIABLES (put these in one config object/file at the top so they can be swapped per lead)
- COMPANY_NAME: from arguments, else invent a plausible fictional name for the trade
- TRADE: from arguments / repo name, else Electrician
- SERVICES (4): the 4 most common paid jobs for that trade (roofer e.g.: roof repairs & leaks; re-roofing; flat roofs (EPDM/GRP); chimney, fascias, soffits & guttering)
- AREA: from arguments, else Maidstone & across Kent
- PHONE: 01632 960 418 (Ofcom fictional range, keep it)
- MOBILE: 07700 900 418
- EMAIL: hello@<company-slug>.example
- GOOGLE_RATING: leave EMPTY — render a "[Google rating]" placeholder slot, never invent stars or review counts
- ACCREDITATIONS: "[Trade body / accreditation]" placeholder slot (e.g. NFRC/CompetentRoofer for roofers, NICEIC/NAPIT for electricians) — never invent
- YEARS: "[Established 20XX]" placeholder slot
- BRAND_COLOR: choose (confident dark neutral + one sharp signal colour)
- PHOTOS: none — tasteful neutral blocks labelled "PHOTO: your recent job" (no stock people, no AI people)
- LANGUAGE: English (UK) — British spelling, natural tradesperson-to-homeowner tone

## SKETCHES & REFERENCES (read before designing)
Check for a `sketches/` and a `references/` folder in the repo, and any images pasted in chat.
1. SKETCHES are the primary design direction: layout, placement, hierarchy. Numbers and labels on a sketch mark specific elements — build each one where it was drawn. Rough lines = text blocks; zigzags/scribbles = images or texture.
2. REFERENCES set visual style only: typography, mood, photo treatment, spacing. Take the feel, never copy layout, text, images or branding. If a reference font is paid/unavailable, use the closest free Google Font and say which.
3. THESE RULES are the quality bar. If a sketch/reference conflicts with HARD BANS, accessibility or mobile rules, keep the intent, fix the problem, and say what changed.
If sketches exist: describe each back (every labelled element, how it's built, how it adapts to mobile), name 2–3 things taken from each reference, and wait for OK. If unclear, ask. If nothing is attached, design from the rules below and build straight away.

## PAGE STRUCTURE (default — sketches override)
1. Slim header: text wordmark left, clickable tel: phone right. No fake menu links.
2. Hero: eyebrow "<Trade> · <Area>"; H1 under 8 words containing trade + town; 1–2 sentence subline (outcome + one concrete differentiator, e.g. fixed written quotes, tidy work, guarantees/certificates); primary CTA "Call <PHONE>" (tel:), secondary "Get a free quote" (anchors to form); quiet trust row: rating slot, accreditation slot, area covered; one large photo block.
3. Services: the 4 services, each a short title + one specific line. Not icon-in-circle cards.
4. "How it works": 3 real steps (call or message → visit & fixed quote → job done, guarantee/certificate issued).
5. Areas covered: main town plus 8–10 real nearby towns as plain text (local SEO).
6. Reviews slot: clearly marked "[Your Google reviews appear here]" — no invented reviews.
7. FAQ: 4–5 real homeowner questions for that trade. Honest, general answers, no invented prices.
8. Quote form: name, phone, postcode, job type dropdown, message. Visual + validation only (no backend), must look real.
9. Footer: company name, area, phone, email, "[Company number]" placeholder, dynamic year.
Mobile: sticky bottom bar with "Call now" and "Free quote".

## DESIGN SYSTEM (output first in max 10 lines, then build exactly it)
Palette (hex), 2 font families max, type scale ~1.25, 8pt spacing only, one radius value, almost no shadows. Near-black not #000, off-white not #fff. Accent max ~10% of screen, mainly CTAs. Left-aligned hero. WCAG AA contrast, 44px touch targets, visible focus states, one subtle load animation max, respects prefers-reduced-motion.

## HARD BANS (AI-template look)
Gradients, gradient text, glows, blobs, glassmorphism, emoji icons, icon-in-coloured-circle grids, everything in rounded shadow cards, fake stats or counters, fake testimonials, fake logos, stock models in hard hats, carousels, marquees, buzzwords ("Welcome to", "solutions", "elevate", "seamless", "unparalleled", "one-stop shop").

## COPY
Write like a good local tradesperson talks to a homeowner on the phone. Every sentence contains something specific (a service, a town, a step, a guarantee). If a sentence could fit any company, rewrite it.

## SEO
<title> "<Trade> in <Town> | <Company>" (≤60 chars); meta description ≤155 chars with a call to action; one H1; lang="en-GB"; LocalBusiness-subtype JSON-LD (e.g. RoofingContractor, Electrician) with name, telephone, areaServed (no aggregateRating); descriptive alt texts.

## TECH
Single index.html + styles.css + small JS, no framework, in the repo root (so Vercel/GitHub Pages can serve it as-is). Mobile-first; check 375, 768, 1440px; no horizontal scroll; at 375×740 the H1, subline and Call button are visible without scrolling. CSS custom properties for every colour/font/spacing token at the top so the site can be re-skinned per lead in ~10 lines.

## PROCESS
1. If sketches/references exist, describe them back and wait for OK. Output the design spec.
2. Build.
3. Self-review against sketches, HARD BANS and DESIGN SYSTEM; list and fix violations.
4. Commit and push to the current branch.
5. List every [placeholder] to fill per lead.
