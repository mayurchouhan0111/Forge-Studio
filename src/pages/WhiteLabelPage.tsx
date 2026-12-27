import React from 'react';
import SeoMeta from '../components/SeoMeta';
import InquiryForm from '../components/InquiryForm';
import { ROUTES } from '../config/site';

const STEPS = [
  { num: '01', title: 'Scope & Fit Check', text: 'Share requirements and timeline. We confirm honestly whether capacity and stack match.' },
  { num: '02', title: 'Paid Pilot First', text: 'Begin with a bounded paid pilot to verify code quality, communication, and handover discipline.' },
  { num: '03', title: 'Transparent Execution', text: 'Work via Git PRs, concise async updates, and staging demos with full review control.' },
  { num: '04', title: 'Clean Handover', text: 'All agreed source code and documentation stay inside your repository.' },
];

const WhiteLabelPage: React.FC = () => {
  return (
    <div className="bg-[#080808] py-14 sm:py-20 px-4 sm:px-8 border-b border-[#F5F2E8]/10">
      <SeoMeta
        title="White-Label Development Partnerships"
        description="Scoped Flutter and web development support for software agencies in the USA, UK, Canada, Europe, and India."
        path={ROUTES.whiteLabel}
      />

      <div className="max-w-7xl mx-auto space-y-16">
        <header className="max-w-3xl space-y-4">
          <span className="section-eyebrow">Agency Partnerships</span>
          <h1 className="font-display font-medium uppercase leading-[0.9] headline-gold-gradient text-[clamp(3rem,8vw,5.6rem)]">
            White-Label Delivery
          </h1>
          <p className="text-base text-[#C5BFB4] leading-relaxed">
            Built for software agencies in the USA, UK, Canada, Europe, and India needing reliable, scoped Flutter and web engineering without inflating fixed payroll.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#F5F2E8]/12 pt-10">
          {STEPS.map((s) => (
            <div key={s.num} className="space-y-3">
              <span className="font-display text-4xl text-[#FF4D19]">{s.num}</span>
              <h2 className="font-display uppercase text-2xl text-[#F5F2E8]">{s.title}</h2>
              <p className="text-sm text-[#A8A298] leading-relaxed">{s.text}</p>
            </div>
          ))}
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border-t border-[#F5F2E8]/12 pt-12">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-display uppercase text-3xl text-[#F5F2E8]">Start a Partner Inquiry</h2>
            <p className="text-sm text-[#A8A298] leading-relaxed">
              Separate from general client inquiries. Capacity, timezone overlap (IST base), NDA terms, and non-solicitation agreements are confirmed before kickoff.
            </p>
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#151515] border border-[#F5F2E8]/12">
            <InquiryForm defaultPath="partnership" defaultProjectType="White-Label Agency Partnership" compact />
          </div>
        </section>
      </div>
    </div>
  );
};

export default WhiteLabelPage;
