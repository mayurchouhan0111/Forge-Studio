import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';

const ITEMS = [
  'MOBILE APPS',
  'SAAS DEVELOPMENT',
  'WEB PLATFORMS',
  'AI & AUTOMATION',
  'UI/UX DESIGN',
  'SOFTWARE ENGINEERING',
];

const DiagonalMarquee: React.FC = () => {
  const [paused, setPaused] = useState(false);

  const repeated = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];

  return (
    <div
      className={`relative bg-[#151515] py-12 sm:py-16 overflow-hidden select-none border-b border-[#F5F2E8]/10 ${
        paused ? 'marquee-paused' : ''
      }`}
      aria-label="Core engineering disciplines ribbon"
    >
      {/* Subtle dark back ribbon */}
      <div
        className="w-[115%] -ml-[7.5%] bg-[#080808] border-y border-[#F5F2E8]/10 py-2.5 sm:py-3"
        style={{ transform: 'rotate(2deg)' }}
        aria-hidden="true"
      >
        <div className="marquee-track">
          {repeated.map((label, idx) => (
            <span
              key={`back-${idx}`}
              className="font-display uppercase text-sm sm:text-base tracking-[0.14em] text-[#F5F2E8]/45 px-5 sm:px-7 whitespace-nowrap"
            >
              {label} <span className="text-[#FF4D19] ml-5 sm:ml-7">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Signature vivid burnt-orange foreground diagonal ribbon */}
      <div
        className="w-[115%] -ml-[7.5%] -mt-7 sm:-mt-8 bg-[#FF4D19] text-[#080808] py-3 sm:py-3.5 shadow-2xl"
        style={{ transform: 'rotate(-2deg)' }}
      >
        <div className="marquee-track">
          {repeated.map((label, idx) => (
            <span
              key={`front-${idx}`}
              className="font-display font-bold uppercase text-base sm:text-xl tracking-[0.1em] px-5 sm:px-7 whitespace-nowrap"
            >
              {label} <span className="ml-5 sm:ml-7">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Accessible pause/play control */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-6 flex justify-end">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? 'Resume scrolling ribbon' : 'Pause scrolling ribbon'}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#F5F2E8]/20 text-[11px] uppercase tracking-[0.1em] text-[#A8A298] hover:text-[#F5F2E8] hover:border-[#FF4D19] transition-colors"
        >
          {paused ? <Play className="w-3 h-3" aria-hidden="true" /> : <Pause className="w-3 h-3" aria-hidden="true" />}
          <span>{paused ? 'Play Ribbon' : 'Pause Ribbon'}</span>
        </button>
      </div>
    </div>
  );
};

export default DiagonalMarquee;
