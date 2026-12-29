import type {
  ArchiveCategory,
  ArchiveProject,
  ExperienceItem,
  FaqItem,
  GoogleProofItem,
  ProcessStep,
  ProjectCategory,
  ProjectItem,
  ServiceItem,
  StudioPlatform,
} from '../types';

export const STUDIO_INFO = {
  name: 'Studio Aisehi',
  handle: '@studioaisehi',
  founderName: 'Sachin Bandebuche',
  founderHandle: '@sachin_xxiv',
  founderPortrait: '/images/sachin-bandebuche.webp',
  location: 'Nagpur, Maharashtra, India',
  phoneDisplay: '+91 91687 27315',
  whatsappNumber: '919168727315',
  email: 'sachinbandebuche@gmail.com',
  instagram: 'https://www.instagram.com/studioaisehi/',
  founderInstagram: 'https://www.instagram.com/sachin_xxiv/',
  linkedin: 'https://www.linkedin.com/in/sachin-bandebuche-47b1a8257',
  github: 'https://github.com/Bandebuche',
  linktree: 'https://linktr.ee/sachin_bandebuche',
  archiveUrl: 'https://websitelink.cc.cd/',
  personalSite: 'https://sachinbandebuche.cc.cd/',
  galleryUrl: 'https://myportfolio.us.ci/',
};

export const FOUNDER_EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Web & SaaS Developer',
    company: 'Digital Azadi Pvt. Ltd.',
    period: 'Dec 2025 – Present',
  },
  {
    role: 'WordPress Developer',
    company: 'Delaware KPO IT, LLC',
    period: 'May 2025 – Dec 2025',
  },
  {
    role: 'WordPress & Shopify Dev',
    company: 'Minimum Code Culture',
    period: 'Jan 2024 – Apr 2025',
  },
  {
    role: 'WordPress Developer',
    company: 'Picker Online Company',
    period: 'Dec 2022 – Jan 2024',
  },
];

/** Connected studio web hubs under Studio Aisehi */
export const STUDIO_PLATFORMS: StudioPlatform[] = [
  {
    name: 'Lead Developer Profile',
    role: 'Experience & CV',
    url: 'https://sachinbandebuche.cc.cd/',
    displayUrl: 'sachinbandebuche.cc.cd',
    description:
      'Career timeline, production engineering notes, and Nagpur project scope reference.',
  },
  {
    name: 'Extended Link Archive',
    role: 'Historical Index',
    url: 'https://websitelink.cc.cd/',
    displayUrl: 'websitelink.cc.cd',
    description:
      'Full raw index of client launches, demo portals, and YouTube walkthrough embeds.',
  },
  {
    name: 'Visual UI Gallery',
    role: '10-Site Preview Deck',
    url: 'https://myportfolio.us.ci/',
    displayUrl: 'myportfolio.us.ci',
    description:
      'Focused preview gallery of 10 flagship builds with quick live links.',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Flagship & Verified',
  'Cafes & Hospitality',
  'E-Commerce',
  'Dashboards & Portals',
];

export const ARCHIVE_CATEGORIES: ArchiveCategory[] = [
  'All',
  'WordPress & Business',
  'E-Commerce',
  'Cafes & Food',
  'Dashboards & Portals',
  'Landing & Funnels',
];

/**
 * Flagship & Google-verified builds ordered with .com / .in / verified domains first.
 * Every screenshot, title, domain, and alt text matches 1:1 with the live site.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'digital-azadi',
    title: 'Digital Azadi LMS',
    client: 'EdTech & Coaching · .com',
    category: 'E-Commerce',
    flagship: true,
    year: '2026',
    url: 'https://www.digitalazadi.com/',
    displayUrl: 'digitalazadi.com',
    image: '/images/digital-azadi.webp',
    imageAlt: 'Digital Azadi LMS hero landing page showing Vyapar Vidya System headline and free webinar CTA',
    badge: '4.9 · 1,120 Google Reviews',
    summary:
      'Custom WordPress LMS and enrollment funnel handling webinar signups, memberships, payments, and student support links.',
    problem:
      'Ad-driven webinar visitors bounced when landing pages, payment links, and the school portal lived across disconnected tools with slow mobile loads.',
    solution:
      'Built a unified WordPress LMS entry structure with clear webinar CTAs, dedicated School Login, Payments, Wall of Fame proof, and clean technical SEO.',
    result:
      'Supports 50k+ enrolled students across web funnels with verified 4.9★ Google presence (1,120 reviews).',
    tradeoff:
      'Kept the front-end on WordPress instead of migrating to a headless stack so the internal marketing team can edit webinar dates and copy without waiting on code deploys.',
    highlights: [
      'Custom WordPress LMS & membership routing',
      'Direct webinar registration & payment paths',
      'School login & student resource hubs',
      'On-page SEO supporting 1,120+ Google reviews',
    ],
    stack: ['WordPress', 'PHP', 'LMS', 'Technical SEO'],
    metrics: [
      { value: '4.9 / 5', label: 'Google Rating' },
      { value: '1,120', label: 'Reviews' },
      { value: '50k+', label: 'Students' },
    ],
  },
  {
    id: 'hydra-audio',
    title: 'Hydra Audio Store',
    client: 'Car & Portable Audio · .in',
    category: 'E-Commerce',
    flagship: true,
    year: '2025',
    url: 'https://www.hydraaudio.in/',
    displayUrl: 'hydraaudio.in',
    image: '/images/hydra-audio.webp',
    imageAlt: 'Hydra Audio Shopify storefront displaying subwoofer banner, search bar, and GST bill trust badges',
    badge: 'Google Sitelinks',
    summary:
      'Shopify storefront with custom Liquid templates for car subwoofers, portable audio, rewards, and prepaid order checkout.',
    problem:
      'High-wattage car audio specs made category browsing cluttered on phones, and buyers hesitated without visible warranty and GST billing clarity.',
    solution:
      'Structured category mega-menus, prominent search, a prepaid discount bar, and clear Fast Delivery / 7-Day Replacement / 1-Year Warranty / GST Bill trust cards.',
    result:
      'Earned structured Google Sitelinks directly in branded search with clean mobile product navigation.',
    tradeoff:
      'Stayed on native Shopify Liquid rather than a custom React headless build to keep checkout reliability, shipping apps, and GST invoicing zero-maintenance for the client.',
    highlights: [
      'Custom Shopify Liquid category templates',
      'Prepaid 5% off bar & rewards entry point',
      'Warranty, replacement & GST invoice strip',
      'Clean hierarchy indexed with Google Sitelinks',
    ],
    stack: ['Shopify', 'Liquid', 'Payments', 'E-Com SEO'],
    metrics: [
      { value: 'Sitelinks', label: 'Google Search' },
      { value: '5% Off', label: 'Prepaid Flow' },
      { value: 'GST', label: 'Billing Ready' },
    ],
  },
  {
    id: 'classmate-cafe',
    title: 'Classmate Cafe',
    client: 'Nandanvan, Nagpur · Primary Build',
    category: 'Cafes & Hospitality',
    flagship: true,
    year: '2026',
    url: 'https://classmatecafe.cc.cd/',
    displayUrl: 'classmatecafe.cc.cd',
    image: '/images/classmate-cafe.webp',
    imageAlt: 'Classmate Cafe website hero showing arched interior photo, Nandanvan location badge, and Book Table button',
    badge: '4.4 · 1,009 Google Reviews',
    summary:
      'Primary web app for Classmate Cafe with a 192-item searchable menu, real Instagram reels showcase, and seating-zone table booking.',
    problem:
      'Instagram bio visitors repeatedly asked for menu prices, Veg/Non-Veg options, and Nandanvan directions in DMs, slowing weekend bookings.',
    solution:
      'Engineered a mobile-first React menu with Veg/Non-Veg filtering, a pre-order tray with per-person bill estimates, and WhatsApp table reservation handoff.',
    result:
      'Replaced static PDF menus with a single shareable link backed by 1,009 Google reviews in East Nagpur.',
    tradeoff:
      'Routed final pre-orders to WhatsApp instead of building an online payment backend so the cafe pays zero payment-gateway fees and confirms seating personally.',
    highlights: [
      '192-item searchable menu with Veg/Non-Veg filters',
      'Pre-order tray & per-person bill estimator',
      'Cafe reels & filterable photo gallery',
      'Table reservation with preferred seating zones',
    ],
    stack: ['React', 'Tailwind CSS', 'WhatsApp Flow', 'Local SEO'],
    metrics: [
      { value: '192', label: 'Menu Items' },
      { value: '4.4 / 5', label: 'Google Rating' },
      { value: '1,009', label: 'Reviews' },
    ],
  },
  {
    id: 'fruffles',
    title: 'Fruffles Thickshakes',
    client: 'Tiranga Chowk, Nagpur',
    category: 'Cafes & Hospitality',
    flagship: true,
    year: '2026',
    url: 'https://fruffles.cc.cd/',
    displayUrl: 'fruffles.cc.cd',
    image: '/images/fruffles.webp',
    imageAlt: 'Fruffles Thickshakes hero showing flavor switcher buttons, strawberry shake preview card, and 4.8 Google rating',
    badge: '4.8 · 40 Google Reviews',
    summary:
      'Dessert cafe site featuring an interactive flavor switcher, Custom Shake Studio, price-filter menu, and counter ticket splitter.',
    problem:
      'Walk-in and Instagram guests wanted to browse prices and customize shakes quickly on mobile without pinching a printed menu image.',
    solution:
      'Built a tactile flavor switcher hero, a base-plus-toppings Shake Studio, max-price slider across 15 menu sections, and a copyable counter order ticket (#FRF).',
    result:
      'Gives Tiranga Chowk customers a fast, playful ordering guide paired with verified 4.8★ Google reviews.',
    tradeoff:
      'Kept the bill splitter and ticket generator purely client-side (zero login, zero database) so guests can build and share an order in seconds on spotty mobile data.',
    highlights: [
      'Hero flavor switcher with direct add-to-ticket',
      'Custom Shake Studio (base + toppings)',
      '15-section menu with max-price filter',
      'Counter ticket generator & friend bill splitter',
    ],
    stack: ['React', 'Custom JS', 'WhatsApp Order', 'Schema SEO'],
    metrics: [
      { value: '4.8 / 5', label: 'Google Rating' },
      { value: '40+', label: 'Shakes' },
      { value: '₹120', label: 'Starts At' },
    ],
  },
  {
    id: 'just-farm',
    title: 'Just Farm Dairy',
    client: 'Hingoli, Maharashtra',
    category: 'E-Commerce',
    flagship: true,
    year: '2026',
    url: 'https://justfarm.cc.cd/',
    displayUrl: 'justfarm.cc.cd',
    image: '/images/just-farm.webp',
    imageAlt: 'Just Farm Dairy Hingoli homepage featuring glass milk bottle, Marathi tagline, and Rs 79 per litre pricing',
    badge: '5.0 Google Rating',
    summary:
      'Bilingual Marathi/English D2C milk storefront showing morning slot timing, glass bottle delivery, and ₹79/L subscription plans.',
    problem:
      'Local households switching milk vendors wanted upfront clarity on raw milk purity, testing routine, morning slot hours, and per-litre cost.',
    solution:
      'Built a focused D2C storefront with Marathi/English messaging, purity testing details, doorstep slot banner (6:00–8:30 AM), and WhatsApp plan signup.',
    result:
      'Clear trust presentation aligned with a 5.0★ local Google profile in Hingoli.',
    tradeoff:
      'Handled subscription onboarding via WhatsApp rather than recurring auto-debit mandates because local customers prefer cash/UPI monthly settlement after delivery.',
    highlights: [
      'Bilingual English & Marathi copy',
      'Morning delivery slot banner (6–8:30 AM)',
      'Purity testing & farm reel section',
      'Direct WhatsApp subscription onboarding',
    ],
    stack: ['React', 'D2C Storefront', 'WhatsApp Order', 'Local SEO'],
    metrics: [
      { value: '5.0 / 5', label: 'Google Rating' },
      { value: '₹79/L', label: 'Listed Price' },
      { value: '6–8:30 AM', label: 'Delivery Slot' },
    ],
  },
  {
    id: 'dforno-pizzeria',
    title: 'Dforno Pizzeria',
    client: 'Wood-Fired Neapolitan Pizza · Nagpur',
    category: 'Cafes & Hospitality',
    year: '2026',
    url: 'https://dfornopizzeria.cc.cd/',
    displayUrl: 'dfornopizzeria.cc.cd',
    image: '/images/dforno-pizzeria.webp',
    imageAlt: 'Dforno Pizzeria website showing two wood-fired Neapolitan pizzas and direct Order Tray navigation',
    summary:
      'Photography-first pizzeria site with a direct Order Tray, Half & Half pizza builder, and quick links to Swiggy & Zomato.',
    problem:
      'Delivery apps flattened Dforno’s wood-fired Neapolitan identity into standard listing thumbnails with no brand story or Half & Half option.',
    solution:
      'Built a high-contrast menu storefront on Vercel spotlighting real pizza photography, Half & Half selection, locations, reserve flow, and a persistent Order Tray.',
    result:
      'Pairs direct web ordering with existing aggregator delivery channels from a single URL.',
    tradeoff:
      'Compressed large hero pizza photography from ~1 MB PNG down to 119 KB WebP to balance visual appetite against mobile load speed.',
    highlights: [
      'Photography-first hero with clear nav',
      'Direct Order Tray & Half & Half builder',
      'Swiggy & Zomato handoff buttons',
      'Locations, hours & table reserve links',
    ],
    stack: ['React', 'Tailwind CSS', 'Vercel', 'Image Opt'],
    metrics: [
      { value: 'Direct', label: 'Order Tray' },
      { value: '2-Way', label: 'Web + Apps' },
      { value: '119 KB', label: 'Hero WebP' },
    ],
  },
  {
    id: 'support-desk',
    title: 'Support Desk Engine',
    client: 'Internal Ops & Student Tickets',
    category: 'Dashboards & Portals',
    year: '2026',
    url: 'https://supports.cc.cd/',
    displayUrl: 'supports.cc.cd',
    image: '/images/support-desk.webp',
    imageAlt: 'Support Desk Engine login interface showing live sheet records panel and staff authentication form',
    summary:
      'Staff authentication portal and ticket tracker syncing live student leads and query logs directly with Google Sheets.',
    problem:
      'Support staff editing raw spreadsheets directly caused overwritten rows, missed follow-ups, and zero view of workload split per agent.',
    solution:
      'Built a dedicated login portal with staff profile selection, live sheet record telemetry, Kanban/table views, and two-way Google Sheets API sync.',
    result:
      'Centralizes student lead registration and staff workload visibility without forcing the team to abandon their existing spreadsheet workflow.',
    tradeoff:
      'Used Google Sheets as the backing store instead of Postgres so operations managers can still inspect, export, and audit rows in a familiar sheet.',
    highlights: [
      'Staff authentication & profile picker',
      'Live sheet record & workload split view',
      'Two-way Google Sheets API sync',
      'Kanban & table views for ticket triage',
    ],
    stack: ['React', 'TypeScript', 'Sheets API', 'RBAC'],
    metrics: [
      { value: '2-Way', label: 'Sheets Sync' },
      { value: 'RBAC', label: 'Staff Auth' },
      { value: 'Live', label: 'Queue Split' },
    ],
  },
];

/**
 * Deduplicated, HTTP-audited live portfolio directory.
 * Duplicate deployments (classmate-cafe-portal, classmate-cafe-nagpur, lokesh.digitalazadischool,
 * digital-azadi-support.vercel.app), dead DNS (task.icanserveu.com), and unready/auth-gated apps
 * (udaaous.vercel.app, daily-taskudpates.lovable.app) are intentionally excluded until manually verified.
 */
export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  // Flagship .com / .in / Business & WordPress (9)
  {
    title: 'Digital Azadi LMS',
    category: 'WordPress & Business',
    url: 'https://www.digitalazadi.com/',
    displayUrl: 'digitalazadi.com',
    description: 'WordPress LMS and webinar funnel portal serving 50,000+ active students.',
    tags: ['WordPress', 'LMS'],
    badge: '4.9 · 1,120',
  },
  {
    title: 'Minimum Code Culture',
    category: 'WordPress & Business',
    url: 'https://minimumcodeculture.com/',
    displayUrl: 'minimumcodeculture.com',
    description: 'Digital engineering agency website built with custom WordPress architecture.',
    tags: ['WordPress', 'SEO'],
    badge: 'Knowledge Panel',
  },
  {
    title: 'Examplad Media PR',
    category: 'WordPress & Business',
    url: 'https://exampladmedia.com/',
    displayUrl: 'exampladmedia.com',
    description: 'Digital PR & communications agency site structured for organic search.',
    tags: ['WordPress', 'SEO'],
  },
  {
    title: 'Kyoto Logic',
    category: 'WordPress & Business',
    url: 'https://kyotologic.com/',
    displayUrl: 'kyotologic.com',
    description: 'Software studio website presenting custom web apps and engineering services.',
    tags: ['WordPress', 'Studio'],
  },
  {
    title: 'Digitilize Construction',
    category: 'WordPress & Business',
    url: 'https://digitilizeconstruction.com/',
    displayUrl: 'digitilizeconstruction.com',
    description: 'Enterprise construction and infrastructure services WordPress site.',
    tags: ['WordPress', 'B2B'],
  },
  {
    title: 'Dan Marold — Chill6',
    category: 'WordPress & Business',
    url: 'https://danielrmarold.com/',
    displayUrl: 'danielrmarold.com',
    description: 'Personal brand and wellness consulting site built on WordPress.',
    tags: ['WordPress', 'Brand'],
  },
  {
    title: 'Journey Travel Egypt',
    category: 'WordPress & Business',
    url: 'https://journeytravel-egypt.com/',
    displayUrl: 'journeytravel-egypt.com',
    description: 'Private Egypt tours & Nile cruise agency site (re-classified from old archive mislabel).',
    tags: ['Travel', 'Web'],
    note: 'Confirm ownership',
  },
  {
    title: 'Piush Bhandari Portfolio',
    category: 'WordPress & Business',
    url: 'https://me.piushbhandari.cc.cd/',
    displayUrl: 'me.piushbhandari.cc.cd',
    description: 'Executive profile for Senior Projects Leader & Water Treatment Specialist.',
    tags: ['React', 'Portfolio'],
  },
  {
    title: 'Hr. Amin Ali Panjwani Clinic',
    category: 'WordPress & Business',
    url: 'https://hr-amin-ali-panjwani.vercel.app/',
    displayUrl: 'hr-amin-ali-panjwani.vercel.app',
    description: 'Acupressure & neurotherapy clinic site with structured appointment booking.',
    tags: ['Healthcare', 'Vercel'],
  },

  // E-Commerce (4)
  {
    title: 'Hydra Audio Store',
    category: 'E-Commerce',
    url: 'https://www.hydraaudio.in/',
    displayUrl: 'hydraaudio.in',
    description: 'Custom Liquid Shopify storefront for car & portable audio gear.',
    tags: ['Shopify', 'Liquid'],
    badge: 'Sitelinks',
  },
  {
    title: 'Medilife Online',
    category: 'E-Commerce',
    url: 'https://medilifeonline.shop/',
    displayUrl: 'medilifeonline.shop',
    description: 'Homeopathic medicine e-commerce store built on WordPress & WooCommerce.',
    tags: ['WooCommerce', 'Store'],
    badge: 'Google Verified',
  },
  {
    title: 'Just Farm Dairy Hingoli',
    category: 'E-Commerce',
    url: 'https://justfarm.cc.cd/',
    displayUrl: 'justfarm.cc.cd',
    description: 'Bilingual Marathi/English D2C milk & ghee subscription storefront.',
    tags: ['D2C', 'WhatsApp'],
    badge: '5.0 Google',
  },
  {
    title: 'Dal Dhokali Storefront',
    category: 'E-Commerce',
    url: 'https://daldhokali.vercel.app/',
    displayUrl: 'daldhokali.vercel.app',
    description: 'Primary React storefront for Jodhpuri recipes, brass gifts & mukhwas with WhatsApp ordering.',
    tags: ['React', 'WhatsApp'],
  },

  // Cafes & Food (4 — deduplicated to primary canonical URLs only)
  {
    title: 'Classmate Cafe',
    category: 'Cafes & Food',
    url: 'https://classmatecafe.cc.cd/',
    displayUrl: 'classmatecafe.cc.cd',
    description: 'Primary live site: 192-item menu, reels gallery, pre-order tray & table booking.',
    tags: ['React', 'WhatsApp'],
    badge: '4.4 · 1,009',
  },
  {
    title: 'Fruffles Thickshakes',
    category: 'Cafes & Food',
    url: 'https://fruffles.cc.cd/',
    displayUrl: 'fruffles.cc.cd',
    description: 'Custom Shake Studio, 15-section menu, counter order ticket & bill splitter.',
    tags: ['React', 'Ordering'],
    badge: '4.8 · 40',
  },
  {
    title: 'Dforno Pizzeria',
    category: 'Cafes & Food',
    url: 'https://dfornopizzeria.cc.cd/',
    displayUrl: 'dfornopizzeria.cc.cd',
    description: 'Wood-fired Neapolitan pizza storefront with Order Tray & Half & Half builder.',
    tags: ['React', 'Vercel'],
  },
  {
    title: 'Saoji Khaoji',
    category: 'Cafes & Food',
    url: 'https://saojikhaojii.vercel.app/',
    displayUrl: 'saojikhaojii.vercel.app',
    description: 'Nagpuri Saoji cuisine ordering web app with dynamic menu routing and cart state.',
    tags: ['React', 'Cart'],
  },

  // Dashboards & Portals (5 — deduplicated)
  {
    title: 'Support Desk Engine',
    category: 'Dashboards & Portals',
    url: 'https://supports.cc.cd/',
    displayUrl: 'supports.cc.cd',
    description: 'Staff auth portal, ticket logger & live two-way Google Sheets sync.',
    tags: ['React', 'Sheets API'],
  },
  {
    title: 'Digital Azadi Support',
    category: 'Dashboards & Portals',
    url: 'https://digitalsupport.cc.cd/',
    displayUrl: 'digitalsupport.cc.cd',
    description: 'Primary operations portal for ticketing, Kanban SLA queues & WhatsApp routing.',
    tags: ['Kanban', 'SLA'],
  },
  {
    title: 'StaffDesk Operations',
    category: 'Dashboards & Portals',
    url: 'https://staffdesk.us.ci/',
    displayUrl: 'staffdesk.us.ci',
    description: 'Client & employee management dashboard with role-based login access.',
    tags: ['RBAC', 'Portal'],
  },
  {
    title: 'Chakravyuh SaaS',
    category: 'Dashboards & Portals',
    url: 'https://chakravyuh.ai/',
    displayUrl: 'chakravyuh.ai',
    description: 'Enterprise operations & CRM workflow suite (FastAPI backend + web UI).',
    tags: ['FastAPI', 'SaaS'],
  },
  {
    title: 'Interactive Developer CV',
    category: 'Dashboards & Portals',
    url: 'https://sbresume.lovable.app/',
    displayUrl: 'sbresume.lovable.app',
    description: 'Live career timeline and skill overview for Sachin S. Bandebuche.',
    tags: ['React', 'Resume'],
  },

  // Landing & Funnels (3)
  {
    title: 'Dhane Master M1 Webinar',
    category: 'Landing & Funnels',
    url: 'https://dhane-master-webinar.vercel.app/',
    displayUrl: 'dhane-master-webinar.vercel.app',
    description: 'MSBTE diploma Basic Mathematics live masterclass enrollment page.',
    tags: ['EdTech', 'Funnel'],
  },
  {
    title: 'VyaparPrarambh Webinar',
    category: 'Landing & Funnels',
    url: 'https://test-landing-page-woad-one.vercel.app/',
    displayUrl: 'test-landing-page-woad-one.vercel.app',
    description: 'Hindi business workshop registration landing page hosted on Vercel.',
    tags: ['Landing', 'Vercel'],
  },
  {
    title: 'PixelCraft Studio Demo',
    category: 'Landing & Funnels',
    url: 'https://sbportfoliosite.lovable.app/',
    displayUrl: 'sbportfoliosite.lovable.app',
    description: 'Experimental web systems demo (corrected from old duplicate archive label).',
    tags: ['Demo', 'UI'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'UI Design & Page Architecture',
    subtitle: 'Built around your actual offer, not a recycled template',
    description:
      'Every project starts with page structure and mobile reading order — clear menus, pricing placement, trust proof, and direct action buttons that make sense for Instagram and Google traffic.',
    deliverables: [
      'Custom typography & layout grid',
      'Mobile-first component specs',
      'Real content hierarchy (zero lorem ipsum)',
      'Accessible contrast & keyboard focus states',
    ],
    timeline: '3–5 days',
    icon: 'palette',
  },
  {
    index: '02',
    title: 'WordPress, Shopify & React Builds',
    subtitle: 'Right tool for the job — no forced over-engineering',
    description:
      'If your team needs to edit pages daily, we build clean WordPress or Shopify Liquid themes. If you want custom interactive ordering or a sub-second storefront, we write React & TypeScript.',
    deliverables: [
      'Custom React / TypeScript frontends',
      'WordPress themes, LMS & WooCommerce',
      'Shopify Liquid storefronts & checkout',
      'Menus, reservations & WhatsApp order trays',
    ],
    timeline: '7–18 days',
    icon: 'code',
  },
  {
    index: '03',
    title: 'Dashboards & Internal Portals',
    subtitle: 'Replace fragile spreadsheets with usable tools',
    description:
      'Focused internal software for small teams: ticket logging, staff role login, Kanban queues, REST API integrations, and two-way Google Sheets sync when you want simple data ownership.',
    deliverables: [
      'Operations & ticket dashboards',
      'Role-based staff login (RBAC)',
      'Google Sheets & webhook sync',
      'Clear CSV / reporting views',
    ],
    timeline: '2–4 weeks',
    icon: 'layers',
  },
  {
    index: '04',
    title: 'Technical SEO & Web Vitals',
    subtitle: 'Clean markup, compressed media, indexable pages',
    description:
      'No empty SEO promises — we ship WebP/AVIF media, semantic HTML, canonical URLs, Open Graph tags, JSON-LD Schema, XML sitemaps, and Search Console verification on every launch.',
    deliverables: [
      'Image compression & CLS prevention',
      'Canonical, OG & JSON-LD schema',
      'robots.txt & sitemap.xml setup',
      'Google Search Console verification',
    ],
    timeline: 'Included on launch',
    icon: 'trending',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Scope & Content Audit',
    duration: 'Day 1–2',
    summary:
      'We review your Instagram, existing site, photos, and customer questions, then lock a short feature list and fixed 40 / 30 / 30 milestone schedule.',
    outputs: ['Sitemap & scope doc', '40% kickoff milestone', 'Photo & copy checklist'],
  },
  {
    number: '02',
    title: 'Layout & Mobile UI',
    duration: 'Day 3–5',
    summary:
      'Draft real headlines, brand colors, and mobile-first layouts so you review actual structure before engineering starts — one focused feedback round.',
    outputs: ['Mobile & desktop layout', 'Real copy pass', 'Design sign-off'],
  },
  {
    number: '03',
    title: 'Development & QA',
    duration: 'Day 6–12',
    summary:
      'Production code with working forms, WhatsApp ordering, payments or Sheets sync, WebP image tuning, and cross-device testing on a live staging URL.',
    outputs: ['Staging URL review', '30% staging milestone', 'Mobile & link QA'],
  },
  {
    number: '04',
    title: 'SEO, Launch & Handover',
    duration: 'Launch + 30d',
    summary:
      'DNS, SSL, canonical tags, sitemap submission, GitHub/domain transfer in your name, final 30% milestone, and 30 days of direct bug-fix support.',
    outputs: ['Live domain & SSL', '30% launch milestone', '100% code ownership'],
  },
];

/** Verifiable Google Business & Search entries — click through to each live domain */
export const GOOGLE_PROOF: GoogleProofItem[] = [
  {
    brand: 'Digital Azadi',
    rating: '4.9 / 5',
    detail: '1,120 Google reviews',
    url: 'https://www.digitalazadi.com/',
    domain: 'digitalazadi.com',
  },
  {
    brand: 'Classmate Cafe',
    rating: '4.4 / 5',
    detail: '1,009 Google reviews',
    url: 'https://classmatecafe.cc.cd/',
    domain: 'classmatecafe.cc.cd',
  },
  {
    brand: 'Fruffles Thickshakes',
    rating: '4.8 / 5',
    detail: '40 Google reviews',
    url: 'https://fruffles.cc.cd/',
    domain: 'fruffles.cc.cd',
  },
  {
    brand: 'Just Farm Dairy',
    rating: '5.0 / 5',
    detail: 'Google verified',
    url: 'https://justfarm.cc.cd/',
    domain: 'justfarm.cc.cd',
  },
  {
    brand: 'Hydra Audio',
    rating: 'Sitelinks',
    detail: 'Google Search verified',
    url: 'https://www.hydraaudio.in/',
    domain: 'hydraaudio.in',
  },
  {
    brand: 'Medilife Online',
    rating: 'Sitelinks',
    detail: 'Google Search verified',
    url: 'https://medilifeonline.shop/',
    domain: 'medilifeonline.shop',
  },
  {
    brand: 'Minimum Code Culture',
    rating: 'Panel',
    detail: 'Google Knowledge Panel',
    url: 'https://minimumcodeculture.com/',
    domain: 'minimumcodeculture.com',
  },
  {
    brand: 'Abbydraw Studio',
    rating: '4.7 / 5',
    detail: '83 reviews (SSL pending check)',
    url: 'https://abbydrawdesigns.com/',
    domain: 'abbydrawdesigns.com',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'How does your 40 / 30 / 30 milestone billing work?',
    answer:
      '40% starts the project and locks scope, 30% is due once you approve the working staging build, and the final 30% is due at launch before full domain/code handover. You only pay after seeing real progress.',
  },
  {
    question: 'Do we get full source code and domain ownership?',
    answer:
      'Yes. Domains, hosting, GitHub repos, and Shopify/WordPress admin accounts stay in your name from day one, followed by 30 days of direct post-launch bug-fix support.',
  },
  {
    question: 'How do you choose between WordPress, Shopify, and custom React?',
    answer:
      'Non-technical teams editing blog/webinar pages daily get WordPress. Physical retail stores needing GST invoices and shipping apps get Shopify. Interactive menus, order tickets, and custom dashboards get React & TypeScript.',
  },
  {
    question: 'Can you add WhatsApp ordering, online menus, or table bookings?',
    answer:
      'Yes — Classmate Cafe, Fruffles, and Dforno Pizzeria all use custom menus, pre-order trays, and one-tap WhatsApp checkout flows with zero extra aggregator commission.',
  },
  {
    question: 'Why are some client quotes missing from this page?',
    answer:
      'During our 2026 site audit we removed older quotes that lacked verified business ownership links. Rather than keep unverified attributions, we link directly to live domains and verifiable Google listings while collecting signed client reviews.',
  },
  {
    question: 'Do you work only in Nagpur?',
    answer:
      'Studio Aisehi is based in Nagpur, Maharashtra, and collaborates remotely with small businesses, founders, and agencies across India and internationally.',
  },
];
