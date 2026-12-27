import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import VBuildLogo from './VBuildLogo';
import { ROUTES, SITE_CONFIG } from '../config/site';

interface HeaderProps {
  onOpenBooking: (type?: string) => void;
}

const NAV_ITEMS = [
  { name: 'Home', path: ROUTES.home, sectionId: 'home' },
  { name: 'About', path: '/#about', sectionId: 'about' },
  { name: 'Services', path: '/#services', sectionId: 'services' },
  { name: 'Work', path: ROUTES.work, sectionId: 'projects' },
  { name: 'Partners', path: ROUTES.whiteLabel, sectionId: 'partnerships' },
  { name: 'Contact', path: ROUTES.contact, sectionId: 'contact' },
];

const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const location = useLocation();
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (location.pathname !== '/') return;

      const anchor = y + Math.min(window.innerHeight * 0.35, 280);
      const sectionIds = ['home', 'about', 'services', 'projects', 'partnerships', 'contact'];
      let current = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= anchor) {
          current = id;
        }
      }

      // Snap to Contact when very close to bottom of page
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 40) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMenuOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMenuOpen]);

  const isActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (location.pathname === '/') {
      return activeSection === item.sectionId;
    }
    if (item.path.startsWith('/#')) return false;
    return (
      location.pathname === item.path ||
      (item.path === ROUTES.work && location.pathname.startsWith('/work/'))
    );
  };

  return (
    <header className="sticky top-0 z-50 w-full px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto max-w-7xl mx-auto h-14 sm:h-16 px-4 sm:px-5 rounded-full flex items-center justify-between gap-4 transition-all duration-300 border ${
          scrolled
            ? 'bg-[#0C0C0C]/92 backdrop-blur-xl border-[#F5F2E8]/14 shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
            : 'bg-[#111111]/75 backdrop-blur-md border-[#F5F2E8]/10 shadow-[0_8px_30px_rgba(0,0,0,0.35)]'
        }`}
      >
        {/* Left: Refined V BUILD Brand */}
        <Link
          to={ROUTES.home}
          className="flex-shrink-0 pl-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4D19] rounded-full"
        >
          <VBuildLogo size="md" />
        </Link>

        {/* Center: Sleek Recessed iOS-style Sliding Navigation Pill Track */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-0.5 p-1 rounded-full bg-[#080808]/80 border border-[#F5F2E8]/[0.08]"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`relative px-4 py-1.5 rounded-full text-[11px] font-medium uppercase tracking-[0.14em] transition-colors duration-200 whitespace-nowrap ${
                  active
                    ? 'text-[#F5F2E8]'
                    : 'text-[#A8A298] hover:text-[#F5F2E8]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="iosNavActivePill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.7 }}
                    className="absolute inset-0 rounded-full bg-[#222222] border border-[#F5F2E8]/15 shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-2">
                  {active && (
                    <motion.span
                      layoutId="iosNavActiveDot"
                      transition={{ type: 'spring', stiffness: 460, damping: 30 }}
                      className="w-1.5 h-1.5 rounded-full bg-[#FF4D19]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{item.name}</span>
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Crisp Action CTA */}
        <div className="flex items-center gap-2.5 flex-shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking('general')}
            className="hidden sm:inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full bg-[#F5F2E8] text-[#080808] hover:bg-[#FF4D19] hover:text-[#080808] text-[11px] font-semibold uppercase tracking-[0.12em] transition-all duration-200 group whitespace-nowrap"
          >
            <span>Start Project</span>
            <span className="w-7 h-7 rounded-full bg-[#080808] text-[#F5F2E8] flex items-center justify-center group-hover:rotate-45 transition-transform duration-200">
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setIsMenuOpen((p) => !p)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center border border-[#F5F2E8]/20 bg-[#080808]/80 text-[#F5F2E8] hover:border-[#FF4D19] transition-colors"
          >
            {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Floating Drawer */}
      {isMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="pointer-events-auto lg:hidden max-w-7xl mx-auto mt-2.5 rounded-2xl bg-[#0E0E0E]/98 backdrop-blur-xl border border-[#F5F2E8]/14 px-5 py-5 space-y-1 shadow-2xl"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center justify-between py-3 text-2xl font-display uppercase tracking-wide border-b border-[#F5F2E8]/10 ${
                isActive(item) ? 'text-[#FF4D19]' : 'text-[#F5F2E8]'
              }`}
            >
              <span>{item.name}</span>
              <ArrowUpRight className="w-4 h-4 opacity-50" aria-hidden="true" />
            </Link>
          ))}
          <div className="pt-4 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setIsMenuOpen(false);
                onOpenBooking('general');
              }}
              className="w-full py-3.5 rounded-full bg-[#FF4D19] text-[#080808] text-xs font-semibold uppercase tracking-[0.14em]"
            >
              Start a Project
            </button>
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 text-center text-xs text-[#A8A298]"
            >
              WhatsApp: {SITE_CONFIG.whatsappDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
