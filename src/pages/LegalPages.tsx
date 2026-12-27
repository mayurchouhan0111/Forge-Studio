import React from 'react';
import SeoMeta from '../components/SeoMeta';
import { ROUTES, SITE_CONFIG } from '../config/site';

const shell = 'bg-[#080808] py-14 sm:py-20 px-4 sm:px-8 border-b border-[#F5F2E8]/10';

export const PrivacyPage: React.FC = () => (
  <article className={shell}>
    <SeoMeta title="Privacy Policy" description="How V BUILD handles inquiry information." path={ROUTES.privacy} />
    <div className="max-w-3xl mx-auto space-y-8">
      <header className="space-y-3">
        <span className="section-eyebrow">Legal · Draft for Owner Review</span>
        <h1 className="font-display uppercase text-4xl sm:text-6xl headline-gold-gradient">Privacy Policy</h1>
        <p className="text-xs text-[#7D7870]">Updated December 27, 2026 · Subject to review by {SITE_CONFIG.leadName}.</p>
      </header>
      <div className="space-y-6 text-sm text-[#C5BFB4] leading-relaxed border-t border-[#F5F2E8]/12 pt-8">
        <section><h2 className="font-display uppercase text-xl text-[#F5F2E8] mb-1">1. Who We Are</h2><p>V BUILD is an independent software development studio led by {SITE_CONFIG.leadName} ({SITE_CONFIG.location}). It is not currently an incorporated legal entity.</p></section>
        <section><h2 className="font-display uppercase text-xl text-[#F5F2E8] mb-1">2. Information Collected</h2><p>When you contact us, we collect the details you submit: name, email, project type, brief, and optional budget/timeline preferences.</p></section>
        <section><h2 className="font-display uppercase text-xl text-[#F5F2E8] mb-1">3. Purpose &amp; Access</h2><p>Used solely to review your request, prepare proposals, and communicate regarding potential or active work. Accessible only to {SITE_CONFIG.leadName} and authorized collaborators. We do not sell your data.</p></section>
        <section><h2 className="font-display uppercase text-xl text-[#F5F2E8] mb-1">4. Security</h2><p>Do not submit passwords, API keys, or sensitive production credentials through inquiry forms.</p></section>
        <section><h2 className="font-display uppercase text-xl text-[#F5F2E8] mb-1">5. Requests</h2><p>Request access or deletion anytime via <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-[#FF4D19] underline">{SITE_CONFIG.contactEmail}</a>.</p></section>
      </div>
    </div>
  </article>
);

export const TermsPage: React.FC = () => (
  <article className={shell}>
    <SeoMeta title="Terms of Service" description="General terms and engagement expectations for V BUILD." path={ROUTES.terms} />
    <div className="max-w-3xl mx-auto space-y-8">
      <header className="space-y-3">
        <span className="section-eyebrow">Legal · Draft for Owner Review</span>
        <h1 className="font-display uppercase text-4xl sm:text-6xl headline-gold-gradient">Terms of Service</h1>
        <p className="text-xs text-[#7D7870]">Updated December 27, 2026 · Subject to review by {SITE_CONFIG.leadName}.</p>
      </header>
      <div className="space-y-6 text-sm text-[#C5BFB4] leading-relaxed border-t border-[#F5F2E8]/12 pt-8">
        <section><h2 className="font-display uppercase text-xl text-[#F5F2E8] mb-1">1. Contracting Identity</h2><p>V BUILD is operated by {SITE_CONFIG.leadName} and is not currently an incorporated legal entity. Signed project agreements govern the contracting party, deliverables, and terms.</p></section>
        <section><h2 className="font-display uppercase text-xl text-[#F5F2E8] mb-1">2. Inquiries &amp; Estimates</h2><p>Website information is not a binding quote or guaranteed schedule. Consultation requests are not confirmed bookings until accepted in writing.</p></section>
        <section><h2 className="font-display uppercase text-xl text-[#F5F2E8] mb-1">3. Ownership &amp; Warranty</h2><p>Source-code ownership, confidentiality/NDA obligations, revisions, third-party fees, and defect warranty scope are defined in each written project agreement.</p></section>
        <section><h2 className="font-display uppercase text-xl text-[#F5F2E8] mb-1">4. Contact</h2><p>Questions: <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="text-[#FF4D19] underline">{SITE_CONFIG.contactEmail}</a>.</p></section>
      </div>
    </div>
  </article>
);
