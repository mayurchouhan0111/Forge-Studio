export const SITE_CONFIG = {
  brandName: 'V BUILD',
  tagline: 'Independent Product Engineering Studio',
  // Working Netlify hostname until custom domain DNS/MX is restored.
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, '') || 'https://vbuild-agency-site.netlify.app',
  isCustomDomainVerified: false,
  contactEmail: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) || 'mayurchouhan8055@gmail.com',
  whatsappNumber: '916263850508',
  whatsappDisplay: '+91 62638 50508',
  whatsappUrl: 'https://wa.me/916263850508',
  leadName: 'Mayur Chouhan',
  leadRole: 'Founder & Lead Developer',
  location: 'Indore, India',
  legalStatusNote:
    'V BUILD is an independent software development studio led by Mayur Chouhan. It is not currently an incorporated legal entity. Contracting terms are confirmed directly in each project agreement.',
  social: {
    github: (import.meta.env.VITE_GITHUB_URL as string | undefined) || '',
    linkedin: (import.meta.env.VITE_LINKEDIN_URL as string | undefined) || '',
  },
  leadsApiUrl: (import.meta.env.VITE_LEADS_API_URL as string | undefined) || '',
} as const;

export const getCanonicalUrl = (path: string): string => {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_CONFIG.siteUrl}${normalized}`;
};

export const ROUTES = {
  home: '/',
  work: '/work',
  about: '/about',
  contact: '/contact',
  whiteLabel: '/partners/white-label-development',
  privacy: '/privacy',
  terms: '/terms',
} as const;
