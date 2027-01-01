import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO } from '../data/studioData';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  activeView: 'home' | 'gallery';
  onNavigateHome: (sectionId?: string) => void;
  onNavigateGallery: () => void;
  onOpenConsultation: () => void;
}

const NAV_ITEMS = [
  { label: 'The Studio', number: '01', target: 'studio' },
  { label: 'Portfolio', number: '02', target: 'work' },
  { label: 'Tattoo Gallery', number: '03', target: 'gallery' },
  { label: 'Client Stories', number: '04', target: 'reviews' },
  { label: 'Before You Get Inked', number: '05', target: 'before-you-get-inked' },
  { label: 'Location', number: '06', target: 'location' },
] as const;

export const Header: React.FC<HeaderProps> = ({
  activeView,
  onNavigateHome,
  onNavigateGallery,
  onOpenConsultation,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuClosing, setMenuClosing] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => {
    if (!menuOpen || menuClosing) return;
    setMenuClosing(true);
    window.setTimeout(() => {
      setMenuOpen(false);
      setMenuClosing(false);
    }, 420);
  };

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  const handleNavClick = (target: (typeof NAV_ITEMS)[number]['target']) => {
    if (menuOpen) closeMenu();
    if (target === 'gallery') {
      onNavigateGallery();
      return;
    }
    onNavigateHome(target);
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#f2eee8] focus:text-black focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>

      <header
        className={`fixed top-0 inset-x-0 z-40 h-[76px] transition-colors duration-300 ${
          scrolled || activeView === 'gallery'
            ? 'bg-black/88 backdrop-blur-md border-b border-[rgb(242_238_232/12%)]'
            : 'bg-gradient-to-b from-black/80 via-black/35 to-transparent border-b border-transparent'
        }`}
      >
        <div className="h-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-6">
          {/* Brand lockup */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome('top');
            }}
            aria-label={`${STUDIO.fullName} home`}
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2eee8]"
          >
            <BrandMark className="w-10 h-10 transition-transform duration-200 group-hover:scale-105" />
            <span className="flex flex-col leading-none text-[#f2eee8]">
              <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#d9d4cc]">
                {STUDIO.uppercaseName}
              </span>
              <span className="text-[22px] font-extrabold tracking-[-0.04em] uppercase leading-[0.88] mt-0.5">
                TATTOO
              </span>
            </span>
          </a>

          {/* Desktop single-line navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isCurrent = item.target === 'gallery' && activeView === 'gallery';
              return (
                <a
                  key={item.target}
                  href={item.target === 'gallery' ? '#gallery' : `#${item.target}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.target);
                  }}
                  className={`text-[12px] font-bold tracking-[0.11em] uppercase whitespace-nowrap shrink-0 transition-colors hover:text-[#c8102e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2eee8] ${
                    isCurrent ? 'text-[#c8102e]' : 'text-[#f2eee8]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Primary CTA & mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenConsultation}
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 xl:px-6 rounded-lg bg-[#8e0b1e] hover:bg-[#c8102e] text-[#f2eee8] text-[12px] font-bold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2eee8]"
            >
              Book Your Tattoo
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#f2eee8] border border-[rgb(242_238_232/20%)] rounded-md hover:border-[#c8102e] hover:text-[#c8102e] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen slide-down mobile navigation overlay */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className={`fixed inset-0 z-50 bg-black text-[#f2eee8] overflow-y-auto flex flex-col justify-between p-6 ${
            menuClosing ? 'menu-slide-out' : 'menu-slide-in'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <BrandMark className="w-9 h-9" />
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-[#9c978f]">
                {STUDIO.shortName}
              </span>
            </div>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 text-[#f2eee8] border border-[rgb(242_238_232/20%)] rounded-md hover:border-[#c8102e] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="my-10 flex flex-col">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.target}
                href={item.target === 'gallery' ? '#gallery' : `#${item.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.target);
                }}
                className="flex items-baseline justify-between gap-4 py-4 border-t border-[rgb(242_238_232/14%)] text-[clamp(30px,8vw,58px)] font-extrabold tracking-[-0.045em] leading-none hover:text-[#c8102e] transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] tracking-[0.16em] text-[#9c978f]">
                  {item.number}
                </span>
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                closeMenu();
                window.setTimeout(onOpenConsultation, 220);
              }}
              className="flex items-baseline justify-between gap-4 py-4 border-y border-[rgb(242_238_232/14%)] text-left text-[clamp(30px,8vw,58px)] font-extrabold tracking-[-0.045em] leading-none text-[#c8102e] hover:text-[#f2eee8] transition-colors cursor-pointer"
            >
              <span>Book Your Tattoo</span>
              <span className="font-mono text-[11px] tracking-[0.16em] text-[#9c978f]">07</span>
            </button>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-[#9c978f]">
            <span>{STUDIO.neighborhoodCity}</span>
            <span>{STUDIO.hours}</span>
          </div>
        </div>
      )}
    </>
  );
};
