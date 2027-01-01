import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { BOTTOM_MARQUEE_ITEMS, TOP_MARQUEE_ITEMS } from '../data/studioData';
import type { TattooArtwork } from '../utils/booking';

interface PortfolioSectionProps {
  onSelectArtwork: (artwork: TattooArtwork) => void;
  onOpenGallery: () => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onSelectArtwork,
  onOpenGallery,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isRunning = inView && !paused;

  const renderRow = (items: TattooArtwork[], reverse: boolean, label: string, duration: string) => {
    const doubled = [...items, ...items];
    return (
      <div className="overflow-hidden w-full" role="group" aria-label={label}>
        <div
          className={`work-track ${reverse ? 'work-track-reverse' : ''}`}
          style={{ ['--row-duration' as string]: duration }}
        >
          {doubled.map((art, idx) => (
            <button
              key={`${art.id}-${idx}`}
              type="button"
              onClick={() => onSelectArtwork(art)}
              aria-label={`View ${art.title} — ${art.category} tattoo`}
              className="group relative shrink-0 w-[62vw] sm:w-[40vw] lg:w-[24.2vw] aspect-[3/4] mr-2 sm:mr-3 overflow-hidden bg-[#111112] border border-[rgb(242_238_232/8%)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8102e]"
            >
              <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105">
                <img
                  src={art.src}
                  alt={idx < items.length ? art.alt : ''}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${art.imageClassName ?? 'object-center'}`}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end items-start p-4 text-left">
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#cfcac2]">
                  {art.category} · {art.placement}
                </span>
                <span className="text-base font-bold text-[#f2eee8] mt-1">{art.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-labelledby="portfolio-heading"
      data-paused={paused ? 'true' : 'false'}
      className={`py-[clamp(76px,9vw,128px)] bg-black ${isRunning ? 'work-running' : ''}`}
    >
      <div className="studio-shell flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
        <div>
          <p className="eyebrow">Portfolio</p>
          <h2
            id="portfolio-heading"
            className="display-heading mt-3 text-[clamp(52px,10.5vw,152px)] leading-[0.88]"
          >
            Selected <em>work.</em>
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-pressed={paused}
          className="inline-flex items-center gap-2.5 min-h-[44px] self-start sm:self-end font-mono text-[11px] tracking-[0.18em] uppercase text-[#cfcac2] hover:text-[#c8102e] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f2eee8]"
        >
          {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          <span>{paused ? 'Resume gallery' : 'Pause gallery'}</span>
        </button>
      </div>

      <div className="work-gallery flex flex-col gap-2 sm:gap-3">
        {renderRow(TOP_MARQUEE_ITEMS, true, 'Tattoo photographs, top row', '48s')}
        {renderRow(BOTTOM_MARQUEE_ITEMS, false, 'Tattoo photographs, bottom row', '54s')}
      </div>

      <div className="studio-shell mt-10 flex justify-center">
        <button
          type="button"
          onClick={onOpenGallery}
          className="btn-outline"
        >
          <span>More Ink</span>
          <span aria-hidden="true">↗</span>
        </button>
      </div>
    </section>
  );
};
