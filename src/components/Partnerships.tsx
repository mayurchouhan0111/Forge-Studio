import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '../config/site';

interface PartnershipsProps {
  onOpenBooking: (type?: string) => void;
}

const MODELS = [
  {
    num: '01',
    title: 'Scoped Development Projects',
    description:
      'Defined MVPs, mobile apps, websites, or internal tools delivered against a written specification and milestone schedule.',
    points: [
      'Fixed or phased scope approved before start',
      'Visible demos at each milestone',
      'Agreed source-code ownership upon handover',
    ],
    cta: 'Scope a Project',
    action: 'general',
  },
  {
    num: '02',
    title: 'Ongoing Product Development & Maintenance',
    description:
      'Steady engineering support for live software needing iteration, dependency updates, bug investigation, and technical care.',
    points: [
      'Agreed monthly or sprint capacity',
      'Prioritized backlog with regular review',
      'Clear cancellation & renewal terms',
    ],
    cta: 'Discuss Ongoing Support',
    action: 'consultation',
  },
  {
    num: '03',
    title: 'White-Label Agency Collaboration',
    description:
      'Scoped Flutter and web delivery support for software agencies in the USA, UK, Canada, Europe, and India.',
    points: [
      'Start with a small paid pilot',
      'Clean PRs & non-solicitation terms where agreed',
      'Timezone overlap confirmed per schedule',
    ],
    cta: 'Explore White-Label',
    route: ROUTES.whiteLabel,
  },
];

const Partnerships: React.FC<PartnershipsProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="partnerships"
      className="relative bg-[#080808] py-20 sm:py-28 px-4 sm:px-8 overflow-hidden border-b border-[#F5F2E8]/10"
    >
      {/* Signature oversized ghost wordmark inspired by reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden whitespace-nowrap font-display font-bold uppercase leading-none text-center text-[clamp(4.5rem,18vw,15rem)] tracking-[-0.02em] mb-12 sm:mb-16"
      >
        <span className="text-[#F5F2E8]/[0.05]">build </span>
        <span className="text-[#FF4D19]">partner.</span>
        <span className="text-[#F5F2E8]/[0.05]"> studio</span>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-3">
            <span className="section-eyebrow">International Partnerships</span>
          </div>
          <div className="lg:col-span-5">
            <h2 className="font-display font-medium text-3xl sm:text-5xl leading-[1.0] text-[#F5F2E8]">
              Your Next Engineering Partner.
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm text-[#A8A298] leading-relaxed">
              Clear deliverables, direct communication, and honest scope boundaries. We do not promise unlimited features, zero bugs, or unverified delivery dates.
            </p>
          </div>
        </div>

        <div className="border-t border-[#F5F2E8]/15">
          {MODELS.map((model) => (
            <div
              key={model.num}
              className="py-8 sm:py-10 border-b border-[#F5F2E8]/15 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hover:bg-[#151515]/70 px-3 sm:px-5 -mx-3 sm:-mx-5 rounded-xl transition-colors"
            >
              <div className="lg:col-span-1 font-display text-lg text-[#FF4D19]">
                {model.num}
              </div>
              <div className="lg:col-span-4">
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#F5F2E8]">
                  {model.title}
                </h3>
              </div>
              <div className="lg:col-span-4 space-y-3">
                <p className="text-sm text-[#A8A298] leading-relaxed">
                  {model.description}
                </p>
                <ul className="space-y-1 text-xs text-[#D5CFC4]">
                  {model.points.map((pt) => (
                    <li key={pt}>· {pt}</li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-3 flex lg:justify-end">
                {model.route ? (
                  <Link to={model.route} className="pill-cta pill-cta-primary">
                    <span>{model.cta}</span>
                    <span className="pill-arrow">
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenBooking(model.action)}
                    className="pill-cta"
                  >
                    <span>{model.cta}</span>
                    <span className="pill-arrow">
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partnerships;
