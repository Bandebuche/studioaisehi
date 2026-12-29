import type {
  FaqItem,
  GoogleProofItem,
  PricingTier,
  ProcessStep,
  ProjectCategory,
  ProjectItem,
  ServiceItem,
  TestimonialItem,
} from '../types';

export const STUDIO_INFO = {
  name: 'Studio Aisehi',
  handle: '@studioaisehi',
  founderName: 'Sachin Bandebuche',
  founderHandle: '@sachin_xxiv',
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

export const HERO_METRICS = [
  { value: '38+', label: 'Live Shipped Websites' },
  { value: '4+ Yrs', label: 'Production Experience' },
  { value: '8', label: 'Google-Verified Brands' },
  { value: '<1s', label: 'Page Speed Target' },
];

export const MARQUEE_ITEMS = [
  'Web Design',
  'WordPress & Shopify',
  'AI Web Apps',
  'WhatsApp Commerce',
  'Menu & Booking Systems',
  'Technical SEO',
  'UI/UX Systems',
  'Local Maps Growth',
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Cafes & Hospitality',
  'E-Commerce',
  'AI & SaaS',
  'Websites',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'classmate-cafe',
    title: 'Classmate Cafe',
    client: 'Nandanvan, Nagpur',
    category: 'Cafes & Hospitality',
    tag: 'Interactive Menu · Reels Gallery · Table Booking',
    year: '2026',
    url: 'https://classmatecafe.cc.cd/',
    displayUrl: 'classmatecafe.cc.cd',
    image: '/images/classmate-cafe.png',
    badge: '4.4★ · 1,009 Google Reviews',
    accentColor: '#8C5830',
    featured: true,
    summary:
      'Turns Instagram profile visitors into confirmed table bookings with an interactive 192-item food & drinks menu, real café reels showcase, and instant WhatsApp pre-ordering.',
    challenge:
      'Customers browsing Instagram had to DM for menu prices, directions, and seating availability — losing high-intent weekend diners.',
    solution:
      'Built a warm, editorial mobile-first web experience pairing expressive typography with live Veg/Non-Veg menu filters, pre-order bill estimation, and a seating-preference reservation flow.',
    highlights: [
      '192-item searchable menu with Veg/Non-Veg filters',
      'Pre-order tray & per-person bill estimator',
      'Instagram Reels & 32-photo filterable gallery',
      'Table reservation with preferred seating zones',
      'Direct WhatsApp pre-order & Google Maps link',
      'Fast mobile loading tuned for Instagram bio clicks',
    ],
    stack: ['React', 'Tailwind CSS', 'WhatsApp Flow', 'Local SEO'],
    metrics: [
      { value: '190+', label: 'Drinks & Plates' },
      { value: '4.4★', label: 'Google Rating' },
      { value: '1,009', label: 'Local Reviews' },
    ],
  },
  {
    id: 'fruffles',
    title: 'Fruffles Thickshakes',
    client: 'Tiranga Chowk, Nagpur',
    category: 'Cafes & Hospitality',
    tag: 'Custom Shake Studio · Live Order Ticket',
    year: '2026',
    url: 'https://fruffles.cc.cd/',
    displayUrl: 'fruffles.cc.cd',
    image: '/images/fruffles.png',
    badge: '4.8★ · 40 Reviews',
    accentColor: '#D9413B',
    featured: true,
    summary:
      'Playful dessert café storefront featuring a live Custom Shake Studio, flavor switcher hero, searchable menu with max-price slider, and counter-ticket bill splitting.',
    challenge:
      'Needed a standout mobile web experience that reflected Fruffles’ fun brand energy while speeding up walk-in and WhatsApp dessert orders.',
    solution:
      'Designed a blush-cream interactive storefront where guests mix custom shakes visually, generate live counter tickets (#FRF), split bills between friends, and explore verified reviews.',
    highlights: [
      'Interactive flavor switcher in the hero section',
      'Custom Shake Studio with live visual glass fill',
      '15-section menu with price slider & Surprise Me picker',
      'Live order ticket & friend bill splitter',
      'Verified Google reviews showcase',
      'Interactive neighborhood map view switcher',
    ],
    stack: ['React', 'Interactive UI', 'WhatsApp Ordering', 'Schema SEO'],
    metrics: [
      { value: '4.8★', label: 'Google Rating' },
      { value: '40+', label: 'Thick Shakes' },
      { value: '₹120', label: 'Starting Price' },
    ],
  },
  {
    id: 'dforno-pizzeria',
    title: 'Dforno Pizzeria',
    client: 'Wood-Fired Neapolitan Pizza',
    category: 'E-Commerce',
    tag: 'Online Order Tray · Half & Half Ordering',
    year: '2026',
    url: 'https://dfornopizzeria.cc.cd/',
    displayUrl: 'dfornopizzeria.cc.cd',
    image: '/images/dforno-pizzeria.png',
    accentColor: '#C82820',
    featured: true,
    summary:
      'High-appetite dark editorial pizzeria site built to spotlight wood-fired Neapolitan craftsmanship with direct ordering tray and Swiggy/Zomato links.',
    challenge:
      'Heavy aggregator listings hid the brand’s authentic artisan identity and story behind plain thumbnail cards.',
    solution:
      'Crafted a bold photography-first storefront with crisp menu navigation, Half & Half ordering flow, table reservation, and prominent direct order tray.',
    highlights: [
      'Full-bleed photography-first hero presentation',
      'Integrated Order Tray & Half & Half picker',
      'Swiggy & Zomato delivery shortcuts',
      'Store locations, hours & reserve flow',
    ],
    stack: ['React', 'Tailwind CSS', 'Vercel', 'Performance UX'],
    metrics: [
      { value: 'Direct', label: 'Order Tray' },
      { value: '2-Way', label: 'Aggregator + Web' },
      { value: 'Fast', label: 'Mobile UX' },
    ],
  },
  {
    id: 'just-farm',
    title: 'Just Farm Dairy',
    client: 'Hingoli, Maharashtra',
    category: 'E-Commerce',
    tag: 'D2C Subscription · WhatsApp Commerce',
    year: '2026',
    url: 'https://justfarm.cc.cd/',
    displayUrl: 'justfarm.cc.cd',
    image: '/images/just-farm.png',
    badge: '5.0★ Google Proof',
    accentColor: '#134A32',
    summary:
      'Direct-to-consumer farm dairy storefront with bilingual Marathi/English messaging, daily milk subscription plans, purity lab storytelling, and WhatsApp support.',
    challenge:
      'Local customers needed clear trust proof on raw milk purity, morning delivery slots, and pricing before switching from regular vendors.',
    solution:
      'Built an earthy deep-emerald storefront spotlighting daily QA tests, eco glass bottle delivery, ₹79/L transparent pricing, and one-tap milk plan onboarding.',
    highlights: [
      'Bilingual English & Marathi value proposition',
      'Morning slot & doorstep delivery banner',
      'Purity Lab & live farm reel integration',
      'Subscription plans with WhatsApp support',
    ],
    stack: ['React', 'D2C UX', 'WhatsApp Commerce', 'Local SEO'],
    metrics: [
      { value: '5.0★', label: 'Google Rating' },
      { value: '₹79/L', label: 'Transparent Plan' },
      { value: 'D2C', label: 'Glass Delivery' },
    ],
  },
  {
    id: 'hydra-audio',
    title: 'Hydra Audio Store',
    client: 'Car & Portable Audio Brand',
    category: 'E-Commerce',
    tag: 'Headless Shopify · E-Commerce Storefront',
    year: '2025',
    url: 'https://www.hydraaudio.in/',
    displayUrl: 'hydraaudio.in',
    image: '/images/hydra-audio.png',
    badge: 'Google Sitelinks',
    accentColor: '#E11D38',
    summary:
      'High-impact Shopify e-commerce store built for car audio enthusiasts featuring fast category browsing, rewards widget, GST billing trust chips, and prepaid discounts.',
    challenge:
      'Technical product catalogs can overwhelm buyers without clean category hierarchy, warranty clarity, and quick search.',
    solution:
      'Engineered a bold high-contrast storefront with mega-menu navigation, instant search, hero product spotlight slider, trust guarantees, and seamless checkout.',
    highlights: [
      'Custom Shopify storefront & Liquid templates',
      'Prepaid discount bar & Hydra Rewards widget',
      'Fast Delivery, Replacement & GST Bill trust strip',
      'Search-friendly structure earning Google Sitelinks',
    ],
    stack: ['Shopify', 'Liquid', 'Payments', 'E-Commerce SEO'],
    metrics: [
      { value: 'Verified', label: 'Google Sitelinks' },
      { value: '5% Off', label: 'Prepaid Funnel' },
      { value: 'GST', label: 'Invoice Ready' },
    ],
  },
  {
    id: 'support-desk',
    title: 'Support Desk Engine',
    client: 'Internal Ops & Student Support',
    category: 'AI & SaaS',
    tag: 'Live Telemetry · Google Sheets Sync Portal',
    year: '2026',
    url: 'https://supports.cc.cd/',
    displayUrl: 'supports.cc.cd',
    image: '/images/support-desk.png',
    accentColor: '#2563EB',
    summary:
      'Real-time support portal combining clean staff authentication, live workload telemetry, Kanban ticket triage, and bidirectional Google Sheets backend syncing.',
    challenge:
      'Teams juggling hundreds of daily student leads and tickets in raw spreadsheets suffered from missed follow-ups and zero SLA visibility.',
    solution:
      'Built a calm SaaS-grade operations portal that syncs live with Google Sheets while giving staff profile switching, workload split metrics, and instant ticket logging.',
    highlights: [
      'Role-based staff login & quick profile selector',
      'Live engine telemetry & workload split card',
      'Bidirectional Google Sheets API synchronization',
      'Organized Kanban & table views for fast triage',
    ],
    stack: ['React', 'TypeScript', 'Google Sheets API', 'Dashboard UI'],
    metrics: [
      { value: 'Live', label: 'Telemetry Sync' },
      { value: '2-Way', label: 'Sheets Backend' },
      { value: 'RBAC', label: 'Staff Auth' },
    ],
  },
  {
    id: 'digital-azadi',
    title: 'Digital Azadi LMS',
    client: 'EdTech & Coaching Platform',
    category: 'Websites',
    tag: 'Custom WordPress LMS · High-Traffic Platform',
    year: '2026',
    url: 'https://digitalazadi.com/',
    displayUrl: 'digitalazadi.com',
    image: '/images/digital-azadi.png',
    badge: '4.9★ · 1,120 Reviews',
    accentColor: '#7C3AED',
    summary:
      'Large-scale WordPress & LMS platform supporting webinars, memberships, payment flows, student resources, and AI-powered business education funnels.',
    challenge:
      'Needed fast, reliable landing and membership architecture capable of converting high ad-driven webinar traffic without breaking user journeys.',
    solution:
      'Delivered a sharp dark-mode authority hero, structured webinar funnels, Wall of Fame proof, school login routing, and conversion-tuned SEO pages.',
    highlights: [
      'Custom WordPress LMS & membership architecture',
      'High-converting webinar registration CTAs',
      'Dedicated School Login, Payments & Support hubs',
      'SEO foundation backed by 1,120+ Google reviews',
    ],
    stack: ['WordPress', 'Custom LMS', 'Funnels', 'Technical SEO'],
    metrics: [
      { value: '4.9★', label: 'Google Rating' },
      { value: '1,120', label: 'Google Reviews' },
      { value: '50k+', label: 'Student Scale' },
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Web Design & UI/UX',
    subtitle: 'Editorial aesthetics engineered to convert',
    description:
      'Custom visual direction tailored to your brand personality — not recycled templates. Every section is designed mobile-first for Instagram bio traffic.',
    deliverables: [
      'Brand-aligned visual system & typography',
      'High-converting landing & service pages',
      'Mobile-first responsive layouts',
      'Interactive micro-animations & states',
    ],
    timeline: '3–5 Days',
    icon: 'palette',
  },
  {
    index: '02',
    title: 'Development & E-Commerce',
    subtitle: 'React, WordPress & Shopify built cleanly',
    description:
      'From interactive café menus and table reservations to full WooCommerce and Shopify stores with Razorpay, UPI, and WhatsApp ordering.',
    deliverables: [
      'Custom React / Next.js / WordPress builds',
      'Shopify & WooCommerce storefronts',
      'Razorpay, UPI & WhatsApp checkout flows',
      'Menus, booking forms & inquiry systems',
    ],
    timeline: '7–18 Days',
    icon: 'code',
  },
  {
    index: '03',
    title: 'AI Web Apps & Systems',
    subtitle: 'Automation, dashboards & smart tools',
    description:
      'Go beyond static websites with custom SaaS portals, live ticket trackers, Google Sheets automations, and AI-assisted business workflows.',
    deliverables: [
      'Custom admin & operations dashboards',
      'AI chat, search & workflow integrations',
      'REST API & Google Sheets live sync',
      'Role-based portals & CRM hooks',
    ],
    timeline: '2–4 Weeks',
    icon: 'cpu',
  },
  {
    index: '04',
    title: 'SEO & Local Growth',
    subtitle: 'Be found on Google, not only Instagram',
    description:
      'Clean technical architecture, Core Web Vitals speed tuning, Schema.org markup, and Google Business Profile alignment so searchers actually discover you.',
    deliverables: [
      'Core Web Vitals & image optimization',
      'On-page SEO & Schema JSON-LD setup',
      'Google Search Console & Analytics',
      'Google Maps & local intent structure',
    ],
    timeline: 'Included on builds',
    icon: 'trending',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery & IG Audit',
    duration: 'Day 1–2',
    summary:
      'We audit your Instagram profile, competitors, customer journey, and offers — turning casual scrollers into a focused site map.',
    outputs: ['Site map & goals', 'Conversion flow plan', 'Content checklist'],
  },
  {
    number: '02',
    title: 'Visual Direction',
    duration: 'Day 3–5',
    summary:
      'Typography, color system, hero concept, and mobile layout drafted specifically around your brand tone so nothing looks generic.',
    outputs: ['Hero & style direction', 'Mobile-first UI', '1-on-1 feedback round'],
  },
  {
    number: '03',
    title: 'Build & Integrations',
    duration: 'Day 6–12',
    summary:
      'Clean production code with working WhatsApp flows, booking/menu forms, payment gateways, animations, and responsive polish.',
    outputs: ['Staging preview link', 'Forms & WhatsApp live', 'Speed optimization'],
  },
  {
    number: '04',
    title: 'SEO, Launch & Support',
    duration: 'Launch + 30d',
    summary:
      'Domain connection, SSL, Google Search Console submission, schema markup, and 30 days of post-launch support with full source ownership.',
    outputs: ['Live domain & SSL', 'GSC & Analytics setup', '30-day launch care'],
  },
];

export const GOOGLE_PROOF: GoogleProofItem[] = [
  { brand: 'Digital Azadi', rating: '4.9★', detail: '1,120 Reviews', url: 'https://digitalazadi.com/' },
  { brand: 'Fruffles', rating: '4.8★', detail: '40 Reviews', url: 'https://fruffles.cc.cd/' },
  { brand: 'Classmate Cafe', rating: '4.4★', detail: '1,009 Reviews', url: 'https://classmatecafe.cc.cd/' },
  { brand: 'Just Farm Dairy', rating: '5.0★', detail: 'Google Verified', url: 'https://justfarm.cc.cd/' },
  { brand: 'Abbydraw Studio', rating: '4.7★', detail: '83 Reviews', url: 'https://abbydrawdesigns.com/' },
  { brand: 'Hydra Audio', rating: 'Sitelinks', detail: 'Google Verified', url: 'https://www.hydraaudio.in/' },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Piyush Bhandari',
    role: 'Client Feedback',
    quote:
      'Sachin redesigned our dessert ordering platform with lightning-fast speeds and high conversion. Our online pickup and delivery orders increased significantly within weeks.',
    rating: 5,
  },
  {
    name: 'Adinath Katkar',
    role: 'Client Feedback',
    quote:
      'Sachin delivered an intelligent web platform with seamless automation and clean design. Very responsive communication, strong technical execution, and reliable delivery.',
    rating: 5,
  },
  {
    name: 'Sandeep Bhansali',
    role: 'Client Feedback',
    quote:
      'The Support Desk and SLA Dashboard streamlined hundreds of daily student tickets into an organized Kanban queue. The Google Sheets bidirectional sync works flawlessly.',
    rating: 5,
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Business Landing Page / Menu Site',
    priceInr: '₹10,000 – ₹18,000',
    priceUsd: '$150 – $250',
    timeline: '5–7 Days',
    idealFor: 'Cafés, creators & local businesses launching fast.',
    features: [
      '1–5 custom mobile-first pages',
      'Direct WhatsApp & call CTAs',
      'Google Maps & Search Console setup',
      'Fast loading & clean on-page SEO',
      '30 days post-launch support',
    ],
    ctaLabel: 'Choose Starter',
  },
  {
    id: 'growth',
    name: 'Growth',
    tagline: 'Custom Brand / Studio Website',
    priceInr: '₹20,000 – ₹35,000',
    priceUsd: '$280 – $480',
    timeline: '8–14 Days',
    popular: true,
    idealFor: 'Startups, agencies & hospitality brands scaling leads.',
    features: [
      '6–12 custom designed pages',
      'WordPress or modern React web app',
      'Interactive menus, gallery & booking flows',
      'Local SEO, schema markup & <1s tuning',
      '100% source ownership & launch training',
    ],
    ctaLabel: 'Start Growth Build',
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce',
    tagline: 'Online Store & D2C Brand',
    priceInr: '₹28,000 – ₹55,000',
    priceUsd: '$380 – $720',
    timeline: '12–18 Days',
    idealFor: 'Retail brands selling products across India.',
    features: [
      'Shopify or WooCommerce storefront',
      'Razorpay, UPI & COD checkout ready',
      'Shipping sync (Shiprocket / Delhivery)',
      'GST invoicing & WhatsApp order alerts',
      'Category SEO & conversion polish',
    ],
    ctaLabel: 'Build My Store',
  },
  {
    id: 'ai-app',
    name: 'AI Web App',
    tagline: 'Custom SaaS & AI Systems',
    priceInr: '₹40,000 – ₹85,000+',
    priceUsd: '$550 – $1,200+',
    timeline: 'Custom Scope',
    idealFor: 'Teams needing dashboards, portals & AI workflows.',
    features: [
      'Custom React/TypeScript web application',
      'Dashboards, RBAC portals & API sync',
      'AI agent & automation integrations',
      '40 / 30 / 30 milestone billing',
      '30 days priority post-launch support',
    ],
    ctaLabel: 'Scope My App',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'How fast can you launch my website?',
    answer:
      'Starter landing pages and café websites usually go live in 5–7 days. Multi-page brand websites take 8–14 days, and Shopify/WooCommerce stores take 12–18 days once content and photos are ready.',
  },
  {
    question: 'Can you add WhatsApp ordering, online menus, or table bookings?',
    answer:
      'Yes — that is one of our specialties. Like we built for Classmate Cafe and Fruffles, we design interactive searchable menus, pre-order bill calculators, table reservations, and one-tap WhatsApp checkout flows.',
  },
  {
    question: 'Do you only work with businesses in Nagpur?',
    answer:
      'We are based in Nagpur, Maharashtra, and love working with local brands — plus we build remotely for startups, agencies, and founders across India and worldwide.',
  },
  {
    question: 'How do payments and ownership work?',
    answer:
      'Projects follow simple 40 / 30 / 30 milestones (kickoff, staging approval, launch). After launch you get 100% ownership of your code, domain, accounts, and 30 days of free support.',
  },
  {
    question: 'Will I need to pay extra for domain and hosting?',
    answer:
      'Domain names and third-party hosting/Shopify plans are billed directly in your name so you always stay in control. We help you choose the most cost-effective setup and handle deployment for you.',
  },
  {
    question: 'How do I get started from Instagram?',
    answer:
      'Simply DM "WEBSITE" to @studioaisehi on Instagram, message us on WhatsApp, or use the Quick Project Brief button on this page to send your brand details in under a minute.',
  },
];
