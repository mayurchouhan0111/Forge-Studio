import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Github, Linkedin } from 'lucide-react';
import VBuildLogo from './VBuildLogo';
import { ROUTES, SITE_CONFIG } from '../config/site';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#080808] text-[#A8A298] px-4 sm:px-8 pt-16 pb-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#F5F2E8]/12">
          <div className="md:col-span-4 space-y-4">
            <VBuildLogo size="lg" />
            <p className="text-xs leading-relaxed max-w-xs">
              Independent product engineering studio led by {SITE_CONFIG.leadName}. Mobile apps, SaaS platforms, and custom business software built around real needs.
            </p>
            {(SITE_CONFIG.social.github || SITE_CONFIG.social.linkedin) && (
              <div className="flex items-center gap-3 pt-1">
                {SITE_CONFIG.social.github && (
                  <a href={SITE_CONFIG.social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2 rounded-full border border-[#F5F2E8]/15 hover:border-[#FF4D19] hover:text-[#F5F2E8] transition-colors">
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {SITE_CONFIG.social.linkedin && (
                  <a href={SITE_CONFIG.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 rounded-full border border-[#F5F2E8]/15 hover:border-[#FF4D19] hover:text-[#F5F2E8] transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-[11px] uppercase tracking-[0.14em] text-[#F5F2E8] font-medium">Navigation</h2>
            <ul className="space-y-2 text-xs">
              <li><Link to={ROUTES.home} className="hover:text-[#FF4D19] transition-colors">Home</Link></li>
              <li><Link to={ROUTES.work} className="hover:text-[#FF4D19] transition-colors">Selected Work</Link></li>
              <li><Link to={ROUTES.about} className="hover:text-[#FF4D19] transition-colors">About</Link></li>
              <li><Link to={ROUTES.whiteLabel} className="hover:text-[#FF4D19] transition-colors">White-Label Partnerships</Link></li>
              <li><Link to={ROUTES.contact} className="hover:text-[#FF4D19] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-[11px] uppercase tracking-[0.14em] text-[#F5F2E8] font-medium">Services</h2>
            <ul className="space-y-2 text-xs">
              <li><Link to="/services/flutter-app-development" className="hover:text-[#FF4D19] transition-colors">Flutter &amp; Mobile Apps</Link></li>
              <li><Link to="/services/saas-development" className="hover:text-[#FF4D19] transition-colors">Web &amp; SaaS Platforms</Link></li>
              <li><Link to="/services/custom-business-software" className="hover:text-[#FF4D19] transition-colors">Custom Business Software</Link></li>
              <li><Link to="/services/ai-automation" className="hover:text-[#FF4D19] transition-colors">AI &amp; Automation</Link></li>
              <li><Link to="/services/ecommerce-development" className="hover:text-[#FF4D19] transition-colors">UI/UX &amp; Motion</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="text-[11px] uppercase tracking-[0.14em] text-[#F5F2E8] font-medium">Legal &amp; Direct</h2>
            <ul className="space-y-2 text-xs">
              <li><Link to={ROUTES.privacy} className="hover:text-[#FF4D19] transition-colors">Privacy Policy</Link></li>
              <li><Link to={ROUTES.terms} className="hover:text-[#FF4D19] transition-colors">Terms of Service</Link></li>
              <li><a href={`mailto:${SITE_CONFIG.contactEmail}`} className="hover:text-[#FF4D19] transition-colors break-all">{SITE_CONFIG.contactEmail}</a></li>
              <li><a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF4D19] transition-colors">{SITE_CONFIG.whatsappDisplay}</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <p>
            &copy; {year} {SITE_CONFIG.brandName} · Operated by {SITE_CONFIG.leadName} (not currently incorporated).
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#F5F2E8]/20 text-[#F5F2E8] hover:border-[#FF4D19] hover:text-[#FF4D19] transition-colors"
          >
            <ArrowUp className="w-3 h-3" aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
