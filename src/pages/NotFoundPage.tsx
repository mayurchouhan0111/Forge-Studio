import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SeoMeta from '../components/SeoMeta';
import { ROUTES } from '../config/site';

const NotFoundPage: React.FC = () => (
  <section className="bg-[#080808] py-28 px-4 sm:px-8 text-center border-b border-[#F5F2E8]/10">
    <SeoMeta title="Page Not Found" description="The requested page could not be found." path="/404" noIndex />
    <div className="max-w-lg mx-auto space-y-5">
      <p className="section-eyebrow">404</p>
      <h1 className="font-display uppercase text-5xl sm:text-7xl headline-gold-gradient">Page Not Found</h1>
      <p className="text-sm text-[#A8A298]">The page you requested doesn&apos;t exist or may have moved.</p>
      <Link to={ROUTES.home} className="pill-cta pill-cta-primary">
        <span>Back to Home</span>
        <span className="pill-arrow">
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </Link>
    </div>
  </section>
);

export default NotFoundPage;
