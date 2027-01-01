import React, { useEffect, useState, useCallback } from 'react';
import { INTRO_GREETINGS, STUDIO } from '../data/studioData';
import { BrandMark } from './BrandMark';

interface StudioIntroProps {
  onFinish: () => void;
}

const GREETING_DURATION_MS = 480;
const SIGNATURE_DURATION_MS = 760;
const WIPE_DURATION_MS = 590;

export function shouldSkipIntroOnLoad(): boolean {
  if (typeof window === 'undefined') return true;
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1' || params.get('consultation') === '1') {
    return true;
  }
  if (window.location.hash && window.location.hash !== '#top') {
    return true;
  }
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return true;
  }
  try {
    if (window.sessionStorage.getItem(STUDIO.sessionStorageIntroKey)) {
      return true;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return false;
}

export const StudioIntro: React.FC<StudioIntroProps> = ({ onFinish }) => {
  const [phase, setPhase] = useState<'greetings' | 'signature' | 'wiping' | 'done'>('greetings');
  const [greetingIndex, setGreetingIndex] = useState(0);

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(STUDIO.sessionStorageIntroKey, '1');
    } catch {
      // Ignore storage access restrictions
    }
    setPhase('done');
    onFinish();
  }, [onFinish]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dismiss]);

  useEffect(() => {
    if (phase === 'greetings') {
      const timer = window.setTimeout(() => {
        if (greetingIndex + 1 < INTRO_GREETINGS.length) {
          setGreetingIndex((prev) => prev + 1);
        } else {
          setPhase('signature');
        }
      }, GREETING_DURATION_MS);
      return () => window.clearTimeout(timer);
    }

    if (phase === 'signature') {
      const timer = window.setTimeout(() => {
        setPhase('wiping');
      }, SIGNATURE_DURATION_MS);
      return () => window.clearTimeout(timer);
    }

    if (phase === 'wiping') {
      const timer = window.setTimeout(() => {
        dismiss();
      }, WIPE_DURATION_MS);
      return () => window.clearTimeout(timer);
    }
  }, [phase, greetingIndex, dismiss]);

  if (phase === 'done') return null;

  const activeGreeting = INTRO_GREETINGS[greetingIndex];

  return (
    <div
      id="studio-opening"
      className={`fixed inset-0 z-50 grid place-items-center overflow-hidden bg-[#070606] border-b-2 border-[#69211d] text-[#f3efea] ${
        phase === 'wiping' ? 'intro-curtain-wipe' : ''
      }`}
      role="region"
      aria-label={`${STUDIO.fullName} welcome animation`}
    >
      <div className="grid place-items-center text-center w-full px-6" aria-hidden="true">
        {phase === 'greetings' && activeGreeting && (
          <div
            key={activeGreeting.text}
            lang={activeGreeting.lang}
            className={`intro-word-active flex items-center gap-3 font-bold text-[clamp(2.3rem,6vw,4.4rem)] leading-none ${
              activeGreeting.className ?? 'font-sans tracking-tight'
            }`}
          >
            <span className="inline-block w-[0.16em] h-[0.16em] rounded-full bg-[#e0584c]" />
            <span>{activeGreeting.text}</span>
          </div>
        )}

        {(phase === 'signature' || phase === 'wiping') && (
          <div className="intro-signature-active grid justify-items-center gap-4">
            <BrandMark className="w-[clamp(96px,15vw,150px)] h-auto" />
            <p className="text-[clamp(0.68rem,1.4vw,0.85rem)] font-bold uppercase tracking-[0.22em] text-[#f3efea]">
              {STUDIO.fullName}
            </p>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={dismiss}
        className="absolute bottom-5 right-5 min-h-[44px] px-4 py-2 text-sm text-[#f3efea] bg-[#100e0e] border border-[#4c4140] hover:border-[#ec877c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ec877c] transition-colors cursor-pointer"
      >
        Skip intro
      </button>
    </div>
  );
};
