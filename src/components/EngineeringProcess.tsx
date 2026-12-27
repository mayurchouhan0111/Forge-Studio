import React from 'react';

const STEPS = [
  {
    num: '01',
    title: 'Discovery',
    milestone: 'Shared Scope Brief',
    description:
      'Clarify business goals, core user flows, technical risks, and what is explicitly in or out of scope before writing code.',
    deliverables: ['Requirements summary', 'Prioritized feature list', 'Initial estimate & assumptions'],
  },
  {
    num: '02',
    title: 'Design & Architecture',
    milestone: 'Reviewed Blueprint',
    description:
      'Structure screens, data models, API contracts, and repository setup so the product stays maintainable as it grows.',
    deliverables: ['UI/UX flow & wireframes', 'Database & API plan', 'Tech stack confirmation'],
  },
  {
    num: '03',
    title: 'Development',
    milestone: 'Demoable Milestones',
    description:
      'Build incrementally in agreed milestones with staging previews, test builds, and concise written progress updates.',
    deliverables: ['Feature branches & PRs', 'Working demo builds', 'Direct lead check-ins'],
  },
  {
    num: '04',
    title: 'Testing',
    milestone: 'Release Readiness',
    description:
      'Validate core user journeys, edge cases, responsive layouts, form validation, and integration stability before launch.',
    deliverables: ['Device & browser QA notes', 'Defect triage & fixes', 'Pre-launch checklist'],
  },
  {
    num: '05',
    title: 'Deployment & Handover',
    milestone: 'Clean Ownership Transfer',
    description:
      'Deploy to your hosting or store accounts and transfer the agreed source code, environment notes, and documentation.',
    deliverables: ['Production release setup', 'Agreed repository access', 'Handover documentation'],
  },
  {
    num: '06',
    title: 'Ongoing Support',
    milestone: 'Optional Care Plan',
    description:
      'Post-launch defect warranty for agreed scope, followed by optional maintenance, OS updates, or iterative feature work.',
    deliverables: ['Scoped warranty fixes', 'Dependency maintenance', 'Next-phase planning'],
  },
];

const EngineeringProcess: React.FC = () => {
  return (
    <section
      id="process"
      className="bg-[#151515] py-20 sm:py-28 px-4 sm:px-8 border-b border-[#F5F2E8]/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-3">
            <span className="section-eyebrow">Engineering Process</span>
          </div>
          <div className="lg:col-span-6">
            <h2 className="font-display font-medium uppercase leading-[0.9] headline-gold-gradient text-[clamp(3rem,7.5vw,5.8rem)]">
              How We Ship
            </h2>
          </div>
          <div className="lg:col-span-3">
            <p className="text-xs text-[#A8A298] leading-relaxed">
              Six clear stages with concrete deliverables — no vague promises or black-box development cycles.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 border-t border-[#F5F2E8]/15 pt-12">
          {STEPS.map((step) => (
            <article key={step.num} className="space-y-4">
              <div className="flex items-baseline justify-between border-b border-[#F5F2E8]/12 pb-3">
                <span className="font-display text-5xl sm:text-6xl font-medium text-[#FF4D19] leading-none">
                  {step.num}
                </span>
                <span className="text-[11px] uppercase tracking-[0.12em] text-[#A8A298]">
                  {step.milestone}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#F5F2E8] uppercase tracking-wide">
                {step.title}
              </h3>

              <p className="text-sm text-[#A8A298] leading-relaxed">
                {step.description}
              </p>

              <ul className="space-y-1.5 pt-1 text-xs text-[#D5CFC4]">
                {step.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#FF4D19] flex-shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EngineeringProcess;
