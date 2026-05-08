# Kyutech Website

Built with **Next.js 16**, **Tailwind CSS**, and **TypeScript**.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`, to view the site.

## Production checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Structure

```text
app/                    Next.js App Router pages, layout, loading, error, not-found
components/             Shared layout, UI, and effect components
constants/              Site-level constants and navigation links
data/                   Page/service data separated from UI components
features/               Feature modules for services, pricing, and portfolio
hooks/                  Client-side reusable hooks
lib/                    Shared utility functions
types/                  Shared TypeScript types
public/                 Static image assets
```

## Git Workflow — Read Before Making Changes
 
### ❌ Never push directly to `main`
 
`main` is the production branch. Direct pushes break the live site.
 
### ✅ Always work on a feature branch
 
```bash
# 1. Make sure you're on main and up to date
git checkout main
git pull origin main
 
# 2. Create a new branch for your changes
git checkout -b feat/your-feature-name
 
# 3. Make your changes, then stage and commit
git add .
git commit -m "feat: describe what you changed"
 
# 4. Push your branch to GitHub
git push origin feat/your-feature-name
 
# 5. Open a Pull Request on GitHub
# Go to github.com → your repo → "Compare & pull request"
# Review the changes, then merge into main
```

### Branch naming conventions
 
| Prefix | Use for |
|--------|---------|
| `feat/` | New features or pages |
| `fix/` | Bug fixes |
| `style/` | CSS / visual changes only |
| `refactor/` | Code cleanup, no behavior change |
| `content/` | Text, image, or copy updates |

## Project Structure
 
```
kyutech-web/
├── app/
│   ├── globals.css          # Global base styles — edit with care
│   ├── layout.tsx           # Root layout, fonts, metadata
│   └── styles/
│       ├── portfolio/       # Portfolio page styles
│       ├── pricing/         # Pricing page styles
│       └── services/        # Services page styles
├── components/
│   ├── effects/             # ScrollReveal etc.
│   ├── layout/              # Nav
│   └── ui/                  # Reusable UI: TabletPair, BookingPreview etc.
├── data/
│   ├── portfolio.ts         # Portfolio blocks config
│   ├── pricing.ts           # Pricing phases & packages
│   └── services.ts          # Services data
├── features/
│   ├── portfolio/           # Portfolio page components
│   ├── pricing/             # Pricing page components + carousel
│   └── services/            # Services page components
└── public/
    └── images/              # Static images (custom-booking.png, cms.png etc.)
```

## Before Every Push
 
```bash
# 1. Clear Next.js cache
Remove-Item -Recurse -Force ".next"   # PowerShell
# or
rm -rf .next                           # bash/mac
 
# 2. Run dev and check for errors
npm run dev
 
# 3. Commit and push your branch (NOT main)
git add .
git commit -m "your message"
git push origin feat/your-branch-name