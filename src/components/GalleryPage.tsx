import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { GALLERY_CATEGORIES, PORTFOLIO_ARTWORKS } from '../data/studioData';
import { filterGalleryItems, type GalleryCategory, type TattooArtwork } from '../utils/booking';

interface GalleryPageProps {
  onBackHome: () => void;
  onSelectArtwork: (artwork: TattooArtwork) => void;
  onOpenConsultation: () => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({
  onBackHome,
  onSelectArtwork,
  onOpenConsultation,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const visibleItems = filterGalleryItems(PORTFOLIO_ARTWORKS, selectedCategory);

  return (
    <section
      aria-labelledby="gallery-page-heading"
      className="min-h-screen bg-black pt-[124px] pb-24"
    >
      <div className="studio-shell">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 min-h-[44px] font-mono text-[11px] tracking-[0.18em] uppercase text-[#9c978f] hover:text-[#f2eee8] transition-colors cursor-pointer mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to studio</span>
        </button>

        <header className="flex flex-col xl:flex-row xl:items-end justify-between gap-8 pb-10 border-b border-[rgb(242_238_232/14%)]">
          <div>
            <p className="eyebrow">Archive</p>
            <h1
              id="gallery-page-heading"
              className="display-heading mt-3 text-[clamp(46px,7.2vw,108px)] leading-[0.9] sm:whitespace-nowrap"
            >
              Tattoo <em>gallery.</em>
            </h1>
            <p className="mt-5 text-lg font-light text-[#cfcac2] max-w-xl">
              Every tattoo tells a story. Explore healed sleeves, realism portraits, fine-line
              botanicals, and blackwork detail studies from our studio.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery by tattoo style"
            className="flex flex-wrap xl:flex-nowrap items-center gap-2 shrink-0"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] px-4 rounded-full font-mono text-[11px] tracking-[0.14em] uppercase border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#8e0b1e] border-[#c8102e] text-[#f2eee8]'
                      : 'bg-transparent border-[rgb(242_238_232/20%)] text-[#cfcac2] hover:border-[#f2eee8] hover:text-[#f2eee8]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </header>

        <div
          data-testid="gallery-grid"
          className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {visibleItems.map((art) => (
            <button
              key={art.id}
              type="button"
              onClick={() => onSelectArtwork(art)}
              aria-label={`Open ${art.title} in lightbox`}
              className="group relative aspect-[3/4] overflow-hidden bg-[#111112] border border-[rgb(242_238_232/10%)] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c8102e]"
            >
              <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105">
                <img
                  src={art.src}
                  alt={art.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${art.imageClassName ?? 'object-center'}`}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#cfcac2]">
                  {art.category} · {art.sessions}
                </span>
                <span className="text-base font-bold text-[#f2eee8] mt-1">{art.title}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-16 pt-12 border-t border-[rgb(242_238_232/14%)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#f2eee8]">
              Have a custom concept in mind?
            </h2>
            <p className="mt-1 text-[#cfcac2] font-light">
              Bring a rough reference and placement idea to start your consultation.
            </p>
          </div>
          <button type="button" onClick={onOpenConsultation} className="btn-solid">
            <span>Plan your tattoo</span>
            <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    </section>
  );
};
