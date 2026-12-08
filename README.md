# Delayed, not in the dark.

An interactive prototype of the delayed-departure passenger journey at **East Coast Intl.**, built in the PA Consulting design system. It follows one traveller from kerb to gate and shows, for each stage, the research behind a moment and the suggested solution, with the solution themes overlaid on the journey.

> Confidential: a collaborative thought piece by PA Digital Experience. Keep the repository private and password-protect any deployment.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Use the left/right arrow keys to walk through the story.

## How it's organised

| Where | What |
| --- | --- |
| `data/journey.json` | **All the content**: stages, moments, research, solutions, themes, ideas and opportunities. Edit this, not the components. |
| `lib/journey.ts` | Types and helpers for the content. |
| `lib/nav.ts` | The presenting route ("story mode") used by Previous/Next and the arrow keys, and the header sections. |
| `components/JourneyMap.tsx` | Interactive map: zones, route, stops, stage labels, the animated traveller and the theme-lens line, drawn over `public/map/journey-map-base.svg`. |
| `components/JourneyRail.tsx` | The collapsed 96px rail shown when the map is hidden. |
| `components/JourneyShell.tsx` | Layout for `/journey/*`: keeps the map mounted so the traveller animates between stages, and remembers hide/show. |
| `app/` | Screens (routes below). |

### Routes

| Route | Screen |
| --- | --- |
| `/` | Cover |
| `/challenge` | The challenge |
| `/journeys` | Two journeys (arrivals locked) |
| `/themes`, `/themes/[id]` | Themes overview and theme lens |
| `/journey/[stage]` | Stage, with its moment cards |
| `/journey/[stage]/[moment]` | Moment detail: what we heard, questions, insight → solution |
| `/journey/[stage]/[moment]/solution` | Solution concept |
| `/opportunities` | Moments that matter and opportunity areas |

Story order: cover → challenge → journeys → themes → ground transport → departures hall → security → airside → gate → opportunities. Moment detail and solution open from a card; Next from a solution carries on to the following stage.

## Editing content

- **Add a moment**: add it to `moments` and list its `id` in the stage's `moments`.
- **Add an idea**: add it to `ideas` with a `theme` and `stage`. Counts on the themes overview and the theme-lens map update automatically.
- **Photos**: export each moment photo from Figma into `public/moments/` and set `"photo": "/moments/m03.jpg"`. Until then a placeholder shows.
- **Map artwork**: `public/map/journey-map-base.svg` is exported from the "Journey map" frame in Figma with the interactive layers removed. Stop and zone positions in `journey.json` use the same 750 × 1080 coordinates.

## Brand

Colours, radii and shadows come from the PA design system (`app/globals.css`). Aeonik Pro and Aeonik Fono are licensed: add the web font files to `public/fonts/` and uncomment the `@font-face` rules. Until then the stacks fall back to Aptos, then Arial. The hex values were sampled; check them against PA's brand portal before client use.

## Working with v0

Import this repository into v0 ("Import from GitHub"). To avoid merge conflicts, let v0 own components and layout, and edit `data/journey.json` directly in GitHub. When prompting v0, attach a screenshot of the matching Figma screen.
