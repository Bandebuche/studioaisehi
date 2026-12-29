import type {
  ArchiveCategory,
  ArchiveProject,
  FaqItem,
  GoogleProofItem,
  PricingTier,
  ProcessStep,
  ProjectCategory,
  ProjectItem,
  ServiceItem,
  StudioPlatform,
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

/** All 3 connected web properties unified directly under Studio Aisehi */
export const STUDIO_PLATFORMS: StudioPlatform[] = [
  {
    name: 'Studio Lead Developer',
    role: 'Founder Profile & Experience',
    url: 'https://sachinbandebuche.cc.cd/',
    displayUrl: 'sachinbandebuche.cc.cd',
    description:
      'Lead developer profile, 4+ years of production web engineering history, Nagpur pricing guide, and verified client work.',
    tag: 'Lead Dev Hub',
  },
  {
    name: 'Complete Project Archive',
    role: '38+ Live Shipped Websites',
    url: 'https://websitelink.cc.cd/',
    displayUrl: 'websitelink.cc.cd',
    description:
      'Full technical index of every WordPress portal, Shopify store, SaaS dashboard, and custom web app shipped by Studio Aisehi.',
    tag: 'Full Index',
  },
  {
    name: 'Selected UI Showcase',
    role: 'Visual Gallery & Previews',
    url: 'https://myportfolio.us.ci/',
    displayUrl: 'myportfolio.us.ci',
    description:
      'Curated gallery & index showcase highlighting 10 flagship brand sites with clean visual previews and live links.',
    tag: 'UI Gallery',
  },
];

export const HERO_METRICS = [
  { value: '38+', label: 'Live Websites Shipped' },
  { value: '4+ Yrs', label: 'Hands-On Dev Craft' },
  { value: '8', label: 'Google-Verified Brands' },
  { value: '<1s', label: 'Page Speed Target' },
];

export const MARQUEE_ITEMS = [
  'Handcrafted Web Development',
  'WordPress & WooCommerce',
  'Shopify & Liquid Stores',
  'React & TypeScript Apps',
  'SaaS Dashboards',
  'Menus & Booking Flows',
  'WhatsApp Commerce',
  'Technical SEO',
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Cafes & Hospitality',
  'E-Commerce',
  'SaaS & Dashboards',
  'WordPress & Web',
];

export const ARCHIVE_CATEGORIES: ArchiveCategory[] = [
  'All',
  'Cafes & Food',
  'WordPress Websites',
  'Shopify & E-Commerce',
  'SaaS & Dashboards',
  'Custom Web Apps',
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
    featured: true,
    summary:
      'Turns Instagram visitors into confirmed table bookings with a custom-coded 192-item food & drinks menu, real café reels gallery, and instant WhatsApp pre-ordering.',
    challenge:
      'Customers browsing Instagram had to DM for menu prices, directions, and seating availability — losing high-intent weekend diners.',
    solution:
      'Engineered a fast, mobile-first React storefront with live Veg/Non-Veg filters, pre-order bill estimation, and seating-preference table reservations.',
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
    featured: true,
    summary:
      'Interactive dessert café storefront featuring a custom-built Shake Studio, flavor switcher hero, searchable menu with max-price slider, and counter-ticket bill splitting.',
    challenge:
      'Needed a standout mobile web experience that reflected Fruffles’ playful energy while speeding up walk-in and WhatsApp dessert orders.',
    solution:
      'Developed an interactive storefront where guests mix custom shakes visually, generate live counter tickets (#FRF), split bills with friends, and read verified reviews.',
    highlights: [
      'Interactive flavor switcher in the hero section',
      'Custom Shake Studio with live visual glass fill',
      '15-section menu with price slider & Surprise Me picker',
      'Live order ticket & friend bill splitter',
      'Verified Google reviews showcase',
      'Interactive neighborhood map view switcher',
    ],
    stack: ['React', 'Custom JS', 'WhatsApp Ordering', 'Schema SEO'],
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
    featured: true,
    summary:
      'Photography-first pizzeria ordering storefront built for wood-fired Neapolitan craftsmanship with direct Order Tray, Half & Half picker, and Swiggy/Zomato shortcuts.',
    challenge:
      'Heavy aggregator listings hid the brand’s authentic artisan identity behind plain thumbnail cards.',
    solution:
      'Hand-coded a crisp storefront with fast menu navigation, Half & Half ordering flow, table reservation, and direct order tray on Vercel.',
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
    summary:
      'Direct-to-consumer farm dairy storefront with bilingual Marathi/English messaging, daily milk subscription plans, purity lab storytelling, and WhatsApp support.',
    challenge:
      'Local customers needed clear trust proof on raw milk purity, morning delivery slots, and pricing before switching vendors.',
    solution:
      'Built a clean D2C storefront spotlighting daily QA tests, eco glass bottle delivery, ₹79/L transparent pricing, and one-tap milk plan onboarding.',
    highlights: [
      'Bilingual English & Marathi value proposition',
      'Morning slot & doorstep delivery banner',
      'Purity Lab & live farm reel integration',
      'Subscription plans with WhatsApp support',
    ],
    stack: ['React', 'D2C Storefront', 'WhatsApp Commerce', 'Local SEO'],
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
    tag: 'Headless Shopify · Custom Liquid Theme',
    year: '2025',
    url: 'https://www.hydraaudio.in/',
    displayUrl: 'hydraaudio.in',
    image: '/images/hydra-audio.png',
    badge: 'Google Sitelinks',
    summary:
      'High-conversion Shopify storefront engineered for car audio enthusiasts with fast category browsing, rewards widget, GST billing trust chips, and prepaid discounts.',
    challenge:
      'Technical audio catalogs overwhelm buyers without clean category hierarchy, warranty clarity, and instant search.',
    solution:
      'Developed custom Liquid templates with mega-menu navigation, instant search, hero product slider, trust guarantees, and smooth checkout.',
    highlights: [
      'Custom Shopify storefront & Liquid templates',
      'Prepaid discount bar & Hydra Rewards widget',
      'Fast Delivery, Replacement & GST Bill trust strip',
      'Search structure earning Google Sitelinks',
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
    category: 'SaaS & Dashboards',
    tag: 'Live Telemetry · Google Sheets Sync Portal',
    year: '2026',
    url: 'https://supports.cc.cd/',
    displayUrl: 'supports.cc.cd',
    image: '/images/support-desk.png',
    summary:
      'Real-time support dashboard combining staff login, live workload telemetry, Kanban ticket triage, and bidirectional Google Sheets API backend syncing.',
    challenge:
      'Teams juggling hundreds of daily student leads and tickets in raw spreadsheets suffered from missed follow-ups and zero SLA visibility.',
    solution:
      'Hand-built a clean operations portal synced two-way with Google Sheets, offering staff profile switching, workload split metrics, and instant ticket logging.',
    highlights: [
      'Role-based staff login & quick profile selector',
      'Live engine telemetry & workload split card',
      'Bidirectional Google Sheets API synchronization',
      'Organized Kanban & table views for fast triage',
    ],
    stack: ['React', 'TypeScript', 'Google Sheets API', 'REST API'],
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
    category: 'WordPress & Web',
    tag: 'Custom WordPress LMS · High-Traffic Platform',
    year: '2026',
    url: 'https://www.digitalazadi.com/',
    displayUrl: 'digitalazadi.com',
    image: '/images/digital-azadi.png',
    badge: '4.9★ · 1,120 Reviews',
    summary:
      'Large-scale custom WordPress & LMS platform powering webinars, memberships, payments, student resources, and high-traffic enrollment funnels.',
    challenge:
      'Needed reliable, fast landing and membership architecture capable of handling high webinar traffic without breaking user journeys.',
    solution:
      'Engineered a high-contrast authority landing system, structured webinar funnels, Wall of Fame proof, school login routing, and SEO architecture.',
    highlights: [
      'Custom WordPress LMS & membership architecture',
      'High-converting webinar registration CTAs',
      'Dedicated School Login, Payments & Support hubs',
      'SEO foundation backed by 1,120+ Google reviews',
    ],
    stack: ['WordPress', 'PHP', 'Custom LMS', 'Technical SEO'],
    metrics: [
      { value: '4.9★', label: 'Google Rating' },
      { value: '1,120', label: 'Google Reviews' },
      { value: '50k+', label: 'Student Scale' },
    ],
  },
];

/** Complete deduplicated live directory from websitelink.cc.cd, sachinbandebuche.cc.cd & myportfolio.us.ci */
export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  // Cafes & Food (6)
  {
    title: 'Classmate Cafe',
    category: 'Cafes & Food',
    url: 'https://classmatecafe.cc.cd/',
    displayUrl: 'classmatecafe.cc.cd',
    description: 'Specialty brews, Asian cuisine & desserts web app with 192-item menu, reels gallery, and table booking.',
    tags: ['React', 'WhatsApp'],
    badge: '4.4 · 1,009',
  },
  {
    title: 'Classmate Cafe Portal',
    category: 'Cafes & Food',
    url: 'https://classmate-cafe-portal.vercel.app/',
    displayUrl: 'classmate-cafe-portal.vercel.app',
    description: 'Dining portal with interactive digital menu experience and direct table booking engine.',
    tags: ['Tailwind', 'Vercel'],
  },
  {
    title: 'Classmate Cafe (Nagpur Build)',
    category: 'Cafes & Food',
    url: 'https://classmate-cafe-nagpur.vercel.app/',
    displayUrl: 'classmate-cafe-nagpur.vercel.app',
    description: 'Alternate fast Vercel deployment featuring digital menu exploration and mobile dining flow.',
    tags: ['React', 'Vercel'],
  },
  {
    title: 'Fruffles Thickshakes & Desserts',
    category: 'Cafes & Food',
    url: 'https://fruffles.cc.cd/',
    displayUrl: 'fruffles.cc.cd',
    description: 'Custom Shake Studio, interactive dessert menu, live order ticket billing, and Google reviews.',
    tags: ['React', 'Ordering'],
    badge: '4.8 · 40',
  },
  {
    title: 'Dforno Pizzeria',
    category: 'Cafes & Food',
    url: 'https://dfornopizzeria.cc.cd/',
    displayUrl: 'dfornopizzeria.cc.cd',
    description: 'Wood-fired Neapolitan pizza storefront with direct Order Tray and Half & Half picker.',
    tags: ['React', 'Vercel'],
  },
  {
    title: 'Saoji Khaoji Food App',
    category: 'Cafes & Food',
    url: 'https://saojikhaojii.vercel.app/',
    displayUrl: 'saojikhaojii.vercel.app',
    description: 'Heritage Nagpur culinary ordering app with dynamic menu routing and live cart state.',
    tags: ['React', 'Cart UX'],
  },

  // WordPress Websites (10)
  {
    title: 'Digital Azadi LMS',
    category: 'WordPress Websites',
    url: 'https://www.digitalazadi.com/',
    displayUrl: 'digitalazadi.com',
    description: 'Flagship educational portal & custom WordPress LMS serving 50,000+ active students.',
    tags: ['WordPress', 'PHP'],
    badge: '4.9 · 1,120',
  },
  {
    title: 'Abbydraw Design Studio',
    category: 'WordPress Websites',
    url: 'https://abbydrawdesigns.com/',
    displayUrl: 'abbydrawdesigns.com',
    description: 'Creative design studio showcase featuring 3D product renders and custom WordPress theme.',
    tags: ['WordPress', 'Theme'],
    badge: '4.7 · 83',
  },
  {
    title: 'Examplad Media PR',
    category: 'WordPress Websites',
    url: 'https://exampladmedia.com/',
    displayUrl: 'exampladmedia.com',
    description: 'Strategic PR & digital communications agency site built for organic search rankings.',
    tags: ['WordPress', 'SEO'],
  },
  {
    title: 'Medilife Pharmacy',
    category: 'WordPress Websites',
    url: 'https://medilifeonline.shop/',
    displayUrl: 'medilifeonline.shop',
    description: 'Full-scale WooCommerce e-pharmacy with prescription checkout and payment gateway.',
    tags: ['WooCommerce', 'Payments'],
    badge: 'Verified',
  },
  {
    title: 'Minimum Code Culture',
    category: 'WordPress Websites',
    url: 'https://minimumcodeculture.com/',
    displayUrl: 'minimumcodeculture.com',
    description: 'Digital agency website delivering custom WordPress architectures and scalable brand systems.',
    tags: ['WordPress', 'SEO'],
    badge: 'Knowledge Panel',
  },
  {
    title: 'Digitilize Infrastructure',
    category: 'WordPress Websites',
    url: 'https://digitilizeconstruction.com/',
    displayUrl: 'digitilizeconstruction.com',
    description: 'Enterprise construction & infrastructure management WordPress portal.',
    tags: ['WordPress', 'Portal'],
  },
  {
    title: 'Dan Marold Leadership',
    category: 'WordPress Websites',
    url: 'https://danielrmarold.com/',
    displayUrl: 'danielrmarold.com',
    description: 'Executive leadership, consulting, and brand entrepreneurship platform.',
    tags: ['WordPress', 'Brand'],
  },
  {
    title: 'Kyoto Logic Software Studio',
    category: 'WordPress Websites',
    url: 'https://kyotologic.com/',
    displayUrl: 'kyotologic.com',
    description: 'Software studio website for custom websites, web apps, and business software.',
    tags: ['WordPress', 'Studio'],
  },
  {
    title: 'Udaanous Social Welfare',
    category: 'WordPress Websites',
    url: 'https://udaaous.vercel.app/',
    displayUrl: 'udaaous.vercel.app',
    description: 'Charitable NGO & CSR portal supporting community welfare initiatives.',
    tags: ['NGO Portal', 'Web'],
  },
  {
    title: 'Dal Dhokali Heritage Store',
    category: 'WordPress Websites',
    url: 'https://lokesh.digitalazadischool.com/',
    displayUrl: 'lokesh.digitalazadischool.com',
    description: 'Culinary heritage store built with WordPress, Elementor, admin & WhatsApp commerce.',
    tags: ['WordPress', 'WhatsApp'],
  },

  // Shopify & E-Commerce (3)
  {
    title: 'Hydra Audio Store',
    category: 'Shopify & E-Commerce',
    url: 'https://www.hydraaudio.in/',
    displayUrl: 'hydraaudio.in',
    description: 'Custom Liquid headless Shopify storefront with rewards widget and GST invoice trust chips.',
    tags: ['Shopify', 'Liquid'],
    badge: 'Sitelinks',
  },
  {
    title: 'Just Farm Dairy Hingoli',
    category: 'Shopify & E-Commerce',
    url: 'https://justfarm.cc.cd/',
    displayUrl: 'justfarm.cc.cd',
    description: 'Direct-to-consumer farm milk & ghee subscription storefront with bilingual UX.',
    tags: ['D2C', 'Subscription'],
    badge: '5.0★',
  },
  {
    title: 'Dal Dhokali Storefront & API',
    category: 'Shopify & E-Commerce',
    url: 'https://daldhokali.vercel.app/',
    displayUrl: 'daldhokali.vercel.app',
    description: 'React storefront on Vercel with WhatsApp ordering and live store admin controls.',
    tags: ['React', 'WhatsApp'],
  },

  // SaaS & Dashboards (10)
  {
    title: 'Support Desk Engine',
    category: 'SaaS & Dashboards',
    url: 'https://supports.cc.cd/',
    displayUrl: 'supports.cc.cd',
    description: 'Student support operations desk with query logger, dual Card/Table views & Google Sheets sync.',
    tags: ['React', 'Sheets API'],
  },
  {
    title: 'Digital Azadi Support Portal',
    category: 'SaaS & Dashboards',
    url: 'https://digitalsupport.cc.cd/',
    displayUrl: 'digitalsupport.cc.cd',
    description: 'Operations portal with ticketing, Kanban SLA tracking, and WhatsApp integration.',
    tags: ['Kanban', 'SLA'],
  },
  {
    title: 'DA Support Ops & SLA Deck',
    category: 'SaaS & Dashboards',
    url: 'https://digital-azadi-support.vercel.app/admin',
    displayUrl: 'digital-azadi-support.vercel.app/admin',
    description: 'Super-admin operations console with real-time ticket triage and multi-agent dispatch.',
    tags: ['Admin UI', 'Analytics'],
  },
  {
    title: 'DA Student Query Desk',
    category: 'SaaS & Dashboards',
    url: 'https://digital-azadi-support.vercel.app/',
    displayUrl: 'digital-azadi-support.vercel.app',
    description: 'Centralized student inquiry management and live ticket dispatch portal.',
    tags: ['React', 'Portal'],
  },
  {
    title: 'StaffDesk Operations OS',
    category: 'SaaS & Dashboards',
    url: 'https://staffdesk.us.ci/',
    displayUrl: 'staffdesk.us.ci',
    description: 'Role-based operations dashboard featuring client management and employee login portal.',
    tags: ['RBAC', 'Dashboard'],
  },
  {
    title: 'My Design & PMB Task OS',
    category: 'SaaS & Dashboards',
    url: 'https://daily-taskudpates.lovable.app/',
    displayUrl: 'daily-taskudpates.lovable.app',
    description: 'Developer productivity hub, sprint velocity tracker & analytics widget boards.',
    tags: ['React', 'TypeScript'],
  },
  {
    title: 'ICanServeU Operations Portal',
    category: 'SaaS & Dashboards',
    url: 'https://task.icanserveu.com/',
    displayUrl: 'task.icanserveu.com',
    description: 'Cloud task delegation portal with KPI monitoring and team reporting.',
    tags: ['React', 'REST API'],
  },
  {
    title: 'Hospital Lead Funnel',
    category: 'SaaS & Dashboards',
    url: 'https://journeytravel-egypt.com/',
    displayUrl: 'journeytravel-egypt.com',
    description: 'Healthcare booking dashboard and multi-channel patient acquisition funnel.',
    tags: ['Node.js', 'React'],
  },
  {
    title: 'Interactive Resume & CV',
    category: 'SaaS & Dashboards',
    url: 'https://sbresume.lovable.app/',
    displayUrl: 'sbresume.lovable.app',
    description: 'Interactive career timeline dashboard with skill breakdown and PDF export.',
    tags: ['React', 'PDF'],
  },
  {
    title: 'Component Library Dashboard',
    category: 'SaaS & Dashboards',
    url: 'https://sbportfoliosite.lovable.app/',
    displayUrl: 'sbportfoliosite.lovable.app',
    description: 'Interactive UI component lab, design system showcase & steno LMS demo hub.',
    tags: ['UI System', 'Web'],
  },

  // Custom Web Apps (7)
  {
    title: 'Chakravyuh SaaS Platform',
    category: 'Custom Web Apps',
    url: 'https://chakravyuh.ai/',
    displayUrl: 'chakravyuh.ai',
    description: 'All-in-one enterprise SaaS business platform with CRM workflows and team automation.',
    tags: ['FastAPI', 'CRM'],
  },
  {
    title: 'Piush Bhandari Portfolio',
    category: 'Custom Web Apps',
    url: 'https://me.piushbhandari.cc.cd/',
    displayUrl: 'me.piushbhandari.cc.cd',
    description: 'Executive engineering portfolio for a Senior Projects Leader & Water Treatment Specialist.',
    tags: ['React', 'Portfolio'],
  },
  {
    title: 'OSK Growth Studio',
    category: 'Custom Web Apps',
    url: 'https://www.oskgrowthstudio.com/',
    displayUrl: 'oskgrowthstudio.com',
    description: 'Performance marketing agency platform built for Meta & Google lead generation.',
    tags: ['Agency', 'Lead Gen'],
  },
  {
    title: 'Dhane Master M1 Masterclass',
    category: 'Custom Web Apps',
    url: 'https://dhane-master-webinar.vercel.app/',
    displayUrl: 'dhane-master-webinar.vercel.app',
    description: 'MSBTE diploma math live masterclass enrollment funnel & landing engine.',
    tags: ['EdTech', 'Funnel'],
  },
  {
    title: 'VyaparPrarambh Webinar',
    category: 'Custom Web Apps',
    url: 'https://test-landing-page-woad-one.vercel.app/',
    displayUrl: 'test-landing-page-woad-one.vercel.app',
    description: 'High-converting business workshop & webinar registration landing page.',
    tags: ['Landing', 'Vercel'],
  },
  {
    title: 'Hr. Amin Ali Panjwani Clinic',
    category: 'Custom Web Apps',
    url: 'https://hr-amin-ali-panjwani.vercel.app/',
    displayUrl: 'hr-amin-ali-panjwani.vercel.app',
    description: 'Neurotherapy & healthcare clinic portal with structured appointment scheduling.',
    tags: ['Scheduling', 'Web App'],
  },
  {
    title: 'Shorthand Class LMS',
    category: 'Custom Web Apps',
    url: 'https://sbportfoliosite.lovable.app/',
    displayUrl: 'sbportfoliosite.lovable.app',
    description: 'Steno academy portal featuring timed exam simulation and audio dictation workflows.',
    tags: ['LMS', 'Web App'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    index: '01',
    title: 'Web Design & UI/UX',
    subtitle: 'Original interfaces crafted by designers',
    description:
      'Custom typography, layouts, and component systems tailored to your brand — never recycled templates. Mobile-first for Instagram bio clicks and desktop clarity.',
    deliverables: [
      'Bespoke design system & typography',
      'High-converting landing & brand pages',
      'Mobile, tablet & desktop responsive UX',
      'Smooth button, icon & scroll animations',
    ],
    timeline: '3–5 Days',
    icon: 'palette',
  },
  {
    index: '02',
    title: 'Web & E-Commerce Dev',
    subtitle: 'WordPress, Shopify & React — hand-coded',
    description:
      'Clean production code written and maintained by real developers. From interactive café menus and bookings to full WooCommerce & Shopify stores with UPI/Razorpay.',
    deliverables: [
      'Custom React, TypeScript & Next.js builds',
      'WordPress themes, LMS & WooCommerce',
      'Shopify Liquid storefronts & checkout',
      'Menus, booking forms & WhatsApp ordering',
    ],
    timeline: '7–18 Days',
    icon: 'code',
  },
  {
    index: '03',
    title: 'Custom Web Apps & Portals',
    subtitle: 'SaaS dashboards, CRMs & internal tools',
    description:
      'Practical software engineered around your team workflow — RBAC admin consoles, Kanban ticket desks, Google Sheets API sync, and custom client portals.',
    deliverables: [
      'Operations & analytics dashboards',
      'Role-based login & employee portals',
      'REST API & Google Sheets two-way sync',
      'Booking engines & lead management CRMs',
    ],
    timeline: '2–4 Weeks',
    icon: 'layers',
  },
  {
    index: '04',
    title: 'Technical SEO & Speed',
    subtitle: 'Rank on Google, load in under a second',
    description:
      'Real performance engineering: Core Web Vitals tuning, clean semantic HTML, Schema.org structured data, and Google Business Profile alignment.',
    deliverables: [
      'Core Web Vitals & asset optimization',
      'On-page SEO & Schema JSON-LD markup',
      'Google Search Console & Analytics setup',
      'Local Maps & organic search readiness',
    ],
    timeline: 'Included on builds',
    icon: 'trending',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery & Architecture',
    duration: 'Day 1–2',
    summary:
      'Our developers audit your Instagram, offers, and user flow — mapping out clean pages, conversions, and exact technical requirements.',
    outputs: ['Sitemap & page flow', 'Feature spec sheet', 'Content checklist'],
  },
  {
    number: '02',
    title: 'UI Direction & Prototype',
    duration: 'Day 3–5',
    summary:
      'Typography, light blue/brand palette, hero composition, and mobile screens designed from scratch so your website stands apart.',
    outputs: ['Visual design direction', 'Responsive wireframes', '1-on-1 review round'],
  },
  {
    number: '03',
    title: 'Hand-Coded Engineering',
    duration: 'Day 6–12',
    summary:
      'Clean React, WordPress, or Shopify code with working WhatsApp flows, booking/menu forms, payment gateways, and smooth 60fps animations.',
    outputs: ['Live staging preview', 'Forms & WhatsApp live', 'Device QA testing'],
  },
  {
    number: '04',
    title: 'SEO, Launch & Handover',
    duration: 'Launch + 30d',
    summary:
      'Custom domain, SSL, Search Console submission, schema markup, full source code ownership, and 30 days of direct developer support.',
    outputs: ['Live domain & SSL', 'GSC & Analytics setup', '30-day dev support'],
  },
];

export const GOOGLE_PROOF: GoogleProofItem[] = [
  { brand: 'Digital Azadi', rating: '4.9★', detail: '1,120 Reviews', url: 'https://www.digitalazadi.com/' },
  { brand: 'Fruffles', rating: '4.8★', detail: '40 Reviews', url: 'https://fruffles.cc.cd/' },
  { brand: 'Classmate Cafe', rating: '4.4★', detail: '1,009 Reviews', url: 'https://classmatecafe.cc.cd/' },
  { brand: 'Just Farm Dairy', rating: '5.0★', detail: 'Google Verified', url: 'https://justfarm.cc.cd/' },
  { brand: 'Abbydraw Studio', rating: '4.7★', detail: '83 Reviews', url: 'https://abbydrawdesigns.com/' },
  { brand: 'Hydra Audio', rating: 'Sitelinks', detail: 'Google Verified', url: 'https://www.hydraaudio.in/' },
  { brand: 'Medilife Online', rating: 'Verified', detail: 'Google Sitelinks', url: 'https://medilifeonline.shop/' },
  { brand: 'Min. Code Culture', rating: 'Verified', detail: 'Knowledge Panel', url: 'https://minimumcodeculture.com/' },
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
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Business Landing / Menu Site',
    priceInr: '₹10,000 – ₹18,000',
    priceUsd: '$150 – $250',
    timeline: '5–7 Days',
    idealFor: 'Cafés, creators & local businesses launching fast.',
    features: [
      '1–5 custom mobile-first pages',
      'Direct WhatsApp & call CTAs',
      'Google Maps & Search Console setup',
      'Clean code & on-page SEO',
      '30 days developer support',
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
      '6–12 hand-crafted pages',
      'WordPress or modern React build',
      'Menus, gallery & booking flows',
      'Local SEO, schema & <1s tuning',
      '100% source code ownership',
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
      'Shiprocket / Delhivery sync',
      'GST invoicing & WhatsApp alerts',
      'Category SEO & conversion polish',
    ],
    ctaLabel: 'Build My Store',
  },
  {
    id: 'custom-app',
    name: 'Custom App',
    tagline: 'SaaS, Dashboards & Portals',
    priceInr: '₹40,000 – ₹85,000+',
    priceUsd: '$550 – $1,200+',
    timeline: 'Custom Scope',
    idealFor: 'Teams needing custom portals & internal software.',
    features: [
      'Hand-coded React / TypeScript app',
      'Dashboards, RBAC portals & APIs',
      'Google Sheets / CRM integrations',
      '40 / 30 / 30 milestone billing',
      '30 days priority dev support',
    ],
    ctaLabel: 'Scope My App',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Are your websites hand-coded by real developers?',
    answer:
      'Yes. Every Studio Aisehi website is planned, designed, coded, and QA-tested by real web developers with 4+ years of production WordPress, Shopify, React, and TypeScript experience — giving you clean, maintainable source code you fully own.',
  },
  {
    question: 'How fast can you launch my website?',
    answer:
      'Starter landing pages and café websites usually go live in 5–7 days. Multi-page brand websites take 8–14 days, and Shopify/WooCommerce stores take 12–18 days once content and photos are ready.',
  },
  {
    question: 'Can you add WhatsApp ordering, online menus, or table bookings?',
    answer:
      'Yes — like we built for Classmate Cafe, Fruffles, and Dforno Pizzeria, we engineer interactive searchable menus, bill calculators, table reservations, and one-tap WhatsApp checkout flows.',
  },
  {
    question: 'Do you only work with businesses in Nagpur?',
    answer:
      'Studio Aisehi is based in Nagpur, Maharashtra, and we partner remotely with startups, agencies, and founders across India and worldwide.',
  },
  {
    question: 'How do payments and code ownership work?',
    answer:
      'Projects follow simple 40 / 30 / 30 milestones (kickoff, staging approval, launch). After launch you receive 100% ownership of your source code, domain, accounts, and 30 days of free support.',
  },
  {
    question: 'Where can I see all your previous websites?',
    answer:
      'Every single shipped project — across sachinbandebuche.cc.cd, websitelink.cc.cd, and myportfolio.us.ci — is consolidated right inside the Complete Portfolio Ecosystem section above.',
  },
];
