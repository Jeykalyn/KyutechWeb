// import type { PricingBundle, PricingPhase } from '@/types/pricing'

// export const PRICING_INTRO = {
//   catalogue: 'Pricing Catalogue',
//   title: 'Phase-by-Phase Pricing',
//   year: '2026',
//   description:
//     'Kyutech structures pricing per project phase so clients can clearly understand what they are investing in at each stage. Custom scopes are available upon consultation.',
//   currencyNote: 'All prices are in USD.',
// } as const

// export const PRICING_PHASES: readonly PricingPhase[] = [
//   {
//     id: 'design',
//     phase: 'Phase 1',
//     eyebrow: 'Design',
//     title: 'Web Design',
//     description: 'Everything required to define, plan, and visually design your website before development begins.',
//     tone: 'violet',
//     items: [
//       {
//         service: 'Discovery & Planning',
//         price: '$180',
//         note: 'Consultation, user flow, branding direction',
//       },
//       {
//         service: 'UI/UX Website Structure & Design',
//         price: '$720',
//         note: 'Wireframes, homepage + inner pages, assets export',
//       },
//       {
//         service: 'Revisions after first trial',
//         price: '$70 / revision',
//         note: 'Per-round billing',
//       },
//     ],
//     totalLabel: 'Phase 1 base total',
//     totalPrice: '$900',
//     totalNote: 'Discovery + UI/UX',
//   },
//   {
//     id: 'development',
//     phase: 'Phase 2',
//     eyebrow: 'Development',
//     title: 'Web Development',
//     description: 'Turning your approved design into a live, high-performance, production-ready website.',
//     tone: 'cyan',
//     items: [
//       {
//         service: 'Front-End Development',
//         price: '$1,500',
//         includes:
//           'Full build, responsive structure, contact form, performance optimization, deployment-ready build',
//       },
//     ],
//     totalLabel: 'Phase 2 total',
//     totalPrice: '$1,500',
//   },
//   {
//     id: 'features',
//     phase: 'Phase 3',
//     eyebrow: 'Features & Add-ons',
//     title: 'Website Features',
//     description: 'Optional features added to any project to extend functionality.',
//     tone: 'blue',
//     items: [
//       {
//         service: 'Content Management System (CMS)',
//         price: '$1,050',
//         description: 'Admin panel to update content without a developer',
//       },
//       {
//         service: 'Custom Booking System',
//         price: '$1,200',
//         description: 'Full booking + admin dashboard + scheduling',
//       },
//       {
//         service: 'Scheduler Integration (e.g. Calendly)',
//         price: '$120',
//         description: 'Connect third-party scheduling such as Calendly to your site',
//       },
//     ],
//   },
//   {
//     id: 'hosting',
//     phase: 'Phase 4',
//     eyebrow: 'Hosting & Deployment',
//     title: 'Hosting & Deployment',
//     description: 'Launch support and ongoing hosting management for a stable public website.',
//     tone: 'mint',
//     items: [
//       {
//         service: 'Hosting Setup & Deployment',
//         price: '$250',
//         note: 'Server config, SSL, website launch',
//       },
//       {
//         service: 'Hosting Management',
//         price: '$80 / month',
//         note: 'Ongoing server stability & security',
//       },
//     ],
//   },
//   {
//     id: 'seo-maintenance',
//     phase: 'Phase 5',
//     eyebrow: 'SEO & Maintenance',
//     title: 'SEO & Maintenance',
//     description: 'Search visibility, analytics setup, and regular upkeep after launch.',
//     tone: 'pink',
//     items: [
//       {
//         service: 'Basic SEO Setup',
//         price: '$350',
//         note: 'Analytics, Search Console, sitemap, on-page SEO',
//       },
//       {
//         service: 'Advanced SEO Setup',
//         price: '$750',
//         note: 'Keywords, competitor analysis, backlinks, local SEO',
//       },
//       {
//         service: 'Monthly Maintenance',
//         price: '$200 / month',
//         note: 'Updates, checks, security, professional upkeep',
//       },
//     ],
//   },
// ] as const

// export const RECOMMENDED_PACKAGES: readonly PricingBundle[] = [
//   {
//     name: 'Starter',
//     includes: 'Web Design + Responsiveness',
//     price: '~$1,150',
//     tag: 'For simple first websites',
//   },
//   {
//     name: 'Launch',
//     includes: 'Web Design + Development + Hosting Setup',
//     price: '~$2,650',
//     tag: 'Most common launch scope',
//     highlighted: true,
//   },
//   {
//     name: 'Business',
//     includes: 'Launch + CMS + Basic SEO + 3 months Maintenance',
//     price: '~$4,950',
//     tag: 'For content-driven businesses',
//   },
//   {
//     name: 'Full Scale',
//     includes: 'Business + Advanced SEO + Booking System + Hosting Mgmt (6 mo)',
//     price: '~$6,700+',
//     tag: 'For operational websites',
//   },
// ] as const

// export const PRICING_DISCLAIMER =
//   'Prices are estimates and may vary based on final project scope. A detailed proposal is provided before any work begins.'


// src/data/pricing.ts
//
// Rewritten for the new pricing page. Same TypeScript contract as before
// (no changes to @/types/pricing required) — only the *content* is shorter
// and more client-friendly. Notes and total-rows have been trimmed because
// the new card design surfaces totals in the header chip and drops the
// "notes" column entirely.

import type { PricingBundle, PricingPhase } from '@/types/pricing'

export const PRICING_INTRO = {
  catalogue: 'Pricing',
  year: '2026',
  title: 'Pricing',
  description:
    'Pay only for the phases you need. Mix, match, or take the full build — your call.',
  currencyNote: 'All prices in USD.',
} as const

export const PRICING_DISCLAIMER =
  'Estimates only. Final quote is sent after a free 15-minute consultation.'

export const PRICING_PHASES: readonly PricingPhase[] = [
  {
    id: 'design',
    phase: 'Phase 1',
    eyebrow: 'Design',
    tone: 'violet',
    title: 'Web Design',
    description: 'Plan and design your site before a single line of code.',
    totalLabel: 'From',
    totalPrice: '$900',
    totalNote: 'Discovery + UI/UX',
    items: [
      {
        service: 'Discovery & Planning',
        price: '$180',
        note: 'Goals, audience, brand direction',
      },
      {
        service: 'UI/UX Design',
        price: '$720',
        note: 'Homepage + inner pages, fully designed',
      },
      {
        service: 'Extra Revisions',
        price: '$70',
        note: 'Per round, after first review',
      },
    ],
  },
  {
    id: 'development',
    phase: 'Phase 2',
    eyebrow: 'Build',
    tone: 'cyan',
    title: 'Web Development',
    description: 'Turn the design into a fast, responsive, ready-to-launch site.',
    totalLabel: 'From',
    totalPrice: '$1,500',
    items: [
      {
        service: 'Front-End Build',
        price: '$1,500',
        note: 'Responsive site, contact form, performance-tuned',
      },
    ],
  },
  {
    id: 'features',
    phase: 'Phase 3',
    eyebrow: 'Add-ons',
    tone: 'blue',
    title: 'Website Features',
    description: 'Optional features to extend what your site can do.',
    items: [
      {
        service: 'Content Manager (CMS)',
        price: '$1,050',
        note: 'Update your own content — no developer needed',
      },
      {
        service: 'Booking System',
        price: '$1,200',
        note: 'Custom booking + admin dashboard',
      },
      {
        service: 'Calendly Integration',
        price: '$120',
        note: 'Plug in your existing scheduler',
      },
    ],
  },
  {
    id: 'hosting',
    phase: 'Phase 4',
    eyebrow: 'Go Live',
    tone: 'mint',
    title: 'Hosting & Launch',
    description: 'Launch your site and keep it running smoothly.',
    items: [
      {
        service: 'Launch Setup',
        price: '$250',
        note: 'Domain, SSL, deployment',
      },
      {
        service: 'Hosting Care',
        price: '$80/mo',
        note: 'Uptime, security, backups',
      },
    ],
  },
  {
    id: 'seo',
    phase: 'Phase 5',
    eyebrow: 'Grow',
    tone: 'pink',
    title: 'SEO & Maintenance',
    description: 'Get found on Google and stay up-to-date.',
    items: [
      {
        service: 'Basic SEO Setup',
        price: '$350',
        note: 'Analytics, sitemap, on-page basics',
      },
      {
        service: 'Advanced SEO',
        price: '$750',
        note: 'Keyword research, backlinks, local SEO',
      },
      {
        service: 'Monthly Care',
        price: '$200/mo',
        note: 'Updates, security, peace of mind',
      },
    ],
  },
] as const

export const RECOMMENDED_PACKAGES: readonly PricingBundle[] = [
  {
    name: 'Starter',
    tag: 'For first websites',
    includes: 'Design + responsive build',
    price: '~$1,150',
    highlighted: false,
  },
  {
    name: 'Launch',
    tag: 'Most popular',
    includes: 'Design + Build + Launch',
    price: '~$2,650',
    highlighted: true,
  },
  {
    name: 'Business',
    tag: 'For content-driven sites',
    includes: 'Launch + CMS + Basic SEO + 3 mo. care',
    price: '~$4,950',
    highlighted: false,
  },
  {
    name: 'Full Scale',
    tag: 'Everything, handled',
    includes: 'Business + Booking + Advanced SEO + 6 mo. hosting',
    price: '~$6,700+',
    highlighted: false,
  },
] as const
