import React from 'react';
import SeoMeta from '../components/SeoMeta';
import Projects from '../components/Projects';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '../config/site';

const WorkPage: React.FC = () => {
  return (
    <div className="bg-[#080808]">
      <SeoMeta
        title="Selected Work & Case Studies"
        description="Explore V BUILD case studies, production mobile work, internal product demos, and real-time animation showcases."
        path={ROUTES.work}
      />
      <Projects />
      <section className="py-16 px-4 sm:px-8 bg-[#151515] border-b border-[#F5F2E8]/10 text-center">
        <div className="max-w-2xl mx-auto space-y-5">
          <h2 className="font-display text-3xl sm:text-5xl uppercase headline-gold-gradient">
            Want a Similar Build?
          </h2>
          <p className="text-sm text-[#A8A298]">
            Share your requirements or request a walkthrough of an existing product demo.
          </p>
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

export default WorkPage;
