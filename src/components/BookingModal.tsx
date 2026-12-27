import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import InquiryForm, { InquiryPath } from './InquiryForm';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: string;
}

const mapPath = (type?: string): InquiryPath => {
  if (type === 'partnership' || type === 'consultation' || type === 'demo') return type;
  return 'general';
};

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, initialType = 'general' }) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      prevFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto" role="presentation">
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="relative z-10 w-full max-w-2xl bg-[#111111] border border-[#F5F2E8]/15 rounded-2xl p-6 sm:p-8 shadow-2xl my-4 max-h-[92vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <span className="section-eyebrow">Start a Project</span>
            <h2 id="project-modal-title" className="font-display text-3xl uppercase text-[#F5F2E8] mt-1">
              Tell Us About Your Build
            </h2>
            <p className="text-xs text-[#A8A298] mt-1">
              We&apos;ll review your brief and reply with next steps. No call is booked until confirmed.
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-2 rounded-full border border-[#F5F2E8]/20 text-[#F5F2E8] hover:border-[#FF4D19] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <InquiryForm defaultPath={mapPath(initialType)} />
      </div>
    </div>
  );
};

export default BookingModal;
