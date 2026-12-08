# Notes for AI tools (v0, Claude, etc.)

- Next.js App Router, TypeScript, Tailwind CSS v4. No component library.
- **Content lives only in `data/journey.json`.** Never hard-code stage, moment, theme or idea text in components; read it through `lib/journey.ts`.
- Use the PA tokens from `app/globals.css` (`bg-ink`, `text-muted`, `bg-aqua`, `text-red`, `border-line`, `font-mono` / `.caps` for uppercase labels). Don't introduce new colours.
- Ingenuity Red (`--pa-red`) is reserved for the traveller marker, eyebrow labels and the suggested-solution accent. Theme colours come from `themes[].color`.
- Headings use regular weight (400) with tight tracking; PA type has no 500/600 weights.
- Sentence case, UK English, no exclamation marks or emoji.
- Map coordinates are in the 750 × 1080 space of `public/map/journey-map-base.svg`.
- Keep `lib/nav.ts` as the single source for Previous/Next and arrow-key order.
- The repo is confidential: don't add the client's real name; the airport is "East Coast Intl.".
- Journey exploration happens in `components/lightbox/` (opened from `/journeys`); there are no per-stage pages.
- Body copy uses `font-serif` (Orbikular); headings and UI use the default sans (Aeonik Pro); labels use `.caps` (Aeonik Fono).
