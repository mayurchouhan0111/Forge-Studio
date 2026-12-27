export interface ServiceItem {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  tagline: string;
  outcome: string;
  description: string;
  capabilities: string[];
  technologies: string[];
  idealFor: string;
  ctaLabel: string;
  route: string;
  disclaimer?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'flutter-app-development',
    code: 'A',
    title: 'Flutter Mobile Development',
    shortTitle: 'Flutter Mobile Apps',
    tagline: 'Android & iOS apps built from a maintainable single codebase.',
    outcome: 'Ship reliable mobile products faster without maintaining two separate native teams.',
    description:
      'Cross-platform mobile development focused on clean state management, backend reliability, smooth UI performance, and practical store readiness.',
    capabilities: [
      'Android and iOS applications',
      'Firebase and REST/API backend integrations',
      'Payments and authentication flows',
      'Real-time chat, notifications, and live states',
      'App modernization, bug fixing, and ongoing maintenance',
    ],
    technologies: ['Flutter', 'Dart', 'Firebase', 'REST APIs', 'Stripe / Razorpay'],
    idealFor: 'Startups launching an MVP, businesses digitizing customer ordering, or agencies needing Flutter execution.',
    ctaLabel: 'Discuss a Mobile App',
    route: '/services/flutter-app-development',
  },
  {
    slug: 'saas-development',
    code: 'B',
    title: 'Web Applications & SaaS',
    shortTitle: 'Web Apps & SaaS',
    tagline: 'Maintainable dashboards, customer portals, and SaaS platforms.',
    outcome: 'Turn operational workflows or SaaS concepts into clean, browser-based software your team can extend.',
    description:
      'Full-stack web engineering for responsive dashboards, internal portals, API-connected applications, and subscription-ready platforms.',
    capabilities: [
      'Business dashboards and admin panels',
      'SaaS platforms and customer portals',
      'Backend and third-party API integrations',
      'Role-based access and authentication',
      'Subscription and billing workflows',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL / Firebase'],
    idealFor: 'Founders building B2B SaaS products and SMEs replacing fragile spreadsheets.',
    ctaLabel: 'Discuss a Web Platform',
    route: '/services/saas-development',
  },
  {
    slug: 'custom-business-software',
    code: 'C',
    title: 'Business Software & Automation',
    shortTitle: 'Business Software',
    tagline: 'Practical software tailored to how your business actually operates.',
    outcome: 'Reduce manual tracking errors and bring booking, inventory, and commerce into one workflow.',
    description:
      'Custom software designed around real operational requirements—from hospitality dashboards to wholesale ordering and automated internal workflows.',
    capabilities: [
      'Hotel and property management systems',
      'Inventory, order, and billing workflows',
      'Wholesale and retail ecommerce systems',
      'Reporting and operations dashboards',
      'Internal workflow automation',
    ],
    technologies: ['React', 'Flutter', 'Node.js', 'Firebase', 'PostgreSQL'],
    idealFor: 'Growing businesses in India and internationally needing dependable custom tools.',
    ctaLabel: 'Discuss Business Software',
    route: '/services/custom-business-software',
  },
  {
    slug: 'ai-automation',
    code: 'D',
    title: 'AI Integrations',
    shortTitle: 'AI Integrations',
    tagline: 'Grounded AI features with human review and privacy safeguards.',
    outcome: 'Automate repetitive document, search, and support tasks while keeping humans in control of critical decisions.',
    description:
      'Practical LLM and workflow integrations built into existing web or mobile products—focused on reliability, cost control, and data privacy.',
    capabilities: [
      'AI-powered internal workflows',
      'Document parsing and structured extraction',
      'Business assistants grounded in your data',
      'Semantic search and knowledge systems',
      'Human-in-the-loop review and privacy safeguards',
    ],
    technologies: ['Python', 'Node.js', 'LLM APIs', 'Vector Search', 'REST APIs'],
    idealFor: 'Teams with clear repetitive workflows that benefit from assisted automation.',
    ctaLabel: 'Discuss an AI Workflow',
    route: '/services/ai-automation',
  },
  {
    slug: 'ecommerce-development',
    code: 'E',
    title: 'UI/UX, Ecommerce & Animation',
    shortTitle: 'UI/UX & Animation',
    tagline: 'Clear product interfaces, smooth motion, and SVGA experiences.',
    outcome: 'Deliver mobile and web interfaces that feel responsive, trustworthy, and easy to use on real devices.',
    description:
      'Interface architecture, responsive product design, ecommerce storefronts, and performance-conscious Flutter/SVGA real-time animations.',
    capabilities: [
      'Application UI/UX design and design systems',
      'Responsive ecommerce storefronts and ordering UX',
      'SVGA and Lottie animation integration',
      'Real-time mobile interactive experiences',
      'Accessibility and mobile usability refinement',
    ],
    technologies: ['Figma', 'Tailwind CSS', 'Flutter', 'SVGA', 'Framer Motion'],
    idealFor: 'Consumer apps, interactive platforms, and ecommerce products that need polished execution.',
    ctaLabel: 'Discuss UI/UX & Motion',
    route: '/services/ecommerce-development',
  },
  {
    slug: 'white-label-development',
    code: 'F',
    title: 'White-Label Development Partnerships',
    shortTitle: 'White-Label Partners',
    tagline: 'Scoped Flutter and web delivery support for software agencies.',
    outcome: 'Extend your engineering capacity cleanly with transparent demos, code reviews, and source handover.',
    description:
      'Reliable development collaboration for digital agencies in the USA, UK, Canada, Europe, and India looking for scoped mobile or web delivery.',
    capabilities: [
      'Scoped Flutter and React/web delivery',
      'Code reviews and feature implementation',
      'Direct technical collaboration and async updates',
      'Clean repository handover and documentation',
      'Paid pilot engagement before ongoing commitment',
    ],
    technologies: ['Flutter', 'React', 'TypeScript', 'Firebase', 'Git Workflows'],
    idealFor: 'Agencies needing dependable delivery support without long-term hiring overhead.',
    ctaLabel: 'Explore Partner Model',
    route: '/partners/white-label-development',
    disclaimer: 'Availability is confirmed per project scope and start date.',
  },
];
