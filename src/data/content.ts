export type Project = {
  slug: string
  name: string
  tagline: string
  category: 'Product' | 'Platform' | 'Infrastructure'
  year: string
  status: 'Live' | 'Case study'
  summary: string
  highlights: string[]
  stack: string[]
  metrics: { label: string; value: string }[]
  links: { label: string; href: string }[]
  accent: string
  featured?: boolean
}

/**
 * Everything here is pulled from the public repositories on github.com/SUB-Bzero.
 * Swap the copy for your own voice — the layout will hold.
 */
export const projects: Project[] = [
  {
    slug: 'leebrown-cleanit',
    name: 'Leebrown Cleanit',
    tagline: 'Laundry & shoe-care platform with a full operations back office',
    category: 'Product',
    year: '2026',
    status: 'Live',
    summary:
      'A booking-to-delivery system for a premium Pretoria laundry and shoe-cleaning service. Customers schedule a pickup or drop-off, then track the order live with a unique code. Staff run the whole business from a dashboard: bulk status updates, payment states, WhatsApp and email triggers, review moderation and on-the-fly content edits.',
    highlights: [
      'Multi-step booking wizard with drop-off and pickup/delivery flows',
      'Live order tracking over Firestore listeners — zero-latency status updates',
      'Bulk order + payment management for the admin team',
      'One-click WhatsApp / email notifications from pre-filled templates',
      'Offline-resilient caching so critical business data survives bad connectivity',
      'Whitelist-based admin access backed by Firebase security rules',
    ],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Firebase', 'Vite'],
    metrics: [
      { label: 'Admin actions', value: 'Bulk' },
      { label: 'Tracking', value: 'Live' },
      { label: 'Booking flow', value: 'Multi-step' },
    ],
    links: [
      { label: 'Live site', href: 'https://leebrown-let-it-shine.web.app' },
      { label: 'Source', href: 'https://github.com/SUB-Bzero/shoe-cleaning' },
    ],
    accent: 'from-mint-400/25 via-aqua-500/10 to-transparent',
    featured: true,
  },
  {
    slug: 'berly-beauty',
    name: 'Berly Beauty',
    tagline: 'Luxury salon site wired to a bespoke content management system',
    category: 'Product',
    year: '2026',
    status: 'Live',
    summary:
      'A high-end salon and wellness brand that needed to change its own website without calling a developer. The public site sells the services and the vibe; behind Firebase Auth sits a CMS for services, gallery, promotions, business hours and social links — all live-edited through Firestore.',
    highlights: [
      'Custom CMS with no third-party admin panel to maintain',
      'Drag-and-drop gallery reordering with cache-busting for instant updates',
      'Promotion engine with automatic expiry so specials never go stale',
      'WhatsApp booking flow that pre-fills the appointment details',
      'Live review collection and social proof directly on the site',
      'Protected routes restricted to authorised admin emails',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Vite'],
    metrics: [
      { label: 'Content edits', value: 'Real-time' },
      { label: 'Auth', value: 'Firebase' },
      { label: 'Booking', value: 'WhatsApp' },
    ],
    links: [
      { label: 'Live site', href: 'https://berly-beauty.web.app' },
      { label: 'Source', href: 'https://github.com/SUB-Bzero/beauty-salon' },
    ],
    accent: 'from-iris-400/25 via-iris-500/10 to-transparent',
    featured: true,
  },
  {
    slug: 'alekyle-connect',
    name: 'AleKyle Connect',
    tagline: 'One design system, four very different businesses',
    category: 'Platform',
    year: '2026',
    status: 'Live',
    summary:
      'Shuttle transport, courier logistics, event styling and professional mentorship under a single premium brand. Each service gets its own workflow while sharing a unified design system — built for speed, with no framework overhead on the marketing site.',
    highlights: [
      'Isolated per-service logic behind a shared design language',
      'Glassmorphism and CSS preserve-3d depth, GPU-accelerated only',
      'Custom vanilla-JS lightbox instead of a heavy gallery dependency',
      'Micro-interactions written in native CSS for lighthouse-friendly performance',
      'Lightweight form state with inline validation and success feedback',
    ],
    stack: ['HTML5', 'Tailwind CSS 4', 'Vanilla JavaScript'],
    metrics: [
      { label: 'Services', value: '4' },
      { label: 'Runtime deps', value: '0' },
      { label: 'Hosting', value: 'Netlify' },
    ],
    links: [
      { label: 'Live site', href: 'https://keen-cocada-018d15.netlify.app/' },
      { label: 'Source', href: 'https://github.com/SUB-Bzero/alekyle' },
    ],
    accent: 'from-aqua-400/25 via-mint-500/10 to-transparent',
    featured: true,
  },
  {
    slug: 'cloud-deploy-pipeline',
    name: 'Automated Cloud Pipeline',
    tagline: 'AWS · Terraform · GitHub Actions with automatic rollback',
    category: 'Infrastructure',
    year: '2026',
    status: 'Case study',
    summary:
      'A containerised Flask + PostgreSQL application deployed entirely as code. A four-stage CI/CD pipeline tests, builds and pushes to ECR, applies Terraform, then ships through SSM with a smoke test — and rolls itself back if the health check fails. CloudWatch watches the instance and emails the team through SNS.',
    highlights: [
      'Four-stage pipeline: test → build/push → terraform apply → deploy',
      'Reusable Terraform modules for VPC, RDS, compute, IAM and monitoring',
      'Private-subnet RDS with an ALB-fronted EC2 host running gunicorn',
      'Health-checked deploys with automatic rollback on failure',
      'Remote state in S3 with DynamoDB locking',
      'CloudWatch alarms routed to SNS email alerts',
    ],
    stack: ['Terraform', 'AWS', 'Docker', 'GitHub Actions', 'Python', 'PostgreSQL'],
    metrics: [
      { label: 'Pipeline stages', value: '4' },
      { label: 'Rollback', value: 'Automatic' },
      { label: 'Infra', value: '100% IaC' },
    ],
    links: [
      { label: 'Source', href: 'https://github.com/SUB-Bzero/cloud-deploy-pipeline' },
    ],
    accent: 'from-mint-500/20 via-aqua-400/10 to-transparent',
    featured: true,
  },
  {
    slug: 'green-world',
    name: 'Green World Angola',
    tagline: 'Zero-dependency storefront for a supplement catalogue',
    category: 'Product',
    year: '2026',
    status: 'Case study',
    summary:
      'A WhatsApp-first commerce site for a natural supplements distributor in Angola, in Portuguese. No framework, no build step, no backend bill — just a fast static catalogue with a cart that persists locally and hands the final order straight to WhatsApp.',
    highlights: [
      'Vanilla JS storefront with no runtime dependencies at all',
      'Cart persisted in localStorage, survives refreshes and drop-outs',
      'Catalogue-driven data model so products are edited in one file',
      'Handles "consult price" products and sensitive-item flagging',
      'Analytics hooks wired for GTM, GA4, Meta and TikTok pixels',
    ],
    stack: ['HTML5', 'CSS3', 'Vanilla JavaScript'],
    metrics: [
      { label: 'Dependencies', value: '0' },
      { label: 'Checkout', value: 'WhatsApp' },
      { label: 'Market', value: 'Angola' },
    ],
    links: [{ label: 'Source', href: 'https://github.com/SUB-Bzero/terlyBuz' }],
    accent: 'from-mint-300/20 via-mint-500/10 to-transparent',
  },
  {
    slug: 'centro-medico',
    name: 'Centro Médico',
    tagline: 'Clinic management architecture with role-aware Firestore rules',
    category: 'Platform',
    year: '2026',
    status: 'Case study',
    summary:
      'A clinic operations system covering patients, appointments and staff roles. The interesting part is the architecture: Firestore security rules and composite indexes designed up front so the UI can stay thin and the database enforces who may read and write what.',
    highlights: [
      'Role-based access modelled directly in Firestore security rules',
      'Composite index strategy planned alongside the query layer',
      'React + TypeScript frontend with decrypted-text motion detail',
      'Firebase Hosting deploy pipeline configured from day one',
    ],
    stack: ['React', 'TypeScript', 'Firebase', 'Firestore Rules'],
    metrics: [
      { label: 'Access model', value: 'Role-based' },
      { label: 'Data', value: 'Firestore' },
      { label: 'Type safety', value: 'Strict TS' },
    ],
    links: [{ label: 'Source', href: 'https://github.com/SUB-Bzero/Centro-Medico' }],
    accent: 'from-aqua-500/20 via-iris-400/10 to-transparent',
  },
]

export const capabilities = [
  {
    title: 'Interface engineering',
    blurb:
      'React 19 and TypeScript with Tailwind. Accessibility, responsive behaviour and motion are part of the build, not an afterthought.',
    items: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite', 'Design systems', 'Motion & a11y'],
    icon: 'layout',
  },
  {
    title: 'Backend & data',
    blurb:
      'Schema, security rules and real-time data flows. I design the database so the frontend can stay thin and the rules do the guarding.',
    items: ['Firebase', 'Firestore', 'Auth & roles', 'Node APIs', 'PostgreSQL', 'REST'],
    icon: 'database',
  },
  {
    title: 'Cloud & delivery',
    blurb:
      'Infrastructure as code and pipelines that ship safely. Health checks, alarms and rollback come standard, not as a later upgrade.',
    items: ['Terraform', 'AWS', 'Docker', 'GitHub Actions', 'ECR / SSM', 'CloudWatch'],
    icon: 'cloud',
  },
  {
    title: 'Product craft',
    blurb:
      'I work with the business, not just the ticket. Booking flows, admin tools and content systems that the client can actually run themselves.',
    items: ['Admin dashboards', 'CMS design', 'Booking flows', 'WhatsApp commerce', 'Analytics'],
    icon: 'compass',
  },
]

export const stats = [
  { value: '10', label: 'Public repositories' },
  { value: '6', label: 'Client platforms shipped' },
  { value: '3', label: 'Cloud / DevOps builds' },
  { value: '100%', label: 'TypeScript where it counts' },
]

export const timeline = [
  {
    period: '2026 — now',
    role: 'Full-stack developer',
    org: 'Freelance · Pretoria, South Africa',
    detail:
      'Designing and shipping complete web products for local service businesses — laundry, beauty, transport, healthcare and retail. Public site, admin dashboard, database rules and deployment.',
  },
  {
    period: '2026',
    role: 'Cloud & DevOps',
    org: 'AWS · Terraform · CI/CD',
    detail:
      'Built an end-to-end deployment pipeline: infrastructure as code, containerised app, four-stage GitHub Actions workflow, health-checked releases with automatic rollback.',
  },
  {
    period: '2026',
    role: 'Commerce & catalogues',
    org: 'Green World Angola · AleKyle Connect',
    detail:
      'WhatsApp-first storefronts and multi-service marketing platforms where performance and brand feel carry the sale.',
  },
]

export const education = [
  {
    qualification: 'Certificate in Cloud Computing & DevOps with AI',
    institution: 'Regenesys Business School',
    period: 'Feb 2026 — Oct 2026',
    note: 'Cloud architecture, containerisation, infrastructure as code and CI/CD, with applied AI tooling.',
  },
  {
    qualification: 'National Senior Certificate (Grade 12)',
    institution: 'Pretoria Secondary School',
    period: 'Completed 2025',
    note: 'Mathematics and Physical Sciences.',
  },
]

export const languages = [
  { name: 'Portuguese', level: 'Native', fluency: 100 },
  { name: 'English', level: 'Fluent', fluency: 92 },
]

export const stack = [
  'TypeScript',
  'React 19',
  'Tailwind CSS',
  'Vite',
  'Node.js',
  'Firebase',
  'Firestore',
  'PostgreSQL',
  'Python',
  'Flask',
  'Docker',
  'Terraform',
  'AWS',
  'GitHub Actions',
  'CloudWatch',
  'Netlify',
]
