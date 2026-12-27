import React, { useId, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, AlertCircle, Mail, MessageCircle } from 'lucide-react';
import { ROUTES, SITE_CONFIG } from '../config/site';

export type InquiryPath = 'general' | 'partnership' | 'consultation' | 'demo';

interface InquiryFormProps {
  defaultPath?: InquiryPath;
  defaultProjectType?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

const PATH_LABELS: Record<InquiryPath, string> = {
  general: 'Project Inquiry',
  partnership: 'White-Label Partner',
  consultation: 'Consultation Request',
  demo: 'Demo Request',
};

const PROJECT_TYPES = [
  'Flutter Mobile App',
  'Website / Web Application',
  'SaaS / Custom Software',
  'AI Integration & Automation',
  'UI/UX & Motion Design',
  'White-Label Agency Partnership',
  'Ongoing Maintenance & Support',
  'Other / Not sure yet',
];

const BUDGET_OPTIONS = [
  'Not sure yet',
  'Under $5,000',
  '$5,000 – $10,000',
  '$10,000 – $20,000',
  '$20,000+',
];

const TIMELINE_OPTIONS = [
  'Not sure yet',
  'Flexible / Exploring',
  'Within 1 month',
  '1 – 3 months',
  '3+ months',
];

const inputClass =
  'w-full px-4 py-3 bg-[#0E0E0E] border border-[#F5F2E8]/15 rounded-lg text-sm text-[#F5F2E8] placeholder-[#7D7870] focus:border-[#FF4D19] focus:outline-none transition-colors';

const labelClass = 'block text-[11px] uppercase tracking-[0.12em] font-medium text-[#A8A298] mb-2';

const InquiryForm: React.FC<InquiryFormProps> = ({
  defaultPath = 'general',
  defaultProjectType = 'Flutter Mobile App',
  compact = false,
  onSuccess,
}) => {
  const formId = useId();
  const lastSubmittedRef = useRef('');
  const [inquiryPath, setInquiryPath] = useState<InquiryPath>(defaultPath);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(defaultProjectType);
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('Not sure yet');
  const [timeline, setTimeline] = useState('Not sure yet');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error' | 'duplicate' | 'unconfigured'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[V BUILD ${PATH_LABELS[inquiryPath]}] ${projectType} — ${name || 'Inquiry'}`);
    const body = encodeURIComponent(
      [
        `Type: ${PATH_LABELS[inquiryPath]}`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Project Type: ${projectType}`,
        `Budget: ${budget}`,
        `Timeline: ${timeline}`,
        '',
        'Project Brief:',
        description,
      ].join('\n')
    );
    return `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    setErrorMessage('');
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedDesc = description.trim();

    if (!trimmedName || !trimmedEmail || !trimmedDesc) {
      setStatus('error');
      setErrorMessage('Please enter your name, email, and a brief project description.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus('error');
      setErrorMessage('Please provide a valid email address.');
      return;
    }

    if (!consent) {
      setStatus('error');
      setErrorMessage('Please confirm consent so we can review and respond to your inquiry.');
      return;
    }

    const fingerprint = `${inquiryPath}|${trimmedEmail.toLowerCase()}|${projectType}|${trimmedDesc.slice(0, 80)}`;
    if (lastSubmittedRef.current === fingerprint) {
      setStatus('duplicate');
      return;
    }

    setIsSubmitting(true);
    setStatus('idle');

    try {
      if (!SITE_CONFIG.leadsApiUrl) {
        setStatus('unconfigured');
        return;
      }

      const response = await fetch(SITE_CONFIG.leadsApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inquiryPath,
          name: trimmedName,
          email: trimmedEmail,
          projectType,
          description: trimmedDesc,
          budget,
          timeline,
          consent,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) throw new Error('Submission failed');

      lastSubmittedRef.current = fingerprint;
      setStatus('success');
      if (onSuccess) onSuccess();
    } catch {
      setStatus('error');
      setErrorMessage('Automatic submission is unavailable right now. Please send your brief directly via email or WhatsApp below.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (status === 'success') {
    return (
      <div role="status" aria-live="polite" className="p-8 rounded-xl bg-[#0E0E0E] border border-[#F5F2E8]/15 text-center space-y-4">
        <CheckCircle2 className="w-8 h-8 text-[#FF4D19] mx-auto" aria-hidden="true" />
        <h3 className="font-display text-2xl uppercase text-[#F5F2E8]">Inquiry Received</h3>
        <p className="text-sm text-[#A8A298] max-w-md mx-auto leading-relaxed">
          Your request has been received. We&apos;ll review your requirements and confirm the next steps. No call is booked until you receive a confirmed invitation.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Website</label>
        <input id={`${formId}-website`} type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      {!compact && (
        <fieldset>
          <legend className={labelClass}>Inquiry Type</legend>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(PATH_LABELS) as InquiryPath[]).map((key) => {
              const active = inquiryPath === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setInquiryPath(key)}
                  className={`px-3.5 py-2 rounded-full text-[11px] uppercase tracking-[0.1em] border transition-colors ${
                    active
                      ? 'bg-[#FF4D19] border-[#FF4D19] text-[#080808] font-semibold'
                      : 'border-[#F5F2E8]/20 text-[#C5BFB4] hover:border-[#F5F2E8]/50'
                  }`}
                >
                  {PATH_LABELS[key]}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${formId}-name`} className={labelClass}>Name *</label>
          <input id={`${formId}-name`} type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={inputClass} />
        </div>
        <div>
          <label htmlFor={`${formId}-email`} className={labelClass}>Email *</label>
          <input id={`${formId}-email`} type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor={`${formId}-type`} className={labelClass}>Project Type *</label>
        <select id={`${formId}-type`} value={projectType} onChange={(e) => setProjectType(e.target.value)} className={inputClass}>
          {PROJECT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor={`${formId}-desc`} className={labelClass}>Project Brief *</label>
        <textarea
          id={`${formId}-desc`}
          required
          rows={compact ? 3 : 4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What are you building and what outcome matters most?"
          className={`${inputClass} resize-y`}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${formId}-budget`} className={labelClass}>Budget (Optional)</label>
          <select id={`${formId}-budget`} value={budget} onChange={(e) => setBudget(e.target.value)} className={inputClass}>
            {BUDGET_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={`${formId}-timeline`} className={labelClass}>Timeline (Optional)</label>
          <select id={`${formId}-timeline`} value={timeline} onChange={(e) => setTimeline(e.target.value)} className={inputClass}>
            {TIMELINE_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        </div>
      </div>

      <label className="flex items-start gap-2.5 text-xs text-[#A8A298] cursor-pointer">
        <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 accent-[#FF4D19]" />
        <span>
          I agree to share these details so V BUILD can respond. Read our{' '}
          <Link to={ROUTES.privacy} className="text-[#F5F2E8] underline hover:text-[#FF4D19]">Privacy Policy</Link>.
        </span>
      </label>

      {status === 'error' && (
        <div role="alert" className="p-3.5 rounded-lg bg-[#FF4D19]/10 border border-[#FF4D19]/40 text-xs text-[#F5F2E8] flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-[#FF4D19] flex-shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      {status === 'duplicate' && (
        <div role="status" className="p-3.5 rounded-lg bg-[#FFF1A8]/10 border border-[#FFF1A8]/30 text-xs text-[#FFF1A8]">
          This looks identical to an inquiry you just sent. We&apos;ll review and follow up.
        </div>
      )}

      {status === 'unconfigured' && (
        <div role="status" className="p-4 rounded-lg bg-[#0E0E0E] border border-[#F5F2E8]/20 text-xs text-[#F5F2E8] space-y-3">
          <p className="text-[#C5BFB4]">
            Direct backend submission is not connected in this preview. Send your prepared brief right away via email or WhatsApp:
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={buildMailtoHref()} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FF4D19] text-[#080808] font-semibold">
              <Mail className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Send via Email</span>
            </a>
            <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#F5F2E8]/30 text-[#F5F2E8]">
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button type="submit" disabled={isSubmitting} className="pill-cta pill-cta-primary disabled:opacity-60">
          <span>{isSubmitting ? 'Sending…' : 'Send Inquiry'}</span>
          <span className="pill-arrow">
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </button>

        <div className="flex items-center gap-4 text-xs text-[#A8A298]">
          <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="hover:text-[#FF4D19] underline underline-offset-4">
            Email directly
          </a>
          <a href={SITE_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF4D19] underline underline-offset-4">
            WhatsApp
          </a>
        </div>
      </div>
    </form>
  );
};

export default InquiryForm;
