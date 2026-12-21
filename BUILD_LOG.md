# Build Log

Assumptions made during the week (the brief says to record them here instead of asking):

- The brief is dated 2026-12-21 and the stated deadline is 2026-12-27. I treat 21–26 Dec as the six build days and keep 27 Dec as a submission buffer.
- Product name: **TokenTrim**.
- Committed capacity is modelled as a flat 20% off list price, as the brief says.

## Day 1 — 2026-12-21
**Hours worked:** 2
**Shipped today:** Created the public repo, scaffolded a Next.js (App Router) + TypeScript + Tailwind app, added Vitest with a first test file, a type-check script, and a GitHub Actions workflow that runs lint, type-check and tests on every push to main. Replaced the starter page with a TokenTrim placeholder. Collected prices from six providers' official pages into PRICING_SOURCES.md and a typed catalogue (`src/data/models.ts`) with integrity tests, and drafted MODEL_TIERS.md with the evidence behind each placement.
**Learned:** Groq lists its Llama prices as "ContactSales" and Together lists no Llama models, so I used the open-weight models Together actually prices. Several Gemini and small models have no published index score, so their tiers are marked as judgment in MODEL_TIERS.md instead of presented as measured. Vitest 5 needs a newer `@types/node` than the Next.js starter pins, so I bumped it to 22 instead of forcing the install. The starter layout imports Google Fonts and a Next-generated `LayoutProps` type, and both break in a clean or offline build, so I switched to the self-hosted `geist` package and an explicit props type.
**Stuck on:** Nothing blocking. Customer interview outreach started today; replies are still pending.
**Tomorrow:** Build the cost engine on top of the price catalogue: tier lookup per task type, the lever ordering (downgrade, then caching, then batch, then routing, then committed discount) and at least five engine tests, including one that proves levers are not double-counted.
