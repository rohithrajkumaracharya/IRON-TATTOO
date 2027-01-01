import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { TattooArtwork } from '../utils/booking';

interface LightboxModalProps {
  artworks: TattooArtwork[];
  activeIndex: number | null;
  onClose: () => void;
  onStep: (delta: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  artworks,
  activeIndex,
  onClose,
  onStep,
}) => {
  const artwork = activeIndex !== null ? artworks[activeIndex] ?? null : null;

  useEffect(() => {
    if (!artwork) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onStep(-1);
      else if (e.key === 'ArrowRight') onStep(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [artwork, onClose, onStep]);

  if (!artwork || activeIndex === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Artwork preview: ${artwork.title}`}
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md fade-in flex flex-col justify-between p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex items-center justify-between gap-4">
        <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#9c978f] tabular-nums">
          {String(activeIndex + 1).padStart(2, '0')} / {String(artworks.length).padStart(2, '0')}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex items-center justify-center w-11 h-11 border border-[rgb(242_238_232/24%)] text-[#f2eee8] hover:border-[#c8102e] hover:text-[#c8102e] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="relative flex-1 min-h-0 flex items-center justify-center gap-3 sm:gap-6 my-4">
        <button
          type="button"
          onClick={() => onStep(-1)}
          aria-label="Previous artwork"
          className="inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-full border border-[rgb(242_238_232/24%)] bg-black/60 text-[#f2eee8] hover:border-[#c8102e] hover:bg-[#8e0b1e] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <figure className="relative max-h-[72vh] aspect-[3/4] overflow-hidden bg-[#111112] border border-[rgb(242_238_232/16%)]">
          <img
            src={artwork.src}
            alt={artwork.alt}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover ${artwork.imageClassName ?? 'object-center'}`}
          />
        </figure>

        <button
          type="button"
          onClick={() => onStep(1)}
          aria-label="Next artwork"
          className="inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-full border border-[rgb(242_238_232/24%)] bg-black/60 text-[#f2eee8] hover:border-[#c8102e] hover:bg-[#8e0b1e] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="text-center">
        <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#f2eee8]">
          {artwork.title}
        </h3>
        <p className="mt-1 font-mono text-[11px] tracking-[0.16em] uppercase text-[#9c978f]">
          {artwork.category} · {artwork.placement} · {artwork.sessions}
        </p>
      </div>
    </div>
  );
};
