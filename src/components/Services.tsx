import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AccordionService {
  num: string;
  title: string;
  headline: string;
  description: string;
  capabilities: string[];
  image: string;
  imageAlt: string;
  route: string;
}

const ACCORDION_SERVICES: AccordionService[] = [
  {
    num: '01',
    title: 'Flutter & Mobile App Development',
    headline: 'Cross-platform Android & iOS apps built for real users.',
    description:
      'Maintainable single-codebase mobile applications with clean state management, backend integrations, payments, and real-time experiences.',
    capabilities: [
      'Android & iOS apps in Flutter/Dart',
      'Firebase & REST API integrations',
      'Payments, auth & push notifications',
      'Modernization, fixes & store readiness',
    ],
    image: '/images/editorial/service-mobile.jpg',
    imageAlt: 'Floating matte-black smartphones representing Flutter and mobile development',
    route: '/services/flutter-app-development',
  },
  {
    num: '02',
    title: 'Website & Web Application Development',
    headline: 'Fast, responsive websites and browser-based applications.',
    description:
      'Editorial brand sites, custom customer portals, and interactive web applications engineered with React, TypeScript, and clean responsive architecture.',
    capabilities: [
      'High-conversion marketing & studio sites',
      'Interactive dashboards & portals',
      'Third-party API integrations',
      'Accessibility & performance focus',
    ],
    image: '/images/editorial/service-web.jpg',
    imageAlt: 'Translucent glass monolith representing modern web architecture',
    route: '/services/saas-development',
  },
  {
    num: '03',
    title: 'SaaS & Custom Software Development',
    headline: 'Business systems tailored to how your operations run.',
    description:
      'Replace fragmented spreadsheets with centralized dashboards, multi-user SaaS products, booking workflows, and inventory management tools.',
    capabilities: [
      'Hotel & property management systems',
      'Inventory, ordering & billing workflows',
      'Role-based access & subscription logic',
      'Clean repository handover & docs',
    ],
    image: '/images/editorial/work-hotel.jpg',
    imageAlt: 'Minimalist luxury hotel architecture representing business software systems',
    route: '/services/custom-business-software',
  },
  {
    num: '04',
    title: 'AI Integration & Business Automation',
    headline: 'Practical AI features with human oversight and privacy.',
    description:
      'Document processing, internal assistants, search workflows, and API automation designed to save real hours without risking reliability.',
    capabilities: [
      'AI-assisted internal workflows',
      'Document extraction & summarization',
      'Knowledge search & RAG systems',
      'Human review & data-privacy safeguards',
    ],
    image: '/images/editorial/service-ai.jpg',
    imageAlt: 'Smoked glass neural prism representing AI integration and business automation',
    route: '/services/ai-automation',
  },
  {
    num: '05',
    title: 'UI/UX & Motion Design',
    headline: 'Sharp interfaces, SVGA/Lottie motion & real-time craft.',
    description:
      'Cohesive visual systems, mobile interface polish, and smooth performance-conscious SVGA/Lottie animations for modern digital products.',
    capabilities: [
      'Product UI/UX & responsive systems',
      'SVGA & Lottie animation integration',
      'Real-time voice-room visual overlays',
      'Micro-interactions & reduced-motion support',
    ],
    image: '/images/editorial/work-motion.jpg',
    imageAlt: 'Abstract smoked glass ribbon with orange refractions representing motion design',
    route: '/services/ecommerce-development',
  },
  {
    num: '06',
    title: 'White-Label Development Partnerships',
    headline: 'Dependable scoped delivery for software agencies.',
    description:
      'Partner quietly with agencies across the USA, UK, Canada, Europe, and India on Flutter and web milestones—starting with a paid pilot.',
    capabilities: [
      'Scoped Flutter & React sprint delivery',
      'Clean Git PRs & code reviews',
      'NDA & confidentiality discussions',
      'Direct handover with clear ownership',
    ],
    image: '/images/editorial/service-whitelabel.jpg',
    imageAlt: 'Interlocking titanium and obsidian architectural blocks representing white-label partnership',
    route: '/partners/white-label-development',
  },
];

const Services: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="services"
      className="bg-[#151515] py-20 sm:py-28 px-4 sm:px-8 border-b border-[#F5F2E8]/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Oversized centered heading */}
        <div className="text-center mb-14 sm:mb-20">
          <h2 className="font-display font-medium uppercase leading-[0.9] tracking-[-0.015em] headline-gold-gradient text-[clamp(3.2rem,9vw,6.8rem)]">
            Our Services
          </h2>
          <p className="text-xs sm:text-sm text-[#A8A298] tracking-[0.06em] mt-3">
            Software Engineering That Defines Real Products
          </p>
        </div>

        {/* Numbered interactive accordion */}
        <div className="border-t border-[#F5F2E8]/15">
          {ACCORDION_SERVICES.map((service, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `service-panel-${service.num}`;
            const buttonId = `service-btn-${service.num}`;

            return (
              <div key={service.num} className="border-b border-[#F5F2E8]/15">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full py-6 sm:py-8 flex items-center justify-between gap-4 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D19]"
                >
                  <div className="flex items-baseline gap-4 sm:gap-8 min-w-0">
                    <span className={`font-display text-lg sm:text-2xl tracking-wider flex-shrink-0 ${isOpen ? 'text-[#FF4D19]' : 'text-[#7D7870]'}`}>
                      {service.num}
                    </span>
                    <span
                      className={`font-display font-medium text-2xl sm:text-4xl tracking-tight transition-colors ${
                        isOpen
                          ? 'text-[#F5F2E8]'
                          : 'text-[#C5BFB4] group-hover:text-[#F5F2E8]'
                      }`}
                    >
                      {service.title}
                    </span>
                  </div>

                  <span
                    className={`flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isOpen
                        ? 'bg-[#FF4D19] text-[#080808] rotate-90'
                        : 'bg-[#FF4D19]/15 text-[#FF4D19] group-hover:bg-[#FF4D19] group-hover:text-[#080808]'
                    }`}
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 pt-2 pl-0 sm:pl-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-6 overflow-hidden rounded-xl border border-[#F5F2E8]/10 bg-[#080808]">
                          <div className="aspect-[16/10] overflow-hidden">
                            <img
                              src={service.image}
                              alt={service.imageAlt}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>

                        <div className="lg:col-span-6 space-y-5">
                          <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#F5F2E8] leading-tight">
                            {service.headline}
                          </h3>
                          <p className="text-sm text-[#A8A298] leading-relaxed">
                            {service.description}
                          </p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#D5CFC4]">
                            {service.capabilities.map((cap) => (
                              <li key={cap} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D19] mt-1.5 flex-shrink-0" aria-hidden="true" />
                                <span>{cap}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="pt-2">
                            <Link to={service.route} className="pill-cta pill-cta-primary">
                              <span>Discuss This Service</span>
                              <span className="pill-arrow">
                                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                              </span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
