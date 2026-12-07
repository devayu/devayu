# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hiring managers, recruiters and freelance clients who arrive from a shared link (LinkedIn, a job application, the GitHub profile, a direct message), on a phone or a laptop. Recruiters want role, seniority, dates, stack and proof of impact in under a minute; clients want to see what Ayush builds, proof it worked, and how to start a conversation. (Confirmed at the bunshin summoning gate, 2026-12-07. This replaces the earlier identity-first stance.)

## Product Purpose

devayu is Ayush Maurya's portfolio site. It exists so that a recruiter or a client leaves knowing what he builds and how to reach him. Success: they contact him (book a call, email, LinkedIn). Contact is the main action.

## Positioning

A senior full stack engineer (5+ years) who owns delivery end to end, from discovery and architecture to production: now at Pilot (since Nov 2025, remote) on a travel booking product (a multi-stage fraud prevention system, a Zanzibar-inspired authorization framework across 4 repositories, a re-architected hotel booking engine, a cross-platform design system); before that four years at agilon Health on healthcare software (a React clinical review module behind an estimated $10M revenue impact, a Groovy monolith rebuilt as Spring Boot microservices, 60% faster; a CTO Recognition Award). Plus client and side projects shipped with Next.js. The site itself is the demonstration of craft: clean, minimalist, and moving like liquid, in the owner's words.

## Operating Context

- Visitors arrive from a shared link, often on a phone, often with seconds to spare.
- Pages: home, /work (index), one page per project, /about (experience, skills), /contact, plus Fragments (a Notion-fed page of collected notes at /∅).
- Contact paths that exist: email ayushmaurya36@gmail.com, cal.com booking (https://cal.com/idntknw/quick-chat), LinkedIn, GitHub, X.

## Capabilities and Constraints

- Next.js 16 (App Router), React 19, Tailwind CSS 4, GSAP 3.13 with @gsap/react. No new runtime dependency without asking.
- "Liquid" is WebGL fluid distortion through a custom shader (no library): images, and possibly type, ripple or melt under the cursor and during page transitions. Every page is complete HTML without it; reduced motion and phones get a designed static path.
- All text, links and controls stay HTML; the canvas never holds content.
- Fragments needs NOTION_TOKEN and NOTION_DB_ID; without them it shows its empty state.
- Must work well on phones. No content gated behind a loader or intro.
- Undecided (owner to confirm before they appear as facts on the page): whether he is open to full-time roles, open to freelance work and from when; a résumé PDF; a reply-time promise; the list of work he takes on for clients; which email the site shows (ayushmaurya.work@gmail.com on the résumé, ayushmaurya36@gmail.com in the data); whether the résumé PDF is offered for download (it carries his phone number); The Kicks Store's year (2021 repo, 2022 data).

## Brand Commitments

- Name: Ayush Maurya. Handle: devayu. Seal: 歩 ("ayu(mu)", to walk).
- Voice: first person, conversational, Ayush talking directly to the visitor; never a résumé register.
- Reference the owner made binding: https://serhiirohachov.com/ as the "clean minimalist with motion" bar. Its look is a level to reach, not a template to copy; its content, copy and images belong to its owner.

## Evidence on Hand

- Résumé (`.bunshin/harvest/docs/resume-2025-11-26.pdf`, supplied 2026-12-07), the primary source for experience; `src/data/work.ts` is outdated and gets corrected from it:
  - Pilot, Senior Software Engineer, Full Stack, Nov 2025 to present, remote: end-to-end delivery; multi-stage fraud prevention (50+ signals; an estimated $15K–$20K in booking fraud prevented within six months); Zanzibar-inspired authorization across 4 repositories; hotel booking engine re-architecture with asynchronous workflows and automated recovery; cross-platform design system from Figma tokens; travel integrations (experiences, eSIMs); programmatic SEO and internal inventory tools; Secret Manager, Sentry, phone auth.
  - agilon Health, Senior Software Engineer, Full Stack, Oct 2021 to Oct 2025, Gurugram: React clinical condition review module (est. $10M revenue impact); Groovy monolith to Spring Boot microservices (60% faster, horizontal scalability); Kafka processing replaced with Spring Boot scheduling (50% faster).
  - CTO Recognition Award, agilon Health. B.Tech Computer Science, Sharda University, 2018 to 2022.
  - Skills across TypeScript, Java, Python, SQL; React, Next.js, React Native; Node.js, Spring Boot, GraphQL, PostgreSQL, MongoDB, Redis, Kafka; AWS, GCP, Docker, CI/CD, Sentry.
- Freelance for A1 Associates, 2024 (`src/data/work.ts`): Next.js landing page; SEO to the top 5 Google results for the company name.
- Projects: Beacon (2025, in progress; accessibility SaaS with Playwright, axe-core, Redis-backed async scanning, AI-assisted violation analysis), Logbase (2025; React event-tracking SDK, analytics dashboard, uptime monitoring), A1 Associates landing site (2024), The Kicks Store (sneaker e-commerce with Stripe and Firebase).
- Screenshots of the live Logbase, A1 Associates and Kicks Store sites (`.bunshin/harvest/img/`). Beacon's live site did not respond.
- Absent, never to be fabricated: photos of Ayush, testimonials, client logos, prices, skill levels, metrics beyond those above, Pilot or agilon internals (screens, product names, customers) beyond the résumé lines, case-study narratives he has not written. The phone number on the résumé is never published.

## Product Principles

1. Contact within reach: from any page, a visitor is one tap from booking a call or copying the email.
2. Proof over adjectives: real employers, real numbers, real stacks, real links; nothing invented.
3. Both audiences, one story: the same work serves the recruiter's scan and the client's question, framed so neither has to dig.
4. Craft you can feel, never a gate: the liquid motion rewards attention but never stands between the visitor and the content.
5. Talk to the visitor: copy is Ayush speaking.

## Accessibility & Inclusion

- WCAG 2.2 AA: contrast, keyboard paths, visible focus, 44px touch targets.
- Reduced motion is a designed path: no fluid, no scrubbed motion, everything in place.
- No pinch-zoom blocking; no landscape lock.
