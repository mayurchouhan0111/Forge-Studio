export interface EngagementModel {
  id: string;
  name: string;
  cadence: string;
  bestFor: string;
  summary: string;
  includes: string[];
  boundaries: string[];
  ownerApprovalNote: string;
}

/**
 * Commercial pricing note (Audit Resolution):
 * Previous placeholder sprint figures ($3,450/sprint, $5,900/sprint) and misleading
 * quarterly discounts, "Unlimited Features", and "bug-free" guarantees have been removed.
 * Final rates, capacity, SLA, and payment milestones require explicit approval from Mayur.
 */
export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'discovery',
    name: '1. Discovery & Scoping',
    cadence: 'Fixed short engagement',
    bestFor: 'Clarifying architecture, risks, and MVP scope before committing to build.',
    summary:
      'Define user flows, data model, integration requirements, realistic timeline, and fixed or phased estimate before writing production code.',
    includes: [
      'Requirements review and feature prioritization',
      'Technical architecture and stack recommendation',
      'Written scope summary with clear boundaries',
      'Milestone-based delivery estimate',
    ],
    boundaries: [
      'Does not include production feature implementation unless scoped separately.',
      'Third-party licensing, cloud, and API fees are billed directly to the client.',
    ],
    ownerApprovalNote: 'Exact discovery fee and turnaround to be confirmed by Mayur.',
  },
  {
    id: 'fixed-scope',
    name: '2. Fixed-Scope Development',
    cadence: 'Milestone-based payment',
    bestFor: 'Well-defined MVPs, internal dashboards, mobile apps, and business tools.',
    summary:
      'Agreed feature list delivered in visible demo milestones. Scope changes are estimated and approved in writing before work begins.',
    includes: [
      'Direct communication with your development lead',
      'Milestone demos in staging / test builds',
      'Agreed source-code repository handover upon final payment',
      'Defined post-launch defect warranty window (for agreed scope)',
    ],
    boundaries: [
      'No "unlimited features" — additions outside agreed specs require a change request.',
      'Defects outside agreed scope or caused by third-party changes are quoted separately.',
      'Hosting, app store developer accounts, and paid APIs remain client-owned.',
    ],
    ownerApprovalNote: 'Exact milestone split, revision count, and warranty length to be finalized per contract.',
  },
  {
    id: 'ongoing',
    name: '3. Ongoing Development',
    cadence: 'Monthly / Sprint retainer',
    bestFor: 'Active products requiring steady iteration, new modules, and technical care.',
    summary:
      'Predictable allocated development hours agreed in advance with clear sprint priorities, review demos, and cancellation notice terms.',
    includes: [
      'Agreed weekly or monthly development capacity',
      'Prioritized backlog execution and regular demos',
      'Documentation of shipped changes and code handover',
      'Flexible renewal or cancellation notice per agreement',
    ],
    boundaries: [
      'Dedicated team size and availability are confirmed before start — never assumed.',
      'Does not include 24/7 on-call emergency SLA unless separately contracted.',
    ],
    ownerApprovalNote: 'Final monthly/sprint rate, minimum commitment, and notice period require owner confirmation.',
  },
  {
    id: 'white-label',
    name: '4. White-Label Partnerships',
    cadence: 'Paid pilot → Scoped sprints',
    bestFor: 'Agencies in USA, UK, Canada, Europe, and India needing delivery support.',
    summary:
      'Start with a small paid pilot to verify code quality, communication, and handover discipline before scaling to larger client scopes.',
    includes: [
      'NDA and confidentiality discussion before repo access',
      'Clean PR workflow, code reviews, and async updates',
      'Client ownership and non-solicitation terms where agreed',
      'Direct handover with zero surprise markups',
    ],
    boundaries: [
      'Timezone overlap and weekly hours are confirmed based on current schedule.',
    ],
    ownerApprovalNote: 'Agency partner rate card and availability require owner approval.',
  },
  {
    id: 'maintenance',
    name: '5. Maintenance & Support',
    cadence: 'Optional post-launch plan',
    bestFor: 'Keeping live apps stable across OS updates, dependencies, and minor fixes.',
    summary:
      'Scoped ongoing care covering dependency updates, bug investigation, minor enhancements, and deployment assistance after the initial defect warranty.',
    includes: [
      'Agreed monthly support hours',
      'OS / SDK compatibility maintenance',
      'Bug triage and documented fixes',
      'Performance monitoring recommendations',
    ],
    boundaries: [
      'Major new features are scoped separately as fixed-scope or ongoing work.',
      'Cloud uptime depends on third-party infrastructure providers.',
    ],
    ownerApprovalNote: 'Support hours, response window, and monthly fee to be confirmed by Mayur.',
  },
];
