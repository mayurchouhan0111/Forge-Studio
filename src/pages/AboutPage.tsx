import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SeoMeta from '../components/SeoMeta';
import About from '../components/About';
import EngineeringProcess from '../components/EngineeringProcess';
import { ROUTES } from '../config/site';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#080808]">
      <SeoMeta
        title="About V BUILD & Mayur Chouhan"
        description="Meet Mayur Chouhan, founder and lead developer at V BUILD. Learn how projects are scoped, built, and handed over."
        path={ROUTES.about}
      />
      <About />
      <EngineeringProcess />
      <section className="py-16 px-4 sm:px-8 bg-[#080808] text-center border-b border-[#F5F2E8]/10">
        <div className="max-w-xl mx-auto space-y-5">
          <h2 className="font-display uppercase text-3xl sm:text-5xl headline-gold-gradient">
            Let&apos;s Talk Scope
          </h2>
          <Link to={ROUTES.contact} className="pill-cta pill-cta-primary">
            <span>Start a Project</span>
            <span className="pill-arrow">
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
