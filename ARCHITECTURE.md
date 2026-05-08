# Architecture Notes

## Routing layer

The `app/` directory should stay thin. Each route file imports feature-level UI and exports route metadata. Interactive client behavior should be placed in a dedicated client component instead of mixing it directly into the route file.

## Feature layer

Each feature folder owns its page composition and local components:

- `features/services/`
- `features/pricing/`
- `features/portfolio/`

This keeps each page easier to extend without turning `page.tsx` into a large file.

## Data layer

Marketing/service content lives in `data/`. This lets you update copy, tiers, pricing phases, and portfolio blocks without touching component logic.

## Shared layer

Use these folders for reusable code:

- `components/layout/` for site layout pieces such as navigation
- `components/ui/` for reusable visual UI blocks
- `components/effects/` for client-side visual behaviors
- `hooks/` for client-only reusable behavior
- `lib/` for utilities
- `types/` for shared TypeScript contracts

## Production recommendations

- Add real contact form handling before public launch.
- Add Open Graph images for social sharing.
- Replace placeholder portfolio mockups with real case studies when available.
- Run `npm run build` before each Vercel deployment.
- Keep `node_modules` and `.next` out of version control and deployment zips.
