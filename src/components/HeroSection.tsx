import React from 'react';
import { HERO_FRAMES, STUDIO } from '../data/studioData';
import { GoogleLogo } from './BrandMark';

interface HeroSectionProps {
  introActive: boolean;
  onOpenConsultation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ introActive, onOpenConsultation }) => {
  return (
    <section
      id="top"
      aria-label={STUDIO.fullName}
      className={`relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-black pt-[100px] pb-16 sm:pb-20 ${
        introActive ? 'intro-paused' : ''
      }`}
    >
      {/* 5-column vertical drifting tattoo backdrop */}
      <div
        className="absolute inset-0 grid grid-cols-3 lg:grid-cols-5 gap-[2px] bg-black pointer-events-none select-none"
        aria-hidden="true"
      >
        {HERO_FRAMES.map((frame, index) => (
          <div
            key={frame.id}
            className={`relative overflow-hidden h-full bg-[#0a0a0b] ${
              index >= 3 ? 'hidden lg:block' : 'block'
            } ${index % 2 === 1 ? 'hero-frame-even' : ''}`}
          >
            <img
              src={frame.src}
              alt=""
              referrerPolicy="no-referrer"
              className={`hero-frame-img ${frame.position} opacity-70 contrast-[1.06]`}
            />
          </div>
        ))}
      </div>

      {/* Measured dark readability scrims */}
      <div
        className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/80 via-black/38 to-black"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 pointer-events-none bg-gradient-to-r from-black/78 via-black/35 to-black/30"
        aria-hidden="true"
      />

      {/* Foreground hero typography */}
      <div className="relative z-10 studio-shell mt-auto mb-auto pt-12 sm:pt-16">
        <p className="hero-rise flex items-center gap-3 font-mono text-[11px] sm:text-[12px] tracking-[0.18em] uppercase text-[#d9d4cc]">
          <span>Tattoo studio</span>
          <span className="inline-block w-4 h-px bg-[#c8102e]" aria-hidden="true" />
          <span>{STUDIO.neighborhoodCity}</span>
        </p>

        <h1 className="hero-rise-delay-1 display-heading mt-4 text-[clamp(66px,13.6vw,210px)] leading-[0.86] text-balance">
          {STUDIO.firstName} <em>{STUDIO.secondName}.</em>
        </h1>

        <div className="hero-rise-delay-2 mt-7 sm:mt-8 flex flex-col items-start gap-5">
          <p className="text-[clamp(16px,1.5vw,19px)] font-light text-[#d9d4cc] max-w-md">
            Start with an idea for your next tattoo.
          </p>

          <a
            href="#reviews"
            className="hero-google-enter inline-flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2eee8]"
          >
            <GoogleLogo className="w-7 h-7 shrink-0" />
            <div className="flex flex-col leading-tight">
              <div className="flex items-center gap-2">
                <strong className="text-[17px] font-bold text-[#f2eee8] tabular-nums">
                  {STUDIO.rating}
                  <span className="sr-only"> out of 5</span>
                </strong>
                <span className="text-[#f4b400] text-sm tracking-[0.12em]" aria-hidden="true">
                  ★★★★★
                </span>
              </div>
              <span className="text-[12px] text-[#cfcac2] group-hover:text-[#f2eee8] transition-colors">
                {STUDIO.reviewCountLabel}
              </span>
            </div>
          </a>

          <button
            type="button"
            onClick={onOpenConsultation}
            className="btn-solid mt-1"
          >
            <span>Plan your tattoo</span>
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>

      {/* Bottom-center animated scroll cue */}
      <a
        href="#studio"
        className="hidden md:inline-flex items-center gap-3 absolute bottom-7 left-1/2 -translate-x-1/2 z-10 font-mono text-[11px] tracking-[0.2em] uppercase text-[#9c978f] hover:text-[#f2eee8] transition-colors"
      >
        <span>Explore the studio</span>
        <span className="scroll-cue-line block w-12 h-px bg-current" aria-hidden="true" />
      </a>
    </section>
  );
};
