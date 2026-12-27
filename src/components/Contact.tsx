import React from 'react';
import { Mail, MessageCircle, MapPin } from 'lucide-react';
import InquiryForm from './InquiryForm';
import { SITE_CONFIG } from '../config/site';

const Contact: React.FC = () => {
  return (
    <section
      id="contact"
      className="bg-[#151515] py-20 sm:py-28 px-4 sm:px-8 border-b border-[#F5F2E8]/10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <span className="section-eyebrow">Contact</span>
            <h2 className="font-display font-medium uppercase leading-[0.88] tracking-[-0.02em] text-[clamp(3.2rem,8vw,5.8rem)]">
              <span className="block headline-gold-gradient">Let&apos;s Build</span>
              <span className="block text-[#F5F2E8]">
                Something Great<span className="text-[#FF4D19]">.</span>
              </span>
            </h2>
            <p className="text-sm text-[#A8A298] leading-relaxed max-w-md">
              Share your idea, product brief, or partnership scope. We review every inquiry personally and confirm the next steps.
            </p>
          </div>

          <div className="space-y-4 border-t border-[#F5F2E8]/12 pt-6 text-sm">
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="flex items-center gap-3 text-[#F5F2E8] hover:text-[#FF4D19] transition-colors break-all"
            >
              <Mail className="w-4 h-4 text-[#FF4D19] flex-shrink-0" aria-hidden="true" />
              <span>{SITE_CONFIG.contactEmail}</span>
            </a>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-[#F5F2E8] hover:text-[#FF4D19] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#FF4D19] flex-shrink-0" aria-hidden="true" />
              <span>WhatsApp: {SITE_CONFIG.whatsappDisplay}</span>
            </a>
            <div className="flex items-center gap-3 text-[#A8A298]">
              <MapPin className="w-4 h-4 text-[#FF4D19] flex-shrink-0" aria-hidden="true" />
              <span>{SITE_CONFIG.location}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-9 rounded-2xl bg-[#0B0B0B] border border-[#F5F2E8]/12">
          <InquiryForm />
        </div>
      </div>
    </section>
  );
};

export default Contact;
