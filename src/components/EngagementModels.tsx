import React from 'react';
import { ArrowRight, Check, Info } from 'lucide-react';
import { ENGAGEMENT_MODELS } from '../data/pricing';

interface EngagementModelsProps {
  onOpenBooking: (type?: string) => void;
}

const EngagementModels: React.FC<EngagementModelsProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="engagement"
      className="py-20 sm:py-24 px-4 sm:px-6 bg-white dark:bg-[#14161B] border-b border-[#E5DFD3] dark:border-[#2B303B]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-400 mb-2">
            Engagement &amp; Pricing Structure
          </p>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#14161B] dark:text-[#F7F5F0] tracking-tight mb-3">
            Clear Scope. Honest Boundaries.
          </h2>
          <p className="text-base text-[#4B5262] dark:text-[#B4BBC8] leading-relaxed">
            We separate discovery, fixed-scope builds, ongoing sprints, white-label partnerships, and post-launch maintenance. Final rates, deliverables, and payment milestones are confirmed in writing before work begins.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ENGAGEMENT_MODELS.map((model) => (
            <article
              key={model.id}
              className="surface-card p-6 bg-[#FAF8F4] dark:bg-[#0E1014] flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div>
                  <span className="inline-block text-[11px] font-semibold px-2.5 py-1 rounded-md bg-violet-50 dark:bg-violet-500/15 text-violet-800 dark:text-violet-300 mb-3">
                    {model.cadence}
                  </span>
                  <h3 className="text-lg font-display font-bold text-[#14161B] dark:text-[#F7F5F0]">
                    {model.name}
                  </h3>
                  <p className="text-sm text-[#4B5262] dark:text-[#B4BBC8] mt-1.5 leading-relaxed">
                    {model.summary}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#14161B] dark:text-[#F7F5F0] mb-2">
                    Typically Includes
                  </h4>
                  <ul className="space-y-1.5">
                    {model.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-[#383E4C] dark:text-[#C5CBD6]">
                        <Check className="w-3.5 h-3.5 text-violet-700 dark:text-violet-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#555C6B] dark:text-[#A6ADBC] mb-2">
                    Scope Boundaries
                  </h4>
                  <ul className="space-y-1.5">
                    {model.boundaries.map((item) => (
                      <li key={item} className="text-xs text-[#555C6B] dark:text-[#A6ADBC] leading-relaxed">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E5DFD3] dark:border-[#2B303B]">
                <button
                  type="button"
                  onClick={() => onOpenBooking(model.id === 'white-label' ? 'partnership' : 'general')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 dark:text-violet-400 hover:underline"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 p-4 rounded-xl bg-[#F2EEE6] dark:bg-[#1E2129] border border-[#E5DFD3] dark:border-[#2B303B] flex items-start gap-3 text-xs text-[#4B5262] dark:text-[#C5CBD6]">
          <Info className="w-4 h-4 text-violet-700 dark:text-violet-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Commercial transparency note:</strong> Unverified legacy sprint prices, quarterly discount claims, &ldquo;unlimited features&rdquo;, and &ldquo;bug-free&rdquo; guarantees have been removed. Exact pricing, minimum commitments, revision rounds, infrastructure responsibilities, cancellation terms, and defect warranty windows are agreed in each written proposal.
          </p>
        </div>
      </div>
    </section>
  );
};

export default EngagementModels;
