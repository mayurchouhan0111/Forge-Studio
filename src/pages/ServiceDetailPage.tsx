import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SeoMeta from '../components/SeoMeta';
import { SERVICES } from '../data/services';
import InquiryForm from '../components/InquiryForm';
import NotFoundPage from './NotFoundPage';

const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) return <NotFoundPage />;

  return (
    <div className="bg-[#080808] py-14 sm:py-20 px-4 sm:px-8 border-b border-[#F5F2E8]/10">
      <SeoMeta title={service.title} description={service.tagline} path={service.route} />

      <div className="max-w-6xl mx-auto space-y-12">
        <Link to="/#services" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#A8A298] hover:text-[#FF4D19]">
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>All Services</span>
        </Link>

        <header className="space-y-4 max-w-3xl">
          <span className="section-eyebrow">Service {service.code}</span>
          <h1 className="font-display font-medium uppercase leading-[0.9] headline-gold-gradient text-[clamp(2.8rem,7vw,5.2rem)]">
            {service.title}
          </h1>
          <p className="text-base text-[#C5BFB4] leading-relaxed">{service.outcome}</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-8">
            <section className="space-y-3 border-t border-[#F5F2E8]/12 pt-6">
              <h2 className="font-display uppercase text-2xl text-[#F5F2E8]">Capabilities</h2>
              <p className="text-sm text-[#A8A298] leading-relaxed">{service.description}</p>
              <ul className="space-y-2 pt-2 text-sm text-[#D5CFC4]">
                {service.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF4D19] mt-2 flex-shrink-0" aria-hidden="true" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-2 border-t border-[#F5F2E8]/12 pt-6 text-sm">
              <h2 className="text-[11px] uppercase tracking-[0.14em] text-[#7D7870]">Technology Stack</h2>
              <p className="text-[#F5F2E8]">{service.technologies.join(' · ')}</p>
              <p className="text-xs text-[#A8A298] pt-2"><strong className="text-[#F5F2E8]">Best suited for:</strong> {service.idealFor}</p>
            </section>

            <Link to="/work" className="pill-cta">
              <span>See Related Work</span>
              <span className="pill-arrow">
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#151515] border border-[#F5F2E8]/12">
            <h2 className="font-display uppercase text-2xl text-[#F5F2E8] mb-1">{service.ctaLabel}</h2>
            <p className="text-xs text-[#A8A298] mb-5">Share your goals and we&apos;ll confirm scope and next steps.</p>
            <InquiryForm compact defaultProjectType={service.shortTitle} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailPage;
