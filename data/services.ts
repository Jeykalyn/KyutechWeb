import type { EngagementModel, Service } from '@/types/service'

export const SERVICES = [
  {
    id: 'consultation',
    number: '01',
    title: 'CONSULTATION',
    tagline: 'Clarity before commitment.',
    summary:
      "For business owners who know they need a stronger digital presence — but aren't sure what they need, what it costs, or how it all works.",
    accentHex: '#c9b8e8',
    panelClass: 'services-panel--consultation',
    align: 'left',
    tiers: [
      {
        name: 'Free Discovery Call',
        meta: '30 min · No commitment',
        desc: 'A no-commitment introductory call to understand your business and goals. We listen first, then advise.',
        items: [
          'What kind of website or tool you actually need',
          'Realistic budget and timeline for your project',
          'Platforms and technologies that make sense for you',
          'What to prioritise with a limited budget',
        ],
      },
      {
        name: 'Digital Strategy Session',
        meta: '1–2 hours · Paid',
        desc: 'A focused session for clients who want a clear action plan. Ideal for those with an idea that needs expert guidance.',
        items: [
          'Audit of your current online presence',
          'Competitor and market landscape overview',
          'Recommended structure and feature set',
          'Tech stack recommendation in plain language',
          'Realistic budget breakdown and phased roadmap',
          'Written summary delivered within 24 hours',
        ],
      },
      {
        name: 'Ongoing Advisory',
        meta: 'Monthly retainer',
        desc: 'A trusted digital partner to call on regularly — reviewing content, advising on tools, or planning your next move.',
        items: [
          'Monthly check-in call up to 1 hour',
          'Email support for tech and digital questions',
          'Review of website performance and analytics',
          'Recommendations on tools and platforms',
          'Priority response within 24 hours',
        ],
      },
    ],
  },
  {
    id: 'web-design',
    number: '02',
    title: 'WEB DESIGN',
    tagline: 'Your brand, made digital.',
    summary:
      'Beautiful, functional website designs that translate your brand into a compelling digital experience — wireframes, prototypes, and final assets.',
    accentHex: '#e0a8c8',
    panelClass: 'services-panel--web-design',
    align: 'right',
    tiers: [
      {
        name: 'Discovery & Planning',
        meta: 'Included in all projects',
        desc: 'Project consultation, user flow mapping, and branding direction before any pixel is drawn.',
        items: [
          'Brand discovery session',
          'User flow and sitemap planning',
          'Competitor design review',
          'Moodboard and visual direction',
        ],
      },
      {
        name: 'UI/UX Design',
        meta: 'Full deliverable',
        desc: 'Wireframes, homepage, inner page designs, and full Figma assets export ready for development.',
        items: [
          'Wireframes for all pages',
          'High-fidelity homepage design',
          'Services, Portfolio, Contact pages',
          'Mobile-responsive layouts',
          'Full asset export with Figma source',
        ],
      },
      {
        name: 'Revision Policy',
        meta: 'Transparent process',
        desc: 'The first design trial is included. Subsequent rounds are billed per cycle to keep projects moving.',
        items: [
          'One full revision round included',
          'Additional rounds billed per cycle',
          'Structured feedback portal',
          'Final handoff with all source files',
        ],
      },
    ],
  },
  {
    id: 'web-development',
    number: '03',
    title: 'WEB DEVELOPMENT',
    tagline: 'Designs brought to life.',
    summary:
      'Fast, clean, production-ready websites using modern technologies — semantic, standards-compliant, and fully deployment-ready.',
    accentHex: '#7ecfc4',
    panelClass: 'services-panel--web-development',
    align: 'left',
    tiers: [
      {
        name: 'Front-End Development',
        meta: 'Core deliverable',
        desc: 'Pixel-perfect, semantic, standards-compliant codebase. Mobile-first and cross-browser by default.',
        items: [
          'Pixel-perfect implementation',
          'Semantic HTML and clean components',
          'Mobile-first responsive code',
          'Cross-browser compatibility',
          'Image compression and lazy loading',
        ],
      },
      {
        name: 'SEO & Analytics Setup',
        meta: 'Included',
        desc: 'Google Analytics, Search Console, sitemap submission, and on-page SEO so your site gets found from day one.',
        items: [
          'Google Analytics 4 installation',
          'Google Search Console setup',
          'XML sitemap generation',
          'Meta tags and Open Graph',
          'On-page SEO best practices',
        ],
      },
      {
        name: 'Hosting & Deployment',
        meta: 'Full launch',
        desc: 'Server configuration, SSL, DNS, and go-live support. Codebase packaged for future extensions.',
        items: [
          'Hosting environment setup',
          'SSL certificate installation',
          'DNS configuration',
          'Pre-launch performance audit',
          'Official go-live support',
        ],
      },
    ],
  },
  {
    id: 'website-features',
    number: '04',
    title: 'WEBSITE FEATURES',
    tagline: 'Purpose-built functionality.',
    summary:
      'Extend your website with custom features — booking systems, CMS, AI chatbots, and integrations that work seamlessly with your business.',
    accentHex: '#a8c8e8',
    panelClass: 'services-panel--website-features',
    align: 'right',
    tiers: [
      {
        name: 'Content Management System',
        meta: 'Self-service updates',
        desc: 'Update your portfolio and content anytime without a developer. Full admin panel access included.',
        items: [
          'Visual content editor',
          'Portfolio and gallery management',
          'Page and blog publishing',
          'Media library',
          'Admin role management',
        ],
      },
      {
        name: 'Booking & Scheduling',
        meta: 'For service businesses',
        desc: 'Full custom booking system or third-party scheduler integration — whichever fits your workflow.',
        items: [
          'Custom booking system with admin dashboard',
          'Third-party integration such as Calendly',
          'Availability and calendar management',
          'Automated confirmation emails',
          'Client-facing booking portal',
        ],
      },
      {
        name: 'AI Chatbot',
        meta: 'Basic or Advanced',
        desc: 'From a simple FAQ bot to an advanced AI assistant that holds natural conversations like a real person.',
        items: [
          'Basic FAQ chatbot from your provided list',
          'Advanced AI chatbot with natural conversation',
          'Brand-aligned tone and personality',
          'Escalation to human contact option',
          'Analytics on common queries',
        ],
      },
    ],
  },
  {
    id: 'add-ons',
    number: '05',
    title: 'ADD-ON SERVICES',
    tagline: 'After launch, keep growing.',
    summary:
      'Modular services you can add to any project — SEO, hosting management, and monthly maintenance to keep your site secure and current.',
    accentHex: '#b8a0d8',
    panelClass: 'services-panel--addons',
    align: 'left',
    tiers: [
      {
        name: 'Advanced SEO',
        meta: 'One-time or ongoing',
        desc: 'Comprehensive strategy: keyword research, competitor analysis, backlinks, and local SEO optimization.',
        items: [
          'Full keyword research report',
          'Competitor SEO analysis',
          'On-page and technical SEO audit',
          'Backlink strategy and outreach',
          'Local SEO and Google Business setup',
        ],
      },
      {
        name: 'Hosting Management',
        meta: 'Monthly retainer',
        desc: 'Ongoing server management to keep your website secure, stable, and performing at its best.',
        items: [
          'Server monitoring and uptime alerts',
          'Security patches and updates',
          'Daily backups',
          'Performance tuning',
          'Monthly health report',
        ],
      },
      {
        name: 'Website Maintenance',
        meta: 'Monthly retainer',
        desc: 'Regular updates, functionality checks, security monitoring, and professional upkeep — monthly.',
        items: [
          'Content and copy updates',
          'Plugin and dependency updates',
          'Functionality and form testing',
          'Security monitoring',
          'Priority support response',
        ],
      },
    ],
  },
] as const satisfies readonly Service[]

export const ENGAGEMENT_MODELS = [
  {
    label: 'Project-Based',
    icon: '◆',
    desc: 'One-time scoped project with a defined deliverable, timeline, and fixed price. Ideal for new websites and feature builds.',
  },
  {
    label: 'Retainer / Monthly',
    icon: '◈',
    desc: 'Ongoing monthly services such as maintenance, hosting management, SEO support, and advisory work.',
  },
  {
    label: 'Consultation First',
    icon: '◇',
    desc: 'Start with a discovery call or strategy session before committing to a full project scope.',
  },
] as const satisfies readonly EngagementModel[]

export const SERVICE_SCREENS = [
  {
    className: 'services-screen--first',
    orbClassNames: ['services-orb--pink animate-drift', 'services-orb--blue animate-drift-slow'],
    serviceIds: ['consultation', 'web-design'],
  },
  {
    className: 'services-screen--second',
    orbClassNames: ['services-orb--violet animate-drift', 'services-orb--teal animate-drift-reverse'],
    serviceIds: ['web-development', 'website-features'],
  },
  {
    className: 'services-screen--third',
    orbClassNames: [
      'services-orb--footer-left animate-drift-slow',
      'services-orb--footer-center animate-drift',
      'services-orb--footer-right animate-drift-reverse',
    ],
    serviceIds: ['add-ons'],
  },
] as const
