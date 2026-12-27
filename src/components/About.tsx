import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES, SITE_CONFIG } from '../config/site';
import { VBuildLogoIcon } from './VBuildLogo';

interface AboutProps {
  compact?: boolean;
}

const About: React.FC<AboutProps> = ({ compact = false }) => {
  return (
    <section
      id="about"
      className="bg-[#151515] py-20 sm:py-28 px-4 sm:px-8 border-b border-[#F5F2E8]/10"
    >
      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-20">
        {/* Top asymmetrical row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-3">
            <span className="section-eyebrow">About V BUILD</span>
          </div>

          <div className="lg:col-span-4 space-y-5">
            <p className="text-sm text-[#A8A298] leading-relaxed">
              V BUILD is an independent software development brand focused on mobile apps, websites, SaaS platforms, and business automation. Every engagement is led directly by{' '}
              <strong className="text-[#F5F2E8] font-medium">{SITE_CONFIG.leadName}</strong> — no inflated agency layers or mystery handoffs.
            </p>
            {compact && (
              <Link to={ROUTES.about} className="pill-cta">
                <span>About the Studio</span>
                <span className="pill-arrow">
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-display font-medium text-3xl sm:text-5xl leading-[1.02] tracking-tight text-[#F5F2E8]">
              Engineering ideas into{' '}
              <span className="text-[#8C867D]">real digital</span> experiences.
            </h2>
          </div>
        </div>

        {/* Bottom visual & factual pillars row (NO fake counts or team stock photos) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 space-y-8">
            <VBuildLogoIcon className="w-16 h-16" />

            <div className="space-y-5 border-t border-[#F5F2E8]/10 pt-6">
              <div>
                <p className="font-display text-2xl text-[#F5F2E8] uppercase tracking-wide">
                  Direct Lead Access
                </p>
                <p className="text-xs text-[#A8A298] mt-1">
                  Accountable development lead: {SITE_CONFIG.leadName} ({SITE_CONFIG.location})
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-[#F5F2E8] uppercase tracking-wide">
                  Demo-Led Delivery
                </p>
                <p className="text-xs text-[#A8A298] mt-1">
                  See real working builds at each milestone instead of waiting for a black-box reveal.
                </p>
              </div>
              <div>
                <p className="font-display text-2xl text-[#F5F2E8] uppercase tracking-wide">
                  Honest Structure
                </p>
                <p className="text-xs text-[#A8A298] mt-1 leading-relaxed">
                  {SITE_CONFIG.legalStatusNote}
                </p>
              </div>
            </div>
          </div>

          {/* Cohesive dark editorial visuals */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <figure className="overflow-hidden rounded-xl border border-[#F5F2E8]/10 bg-[#080808]">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/editorial/service-web.jpg"
                  alt="Architectural glass monolith editorial artwork representing V BUILD digital craft"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
            </figure>
            <figure className="overflow-hidden rounded-xl border border-[#F5F2E8]/10 bg-[#080808]">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src="/images/editorial/service-saas.jpg"
                  alt="Sculptural ivory ceramic sphere on dark golden silk representing precision software engineering"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
