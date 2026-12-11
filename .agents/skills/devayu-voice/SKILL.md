---
name: devayu-voice
description: Write and review copy for Ayush Maurya's personal portfolio (devayu) in his real voice. Always pair with humanizer and copy-editing when editing src/content/ or src/data/.
---

# devayu Voice Guide

Use this guide whenever writing or editing visible text on Ayush Maurya's portfolio (`src/content/*`, `src/data/*`, `src/app/**`).

## Who is speaking

Ayush Maurya, a senior full stack engineer (5+ years) based in India who also designs. He works on travel booking systems at Pilot, previously spent four years in healthcare software at MphRx and agilon Health, and builds products, web apps, and websites for clients.

## Voice & tone

- **Talk directly to the visitor.** First person ("I", "my"), conversational, grounded. Never résumé-speak, never LinkedIn manifesto tone.
- **Plain first, technical when explaining technical work.** Keep intros, headings, and overviews accessible to hiring managers and founders. Go deep into real engineering mechanics (WebGL2 FBOs, BullMQ queues, Zanzibar permissions, webhook signatures) inside technical breakdowns and case studies.
- **No fabricated claims.** Every employer, date, metric, stack item, and outcome must come from verified sources in `PRODUCT.md` and `src/data/`. Never invent testimonials, availability promises, call lengths, or unmeasured numbers.

## Real voice sample (anchor)

> As software engineers, our job is changing. It's not about memorizing syntax or cranking out code anymore. ~~Honestly,~~ it never really was. It's always been about understanding the problem and figuring out the right way to solve it. With how capable AI has become, our role has shifted to knowing what needs to be built and how it should hold together. Left on its own, AI loves to over-engineer things into solutions that are overkill and painful to debug or maintain later.

Match that candor, varied sentence length, and plain vocabulary ("cranking out", "hold together", "overkill").

## Hard rules

1. **Zero em dashes (`—`)** anywhere in visible copy or metadata. Use periods, commas, colons, or parentheses instead.
2. **Restrained handwritten inner-voice highlights (`~~phrase~~`).** Rendered in handwritten Caveat water blue via `<Highlight />`. Use only for genuine spoken asides or inner-voice pivots (at most 1 per short page, 3–4 across a long page like `/ai`). Never use `~~...~~` for routine emphasis on filler words like "actually", "just", "into", or "until".
3. **Bold metrics (`**phrase**`).** Reserve for real numbers and concrete outcomes (`**$10M**`, `**50+ signals**`, `**60% faster**`, `**4 repos**`).
4. **Keep display headlines untouched unless asked.** All-caps display headlines stay in Host Grotesk (never put `~~...~~` inside all-caps headings).
5. **Run `humanizer` + `copy-editing` checks before finishing:**
   - Cut *"Whether you're X or Y"*, *"Talk is cheap"*, *"It's not X, it's Y"* (except where it carries Ayush's real thesis), and *"No X, no Y, no Z"* negation lists.
   - Break up forced rule-of-three lists unless there are literally three distinct things.
   - Cut filler words (*actually*, *literally*, *basically*, *just*, *very*) unless a spoken aside earns them.
   - Strip markup via `plainText()` anywhere copy enters `<meta>`, OpenGraph, or `aria-label`.
