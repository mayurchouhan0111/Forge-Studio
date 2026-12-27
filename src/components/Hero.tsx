import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { ROUTES } from '../config/site';

interface HeroProps {
  onOpenBooking: (type?: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-5rem)] flex flex-col justify-between overflow-hidden hero-architectural-bg border-b border-[#F5F2E8]/10"
    >
      {/* Cinematic architectural backdrop image */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src="/images/editorial/hero-backdrop.jpg"
          alt=""
          className="w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/60 via-[#080808]/35 to-[#080808]/90" />
      </div>

      {/* Top row: eyebrow + primary pill trigger */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8 pt-10 sm:pt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-sm sm:text-base font-display tracking-[0.12em] uppercase text-[#F5F2E8]/90"
        >
          <span className="inline-block w-2 h-2 rounded-full bg-[#FF4D19] mr-2.5 align-middle" aria-hidden="true" />
          Independent Product Engineering Studio
        </motion.p>

        <motion.button
          type="button"
          onClick={() => onOpenBooking('general')}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="pill-cta pill-cta-primary self-start sm:self-auto"
        >
          <span>Start a Project</span>
          <span className="pill-arrow">
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </motion.button>
      </div>

      {/* Enormous centered condensed headline with flanking floating muse characters */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-12">
        <div className="relative flex items-center justify-center">
          {/* Left Floating Muse */}
          <motion.img
            src="/images/editorial/hero-muse-left.gif"
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.85, x: -20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:block absolute -left-2 lg:left-2 xl:left-6 -top-8 lg:-top-4 w-24 h-24 lg:w-32 lg:h-32 xl:w-36 xl:h-36 object-contain pointer-events-none select-none animate-float-slow drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
          />

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-medium uppercase leading-[0.88] tracking-[-0.02em] text-left sm:text-center text-[clamp(3.6rem,13.5vw,11.5rem)]"
          >
            <span className="block headline-gold-gradient">We Build</span>
            <span className="block text-[#F5F2E8]">
              Digital <span className="headline-gold-gradient">Products</span>
              <span className="text-[#FF4D19]">.</span>
            </span>
          </motion.h1>

          {/* Right Floating Muse */}
          <motion.img
            src="/images/editorial/hero-muse-right.gif"
            alt=""
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.85, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:block absolute -right-2 lg:right-2 xl:right-6 top-2 lg:top-6 w-24 h-24 lg:w-32 lg:h-32 xl:w-36 xl:h-36 object-contain pointer-events-none select-none animate-float-slow-delayed drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
          />
        </div>
      </div>

      {/* Bottom editorial bar */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-8 pb-10 sm:pb-12 pt-4 grid grid-cols-1 md:grid-cols-12 gap-8 items-end border-t border-[#F5F2E8]/10">
        <div className="md:col-span-5 space-y-4">
          <p className="text-sm sm:text-base text-[#C5BFB4] leading-relaxed max-w-md">
            Mobile apps, SaaS platforms and custom software built around real business needs.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenBooking('general')}
              className="pill-cta pill-cta-primary"
            >
              <span>Start a Project</span>
              <span className="pill-arrow">
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </button>
            <Link
              to={ROUTES.work}
              className="text-xs uppercase tracking-[0.14em] font-medium text-[#F5F2E8]/80 hover:text-[#FF4D19] underline underline-offset-8 transition-colors"
            >
              Explore Our Work
            </Link>
          </div>
        </div>

        <div className="md:col-span-4 text-xs text-[#A8A298] leading-relaxed">
          Work directly with your development lead, review real progress through demos, and own the agreed source code.
        </div>

        <ul className="md:col-span-3 text-[11px] uppercase tracking-[0.14em] text-[#A8A298] space-y-1.5 md:text-right">
          <li>· Flutter Mobile Apps</li>
          <li>· SaaS &amp; Web Platforms</li>
          <li>· Business Automation</li>
          <li>· White-Label Delivery</li>
        </ul>
      </div>
    </section>
  );
};

export default Hero;
