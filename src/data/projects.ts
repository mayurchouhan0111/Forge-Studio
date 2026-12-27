export type ProjectStatus = 'Client Work (Production)' | 'Internal Product / Demo' | 'Engineering Showcase' | 'Prototype';

export interface ProjectGalleryImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'Mobile Apps' | 'Business Software' | 'UI/UX & Animation';
  status: ProjectStatus;
  summary: string;
  problem: string;
  solution: string;
  contribution: string;
  collaborators: string;
  technologies: string[];
  highlights: string[];
  assetNotice: string;
  coverImage?: string;
  coverAlt?: string;
  gallery?: ProjectGalleryImage[];
  links: {
    label: string;
    url: string;
    type: 'store' | 'repo' | 'demo' | 'inquiry';
  }[];
  visualTheme: {
    accent: string;
    badge: string;
    deviceType: 'mobile' | 'desktop' | 'mixed';
  };
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'mobiking',
    title: 'Mobiking Wholesale',
    shortTitle: 'Mobiking Wholesale',
    category: 'Mobile Apps',
    status: 'Client Work (Production)',
    summary:
      'Production Android wholesale commerce application focused on catalog browsing, order workflows, and distributor purchasing.',
    problem:
      'Wholesale buyers needed a reliable mobile experience to browse large product catalogs, check availability, and place repeat orders without friction.',
    solution:
      'Contributed to the production Flutter/Android commerce experience, supporting fast catalog flows, order management, and mobile-first usability for wholesale operations.',
    contribution:
      'Exact module ownership, sprint timeline, and release involvement to be confirmed by Mayur before publishing detailed metrics.',
    collaborators: 'Built alongside client/product team (specific collaborator credits pending confirmation).',
    technologies: ['Flutter', 'Dart', 'REST APIs', 'Android'],
    highlights: [
      'Public Google Play Store listing — download milestone must be re-verified directly on Play Store before citing (downloads are never represented as active users).',
      'Designed for repeat wholesale ordering and high-volume SKU browsing.',
      'Production mobile release focused on stability and clear purchase flows.',
    ],
    assetNotice:
      'Editorial visual cover shown while real Play Store screenshots and store URL are finalized by Mayur.',
    coverImage: '/images/editorial/work-mobiking.jpg',
    coverAlt: 'Editorial dark studio render representing Mobiking Wholesale mobile commerce',
    links: [
      {
        label: 'Request Verified Play Store Link & Walkthrough',
        url: '/contact?type=demo&project=mobiking',
        type: 'inquiry',
      },
    ],
    visualTheme: {
      accent: 'from-violet-600 to-indigo-600',
      badge: 'Production Mobile',
      deviceType: 'mobile',
    },
  },
  {
    slug: 'anajwala',
    title: 'Anajwala Grocery App',
    shortTitle: 'Anajwala Grocery',
    category: 'Mobile Apps',
    status: 'Client Work (Production)',
    summary:
      'Mobile grocery ordering application built around practical Indian retail workflows, category discovery, cart checkout, and order tracking.',
    problem:
      'Local grocery buyers needed a straightforward, dependable mobile ordering flow with clear pricing, quantity handling, and delivery status updates.',
    solution:
      'Engineered mobile grocery workflows covering product browsing, cart management, checkout flow, and backend order synchronization.',
    contribution:
      'Mobile application implementation and backend workflow integration (exact screens and ownership details to be finalized by Mayur).',
    collaborators: 'Independent / client collaboration (to be confirmed by Mayur).',
    technologies: ['Flutter', 'Dart', 'Firebase', 'REST APIs'],
    highlights: [
      'Grocery catalog browsing with category navigation and cart state management.',
      'Mobile-first checkout flow tailored to daily household ordering.',
      'Order tracking and backend state synchronization.',
    ],
    assetNotice:
      'Editorial visual cover shown while approved Anajwala device screenshots are added.',
    coverImage: '/images/editorial/work-anajwala.jpg',
    coverAlt: 'Editorial dark studio render representing Anajwala Grocery mobile app',
    links: [
      {
        label: 'Request App Walkthrough',
        url: '/contact?type=demo&project=anajwala',
        type: 'inquiry',
      },
    ],
    visualTheme: {
      accent: 'from-emerald-600 to-teal-600',
      badge: 'Grocery Workflow',
      deviceType: 'mobile',
    },
  },
  {
    slug: 'hotel-management',
    title: 'VBUILD Hotel Management',
    shortTitle: 'Hotel Management',
    category: 'Business Software',
    status: 'Internal Product / Demo',
    summary:
      'Internal web-based hospitality management product and interactive demo covering room status, guest records, booking flows, and front-desk operations.',
    problem:
      'Independent hotels and guesthouses often rely on spreadsheets and disconnected messaging to track bookings, room availability, and guest details.',
    solution:
      'Built a centralized dashboard demo to streamline reservation tracking, guest check-in/out records, and room status management in one clean interface.',
    contribution:
      'Designed and developed by VBUILD (Mayur Chouhan) as an internal product demo.',
    collaborators: 'Internal VBUILD project.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase / Node.js'],
    highlights: [
      'Clearly presented as an internal VBUILD product/demo — not a paying customer case study.',
      'Reservation, guest record, and room status workflows using sanitized demo data.',
      'Adaptable foundation for custom property management requirements.',
    ],
    assetNotice:
      'Product showcase visuals are from the VBUILD Riva / HotelOS internal asset set. Live booking, guest, and management workflows use sanitized demo data.',
    coverImage: '/images/editorial/work-hotel.jpg',
    coverAlt: 'Editorial architectural cover representing V BUILD Hotel Management demo',
    gallery: [
      {
        src: '/images/projects/hotel-04.png',
        alt: 'VBUILD Hotel Management overview screen',
        caption: 'Hotel operations and property presentation',
      },
      {
        src: '/images/projects/hotel-03.png',
        alt: 'Suites and room listing showcase',
        caption: 'Suites and room showcase module',
      },
      {
        src: '/images/projects/hotel-05.png',
        alt: 'Guest explore screen',
        caption: 'Guest discovery and exploration flow',
      },
      {
        src: '/images/projects/hotel-06.png',
        alt: 'Guest welcome screen',
        caption: 'Welcome and onboarding experience',
      },
    ],
    links: [
      {
        label: 'Request Live Demo Access',
        url: '/contact?type=demo&project=hotel-management',
        type: 'inquiry',
      },
    ],
    visualTheme: {
      accent: 'from-slate-700 to-violet-700',
      badge: 'Internal Product / Demo',
      deviceType: 'desktop',
    },
  },
  {
    slug: 'custom-animations',
    title: 'Custom Animation & Real-Time Mobile Experiences',
    shortTitle: 'Real-Time Mobile UI',
    category: 'UI/UX & Animation',
    status: 'Engineering Showcase',
    summary:
      'Smooth Flutter motion engineering, SVGA/Lottie asset integration, and real-time interactive overlays designed for responsive mobile apps.',
    problem:
      'Heavy animated overlays and real-time events often cause dropped frames, memory spikes, or janky interactions on mid-range Android devices.',
    solution:
      'Implemented layered Flutter animation architecture with controlled asset lifecycles, SVGA/Lottie playback pipelines, and careful frame-budget management.',
    contribution:
      'Animation layer architecture, Flutter widget optimization, and real-time event trigger integration by Mayur Chouhan.',
    collaborators: 'Authorized showcase examples only — no confidential client assets exposed.',
    technologies: ['Flutter', 'Dart', 'SVGA', 'Lottie', 'Real-Time Events'],
    highlights: [
      'Layered animation rendering designed to keep interactive controls responsive.',
      'Lifecycle-aware playback for gifts, banners, and real-time feedback states.',
      'Focused on real-device smoothness rather than synthetic demos.',
    ],
    assetNotice:
      'Featured visuals are real phone screenshots and feature artwork from our Hello Chat voice room and animated experience build.',
    coverImage: '/images/editorial/work-motion.jpg',
    coverAlt: 'Abstract translucent glass motion artwork representing real-time animation engineering',
    gallery: [
      {
        src: '/images/projects/hc-feature.png',
        alt: 'Hello Chat feature graphic',
        caption: 'Real-time voice rooms & social experience overview',
      },
      {
        src: '/images/projects/hc-01.png',
        alt: 'Hello Chat find your people mobile screen',
        caption: 'Room discovery and social feed',
      },
      {
        src: '/images/projects/hc-03.png',
        alt: 'Hello Chat animated moments mobile screen',
        caption: 'Real-time animated gifts and sparkle effects',
      },
      {
        src: '/images/projects/hc-04.png',
        alt: 'Hello Chat rocket room adventures mobile screen',
        caption: 'Interactive Rocket Room event animation',
      },
      {
        src: '/images/projects/hc-05.png',
        alt: 'Hello Chat take the mic voice room screen',
        caption: 'Live voice room seats and controls',
      },
    ],
    links: [
      {
        label: 'Discuss Animation Requirements',
        url: '/contact?type=project&project=custom-animations',
        type: 'inquiry',
      },
    ],
    visualTheme: {
      accent: 'from-violet-500 to-fuchsia-600',
      badge: 'Animation Showcase',
      deviceType: 'mixed',
    },
  },
];
